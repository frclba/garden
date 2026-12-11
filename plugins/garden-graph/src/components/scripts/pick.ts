// Which node a click or a tap is on. Sizes and positions are screen pixels.

export interface Dot {
  x: number;
  y: number;
  r: number;
}

/** A mouse picks a dot up to this far from its edge… */
export const POINTER_REACH = 5;
/** …and a finger up to this far, so the small dots of a zoomed-out graph can be tapped. */
export const TOUCH_REACH = 20;
/** A press that moves less than this is a click or a tap, not a drag. */
export const TAP_SLOP = 10;

/**
 * The index of the dot nearest the point (by the distance to its edge), of the dots whose edge
 * is less than `reach` away; -1 when there is none.
 */
export function pickDot(dots: readonly Dot[], x: number, y: number, reach: number): number {
  let best = -1;
  let bestEdge = Infinity;
  for (let i = 0; i < dots.length; i++) {
    const dot = dots[i]!;
    const edge = Math.hypot(x - dot.x, y - dot.y) - dot.r;
    if (edge < reach && edge < bestEdge) {
      best = i;
      bestEdge = edge;
    }
  }
  return best;
}

/** How far from a dot's edge a press of this pointer type picks it, at zoom `k`. */
export function pickReach(pointerType: string, k: number): number {
  // The original reach was 5 graph units, which is more than 5 px when zoomed in.
  return Math.max(pointerType === "touch" ? TOUCH_REACH : POINTER_REACH, POINTER_REACH * k);
}
