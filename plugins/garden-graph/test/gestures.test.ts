import { expect, it } from "vitest";
import { bindTouches, moveView } from "../src/components/scripts/gestures";

const start = { x: 10, y: 30, k: 2 };
const limits = [0.2, 7];
const left = { x: 50, y: 50 };
const right = { x: 150, y: 50 };
it("pans without changing the scale", () => {
  expect(moveView(start, [left], [right], limits)).toEqual({ x: 110, y: 30, k: 2 });
});
it("keeps a moving pinch anchored even when it begins off center", () => {
  expect(
    moveView(
      start,
      [left, right],
      [
        { x: 20, y: 70 },
        { x: 220, y: 70 },
      ],
      limits,
    ),
  ).toEqual({ x: -60, y: 30, k: 4 });
});
it("clamps both zoom limits and ignores changes in finger count", () => {
  expect(moveView(start, [left, right], [left, { x: 700, y: 50 }], limits).k).toBe(7);
  expect(moveView(start, [left, right], [left, left], limits).k).toBe(0.2);
  expect(moveView(start, [left, right], [left], limits)).toEqual(start);
});

function touchCanvas() {
  const canvas = Object.assign(new EventTarget(), {
    getBoundingClientRect: () => ({ left: 10, top: 20 }),
  });
  let view = start;
  const taps: number[] = [];
  bindTouches(
    canvas as HTMLCanvasElement,
    {
      current: () => view,
      limits: () => limits,
      scrollPage: () => view.k === start.k,
      transform: (next) => (view = next),
      tap: (point) => taps.push(point.x),
    },
    10,
  );
  function touch(kind: string, ...xs: number[]) {
    const event = Object.assign(new Event("touch" + kind, { cancelable: true }), {
      targetTouches: xs.map((clientX) => ({ clientX, clientY: 70 })),
    });
    canvas.dispatchEvent(event);
    return event.defaultPrevented;
  }
  return { touch, taps, current: () => view };
}

it("lets the page scroll at overview and opens a note only for a tap", () => {
  const { touch, taps, current } = touchCanvas();
  touch("start", 30);
  expect(touch("move", 65)).toBe(false);
  touch("end");
  touch("start", 75);
  touch("cancel");
  touch("end");
  expect(taps).toEqual([]);
  expect(current()).toBe(start);
  touch("start", 50);
  touch("move", 53);
  expect(touch("end")).toBe(true);
  expect(taps).toEqual([40]);
});

it("pans with the remaining finger after a pinch and never follows a node on release", () => {
  const { touch, taps, current } = touchCanvas();
  touch("start", 60);
  expect(touch("start", 60, 160)).toBe(true);
  expect(touch("move", 30, 230)).toBe(true);
  expect(current()).toEqual({ x: -60, y: 10, k: 4 });
  touch("end", 30);
  expect(touch("move", 70)).toBe(true);
  touch("end");
  expect(current()).toEqual({ x: -20, y: 10, k: 4 });
  expect(taps).toEqual([]);
});
