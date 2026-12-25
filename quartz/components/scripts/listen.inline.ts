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
  const synth = window.speechSynthesis
  const language = player.dataset.language!
  // The first call starts loading the voice list in WebKit.
  let voice = localVoice(language)
  let current: SpeechSynthesisUtterance | undefined
  let text = ""
  let cursor = 0

  function update() {
    player.toggleAttribute("data-active", !!text)
    player.toggleAttribute("data-playing", !!current)
    label.textContent = current ? "Pause" : text ? "Resume" : "Listen"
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
    update()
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
    update()
    synth.speak(utterance)
  }

  // Start directly in the tap handler for iOS. Cancelling at a word boundary
  // also works on mobile engines that cannot resume a paused utterance.
  toggle.onclick = () => {
    status.textContent = ""
    if (current) {
      cancel()
      update()
    } else {
      text ||= noteText(article, document.querySelector("main .article-title")?.textContent ?? "")
      speak()
    }
  }
  speed.onchange = () => {
    if (!current) return
    cancel()
    speak()
  }
  stop.onclick = () => {
    reset()
    toggle.focus({ preventScroll: true })
  }
  window.addEventListener("pagehide", reset)
  window.addCleanup(() => {
    window.removeEventListener("pagehide", reset)
    resize.disconnect()
    reset()
    player.remove()
  })
}

document.addEventListener("nav", () => {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return
  const player = document.querySelector<HTMLElement>("main .note-listen")
  const article = document.querySelector<HTMLElement>("main article")
  if (player && article) mountListen(player, article)
})
