// A graph container's settings (its `data-cfg`) as the graph script reads them.

import { readColorGroups, type ColorGroup } from "./colorGroups";
import { readClusterTags, readHubTag } from "./clusters";

export interface GraphConfig {
  /** How many links away from the page to show; negative for the whole site. */
  depth: number;
  removeTags: string[];
  showTags: boolean;
  /** One finger scrolls the page, until something in the graph is picked. */
  touchScroll: boolean;
  /** Colour groups for page nodes (the top-level `colorGroups` option), tags normalised. */
  colorGroups: ColorGroup[];
  /** Tags that pick a page's area (the top-level `clusterTags` option), normalised. */
  clusterTags: string[];
  /** Tag of the hub pages (the top-level `hubTag` option), normalised; `""` for none. */
  hubTag: string;
}

export function readGraphConfig(raw: Record<string, unknown> | null | undefined): GraphConfig {
  const config = raw ?? {};
  const colorGroups = readColorGroups(config.colorGroups);
  const hubTag = readHubTag(config.hubTag);
  return {
    depth: typeof config.depth === "number" && Number.isFinite(config.depth) ? config.depth : 1,
    removeTags: Array.isArray(config.removeTags) ? (config.removeTags as string[]) : [],
    showTags: config.showTags !== false,
    touchScroll: config.touchScroll === true,
    colorGroups,
    clusterTags: readClusterTags(config.clusterTags, colorGroups, hubTag),
    hubTag,
  };
}
