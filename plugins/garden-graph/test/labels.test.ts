import { describe, expect, it } from "vitest";
import {
  LABEL_EDGE,
  overlaps,
  placeLabels,
  rectContains,
  shiftInside,
  shortLabel,
  type LabelBox,
} from "../src/components/scripts/labels";

const box = (left: number, top: number, rank: number, extra: Partial<LabelBox> = {}) => ({
  left,
  top,
  width: 100,
  height: 20,
  rank,
  ...extra,
});

describe("shortLabel", () => {
  it("keeps the name before ' & '", () => {
    expect(shortLabel("Agency & Life Design")).toBe("Agency");
    expect(shortLabel("Psychology & Persuasion")).toBe("Psychology");
  });

  it("keeps a name without ' & '", () => {
    expect(shortLabel("Graph Legend")).toBe("Graph Legend");
    expect(shortLabel("R&D")).toBe("R&D");
    expect(shortLabel("")).toBe("");
  });

  it("keeps a name that starts with ' & '", () => {
    expect(shortLabel(" & more")).toBe(" & more");
  });
});

describe("overlaps and rectContains", () => {
  const a = { left: 0, top: 0, right: 10, bottom: 10 };

  it("finds overlapping rectangles, and those closer than the gap", () => {
    expect(overlaps(a, { left: 5, top: 5, right: 15, bottom: 15 })).toBe(true);
    expect(overlaps(a, { left: 10, top: 0, right: 20, bottom: 10 })).toBe(false);
    expect(overlaps(a, { left: 11, top: 0, right: 20, bottom: 10 }, 2)).toBe(true);
    expect(overlaps(a, { left: 0, top: 13, right: 10, bottom: 20 }, 2)).toBe(false);
  });

  it("finds points inside a rectangle, edges included", () => {
    expect(rectContains(a, 5, 5)).toBe(true);
    expect(rectContains(a, 10, 0)).toBe(true);
    expect(rectContains(a, 10.5, 5)).toBe(false);
  });
});

describe("shiftInside", () => {
  it("moves a span that sticks out back in, LABEL_EDGE from the edge", () => {
    expect(shiftInside(-10, 50, 300)).toBe(10 + LABEL_EDGE);
    expect(shiftInside(280, 50, 300)).toBe(300 - LABEL_EDGE - 50 - 280);
    expect(shiftInside(100, 50, 300)).toBe(0);
  });

  it("centres a span wider than the box", () => {
    expect(shiftInside(0, 400, 300)).toBe(-50);
  });
});

describe("placeLabels", () => {
  it("hides a label that overlaps one of a higher rank", () => {
    const placed = placeLabels([box(0, 0, 1), box(50, 10, 5), box(300, 0, 0)], 1000, 1000);
    expect(placed.map((p) => p.visible)).toEqual([false, true, true]);
    expect(placed[0]!.rect).toBeNull();
    expect(placed[1]!.rect).toEqual({ left: 50, top: 10, right: 150, bottom: 30 });
  });

  it("keeps the first of equal ranks", () => {
    const placed = placeLabels([box(0, 0, 3), box(50, 0, 3)], 1000, 1000);
    expect(placed.map((p) => p.visible)).toEqual([true, false]);
  });

  it("always shows an `always` label, and places it first", () => {
    const placed = placeLabels(
      [box(0, 0, 9), box(50, 0, 0, { always: true }), box(60, 5, 1, { always: true })],
      1000,
      1000,
    );
    expect(placed.map((p) => p.visible)).toEqual([false, true, true]);
  });

  it("moves a kept-inside label into the box, and checks overlaps where it moved to", () => {
    // Where it is (950 to 1050), it is clear of the first label (820 to 920); moved in (896 to
    // 996), it is not.
    expect(placeLabels([box(820, 500, 5), box(950, 500, 1)], 1000, 1000)[1]!.visible).toBe(true);
    const placed = placeLabels(
      [box(820, 500, 5), box(950, 500, 1, { keepInside: true })],
      1000,
      1000,
    );
    expect(placed[1]!.visible).toBe(false);

    const alone = placeLabels([box(-30, -5, 1, { keepInside: true })], 1000, 1000)[0]!;
    expect(alone).toMatchObject({ visible: true, dx: 30 + LABEL_EDGE, dy: 5 + LABEL_EDGE });
  });

  it("leaves other labels where they are", () => {
    const placed = placeLabels([box(-30, 0, 1)], 1000, 1000)[0]!;
    expect(placed).toMatchObject({ visible: true, dx: 0, dy: 0 });
  });

  it("tries a label's other places in order when it overlaps, and takes the first free one", () => {
    // the first label covers 0 to 100 by 0 to 20; 5 down still touches it, 30 down is free
    const placed = placeLabels(
      [
        box(0, 0, 5),
        box(50, 10, 1, {
          alternatives: [
            { dx: 0, dy: 5 },
            { dx: 0, dy: 30 },
          ],
        }),
      ],
      1000,
      1000,
    );
    expect(placed[1]).toEqual({
      visible: true,
      dx: 0,
      dy: 30,
      rect: { left: 50, top: 40, right: 150, bottom: 60 },
    });
  });

  it("hides a label when none of its places is free, and shows an `always` label where it is", () => {
    const blocked = placeLabels(
      [box(0, 0, 5), box(50, 10, 1, { alternatives: [{ dx: 10, dy: 0 }] })],
      1000,
      1000,
    );
    expect(blocked[1]!.visible).toBe(false);
    const always = placeLabels(
      [box(0, 0, 5), box(50, 10, 1, { always: true, alternatives: [{ dx: 0, dy: 300 }] })],
      1000,
      1000,
    );
    expect(always[1]).toMatchObject({ visible: true, dx: 0, dy: 0 });
    expect(always[0]!.visible).toBe(false);
  });

  it("moves a kept-inside label into the box from the place it tries", () => {
    // its first place overlaps; the second sticks out at the bottom and moves back in
    const placed = placeLabels(
      [box(10, 0, 5), box(10, 0, 1, { keepInside: true, alternatives: [{ dx: 0, dy: 990 }] })],
      1000,
      1000,
    );
    expect(placed[1]).toMatchObject({ visible: true, dx: 0, dy: 1000 - LABEL_EDGE - 20 });
  });
});

describe("overview label clearance", () => {
  it("tries the other side of a dot before cropping a label", () => {
    const label = box(-20, 20, 1, { requireFit: true, alternatives: [{ dx: 70, dy: 0 }] });
    expect(placeLabels([label], 200, 100)[0]).toMatchObject({ visible: true, dx: 70 });
    expect(placeLabels([label], 100, 100)[0]!.visible).toBe(false);
  });
  it("prefers clear space, then lets only a priority label cover a detail dot", () => {
    const dot = { left: 60, top: 30, right: 66, bottom: 36, detail: true };
    const title = box(20, 20, 1, { priority: true });
    const moved = { ...title, alternatives: [{ dx: 0, dy: 35 }] };
    expect(placeLabels([moved], 200, 100, [dot])[0]!.dy).toBe(35);
    expect(placeLabels([title], 200, 100, [dot])[0]!.visible).toBe(true);
    expect(placeLabels([title], 200, 100, [{ ...dot, detail: false }])[0]!.visible).toBe(false);
  });

  it("leaves room around dots and between titles", () => {
    const dot = { left: 60, top: 30, right: 66, bottom: 36 };
    const titles = [box(20, 20, 3), box(20, 50, 2), box(20, 75, 1)];
    expect(
      placeLabels(
        titles.map((t) => ({ ...t, gap: 8 })),
        200,
        120,
        [dot],
      ).map((p) => p.visible),
    ).toEqual([false, true, false]);
  });
});
