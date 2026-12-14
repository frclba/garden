# garden-graph

The Graph View component for Quartz - visualize your digital garden as an interactive network graph.

This is a fork of [`@quartz-community/graph`](https://github.com/quartz-community/graph) 1.0.11 (commit `cc986a6`) that adds:

- `colorGroups`: Obsidian-style colour groups, so graph nodes are coloured by tag as in Obsidian's graph view.
- Area islands (`clusterTags`, `hubTag`, `clusterStrength`, `edgeOpacity`): the global graph lays out each area as its own island, labelled by its map, with faint links.

Without `showTags`, it also leaves the content index's tag pages (`tags/…`) out of the graph. Everything else (the component, its other options and its behaviour) is unchanged. The package is renamed to `garden-graph` so it does not clash with `@quartz-community/graph`, which Quartz keeps installed.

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
- The current page keeps the focused colour (`--secondary`) and tag nodes (with `showTags`) keep the tag colour. A page in a group keeps the group colour when visited; other pages keep the default and visited colours. Links and labels are unchanged.
- Entries without a string `tag` and `color` are ignored.

## Area islands

```yaml title="quartz.config.yaml"
plugins:
  - source: ./plugins/garden-graph
    enabled: true
    options:
      globalGraph:
        clusterStrength: 0.5 # the default; 0 turns the islands off
        edgeOpacity: 0.2 # the default
      hubTag: map # the default
      clusterTags: [area/agency, area/mind, area/tech] # default: the colorGroups tags without hubTag
      colorGroups:
        - { tag: map, color: "var(--dark)" }
        - { tag: area/agency, color: "#FA5252" }
        - { tag: area/mind, color: "#7950F2" }
        - { tag: area/tech, color: "#228BE6" }
```

- A page is in the cluster of the **first** `clusterTags` tag it has, or a tag nested under it (matched like `colorGroups`). Without `clusterTags`, the clusters are the `colorGroups` tags without `hubTag`.
- Each cluster with pages gets an anchor, evenly on a circle in `clusterTags` order (the first at the top, then clockwise), and the layout pulls each page to its anchor with `clusterStrength` (0 to 1). The circle grows with the islands, so they don't overlap, and the graph opens zoomed to fit them. Put areas that link to each other next to each other in the list.
- The global graph opens with the home page in the middle. Ringed dots mark area maps (`hubTag`, or any nested tag). Their short names stay visible where space allows. Hover over a map to read its full name. Set `hubTag` to `""` to turn maps off.
- Give related notes the same `context/…` tag inside an area and link its map to one article for each context. The graph groups the notes around those articles and keeps all notes the same size. Zoom in to read more titles as space opens up. It wraps long titles and tries other positions around a dot before hiding a title that would overlap or run off the edge.
- A click or a tap on a hub label opens the hub. A tap opens the nearest node up to 20 px from it, so the small dots of the zoomed-out map can be tapped. A press that moves 10 px or more is a drag, and opens nothing.
- The home page stays in the centre (in the local graph: the current page). Pages in no cluster are pulled gently to the centre.
- The overview follows paths from each area map within each context. It follows outgoing links first and uses backlinks within the area for otherwise disconnected pages. A note linked only across areas appears as a dot. Hover over a dot or hold it in the expanded graph to reveal all its links. The `edgeOpacity` setting controls the default path opacity.
- A folder page (`folder/index`) without tags takes the most common colour group, and the most common cluster, of the tagged pages in its folder and its subfolders. On a tie, or when no page there has one, it has none.
- With islands, the radial layout (`enableRadial`) is not used. `clusterStrength: 0` (the local graph's default) gives the upstream layout.

### Graphs inside the page (`touchScroll`)

A graph inside the page can trap scrolling: a swipe or a wheel turn over it moves the graph, not the page. With `touchScroll: true` (per graph, default `false`):

- On a touch screen, a swipe scrolls the page, and a tap still opens a node. There are no touch pans or pinches; use the expand button for the full graph.
- With a mouse, the wheel scrolls the page and zooms only with Ctrl or ⌘ held (a trackpad pinch zooms too). Dragging still moves the graph and its nodes.

A local graph with `depth: -1` and islands draws the whole site in the page. Shown with `layout.condition: is-index`, it makes the home page open on the full map:

```yaml
- source: ./plugins/garden-graph
  options:
    localGraph:
      { depth: -1, showTags: false, clusterStrength: 0.5, edgeOpacity: 0.2, touchScroll: true }
  layout: { position: beforeBody, priority: 15, condition: is-index }
```

## Features

- 🕸️ **Interactive Network Graph** - Visualize connections between your pages
- 🎨 **Local & Global Views** - See connections to current page or explore the entire graph
- ⚡ **Smooth Animations** - Built with D3 force simulation and PixiJS rendering
- 🏷️ **Tag Support** - Visualize tags as nodes in the graph
- 🖱️ **Interactive Controls** - Drag, zoom, and pan around the graph
- 💾 **Visited Tracking** - Highlights pages you've already visited
- ⌨️ **Keyboard Shortcuts** - Press `Ctrl/Cmd + G` to toggle the global graph

## Installation

Copy this folder (with `dist/`, without `node_modules/` and `.git/`) into the Quartz repository, for example to `plugins/garden-graph`, remove the `@quartz-community/graph` entry and add this one:

```bash
npx quartz plugin remove graph
npx quartz plugin add ./plugins/garden-graph
```

`dist/` is committed: Quartz uses a plugin's pre-built `dist/` as is. After changing `src/`, run `npm install && npm run build` here and commit `dist/` again.

## Usage

Options go under `options`, separately for the local and the global graph (and `colorGroups`, `clusterTags` and `hubTag` for both):

```yaml title="quartz.config.yaml"
plugins:
  - source: ./plugins/garden-graph
    enabled: true
    options:
      localGraph:
        depth: 2
        showTags: false
      globalGraph:
        removeTags: [draft]
    layout:
      position: right
      priority: 10
```

## Configuration Options

```typescript
interface D3Config {
  /** Enable node dragging */
  drag: boolean;
  /** Enable zooming */
  zoom: boolean;
  /** Depth of connections to show (-1 for all) */
  depth: number;
  /** Graph scale factor */
  scale: number;
  /** Force repelling strength */
  repelForce: number;
  /** Center force strength */
  centerForce: number;
  /** Distance between linked nodes */
  linkDistance: number;
  /** Label font size */
  fontSize: number;
  /** Opacity multiplier */
  opacityScale: number;
  /** Tag nodes to leave out of the graph */
  removeTags: string[];
  /** Show tags as nodes (without it, the tag pages are left out too) */
  showTags: boolean;
  /** Dim non-hovered nodes on hover */
  focusOnHover?: boolean;
  /** Enable radial layout (not used with islands) */
  enableRadial?: boolean;
  /** Pull of each page to its cluster's anchor, 0 to 1 (0: no islands) */
  clusterStrength?: number;
  /** Opacity of the links, 0 to 1, times the theme's link colour */
  edgeOpacity?: number;
}

// Defaults (local / global): drag true, zoom true, depth 1 / -1, scale 1.1 / 0.9,
// repelForce 0.5, centerForce 0.3 / 0.2, linkDistance 30, fontSize 0.6, opacityScale 1,
// removeTags [], showTags true, focusOnHover false / true, enableRadial false / true,
// clusterStrength 0 / 0.5, edgeOpacity 1 / 0.2

interface ColorGroup {
  /** A tag, with or without a leading `#`; also matches tags nested under it */
  tag: string;
  /** Any CSS colour, or `var(--name)` */
  color: string;
}

interface GraphOptions {
  localGraph?: Partial<D3Config>; // Local page graph config
  globalGraph?: Partial<D3Config>; // Global graph config
  colorGroups?: ColorGroup[]; // Colour groups for both graphs, first match wins (default [])
  clusterTags?: string[]; // Tags of the islands, in order round the circle (default: colorGroups tags without hubTag)
  hubTag?: string; // Tag of the hub pages, "" for none (default "map")
}
```

## Default Behavior

### Local Graph

By default, the local graph:

- Shows 1 level of connections (direct links only)
- Dragging enabled
- Zoom enabled
- Tags shown as nodes
- 250px height
- Displays on the right side of pages

### Global Graph

By default, the global graph:

- Shows all connections (depth: -1)
- Opens in fullscreen modal when clicking the graph icon
- Keyboard shortcut: `Ctrl/Cmd + G`
- Focus on hover enabled (dims non-connected nodes)
- Area islands, labelled by their hubs, with faint links (when there are cluster tags); else the radial layout
- Click outside or press Escape to close

## How It Works

The Graph component fetches connection data from `/static/contentIndex.json` (generated by Quartz's built-in content index, `configuration.contentIndex`) and renders it using:

- **D3** for physics simulation (force-directed layout)
- **PixiJS** for high-performance WebGL rendering

D3 and PixiJS are loaded from jsDelivr (pinned versions, with integrity checks) when the local graph scrolls into view or the global graph is opened, not on every page load.

> [!info]
> Graph View needs the content index, which is built into Quartz and on by default. Don't turn it off (`configuration.contentIndex: false`) when you use the graph.

## Study paths

Open **Study paths** on the home graph or the expanded map.

1. Choose **Skills** to practice a skill across subjects. Search by note title to jump to a particular step.
2. Choose **Subjects** to read through an area in chapters. Each note belongs to one chapter. The route can pass through other notes on the way. Only the assigned readings and final exercise count toward completion.
3. Choose **Custom route** to connect two notes. Pick titles or tap dots on the graph. A* orders up to four extra stops and can return through a junction. A forward link costs 10, a backlink costs 12, and visiting an unrequested map costs 40 extra.
4. Use **Show on graph** to trace the route. The ring marks the current step. Open the note, try the prompt and mark it done. Progress stays in the current browser. A copied study URL opens the same step without sharing completion history.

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
