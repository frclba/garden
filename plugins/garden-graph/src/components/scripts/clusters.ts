// The areas of the graph (the `clusterTags` and `hubTag` options). A page is in the area of the
// first cluster tag it has, or a tag nested under it, in `clusterTags` order (as colour groups
// match). A hub (a page with the hub tag, e.g. an area's map) is the middle of its area.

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
