# Working in this garden

The vault is `content/`. A push to `main` publishes it at garden.frclba.com. The garden has one goal: learn and explore ideas by walking from one to the next.

## SOP: read the graph in layers

Never open the folders and read. Hundreds of notes will drown you, and folder names say nothing about meaning. Go down one layer at a time, and stop at the first layer that answers the question.

1. **The whole.** `node scripts/garden.mjs map` prints each area, its groups, its central notes and its bridges to other areas. Say in one line per area what it is about before you go on.
2. **One area.** `node scripts/garden.mjs area mind` lists its notes, each with its claim. Add a group (`area tech security`) when the list is long.
3. **One note.** `node scripts/garden.mjs note "Spiral Dynamics"` prints its claim, headings and links in both directions. Open the file only if you will quote or edit it.
4. **The space between.** `path <from> <to>` shows how two ideas connect. `near <name>` shows notes that share neighbours but have no link yet: that is where new connections come from.
5. **The holes.** `gaps` lists dead ends, lonely notes, notes with no bridge, and broken links.

Limits that keep the picture clear: three areas at most in one pass, seven notes open at a time, and one written line about each before you open the next. `find <words>` jumps straight to a topic.

## SOP: change something

1. Run `map` and `gaps`. Save the numbers.
2. Search before you write (`find`, `near`). Extend the note that exists. Never add a second note, hub or category for the same idea.
3. Write the note in the owner's pattern (below).
4. Connect it: two links to notes in the same area, one to another area, and a link back from at least one of them.
5. Run `gaps` again. No new dead end, no broken link.
6. Build: `npx quartz build && node scripts/slim-content-index.mjs`.

## The owner's pattern

- The notes the owner made by hand are the standard. See them with `git show f388b40f:"content/<path>"`. Their words, lists and sources stay when a note grows.
- First line: links up to the parent. Second: a bold claim or a hard definition. No opening scene, no question.
- Then named parts, real people, numbers and cases, exact steps or scripts, and what makes it fail.
- Links are plain nouns, and they jump fields: OODA ↔ Situational Awareness, Emergence ↔ Spiral Dynamics.
- When a sentence names an idea that has a note, link those exact words in the sentence, once per note. `Related:` at the end is for the rest.
- Software notes must hold for how software is built now. Drop process ritual; keep the engineering under it.
- Teach each tradition from the inside, at full strength. No lectures, no disclaimers, no "treat this as bias".
- Strong titles. Never replace the owner's title with a soft one.
- No text about the site itself: no dates, hints, legends or reading instructions.
- True facts only. Never invent a quote, a number, or anything about the owner.

## Structure

- `area/*` tag: one per note, its topic. `context/*` tag: its group inside the area. Folders are old and carry no meaning.
- A book goes in the area it teaches. Learning is what the whole garden is for, so it is a group inside Mind, never an area.
- `content/Maps/` holds one map per area. `content/index.md` is the home page and `content/Get Radicalized/index.md` is the owner's own way in.
- Headings start at `##`. The page prints the title.
