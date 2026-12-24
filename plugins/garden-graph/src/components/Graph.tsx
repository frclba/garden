import type {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "@quartz-community/types";
import { classNames } from "../util/lang";
import { i18n } from "../i18n";
import style from "./styles/graph.scss";
// @ts-expect-error - inline script imported as string by esbuild loader
import script from "./scripts/graph.inline.ts";
import { readColorGroups, type ColorGroup } from "./scripts/colorGroups";
import { readClusterTags, readHubTag } from "./scripts/clusters";

export type { ColorGroup };

export interface D3Config {
  /** How many links away from the page to show; negative for the whole site. */
  depth: number;
  /** Tag nodes to leave out. */
  removeTags: string[];
  /** Show tags as nodes. */
  showTags: boolean;
  /** One finger scrolls the page, until something in the graph is picked. */
  touchScroll?: boolean;
}

export interface GraphOptions {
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

const defaultOptions: GraphOptions = {
  localGraph: { depth: 1, showTags: true, removeTags: [], touchScroll: true },
  globalGraph: { depth: -1, showTags: true, removeTags: [], touchScroll: false },
};

export default ((userOpts?: Partial<GraphOptions>) => {
  // the same groups, clusters and hubs for both graphs; each graph's data-cfg carries them to
  // the script
  const colorGroups = readColorGroups(userOpts?.colorGroups);
  const hubTag = readHubTag(userOpts?.hubTag);
  const clusterTags = readClusterTags(userOpts?.clusterTags, colorGroups, hubTag);
  const shared = { colorGroups, clusterTags, hubTag };

  const Graph: QuartzComponent = ({ displayClass, cfg }: QuartzComponentProps) => {
    const localGraph = { ...defaultOptions.localGraph, ...userOpts?.localGraph, ...shared };
    const globalGraph = { ...defaultOptions.globalGraph, ...userOpts?.globalGraph, ...shared };

    return (
      <div class={classNames(displayClass, "graph")}>
        <h3>{i18n(cfg.locale ?? "en-US").components.graph.title}</h3>
        <div class="graph-outer">
          <div class="graph-container" data-cfg={JSON.stringify(localGraph)}></div>
          <button class="global-graph-icon" aria-label="Global Graph">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="square"
            >
              <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
            </svg>
          </button>
        </div>
        <div class="global-graph-outer">
          <div class="global-graph-container" data-cfg={JSON.stringify(globalGraph)}></div>
        </div>
      </div>
    );
  };

  Graph.css = style;
  Graph.afterDOMLoaded = script;

  return Graph;
}) satisfies QuartzComponentConstructor;
