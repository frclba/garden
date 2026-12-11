// Area islands (the `clusterTags`, `hubTag` and `clusterStrength` options). A page is in the
// cluster of the first cluster tag it has, or a tag nested under it, in `clusterTags` order (as
// colour groups match). Each cluster gets an anchor, evenly on a circle around the centre, and
// the layout pulls every page of a cluster towards its anchor, so each area forms an island.
// Hubs (pages with the hub tag, e.g. the area maps) are pulled hard to the middle of their
// island; the home page sits in the middle of the graph.

import { findColorGroup, normalizeTag, tagMatches, type ColorGroup } from "./colorGroups";

/** The hub tag when the option is not set. */
export const DEFAULT_HUB_TAG = "map";

/** The `hubTag` option, normalised: `map` when it is not a string, `""` (no hubs) when empty. */
export function readHubTag(raw: unknown): string {
  return typeof raw === "string" ? normalizeTag(raw) : DEFAULT_HUB_TAG;
}

/**
 * The cluster tags: the `clusterTags` option when it is a list, else the colour groups' tags
 * without the hub tag (and tags nested under it). Normalised, in order, without empty tags or
 * duplicates.
 */
export function readClusterTags(
  raw: unknown,
  colorGroups: readonly Pick<ColorGroup, "tag">[],
  hubTag: string,
): string[] {
  const source = Array.isArray(raw)
    ? raw.filter((tag): tag is string => typeof tag === "string")
    : colorGroups
        .map((group) => group.tag)
        .filter((tag) => hubTag === "" || !tagMatches(normalizeTag(tag), hubTag));
  const tags: string[] = [];
  for (const tag of source) {
    const normalized = normalizeTag(tag);
    if (normalized !== "" && !tags.includes(normalized)) tags.push(normalized);
  }
  return tags;
}

/** Whether a page's tags include the hub tag (or a tag nested under it). */
export function isHub(tags: readonly string[] | undefined, hubTag: string): boolean {
  return hubTag !== "" && findColorGroup(tags, [{ tag: hubTag }]) === 0;
}

/** A tag node of the graph (`tags/…`), or a tag page of the content index. */
export const isTagNode = (id: string) => id.startsWith("tags/");

/** A folder page's simple slug ends with `/`. The home page (`/`) is not a folder page. */
export const isFolderPage = (id: string) => id.endsWith("/") && id !== "/";

/** The folders a page is in, outermost first: `a/b/c` and `a/b/` are both in `a/`. */
export function parentFolders(slug: string): string[] {
  const parts = slug.replace(/\/$/, "").split("/");
  const folders: string[] = [];
  for (let i = 1; i < parts.length; i++) folders.push(parts.slice(0, i).join("/") + "/");
  return folders;
}

/** A node's colour group and cluster: indices into the colour groups and the cluster tags. */
export interface NodeGroups {
  /** -1: in no colour group. */
  colorGroup: number;
  /** -1: in no cluster. */
  cluster: number;
}

type Votes = Map<string, Map<number, number>>;

function vote(votes: Votes, folder: string, index: number) {
  if (index === -1) return;
  let counts = votes.get(folder);
  if (!counts) votes.set(folder, (counts = new Map()));
  counts.set(index, (counts.get(index) || 0) + 1);
}

/** The index with the most votes; -1 when there are none, or when two indices tie for the most. */
export function mostCommon(counts: ReadonlyMap<number, number> | undefined): number {
  let best = -1;
  let bestCount = 0;
  let tie = false;
  counts?.forEach((count, index) => {
    if (count > bestCount) {
      best = index;
      bestCount = count;
      tie = false;
    } else if (count === bestCount) {
      tie = true;
    }
  });
  return tie ? -1 : best;
}

/**
 * The colour group and cluster of each node in `ids`, by id.
 *
 * - A page's come from its tags (first match in list order, a tag also matches nested tags).
 * - A folder page without tags takes the most common colour group, and the most common cluster,
 *   of the pages with tags in its folder and its subfolders (all of `pages`, not only the ones
 *   drawn). None when no page there has one, or when two tie.
 * - A tag node (`tags/…`) is in the cluster of its tag, and in no colour group: it keeps the
 *   tag colour.
 */
export function nodeGroups(
  ids: Iterable<string>,
  pages: ReadonlyMap<string, { tags?: string[] }>,
  colorGroups: readonly Pick<ColorGroup, "tag">[],
  clusterTags: readonly string[],
): Map<string, NodeGroups> {
  const clusterGroups = clusterTags.map((tag) => ({ tag }));
  const own = (tags: readonly string[] | undefined): NodeGroups => ({
    colorGroup: findColorGroup(tags, colorGroups),
    cluster: findColorGroup(tags, clusterGroups),
  });

  // Votes of the pages with tags for the folders they are in, counted when first needed.
  let colorVotes: Votes | null = null;
  let clusterVotes: Votes | null = null;
  const countVotes = () => {
    colorVotes = new Map();
    clusterVotes = new Map();
    pages.forEach((page, slug) => {
      if (!page.tags || page.tags.length === 0 || isTagNode(slug)) return;
      const groups = own(page.tags);
      for (const folder of parentFolders(slug)) {
        vote(colorVotes!, folder, groups.colorGroup);
        vote(clusterVotes!, folder, groups.cluster);
      }
    });
  };

  const result = new Map<string, NodeGroups>();
  for (const id of ids) {
    if (isTagNode(id)) {
      result.set(id, { colorGroup: -1, cluster: own([id.slice("tags/".length)]).cluster });
      continue;
    }
    const tags = pages.get(id)?.tags;
    if (isFolderPage(id) && (!tags || tags.length === 0)) {
      if (!colorVotes) countVotes();
      result.set(id, {
        colorGroup: mostCommon(colorVotes!.get(id)),
        cluster: mostCommon(clusterVotes!.get(id)),
      });
      continue;
    }
    result.set(id, own(tags));
  }
  return result;
}

export interface Point {
  x: number;
  y: number;
}

/** `count` anchors evenly on a circle of `radius` around (0, 0): the first at the top, then clockwise. */
export function clusterAnchors(count: number, radius: number): Point[] {
  const anchors: Point[] = [];
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (2 * Math.PI * i) / count;
    anchors.push({ x: radius * Math.cos(angle), y: radius * Math.sin(angle) });
  }
  return anchors;
}

/**
 * The radius of the anchor circle that keeps `gap` between neighbouring islands of the given
 * radii (in anchor order), and between each island and the one in the centre.
 */
export function anchorRadius(islandRadii: readonly number[], centerRadius: number, gap: number) {
  const count = islandRadii.length;
  if (count === 0) return 0;
  let radius = 0;
  for (let i = 0; i < count; i++) {
    const own = islandRadii[i]!;
    radius = Math.max(radius, own + centerRadius + gap);
    if (count > 1) {
      const next = islandRadii[(i + 1) % count]!;
      radius = Math.max(radius, (own + next + gap) / (2 * Math.sin(Math.PI / count)));
    }
  }
  return radius;
}

/** Where the layout pulls a node, and how hard (a d3 forceX / forceY strength). */
export interface PullTarget extends Point {
  strength: number;
}

/** What decides a node's pull. */
export interface ClusterNode {
  /** Index into the cluster tags, or -1. */
  cluster: number;
  /** A page with the hub tag. */
  hub: boolean;
  /** The node that sits in the middle of the graph (the home page). */
  center: boolean;
}

export interface ClusterLayoutOptions {
  /** Pull of a page to its cluster's anchor (`clusterStrength`). */
  strength: number;
  /** Repulsion between nodes (`repelForce`): islands grow with it. */
  repelForce: number;
  /** Length of a link (`linkDistance`). */
  linkDistance: number;
}

export interface ClusterLayout {
  /** One pull per node, in the order of the nodes given. */
  targets: PullTarget[];
  /** The anchors of the clusters that have nodes, in cluster tag order. */
  anchors: Point[];
  /** About how far from (0, 0) the islands reach, to fit the graph in its view. */
  extent: number;
  /**
   * How far the repulsion between nodes reaches. Unlimited, the whole graph pushes every
   * island outwards, off its anchor, and away from its hub.
   */
  chargeRange: number;
}

/** Hubs and the centre node are pulled this hard (the strongest pull d3 recommends is 1). */
export const HUB_STRENGTH = 1;
/** Nodes in no cluster are pulled to the centre this much more weakly than pages to their anchor. */
export const LOOSE_SHARE = 0.25;
/** Space between two islands, in radii of the largest island. */
const GAP_SHARE = 0.15;
/** Reach of the repulsion between nodes, in radii of the largest island. */
const CHARGE_RANGE_SHARE = 1.5;
/**
 * A link between two clusters pulls this much more weakly than d3's default, so the links
 * between areas don't drag the islands into each other.
 */
export const CROSS_LINK_SHARE = 0.25;

/** Whether a link joins two different clusters (a node in no cluster joins none). */
export function crossCluster(a: number, b: number): boolean {
  return a >= 0 && b >= 0 && a !== b;
}

/** Whether a link is inside one cluster. */
export function sameCluster(a: number, b: number): boolean {
  return a >= 0 && a === b;
}

/**
 * The pull of a link: d3's default (`1 / ` the link count of its less linked end), weaker
 * between two clusters.
 */
export function linkStrength(sourceLinks: number, targetLinks: number, cross: boolean): number {
  const base = 1 / Math.max(1, Math.min(sourceLinks, targetLinks));
  return cross ? base * CROSS_LINK_SHARE : base;
}

/**
 * About the radius of an island of `count` nodes (nine in ten of its nodes are nearer to its
 * middle). Its nodes repel each other and are pulled to its anchor, which balance at a radius
 * that grows with the square root of the number of nodes, plus about a link for the hub's
 * spokes. The factors were measured on laid-out graphs.
 */
export function islandRadius(count: number, options: ClusterLayoutOptions): number {
  if (count === 0) return 0;
  const repel = 100 * Math.max(options.repelForce, 0.01);
  return options.linkDistance + 0.7 * Math.sqrt((repel * count) / options.strength);
}

/**
 * The pull of every node: the centre node to (0, 0), hard; a page in a cluster (a hub too) to
 * its cluster's anchor with `strength`; a node in no cluster gently to (0, 0). Only clusters
 * with nodes get an anchor, so the islands go evenly round the circle. `null` when no node is in
 * a cluster or `strength` is not above 0: the layout is left as it was. (`hubForce` pulls the
 * hubs to the middle of their islands.)
 */
export function clusterLayout(
  nodes: readonly ClusterNode[],
  options: ClusterLayoutOptions,
): ClusterLayout | null {
  const { strength } = options;
  if (!(strength > 0)) return null;
  const sizes = new Map<number, number>();
  let loose = 0;
  for (const node of nodes) {
    if (node.cluster >= 0 && !node.center) {
      sizes.set(node.cluster, (sizes.get(node.cluster) || 0) + 1);
    } else {
      loose++;
    }
  }
  if (sizes.size === 0) return null;

  const order = [...sizes.keys()].sort((a, b) => a - b);
  const slot = new Map(order.map((cluster, i) => [cluster, i]));
  const radii = order.map((cluster) => islandRadius(sizes.get(cluster)!, options));
  const centerRadius = islandRadius(loose, options);
  const largest = Math.max(...radii);
  const radius = anchorRadius(radii, centerRadius, GAP_SHARE * largest);
  const anchors = clusterAnchors(order.length, radius);

  const targets = nodes.map((node): PullTarget => {
    if (node.center) return { x: 0, y: 0, strength: HUB_STRENGTH };
    const anchor = node.cluster >= 0 ? anchors[slot.get(node.cluster)!]! : null;
    if (!anchor) return { x: 0, y: 0, strength: strength * LOOSE_SHARE };
    return { x: anchor.x, y: anchor.y, strength };
  });
  return {
    targets,
    anchors,
    extent: Math.max(radius + largest, centerRadius),
    chargeRange: CHARGE_RANGE_SHARE * largest,
  };
}

/** A node of the simulation, as the hub force sees it. */
export interface SimulationNode extends ClusterNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/**
 * A d3 force that pulls each hub, hard, to the middle of its island: the mean position of the
 * other pages of its cluster. Links between areas drag an island a little off its anchor; the
 * hub follows the island, so a map sits among its pages. A hub alone in its cluster is left to
 * its anchor.
 */
export function hubForce(strength = HUB_STRENGTH) {
  let nodes: readonly SimulationNode[] = [];
  let sumX: number[] = [];
  let sumY: number[] = [];
  let count: number[] = [];
  function force(alpha: number) {
    sumX.fill(0);
    sumY.fill(0);
    count.fill(0);
    for (const node of nodes) {
      if (node.cluster < 0 || node.hub || node.center) continue;
      sumX[node.cluster]! += node.x;
      sumY[node.cluster]! += node.y;
      count[node.cluster]!++;
    }
    for (const node of nodes) {
      if (!node.hub || node.center || node.cluster < 0) continue;
      const n = count[node.cluster]!;
      if (n === 0) continue;
      node.vx += (sumX[node.cluster]! / n - node.x) * strength * alpha;
      node.vy += (sumY[node.cluster]! / n - node.y) * strength * alpha;
    }
  }
  force.initialize = (all: readonly SimulationNode[]) => {
    nodes = all;
    const clusters = Math.max(0, ...all.map((node) => node.cluster + 1));
    sumX = new Array<number>(clusters).fill(0);
    sumY = new Array<number>(clusters).fill(0);
    count = new Array<number>(clusters).fill(0);
  };
  return force;
}
