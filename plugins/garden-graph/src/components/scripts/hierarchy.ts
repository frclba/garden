import { sameCluster, type ClusterNode, type PullTarget } from "./clusters";

interface Page extends ClusterNode {
  id: string;
  tags?: string[];
}

export function contextOf(page: Page) {
  return page.tags?.find((tag) => tag.startsWith("context/"));
}

/** A map joins its contexts. A reference to another context stays available on focus. */
function localLink(a: Page, b: Page) {
  return sameCluster(a.cluster, b.cluster) && (a.hub || b.hub || contextOf(a) === contextOf(b));
}

/** Choose existing links within each context. Try forward links before using backlinks. */
export function readingPaths(links: readonly { source: Page; target: Page }[]) {
  const next = new Map<Page, Page[]>();
  const parents = new Map<string, string>();
  for (const { source, target } of links) {
    if (source.center && target.hub && !target.center) parents.set(target.id, source.id);
    if (source.center || target.center || target.hub || !localLink(source, target)) continue;
    if (!next.has(source)) next.set(source, []);
    next.get(source)!.push(target);
  }
  const queue = Array.from(next.keys()).filter((page) => page.hub);
  function extendPaths() {
    // Iterating an array also visits pages appended to its end (breadth first).
    for (const page of queue) {
      for (const child of next.get(page) ?? []) {
        if (parents.has(child.id)) continue;
        parents.set(child.id, page.id);
        queue.push(child);
      }
    }
  }
  extendPaths();
  for (const { source, target } of links) {
    if (source.hub || target.hub || !localLink(source, target)) continue;
    if (!next.has(target)) next.set(target, []);
    next.get(target)!.push(source);
  }
  extendPaths();
  return { parents };
}

/**
 * Split only the areas with explicit context tags. All notes in one context share a
 * target, even when a different subject links to them more often. Keep the maps fixed.
 */
export function contextTargets(
  pages: readonly Page[],
  targets: readonly PullTarget[],
  spacing: number,
) {
  const groups = new Map<number, Set<string>>();
  for (const page of pages) {
    const context = contextOf(page);
    if (!context || page.hub || page.center || page.cluster < 0) continue;
    if (!groups.has(page.cluster)) groups.set(page.cluster, new Set());
    groups.get(page.cluster)!.add(context);
  }
  const offsets = new Map<number, Map<string, { x: number; y: number }>>();
  for (const [area, names] of groups) {
    if (names.size < 2) continue;
    const byName = new Map();
    // Equal spacing keeps small groups visible next to larger ones.
    const radius = spacing / (2 * Math.sin(Math.PI / names.size));
    [...names].sort().forEach((name, i) => {
      const angle = ((2 * i - 1) * Math.PI) / names.size - Math.PI / 2;
      byName.set(name, { x: radius * Math.cos(angle), y: radius * Math.sin(angle) });
    });
    offsets.set(area, byName);
  }
  return targets.map((target, i) => {
    const page = pages[i]!;
    const offset = offsets.get(page.cluster)?.get(contextOf(page) ?? "");
    if (!offset || page.hub || page.center) return target;
    return {
      x: target.x + offset.x,
      y: target.y + offset.y,
      strength: Math.max(0.8, target.strength),
    };
  });
}

/** Only maps and home have a distinct size. A backlink never changes a note's size. */
export function dotRadius(page: ClusterNode, zoom: number) {
  if (page.center) return Math.min(10, 5 + 4 * zoom);
  if (page.hub) return Math.min(8, 3.6 + 3 * zoom);
  return Math.min(3.5, 1.1 + 1.3 * zoom);
}
