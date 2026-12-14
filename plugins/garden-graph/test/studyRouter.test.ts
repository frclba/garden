import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { courses } from "../src/components/scripts/courses";
import { subjects } from "../src/components/scripts/subjects";
import {
  buildGraphData,
  contentBySlug,
  type GraphContentEntry,
} from "../src/components/scripts/graphData";
import { StudyNetwork } from "../src/components/scripts/studyRouter";

function network(...pairs: string[]) {
  return new StudyNetwork({
    nodes: ["a", "b", "c", "d", "e", "f", "g", "map", "tags/x"].map((id) => ({
      id,
      text: id,
      tags: id === "map" ? ["map"] : [],
    })),
    links: pairs.map((pair) => {
      const [source, target] = pair.split(" ");
      return { source: source!, target: target! };
    }),
  });
}

describe("study paths", () => {
  function chapter(...slugs: string[]) {
    return { ...subjects[0]!, steps: slugs.map((slug) => ({ slug })) };
  }

  it("can revisit a connector without assigning it as a reading", () => {
    const graph = network("a b", "b c", "b d");
    expect(graph.walk(chapter("a", "d", "c"))).toEqual({
      slugs: ["a", "b", "d", "b", "c"],
      positions: [0, 2, 4],
    });
  });

  it("prefers forward links and avoids a shortcut through a map", () => {
    const graph = network("a b", "b c", "c d", "a e", "f e", "f d", "a map", "map d");
    expect(graph.walk(chapter("a", "d"))?.slugs).toEqual(["a", "b", "c", "d"]);
    expect(graph.walk(chapter("d", "a"))?.slugs).toEqual(["d", "f", "e", "a"]);
  });

  it("rejects missing notes and disconnected chapters", () => {
    const graph = network("a b", "c d", "a tags/x");
    expect(graph.walk(chapter("a", "d"))).toBeNull();
    expect(graph.walk(chapter("a", "missing"))).toBeNull();
    expect(graph.walk(chapter("a", "tags/x"))).toBeNull();
  });

  it("separates chapter readings from connecting nodes and enforces direct skill links", () => {
    const graph = network("a b", "b c");
    const path = { ...courses[0]!, steps: [{ slug: "a" }, { slug: "c" }] };
    expect(graph.supports(path)).toBe(false);
    expect(graph.walk(path)).toBeNull();
    expect(graph.walk({ ...path, subject: true })).toEqual({
      slugs: ["a", "b", "c"],
      positions: [0, 2],
    });
  });

  it("keeps study links unique and assigns each reading to one chapter", () => {
    const paths = [...courses, ...subjects];
    expect(new Set(paths.map((p) => p.id)).size).toBe(paths.length);
    const readings = subjects.flatMap((p) => p.steps.map((s) => s.slug));
    expect(new Set(readings).size).toBe(readings.length);
    expect(paths.every((p) => p.steps.length > 1 && p.outcome && p.project)).toBe(true);
    for (const path of paths) {
      const actions = path.steps.map((s) => s.action);
      if (!path.subject || actions.some(Boolean)) {
        expect(
          path.steps.every((s) => s.action && s.task),
          path.id,
        ).toBe(true);
        expect(new Set(actions).size, path.id).toBe(path.steps.length);
      }
    }
  });

  const index = new URL("../../../public/static/contentIndex.json", import.meta.url);
  it.runIf(existsSync(index))(
    "covers the built garden exactly once by subject and uses only real links",
    () => {
      const entries: Record<string, GraphContentEntry> = JSON.parse(readFileSync(index, "utf8"));
      const graph = buildGraphData(contentBySlug(entries), "/", { depth: -1, showTags: false });
      const notes = graph.nodes.filter((n) => !n.tags.includes("map")).map((n) => n.id);
      expect(subjects.flatMap((p) => p.steps.map((s) => s.slug)).sort()).toEqual(notes.sort());
      const links = new Set(
        graph.links.flatMap(({ source, target }) => [source + "|" + target, target + "|" + source]),
      );
      const garden = new StudyNetwork(graph);
      for (const path of [...courses, ...subjects]) {
        const walk = garden.walk(path);
        expect(walk, path.id).not.toBeNull();
        const { slugs, positions } = walk!;
        expect(positions.map((i) => slugs[i])).toEqual(path.steps.map((s) => s.slug));
        for (let i = 1; i < slugs.length; i++) {
          const edge = slugs[i - 1] + "|" + slugs[i];
          expect(links.has(edge), path.id + " " + edge).toBe(true);
        }
      }
    },
  );
});
