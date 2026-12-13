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
- Pages with `hubTag`, or a tag nested under it (e.g. maps of content), are pulled hard to an inner ring, 60% of the way from the centre to their island, so each area's pages spread out beyond its map. In the global graph their labels show at every zoom, bold and a little larger, pointing to the middle of the graph. The home page in the centre is labelled like a page. `hubTag: ""` turns hubs off.
- In the global graph, a page's label shows once it is 7 px tall on screen (fully at 9 px), and only where it covers no other label: hub labels first, then the pages with more links. Elsewhere, page labels fade in on zoom, as before. Hovering a node hides the labels of the pages that are not next to it.
- Hub labels do not cover each other: where two overlap, the hub with more links keeps its label until you zoom in (the hovered node's label always shows). A label at the edge moves into the graph. With islands, or in a graph narrower than 600 px (a phone), a hub label shows the name before " & " ("Agency & Life Design" shows "Agency"); the hovered hub shows its full name.
- A click or a tap on a hub label opens the hub. A tap opens the nearest node up to 20 px from it, so the small dots of the zoomed-out map can be tapped. A press that moves 10 px or more is a drag, and opens nothing.
- The home page stays in the centre (in the local graph: the current page). Pages in no cluster are pulled gently to the centre.
- Links are drawn at `edgeOpacity` (0 to 1) times the theme's link colour. Links that are not inside one island are fainter (40% of that), and links between two islands pull more weakly, so they don't drag the islands together. Hovering a node still draws its links at full strength and dims the rest (`focusOnHover`).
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
