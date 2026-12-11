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
}
declare const _default: (userOpts?: Partial<GraphOptions>) => QuartzComponent;

export { type ColorGroup, type D3Config, _default as Graph, type GraphOptions };
