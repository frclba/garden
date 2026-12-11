// Keeps static/contentIndex.json small.
//
// Search, the graph and the explorer all download this file on the first visit.
// A few very long notes (mostly book summaries) made it about 16 MB.
// This script cuts the `content` field (the text that search looks in) of long
// notes to their first MAX_CHARS characters. Titles, tags, links and dates stay
// complete, so the graph and the explorer do not change.
//
// Runs after `npx quartz build` (see vercel.json).
// Usage: node scripts/slim-content-index.mjs [path/to/contentIndex.json]
import { readFile, writeFile } from "node:fs/promises"

const MAX_CHARS = 6000
const file = process.argv[2] ?? "public/static/contentIndex.json"

const raw = await readFile(file, "utf8")
const index = JSON.parse(raw)

let trimmed = 0
for (const entry of Object.values(index)) {
  if (typeof entry?.content === "string" && entry.content.length > MAX_CHARS) {
    const cut = entry.content.lastIndexOf(" ", MAX_CHARS)
    entry.content = entry.content.slice(0, cut > 0 ? cut : MAX_CHARS) + " …"
    trimmed++
  }
}

const out = JSON.stringify(index)
await writeFile(file, out)

const mb = (s) => (Buffer.byteLength(s) / 1024 / 1024).toFixed(1) + " MB"
console.log(
  `contentIndex.json: ${mb(raw)} -> ${mb(out)} (${trimmed} long notes cut to ${MAX_CHARS} characters)`,
)
