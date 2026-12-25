"""Audio-only HLS for Safari. Only the build's public transcripts can be rendered."""

from functools import lru_cache
from hashlib import sha256
from http.server import BaseHTTPRequestHandler
import json
import logging
import re
from threading import Lock
from urllib.error import HTTPError
from urllib.parse import parse_qs, urlsplit
from urllib.request import urlopen

import lameenc
import numpy as np
import onnxruntime as ort
from audiotsm import wsola
from audiotsm.io.array import ArrayReader, ArrayWriter
from piper_tts import PiperConfig, PiperVoice, SynthesisConfig
from piper_tts.phonemize_espeak import EspeakPhonemizer, ESPEAK_DATA_DIR

SITE = "https://garden.frclba.com"
REV = "6992629d6fdfcf57cbf19cae34e747a532a390f6"
# Piper models trained on the public-domain LJSpeech and CC0 Faber datasets.
# Pin both the model and its configuration. No note text goes to the model host.
MODELS = {
    "en-US": (
        "en/en_US/ljspeech/medium/en_US-ljspeech-medium",
        "6f52a751e2349abe7a76735eb09dc1875298c77ea2342ffd2fef79ff81b87f22",
        "141d612cc0a95ed7efc1ca936b845c2364967f2e9217c5dbfcf69fc4d6c65860",
    ),
    "pt-BR": (
        "pt/pt_BR/faber/medium/pt_BR-faber-medium",
        "75e913eb463db0b6ac7ddf68d3e4c9ac19ace36dc3b710a81039b448352b8ffc",
        "6b6801319e5a70aa4d75c63343515f55d1cd671ecd1ac511586bc16216812261",
    ),
}
RATE = 22050
FRAME = 576  # samples in one MPEG-2 Layer III frame at 22.05 kHz
phonemizer = EspeakPhonemizer(ESPEAK_DATA_DIR)
phoneme_lock = Lock()
render_lock = Lock()


def fetch(url, digest, limit):
    with urlopen(url, timeout=25) as response:
        data = response.read(limit + 1)
    if len(data) > limit or sha256(data).hexdigest() != digest:
        raise ValueError("Unexpected audio resource")
    return data


@lru_cache(maxsize=2)
def voice(lang):
    name, model_hash, config_hash = MODELS[lang]
    url = f"https://huggingface.co/rhasspy/piper-voices/resolve/{REV}/{name}.onnx"
    config = json.loads(fetch(url + ".json", config_hash, 16000))
    model = fetch(url, model_hash, 70000000)
    options = ort.SessionOptions()
    options.intra_op_num_threads = 1
    session = ort.InferenceSession(model, options, providers=["CPUExecutionProvider"])
    return PiperVoice(session, PiperConfig.from_dict(config))


def phrases(text, lang):
    # Bound inference even for unpunctuated passages, tables and spelled-out numbers.
    for line in text.splitlines():
        if not line.strip():
            continue
        with phoneme_lock:
            sentences = phonemizer.phonemize("pt-br" if lang == "pt-BR" else "en", line)
        for sentence in sentences:
            sounds = "".join(sentence).strip()
            while len(sounds) > 220:
                at = sounds.rfind(" ", 110, 220)
                if at < 0:
                    at = 220
                yield sounds[:at]
                sounds = sounds[at:].lstrip()
            if sounds:
                yield sounds if sounds[-1] in ".!?,:;" else sounds + "."


@lru_cache(maxsize=12)
def track(key):
    source = fetch(f"{SITE}/static/listen/{key}.json", key, 2_000_000)
    note = json.loads(source)
    lang = note["lang"]
    parts = []
    position = 0
    # The playlist must be ready before rendering the audio. Assign a speaking
    # time per phoneme plus pauses, then fit each part to those exact MP3 frames.
    pending = ""
    for phrase in phrases(note["text"], lang):
        if pending and len(pending) + len(phrase) > 220:
            parts.append(pending)
            pending = ""
        pending = (pending + " " + phrase).strip()
    if pending:
        parts.append(pending)
    timeline = []
    for sounds in parts:
        frames = round(2.05 * len(sounds)) + 8 * len(re.findall(r"[.!?]", sounds)) + 10
        timeline.append((position, frames, sounds))
        position += frames
    return lang, timeline


def playlist(parts):
    target = max((frames * FRAME + RATE - 1) // RATE for _, frames, _ in parts)
    lines = [
        "#EXTM3U", "#EXT-X-VERSION:3", "#EXT-X-PLAYLIST-TYPE:VOD",
        f"#EXT-X-TARGETDURATION:{target}", "#EXT-X-MEDIA-SEQUENCE:0",
    ]
    for i, (_, frames, _) in enumerate(parts):
        lines.extend([f"#EXTINF:{frames * FRAME / RATE:.6f},", f"{i}.mp3"])
    return ("\n".join(lines) + "\n#EXT-X-ENDLIST\n").encode()


def timestamp(position):
    # RFC 8216 §3.4 requires a 90 kHz timestamp on every packed audio segment.
    ticks = round(position * FRAME * 90000 / RATE) % (1 << 33)
    payload = b"com.apple.streaming.transportStreamTimestamp\0" + ticks.to_bytes(8, "big")
    frame = b"PRIV" + len(payload).to_bytes(4, "big") + b"\0\0" + payload
    return b"ID3\x04\x00\x00" + len(frame).to_bytes(4, "big") + frame


@lru_cache(maxsize=32)
def segment(lang, position, frames, sounds):
    model = voice(lang)
    ids = model.phonemes_to_ids(list(sounds))
    audio = model.phoneme_ids_to_audio(ids, SynthesisConfig(noise_w_scale=0))
    # Match the advertised timeline without changing pitch. Leave room for
    # encoder delay (two frames) and a short pause between phrases.
    samples = (frames - 2) * FRAME
    writer = ArrayWriter(1)
    speed = len(audio) / (samples - 3072)
    wsola(1, speed=speed).run(ArrayReader(np.pad(audio, (0, 4096))[None, :]), writer)
    pcm = writer.data[0][:samples]
    pcm = pcm / max(0.01, np.max(np.abs(pcm))) * 30000
    pcm = np.pad(pcm, (0, samples - len(pcm))).astype("<i2")
    encoder = lameenc.Encoder()
    encoder.set_in_sample_rate(RATE)
    encoder.set_channels(1)
    encoder.set_bit_rate(48)
    encoder.set_quality(4)
    return timestamp(position) + encoder.encode(pcm.tobytes()) + encoder.flush()


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        params = parse_qs(urlsplit(self.path).query, keep_blank_values=True)
        if set(params) != {"track", "file"} or any(len(v) != 1 for v in params.values()):
            return self.send_error(404)
        key, file = params["track"][0], params["file"][0]
        if not re.fullmatch("[0-9a-f]{64}", key) or not re.fullmatch(
            r"index\.m3u8|(?:0|[1-9][0-9]{0,4})\.mp3", file
        ):
            return self.send_error(404)

        try:
            lang, parts = track(key)
            if not parts:
                return self.send_error(404)
            if file == "index.m3u8":
                data = playlist(parts)
                mime = "application/vnd.apple.mpegurl"
            else:
                index = int(file[:-4])
                if index >= len(parts):
                    return self.send_error(404)
                with render_lock:
                    data = segment(lang, *parts[index])
                mime = "audio/mpeg"
        except HTTPError as error:
            return self.send_error(404 if error.code == 404 else 502)
        except Exception:
            logging.exception("Audio rendering failed")
            return self.send_error(502)

        self.send_response(200)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "public, max-age=86400")
        self.send_header("Vercel-CDN-Cache-Control", "public, max-age=2592000")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    do_HEAD = do_GET
