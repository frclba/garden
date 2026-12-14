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
  it("finds the best order for required stops and follows backlinks", () => {
    const graph = network("a b", "b c", "c d", "d e", "e f");
    expect(graph.route(["f", "c", "b", "d", "e", "a"])).toEqual(["f", "e", "d", "c", "b", "a"]);
  });

  it("allows a repeated junction when the reader needs a detour", () => {
    const graph = network("a b", "b c", "b d");
    const path = graph.custom(["a", "d", "c"])!;
    expect(graph.walk(path)).toEqual({
      slugs: ["a", "b", "d", "b", "c"],
      positions: [0, 1, 2, 3, 4],
    });
  });

  it("prefers forward links and avoids taking a shortcut through a map", () => {
    const graph = network("a b", "b c", "c d", "a e", "f e", "f d", "a map", "map d");
    expect(graph.route(["a", "d"])).toEqual(["a", "b", "c", "d"]);
    expect(graph.route(["a", "map", "d"])).toEqual(["a", "map", "d"]);
  });

  it("rejects invalid, disconnected or excessive stops", () => {
    const graph = network("a b", "b c", "c d", "d e", "e f", "f g", "a tags/x");
    for (const stops of [
      [],
      ["a"],
      ["a", "a"],
      ["a", "missing"],
      ["a", "tags/x"],
      ["a", "b", "c", "d", "e", "f", "g"],
    ])
      expect(graph.route(stops)).toBeNull();
    expect(network("a b", "c d").route(["a", "c", "b"])).toBeNull();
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
    expect(courses.every((p) => p.steps.every((s) => s.task))).toBe(true);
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
