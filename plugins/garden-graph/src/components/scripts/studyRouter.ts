import type { GraphData, GraphNodeData } from "./graphData";

export interface StudyPath {
  id: string;
  title: string;
  group: string;
  outcome: string;
  steps: { slug: string; action?: string; task?: string }[];
  subject?: boolean;
  project: string;
}

export class StudyNetwork {
  readonly pages: Map<string, GraphNodeData>;
  private readonly edges = new Map<string, Map<string, number>>();

  constructor(graph: Pick<GraphData, "nodes" | "links">) {
    this.pages = new Map(
      graph.nodes.filter((n) => !n.id.startsWith("tags/")).map((n) => [n.id, n]),
    );
    for (const slug of this.pages.keys()) this.edges.set(slug, new Map());
    for (const { source, target } of graph.links) {
      if (source === target || !this.pages.has(source) || !this.pages.has(target)) continue;
      this.edges.get(source)!.set(target, 10);
      // A backlink is a real connection, but prefer links in the direction of reading.
      const reverse = this.edges.get(target)!;
      if (!reverse.has(source)) reverse.set(source, 12);
    }
  }

  // The ordered syllabus and its walk through the graph are different things.
  // Only the assigned readings count toward progress.
  walk(path: StudyPath) {
    const slugs: string[] = [];
    const positions: number[] = [];
    for (const { slug } of path.steps) {
      if (!this.pages.has(slug)) return null;
      const previous = slugs.at(-1);
      if (previous && !this.edges.get(previous)?.has(slug)) {
        if (!path.subject) return null;
        const segment = this.bridge(previous, slug);
        if (!segment) return null;
        slugs.push(...segment.slice(1, -1));
      }
      positions.push(slugs.length);
      slugs.push(slug);
    }
    return { slugs, positions };
  }

  supports(path: StudyPath) {
    return (
      path.steps.length > 0 &&
      path.steps.every(
        ({ slug }, i, steps) =>
          this.pages.has(slug) &&
          (path.subject || i === 0 || this.edges.get(steps[i - 1]!.slug)?.has(slug)),
      )
    );
  }

  // Connect adjacent readings through real links. Prefer forward links and avoid
  // generic map shortcuts when a topical route is available.
  private bridge(start: string, finish: string): string[] | null {
    const pending = new Map([[start, 0]]);
    const costs = new Map(pending);
    const parent = new Map<string, string>();
    while (pending.size) {
      let current = "";
      let cost = Infinity;
      for (const [id, candidate] of pending) {
        if (candidate < cost) {
          current = id;
          cost = candidate;
        }
      }
      if (current === finish) {
        const result = [finish];
        while (current !== start) {
          current = parent.get(current)!;
          result.push(current);
        }
        return result.reverse();
      }
      pending.delete(current);
      for (const [next, weight] of this.edges.get(current)!) {
        const map = next !== finish && this.pages.get(next)!.tags.includes("map");
        const distance = cost + weight + (map ? 40 : 0);
        if (distance >= (costs.get(next) ?? Infinity)) continue;
        parent.set(next, current);
        costs.set(next, distance);
        pending.set(next, distance);
      }
    }
    return null;
  }
}
