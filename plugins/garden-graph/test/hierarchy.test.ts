import { describe, expect, it } from "vitest";
import { contextTargets, dotRadius, readingPaths } from "../src/components/scripts/hierarchy";

const home = { id: "/", cluster: -1, hub: true, center: true, topic: false };
const map = { ...home, id: "map", cluster: 0, center: false };
const topic = { ...map, id: "topic", hub: false, topic: true };
const note = { ...topic, id: "note", topic: false };

describe("readingPaths", () => {
  it("keeps the map's choices distinct from backlinks and cross-area references", () => {
    const other = { ...note, id: "other", cluster: 1 };
    const { parents } = readingPaths([
      { source: home, target: map },
      { source: map, target: topic },
      { source: note, target: map },
      { source: map, target: other },
      { source: topic, target: note },
      { source: note, target: topic },
    ]);
    expect(Object.fromEntries(parents)).toEqual({ map: "/", topic: "map", note: "topic" });
  });

  it("uses a backlink only for a page with no forward path from the map", () => {
    const extra = { ...note, id: "extra" };
    const { parents } = readingPaths([
      { source: map, target: topic },
      { source: note, target: topic },
      { source: extra, target: topic },
      { source: topic, target: note },
    ]);
    expect(parents.get(extra.id)).toBe(topic.id);
  });

  it("prefers direct recommendations over a chain regardless of link order", () => {
    const second = { ...map, id: "second" };
    const { parents } = readingPaths([
      { source: map, target: topic },
      { source: topic, target: note },
      { source: second, target: note },
    ]);
    expect(parents.get(note.id)).toBe(second.id);
  });
});

describe("dotRadius", () => {
  it.each([0.25, 1, 2, 4, 7])("keeps peer notes the same size at zoom %s", (k) => {
    expect(dotRadius(home, k)).toBeGreaterThan(dotRadius(map, k));
    expect(dotRadius(map, k)).toBeGreaterThan(dotRadius(topic, k));
    expect(dotRadius(topic, k)).toBe(dotRadius(note, k));
    expect(dotRadius(note, k)).toBeLessThan(4);
  });
});

describe("context grouping", () => {
  const choice = { ...topic, tags: ["area/agency", "context/direction"] };
  const habits = { ...note, tags: ["context/practice"] };
  const routine = { ...habits, id: "routine" };
  const base = { x: 0, y: -500, strength: 0.5 };

  it("keeps notes with their context when another subject links to them first", () => {
    const { parents } = readingPaths([
      { source: map, target: choice },
      { source: map, target: habits },
      { source: choice, target: routine },
      { source: habits, target: routine },
    ]);
    expect(parents.get(routine.id)).toBe(habits.id);
  });
  it("separates contexts while leaving maps and unrelated areas in place", () => {
    const pages = [map, choice, habits, routine, { ...routine, cluster: 1 }];
    const out = contextTargets(
      pages,
      pages.map(() => base),
      140,
    );
    expect(out[0]).toEqual(base);
    expect(out[4]).toEqual(base);
    expect(out[2]).toEqual(out[3]);
    expect(Math.abs(out[1]!.x - out[2]!.x)).toBeCloseTo(140);
    expect(
      contextTargets(
        [...pages].reverse(),
        pages.map(() => base),
        140,
      ).reverse(),
    ).toEqual(out);
  });
});
