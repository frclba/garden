import { describe, expect, it } from "vitest";
import { overlaps, rectContains, shortLabel } from "../src/components/scripts/labels";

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
