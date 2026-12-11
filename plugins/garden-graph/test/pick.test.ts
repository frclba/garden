import { describe, expect, it } from "vitest";
import { POINTER_REACH, TOUCH_REACH, pickDot, pickReach } from "../src/components/scripts/pick";

describe("pickDot", () => {
  const dots = [
    { x: 0, y: 0, r: 2 },
    { x: 30, y: 0, r: 10 },
    { x: 100, y: 100, r: 1 },
  ];

  it("picks the dot under the point", () => {
    expect(pickDot(dots, 1, 1, 5)).toBe(0);
    expect(pickDot(dots, 30, 0, 5)).toBe(1);
  });

  it("picks the dot whose edge is nearest", () => {
    // 13 from the small dot's edge, 7 from the large dot's edge
    expect(pickDot(dots, 15, 0, 20)).toBe(1);
    // 5 from the small dot's edge, 15 from the large dot's edge
    expect(pickDot(dots, 7, 0, 20)).toBe(0);
  });

  it("picks nothing out of reach", () => {
    expect(pickDot(dots, 100, 120, 5)).toBe(-1);
    expect(pickDot(dots, 100, 120, 20)).toBe(2);
    expect(pickDot([], 0, 0, 20)).toBe(-1);
  });
});

describe("pickReach", () => {
  it("gives a finger more reach than a mouse", () => {
    expect(pickReach("mouse", 0.3)).toBe(POINTER_REACH);
    expect(pickReach("pen", 1)).toBe(POINTER_REACH);
    expect(pickReach("touch", 0.3)).toBe(TOUCH_REACH);
  });

  it("keeps the old reach of 5 graph units when zoomed in", () => {
    expect(pickReach("mouse", 3)).toBe(POINTER_REACH * 3);
    expect(pickReach("touch", 8)).toBe(POINTER_REACH * 8);
  });
});
