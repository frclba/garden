# garden-graph

The graph of the garden: a globe you can turn, zoom and walk through. It draws on a plain canvas and loads no library.

This started as a fork of [`@quartz-community/graph`](https://github.com/quartz-community/graph) 1.0.11 (commit `cc986a6`). The package is renamed to `garden-graph` so it does not clash with `@quartz-community/graph`, which Quartz keeps installed.

## The globe

Home is in the middle. Each area (`clusterTags`) is one land on the globe, with its map (`hubTag`) in the middle of the land. Inside a land, notes with the same `context/…` tag sit together, and notes that link to each other sit close. Areas with many links between them are neighbours. A map without an area of its own is on the pole.

There are three levels:

1. **All.** Drag to turn the globe. Tap a land to go to that area.
2. **Area.** The same globe, close to one land, with the names of its notes. Tap a note, or tap another land.
3. **Note.** The note with every note it links to round it. Tap one to walk to it. The card opens the page.

From afar only the short links on the near side are drawn, and what is dimmed has no lines. The others come in as you zoom in, and an area under the finger shows its links to other areas.

Pinch in and out moves between the levels too. The arrow goes one step back. Keys: arrows turn, `+` and `-` zoom, `Enter` picks the middle, `Backspace` goes out.

The small graph beside a page shows that note and its links. A tap there opens the page. `Ctrl/Cmd + G` or the button in the corner opens the big graph; `Escape` closes it.

At rest nothing runs: a frame is drawn only while something moves. With `prefers-reduced-motion` there are no flights and the globe does not turn by itself.

## Options

```yaml title="quartz.config.yaml"
plugins:
  - source: ./plugins/garden-graph
    enabled: true
    options:
      localGraph: { depth: 1, showTags: false }
      globalGraph: { showTags: false }
      hubTag: map
      clusterTags: [area/agency, area/mind, area/tech]
      colorGroups:
        - { tag: map, color: "var(--dark)" }
        - { tag: area/agency, color: "#FA5252" }
    layout: { position: right, priority: 10 }
```

- `localGraph` and `globalGraph` each take `depth` (links away from the page; `-1` is the whole garden, as a globe), `showTags` (tags as dots), `removeTags`, and `touchScroll` (one finger up or down scrolls the page, and so does the wheel when the graph has nothing left to zoom out; on for the local graph).
- `clusterTags` are the tags of the areas. Without it, they are the `colorGroups` tags without `hubTag`.
- `hubTag` is the tag of the area maps (default `map`; `""` for none).
- A local graph with `depth: -1` and `layout.condition: is-index` makes the home page open on the globe.
- A folder page without tags takes the most common area and colour of the pages in its folder.

> [!info]
> The graph reads `/static/contentIndex.json`, which is built into Quartz and on by default. Don't turn it off (`configuration.contentIndex: false`).

`dist/` is committed: Quartz uses a plugin's pre-built `dist/` as is. After a change in `src/`, run `npm install && npm run build` here and commit `dist/` again.

## Colour groups

```yaml title="quartz.config.yaml"
plugins:
  - source: ./plugins/garden-graph
    enabled: true
    options:
      colorGroups:
        - { tag: map, color: "var(--dark)" }
        - { tag: area/agency, color: "#FA5252" }
        - { tag: area, color: "#868E96" }
    layout:
      position: right
      priority: 10
```

- `colorGroups` is an ordered list of `{ tag, color }`. It applies to the local and the global graph.
- A page node gets the colour of the **first** group whose tag the page has, or a tag nested under it: `area` matches `area/agency` (like Obsidian's `tag:#area`). A leading `#` is ignored, and tags are compared like Quartz compares them (slugified, case-insensitive).
- `color` is any CSS colour, or `var(--name)`. A `var()` is read from the computed style of the graph element each time the graph is drawn, and the graph is drawn again when the theme switches between light and dark, so `var(--dark)` follows the theme. Reading it at the graph (not at `:root`) also picks up variables a theme sets on `body`, as `@quartz-themes/core` does. A colour the browser can't resolve leaves its group out (with a console warning).
- The home page has the accent colour (`--secondary`). A page in no group is gray (`--gray`).
- Entries without a string `tag` and `color` are ignored.

## Study paths

Open **Study paths** on the home graph or the expanded map.

1. Choose **Practice** for a problem you can work on now. Each step names an action and links to a background note. You can do the exercise directly from the outline.
2. Choose **Subjects** to browse chapters or find a note by title. Each note belongs to one chapter. A chapter can include a series of exercises or a reading list with one assignment.
3. Use **Show on graph** to see how the readings connect. The ring marks the current step. Progress stays in the current browser. A copied study URL opens the same step without sharing completion history.

Give each practice path one observable outcome. Carry the same example through its steps. End with a way to check whether it worked and what to change if it failed.

Maintain skill paths in `src/components/scripts/courses.ts` and subject chapters in `src/components/scripts/subjects.ts`. Use the simple slugs from the graph. Every pair of consecutive skill steps must share a link in either direction. After a site build, run `npm run check` in the plugin directory. The coverage test reads the built content index, checks that every non-map note appears once in the subject chapters and verifies each route against actual links. Without a built index, only that integration test skips.

## Development

This is a fork of the first-party Quartz community plugin `@quartz-community/graph`. To see what it changes: `git diff v1.0.11` in a clone of the upstream repository with these files.

To build locally (then commit `dist/`):

```bash
npm install
npm run check
npm run build
```

## Documentation

See the [plugin page](https://quartz.jzhao.xyz/plugins/Graph) and the [Graph view feature page](https://quartz.jzhao.xyz/features/graph-view) in the Quartz documentation.

## License

MIT
