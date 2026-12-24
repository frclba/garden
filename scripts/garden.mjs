// Reads the garden in layers, so you can hold the whole graph in your head:
// the areas first, then one area, then one group, then one note.
//
//   node scripts/garden.mjs map                 areas, their groups, the bridges between areas
//   node scripts/garden.mjs area <area> [group] the notes of an area, each with its claim
//   node scripts/garden.mjs note <name>         one note: claim, sections, links out and in
//   node scripts/garden.mjs path <from> <to>    the shortest walk between two notes
//   node scripts/garden.mjs near <name>         notes that share its neighbours but have no link yet
//   node scripts/garden.mjs find <words>        notes that hold all the words
//   node scripts/garden.mjs gaps                dead ends, lonely notes, broken links, crowded notes
import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../content")
const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith(".md")).sort()
const base = (file) => path.basename(file, ".md")
const key = (text) => text.trim().toLowerCase()

const notes = []
for (const file of files) {
  const raw = (await readFile(path.join(root, file), "utf8")).replace(/\r/g, "")
  const front = /^---\n([\s\S]*?)\n---\n/.exec(raw)?.[1] ?? ""
  if (/^unlisted: true/m.test(front)) continue
  const body = raw.replace(/^---\n[\s\S]*?\n---\n/, "").trim()
  const tag = (name) => new RegExp(`^\\s*- ${name}/(\\S+)`, "m").exec(front)?.[1]
  const lines = body.split("\n").map((line) => line.trim())
  const upLine = lines[0]?.startsWith("[[") ? lines[0] : ""
  const claim =
    lines.find((l) => l && l !== upLine && !/^(#|>|\||!|---|- |\* |\d+\.|\[\[)/.test(l)) ?? ""
  notes.push({
    file,
    title: /^title: *(.+)$/m.exec(front)?.[1].replace(/^["']|["']$/g, "") || base(file),
    map: /^\s*- map$/m.test(front),
    area: tag("area") ?? "-",
    group: tag("context") ?? "-",
    body,
    upLine,
    claim: claim.replace(/\*\*|\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1"),
    out: new Set(),
    in: new Set(),
    up: new Set(),
    broken: [],
  })
}

const byFile = new Map(notes.map((n) => [key(n.file.replace(/\.md$/, "")), n]))
const byName = new Map()
for (const n of notes) if (!byName.has(key(base(n.file)))) byName.set(key(base(n.file)), n)
const resolve = (target) => {
  const t = key(target.split("#")[0].replace(/\\$/, "").replace(/\.md$/, ""))
  return byFile.get(t) ?? byName.get(t.split("/").pop())
}
const linksOf = (text) =>
  [...text.matchAll(/(?<!!)\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)].map((m) => m[1])
for (const n of notes) {
  for (const link of linksOf(n.body.replace(/```[\s\S]*?```|`[^`\n]*`/g, ""))) {
    const target = resolve(link)
    if (!target) {
      if (!link.startsWith("#") && !/\.(png|jpe?g|gif|svg|pdf)$/i.test(link)) n.broken.push(link)
    } else if (target !== n) {
      n.out.add(target)
      target.in.add(n)
    }
  }
  for (const link of linksOf(n.upLine)) if (resolve(link)) n.up.add(resolve(link))
}

const ideas = notes.filter((n) => !n.map)
const near = (n) => new Set([...n.out, ...n.in].filter((m) => !m.map))
const onward = (n) => [...n.out].filter((m) => !m.map && !n.up.has(m))
const cut = (text, max = 100) => (text.length > max ? text.slice(0, max - 1) + "…" : text)
const count = (list, by) => {
  const totals = new Map()
  for (const item of list) totals.set(by(item), (totals.get(by(item)) ?? 0) + 1)
  return [...totals].sort((a, b) => b[1] - a[1])
}
const say = (...lines) => console.log(lines.join("\n"))
const pick = (name) => {
  const wanted = key(name ?? "")
  const found =
    resolve(name ?? "") ??
    notes.find((n) => key(n.title) === wanted) ??
    notes.find((n) => key(n.title).includes(wanted) || key(n.file).includes(wanted))
  if (!wanted || !found) {
    console.error(`No note matches "${name ?? ""}". Try: node scripts/garden.mjs find <words>`)
    process.exit(1)
  }
  return found
}

const commands = {
  map() {
    say(`${ideas.length} notes, ${notes.length - ideas.length} maps`, "")
    for (const [area, total] of count(ideas, (n) => n.area)) {
      const list = ideas.filter((n) => n.area === area)
      const groups = count(list, (n) => n.group).filter(([g]) => g !== "-")
      const bridges = count(
        list.flatMap((n) => [...near(n)].filter((m) => m.area !== area)),
        (m) => m.area,
      )
      const top = [...list].sort((a, b) => near(b).size - near(a).size).slice(0, 5)
      say(`${area.toUpperCase()} (${total})`)
      if (groups.length) say(`  groups   ${groups.map(([g, c]) => `${g} ${c}`).join(" · ")}`)
      say(`  centre   ${top.map((n) => n.title).join(" · ")}`)
      say(`  bridges  ${bridges.map(([a, c]) => `${a} ${c}`).join(" · ")}`, "")
    }
  },
  area(area, group) {
    const list = ideas.filter((n) => n.area === area && (!group || n.group === group))
    if (!list.length) return say(`No notes in "${area}"${group ? ` / "${group}"` : ""}.`)
    for (const [name] of count(list, (n) => n.group)) {
      say("", `## ${name}`)
      for (const n of list.filter((m) => m.group === name))
        say(`${n.title} [${near(n).size}] ${cut(n.claim)}`)
    }
  },
  note(...name) {
    const n = pick(name.join(" "))
    const show = (list) =>
      [...list].map((m) => (m.area === n.area ? m.title : `${m.title} (${m.area})`)).join(" · ")
    say(`${n.title} — ${n.area}/${n.group}`, `content/${n.file}`, "", n.claim, "")
    say(...n.body.split("\n").filter((l) => /^#{1,3} /.test(l)), "")
    say(`up    ${show(n.up)}`, `out   ${show(onward(n))}`)
    say(`in    ${show([...n.in].filter((m) => !m.map && !n.out.has(m)))}`)
  },
  path(from, to) {
    const [a, b] = [pick(from), pick(to)]
    const back = new Map([[a, null]])
    for (const n of back.keys()) for (const m of near(n)) if (!back.has(m)) back.set(m, n)
    if (!back.has(b)) return say("No walk between them without a map.")
    const steps = []
    for (let n = b; n; n = back.get(n)) steps.unshift(`${n.title} (${n.area})`)
    say(steps.join("\n  → "))
  },
  near(...name) {
    const n = pick(name.join(" "))
    const own = near(n)
    const shared = new Map()
    for (const m of own)
      for (const far of near(m))
        if (far !== n && !own.has(far)) shared.set(far, [...(shared.get(far) ?? []), m])
    // A shared neighbour says more when few notes link to it.
    const score = (list) => list.reduce((sum, m) => sum + 1 / Math.log(2 + near(m).size), 0)
    for (const [far, via] of [...shared].sort((a, b) => score(b[1]) - score(a[1])).slice(0, 12))
      say(
        `${far.title} (${far.area}) via ${via
          .slice(0, 3)
          .map((m) => m.title)
          .join(", ")}`,
      )
  },
  find(...words) {
    const wanted = words.map(key)
    const hits = notes
      .filter((n) => wanted.every((w) => key(n.title + " " + n.body).includes(w)))
      .sort(
        (a, b) =>
          wanted.filter((w) => key(b.title).includes(w)).length -
            wanted.filter((w) => key(a.title).includes(w)).length || near(b).size - near(a).size,
      )
    say(
      `${hits.length} notes`,
      ...hits.slice(0, 20).map((n) => `${n.title} (${n.area}) ${cut(n.claim, 80)}`),
    )
  },
  gaps() {
    const list = (title, items, line) =>
      say(`${title}: ${items.length}`, ...items.slice(0, 25).map((n) => `  ${line(n)}`), "")
    list(
      "Dead ends (no link onward)",
      ideas.filter((n) => !onward(n).length),
      (n) => n.file,
    )
    list(
      "Lonely (fewer than 3 neighbours)",
      ideas.filter((n) => near(n).size < 3),
      (n) => n.file,
    )
    list(
      "No bridge to another area",
      ideas.filter((n) => ![...near(n)].some((m) => m.area !== n.area)),
      (n) => n.file,
    )
    list(
      "Broken links",
      notes.filter((n) => n.broken.length),
      (n) => `${n.file}: ${n.broken.join(", ")}`,
    )
    list(
      "Crowded (more than 40 neighbours)",
      ideas.filter((n) => near(n).size > 40),
      (n) => `${n.title} ${near(n).size}`,
    )
    list(
      "No area",
      ideas.filter((n) => n.area === "-"),
      (n) => n.file,
    )
  },
}

const [command = "map", ...args] = process.argv.slice(2)
if (!Object.hasOwn(commands, command)) {
  console.error(`Unknown command "${command}". Use: ${Object.keys(commands).join(", ")}`)
  process.exit(1)
}
commands[command](...args)
