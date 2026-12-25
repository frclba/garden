// Only published, indexed notes get audio. Never accept text or a URL from a listener.
import { createHash } from "node:crypto"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { fromHtml } from "hast-util-from-html"
import { toText } from "hast-util-to-text"
import { visit, SKIP } from "unist-util-visit"

const index = JSON.parse(await readFile("public/static/contentIndex.json", "utf8"))
const dir = "public/static/listen"
await mkdir(dir, { recursive: true })
let tracks = 0
for (const [slug, note] of Object.entries(index)) {
  if (!note.content || slug === "index") continue
  const file = `public/${slug}.html`
  const html = await readFile(file, "utf8")
  const player = html.match(
    /class="note-listen" data-language="(en-US|pt-BR)"(?: data-track="[0-9a-f]{64}")?/,
  )
  if (!player) continue

  // Use the full rendered article. The search index truncates long notes.
  const article = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1]
  if (!article) continue
  const tree = fromHtml(article, { fragment: true })
  let first = true
  visit(tree, "element", (node) => {
    const { tagName: tag, properties: props } = node
    if (
      props.hidden ||
      props.ariaHidden === "true" ||
      props.dataFootnoteRef !== undefined ||
      props.className?.some((s) => s === "footnotes" || s === "katex") ||
      ["script", "style", "noscript", "svg", "button", "pre"].includes(tag)
    ) {
      node.children = []
      return SKIP
    }
    if (tag !== "p") return
    const parentLinks =
      first &&
      node.children.some((child) => child.tagName === "a") &&
      node.children.every((child) => child.tagName === "a" || !/[\p{L}\p{N}]/u.test(toText(child)))
    first = false
    if (parentLinks || /^Related:\s/i.test(toText(node))) node.children = []
  })

  const text = toText(tree).trim()
  if (!text) continue
  const body = JSON.stringify({ lang: player[1], text: note.title + "\n" + text })
  const track = createHash("sha256").update(body).digest("hex")
  await writeFile(`${dir}/${track}.json`, body)
  await writeFile(
    file,
    html.replace(
      player[0],
      `class="note-listen" data-language="${player[1]}" data-track="${track}"`,
    ),
  )
  tracks++
}
console.log(`Prepared ${tracks} audio transcripts`)
