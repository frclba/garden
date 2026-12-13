import { QuartzComponent } from '@quartz-community/types';

/** One colour group, as written in the `colorGroups` option. */
interface ColorGroup {
    /** A tag, with or without a leading `#`. */
    tag: string;
    /** Any CSS colour, or `var(--name)`. */
    color: string;
}

interface D3Config {
    drag: boolean;
    zoom: boolean;
    depth: number;
    scale: number;
    repelForce: number;
    centerForce: number;
    linkDistance: number;
    fontSize: number;
    opacityScale: number;
    removeTags: string[];
    showTags: boolean;
    focusOnHover?: boolean;
    enableRadial?: boolean;
    /**
     * Pull of each page to its cluster's anchor, 0 to 1: each cluster (`clusterTags`) forms an
     * island. 0 turns the islands off. With islands, the radial layout is off.
     */
    clusterStrength?: number;
    /** Opacity of the links, 0 to 1, times the theme's link colour. */
    edgeOpacity?: number;
    /**
     * Let the page scroll over the graph, for a graph inside the page: touch swipes scroll the
     * page instead of moving the graph (a tap still opens a node), and the mouse wheel zooms only
     * with Ctrl or ⌘ held (a trackpad pinch zooms too). Mouse drags still move the graph.
     */
    touchScroll?: boolean;
}
interface GraphOptions {
    localGraph?: Partial<D3Config>;
    globalGraph?: Partial<D3Config>;
    /**
     * Obsidian-style colour groups for page nodes, in both graphs. A page takes the colour of
     * the first group whose tag it has, or a tag nested under it (`area` matches
     * `area/agency`). The current page and tag nodes keep their own colours.
     */
    colorGroups?: ColorGroup[];
    /**
     * The tags that make the islands, in order round the circle (clockwise from the top). A page
     * is in the island of the first of these tags it has, or a tag nested under it. Default: the
     * `colorGroups` tags without `hubTag`.
     */
    clusterTags?: string[];
    /**
     * Tag of the hub pages (e.g. maps of content): pulled to an inner ring before their islands, and
     * labelled in the global graph at every zoom. `""` for no hubs. Default `map`.
     */
    hubTag?: string;
}
declare const _default: (userOpts?: Partial<GraphOptions>) => QuartzComponent;

export { type ColorGroup, type D3Config, _default as Graph, type GraphOptions };
