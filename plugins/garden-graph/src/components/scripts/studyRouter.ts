import type { GraphData, GraphNodeData } from "./graphData";

export interface StudyPath {
  id: string;
  title: string;
  group: string;
  outcome: string;
  steps: { slug: string; task?: string }[];
  subject?: boolean;
  project: string;
  // For a custom path, the inputs (start, optional stops, finish) travel in the URL.
  stops?: string[];
}

export const maxVia = 4;

interface State {
  slug: string;
  remaining: number;
  cost: number;
  previous?: State;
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
  // Keep the index of every assigned reading, including repeat visits on custom routes.
  walk(path: StudyPath) {
    const slugs: string[] = [];
    const positions: number[] = [];
    for (const { slug } of path.steps) {
      if (!this.pages.has(slug)) return null;
      const previous = slugs.at(-1);
      if (previous && !this.edges.get(previous)?.has(slug)) {
        if (!path.subject) return null;
        const segment = this.route([previous, slug]);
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

  private hops(from: string) {
    const distances = new Map([[from, 0]]);
    for (const [slug, distance] of distances) {
      for (const next of this.edges.get(slug)!.keys()) {
        if (!distances.has(next)) distances.set(next, distance + 1);
      }
    }
    return distances;
  }

  /**
   * A* on (page, unvisited stops). The search chooses the order of the intermediate
   * stops. It can revisit a junction after a detour, but never repeats the same state
   * at a higher cost. At most 16 states per page for the four allowed stops.
   */
  route(stops: readonly string[]): string[] | null {
    if (
      stops.length < 2 ||
      stops.length > maxVia + 2 ||
      new Set(stops).size !== stops.length ||
      stops.some((s) => !this.pages.has(s))
    )
      return null;
    const start = stops[0]!,
      finish = stops[stops.length - 1]!;
    const via = stops.slice(1, -1);
    const distances = this.hops(finish);
    if (stops.some((s) => !distances.has(s))) return null;
    const through = via.map((s) => this.hops(s));
    // Every valid continuation must at least reach each remaining stop and then
    // the finish. Ignoring penalties and taking the maximum gives a lower bound.
    function estimate(slug: string, remaining: number) {
      let hops = distances.get(slug)!;
      via.forEach((v, i) => {
        if (remaining & (1 << i)) hops = Math.max(hops, through[i]!.get(slug)! + distances.get(v)!);
      });
      return hops * 10;
    }
    const best = Array.from({ length: 1 << via.length }, () => new Map<string, number>());
    const frontier = new Map<number, State[]>();
    function enqueue(state: State) {
      const { slug, remaining, cost } = state;
      if ((best[remaining]!.get(slug) ?? Infinity) <= cost) return;
      best[remaining]!.set(slug, cost);
      const priority = cost + estimate(slug, remaining);
      if (!frontier.has(priority)) frontier.set(priority, []);
      frontier.get(priority)!.push(state);
    }
    enqueue({ slug: start, remaining: best.length - 1, cost: 0 });
    while (frontier.size) {
      const priority = Math.min(...frontier.keys());
      const bucket = frontier.get(priority)!;
      const current = bucket.pop()!;
      if (!bucket.length) frontier.delete(priority);
      if (current.cost !== best[current.remaining]!.get(current.slug)) continue;
      if (current.slug === finish && !current.remaining) {
        const result: string[] = [];
        for (let s: State | undefined = current; s; s = s.previous) result.push(s.slug);
        return result.reverse();
      }
      for (const [slug, weight] of this.edges.get(current.slug)!) {
        const index = via.indexOf(slug);
        const remaining = index < 0 ? current.remaining : current.remaining & ~(1 << index);
        // Avoid generic index shortcuts unless requested or needed for connectivity.
        const shortcut = this.pages.get(slug)!.tags.includes("map") && !stops.includes(slug);
        enqueue({
          slug,
          remaining,
          cost: current.cost + weight + (shortcut ? 40 : 0),
          previous: current,
        });
      }
    }
    return null;
  }

  custom(stops: string[]): StudyPath | null {
    const route = this.route(stops);
    if (!route) return null;
    const name = (slug: string) => this.pages.get(slug)!.text;
    return {
      id: "custom",
      group: "Custom route",
      stops,
      title: name(route[0]!) + " → " + name(route[route.length - 1]!),
      outcome: "Follow the links and backlinks. At each stop, explain how the two ideas connect.",
      steps: route.map((slug, i) => ({
        slug,
        task:
          i === 0
            ? "What do you already know about this subject? Write one question you hope the final note will answer."
            : "How does this change your understanding of “" +
              name(route[i - 1]!) +
              "”? Give a concrete example.",
      })),
      project:
        "Close the notes and explain the connection between your starting idea and your destination. Which step was essential?",
    };
  }
}
