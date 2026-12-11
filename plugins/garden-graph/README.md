# garden-graph

The Graph View component for Quartz - visualize your digital garden as an interactive network graph.

This is a fork of [`@quartz-community/graph`](https://github.com/quartz-community/graph) 1.0.11 (commit `cc986a6`) that adds one option, `colorGroups`: Obsidian-style colour groups, so graph nodes are coloured by tag as in Obsidian's graph view. Everything else (the component, its other options and its behaviour) is unchanged. The package is renamed to `garden-graph` so it does not clash with `@quartz-community/graph`, which Quartz keeps installed.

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

Options go under `options`, separately for the local and the global graph (and `colorGroups` for both):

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
  /** Show tags as nodes */
  showTags: boolean;
  /** Dim non-hovered nodes on hover */
  focusOnHover?: boolean;
  /** Enable radial layout */
  enableRadial?: boolean;
}

// Defaults (local / global): drag true, zoom true, depth 1 / -1, scale 1.1 / 0.9,
// repelForce 0.5, centerForce 0.3 / 0.2, linkDistance 30, fontSize 0.6, opacityScale 1,
// removeTags [], showTags true, focusOnHover false / true, enableRadial false / true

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
- Radial layout enabled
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
