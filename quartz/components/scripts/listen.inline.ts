// Read the rendered note, including link labels, without the page navigation,
// code blocks, footnote markers or the garden's opening row of parent links.
function noteText(article: HTMLElement, title: string): string {
  const copy = article.cloneNode(true) as HTMLElement
  copy
    .querySelectorAll(
      'script, style, noscript, svg, button, [hidden], [aria-hidden="true"], pre, .katex, .footnotes, [data-footnote-ref], a[role="anchor"]',
    )
    .forEach((node) => node.remove())

  const parents = copy.querySelector(".markdown-preview-view > .el-p:first-child > p")
  if (parents?.querySelector("a.internal")) {
    const rest = parents.cloneNode(true) as HTMLElement
    rest.querySelectorAll("a").forEach((link) => link.remove())
    if (!/[\p{L}\p{N}]/u.test(rest.textContent ?? "")) parents.remove()
  }

  copy.querySelectorAll("p, h1, h2, h3, h4, h5, h6, li, br, tr, blockquote").forEach((block) => {
    block.after("\n")
  })
  copy.querySelectorAll("td, th").forEach((cell) => cell.after(" "))
  const lines = (copy.textContent ?? "").split("\n").map((line) => line.trim())
  return [title, ...lines].filter((line) => line && !/^Related:\s/i.test(line)).join("\n")
}

// Keep utterances short on mobile. Prefer a paragraph or sentence boundary.
function passage(text: string, start: number): string {
  const part = text.slice(start, start + 180)
  if (start + part.length === text.length) return part
  let cut = 0
  for (const match of part.matchAll(/[.!?…][”’"']?\s|\n/g)) {
    cut = match.index + match[0].length
  }
  return part.slice(0, cut || part.lastIndexOf(" ") + 1 || part.length)
}

function localVoice(language: string) {
  const voices = window.speechSynthesis.getVoices().filter((voice) => voice.localService)
  const base = language.split("-")[0]
  return (
    voices.find((voice) => voice.lang === language) ??
    voices.find((voice) => voice.lang.split("-")[0] === base)
  )
}

function mountListen(player: HTMLElement, article: HTMLElement) {
  const track = player.dataset.track
  const native = track && new Audio().canPlayType("application/vnd.apple.mpegurl")
  const speech = window.speechSynthesis && window.SpeechSynthesisUtterance
  if (!native && !speech) return

  // Let the compact player stick to the note as the title scrolls away.
  document.querySelector("main .page-header")!.after(player)
  player.hidden = false
  const header = document.querySelector(".sidebar.left")
  const resize = new ResizeObserver(([entry]) => {
    player.style.setProperty("--listen-header", `${entry.target.getBoundingClientRect().height}px`)
  })
  if (header) resize.observe(header)

  const toggle = player.querySelector<HTMLButtonElement>(".listen-toggle")!
  const label = toggle.querySelector("span")!
  const speed = player.querySelector("select")!
  const stop = player.querySelector<HTMLButtonElement>(".listen-stop")!
  const status = player.querySelector<HTMLElement>('[role="status"]')!
  const title = document.querySelector("main .article-title")?.textContent ?? ""

  function update(active: boolean, playing: boolean, loading = false) {
    player.toggleAttribute("data-active", active)
    player.toggleAttribute("data-playing", playing)
    label.textContent = loading ? "Loading…" : playing ? "Pause" : active ? "Resume" : "Listen"
    if (!active) player.style.setProperty("--played", "0")
  }

  // Let WebKit's media player request the entire note, even when JavaScript
  // is suspended. Start playback in the tap itself and leave transport
  // controls to the OS so they also work from the lock screen.
  function stream() {
    let audio: HTMLAudioElement | undefined
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
    let previousType: string | undefined

    function reset() {
      if (!audio) return
      const old = audio
      audio = undefined
      old.pause()
      old.removeAttribute("src")
      old.load()
      if (navigator.mediaSession) navigator.mediaSession.metadata = null
      if (session && previousType && session.type === "playback") session.type = previousType
      update(false, false)
    }

    function start() {
      const media = new Audio()
      audio = media
      if (session) {
        previousType = session.type
        session.type = "playback"
      }
      if (navigator.mediaSession && window.MediaMetadata) {
        navigator.mediaSession.metadata = new MediaMetadata({ title, artist: "Frclba Garden" })
      }
      media.onplaying =
        media.onpause =
        media.onwaiting =
        media.onplay =
          () => {
            if (audio === media) update(true, !media.paused, !media.paused && media.readyState < 3)
          }
      media.ontimeupdate = () => {
        if (audio === media && Number.isFinite(media.duration) && media.duration > 0) {
          player.style.setProperty("--played", String(media.currentTime / media.duration))
        }
      }
      media.onended = () => {
        if (audio === media) reset()
      }
      media.onerror = () => {
        if (audio !== media) return
        reset()
        if (speech) {
          dispose = deviceSpeech()
          status.textContent = "Stream unavailable. Tap Listen for on-screen reading."
        } else {
          status.textContent = "Couldn’t load audio. Tap Listen to retry."
        }
      }
      media.src = `/listen/${track}/index.m3u8`
      media.defaultPlaybackRate = media.playbackRate = Number(speed.value)
      return media
    }

    toggle.onclick = () => {
      status.textContent = ""
      const media = audio ?? start()
      if (!media.paused) return media.pause()
      update(true, true, media.readyState < 3)
      media.play().catch((error) => {
        if (audio !== media || error.name === "AbortError" || media.error) return
        update(true, false)
        status.textContent = "Tap Resume to play."
      })
    }
    speed.onchange = () => {
      if (audio) audio.defaultPlaybackRate = audio.playbackRate = Number(speed.value)
    }
    return reset
  }

  function deviceSpeech() {
    const synth = window.speechSynthesis
    const language = player.dataset.language!
    // The first call starts loading the voice list in WebKit.
    let voice = localVoice(language)
    let current: SpeechSynthesisUtterance | undefined
    let text = ""
    let cursor = 0

    function refresh() {
      update(!!text, !!current)
      player.style.setProperty("--played", String(text ? cursor / text.length : 0))
    }

    function cancel() {
      if (!current) return
      // A cancelled utterance can still deliver end/error after a new one starts.
      current = undefined
      synth.cancel()
    }

    function reset() {
      cancel()
      text = ""
      cursor = 0
      refresh()
    }

    function speak() {
      const start = cursor
      const utterance = new SpeechSynthesisUtterance(passage(text, start))
      current = utterance
      utterance.lang = language
      utterance.rate = Number(speed.value)
      voice ??= localVoice(language)
      if (voice) utterance.voice = voice

      utterance.onboundary = (event) => {
        if (current !== utterance || event.name !== "word") return
        cursor = start + event.charIndex
        player.style.setProperty("--played", String(cursor / text.length))
      }
      utterance.onend = () => {
        if (current !== utterance) return
        current = undefined
        cursor = start + utterance.text.length
        if (cursor < text.length) speak()
        else reset()
      }
      utterance.onerror = () => {
        if (current !== utterance) return
        reset()
        status.textContent = "Couldn’t play this note. Check your device’s voices."
      }
      refresh()
      synth.speak(utterance)
    }

    // Start directly in the tap handler for iOS. Cancelling at a word boundary
    // also works on mobile engines that cannot resume a paused utterance.
    toggle.onclick = () => {
      status.textContent = ""
      if (current) {
        cancel()
        refresh()
      } else {
        text ||= noteText(article, title)
        speak()
      }
    }
    speed.onchange = () => {
      if (!current) return
      cancel()
      speak()
    }
    return reset
  }

  let dispose = native ? stream() : deviceSpeech()
  stop.onclick = () => {
    dispose()
    status.textContent = ""
    toggle.focus({ preventScroll: true })
  }
  window.addCleanup(() => {
    resize.disconnect()
    dispose()
    player.remove()
  })
}

document.addEventListener("nav", () => {
  const player = document.querySelector<HTMLElement>("main .note-listen")
  const article = document.querySelector<HTMLElement>("main article")
  if (player && article) mountListen(player, article)
})
