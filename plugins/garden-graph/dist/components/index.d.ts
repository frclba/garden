import { QuartzComponent } from '@quartz-community/types';

/** One colour group, as written in the `colorGroups` option. */
interface ColorGroup {
    /** A tag, with or without a leading `#`. */
    tag: string;
    /** Any CSS colour, or `var(--name)`. */
    color: string;
}

interface D3Config {
    /** How many links away from the page to show; negative for the whole site. */
    depth: number;
    /** Tag nodes to leave out. */
    removeTags: string[];
    /** Show tags as nodes. */
    showTags: boolean;
    /** One finger scrolls the page, until something in the graph is picked. */
    touchScroll?: boolean;
}
interface GraphOptions {
    localGraph?: Partial<D3Config>;
    globalGraph?: Partial<D3Config>;
    /**
     * Obsidian-style colour groups for page nodes, in both graphs. A page takes the colour of
     * the first group whose tag it has, or a tag nested under it (`area` matches
     * `area/agency`).
     */
    colorGroups?: ColorGroup[];
    /**
     * The tags of the areas, in order round the ring. A page is in the area of the first of these
     * tags it has, or a tag nested under it. Default: the `colorGroups` tags without `hubTag`.
     */
    clusterTags?: string[];
    /** Tag of the hub pages (e.g. maps of content), the middle of each area. Default `map`. */
    hubTag?: string;
}
declare const _default: (userOpts?: Partial<GraphOptions>) => QuartzComponent;

export { type ColorGroup, type D3Config, _default as Graph, type GraphOptions };
