// Labels in the overview: short names on a small graph, no label on top of a more important
// one, and no label cut off at the graph's edge. Sizes and positions are screen pixels, from the
// top left corner of the graph's box.

/** "Agency & Life Design" → "Agency": a hub's name before " & ", for a small graph. */
export function shortLabel(text: string): string {
  const cut = text.indexOf(" & ");
  return cut > 0 ? text.slice(0, cut).trim() : text;
}

export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface LabelBox {
  left: number;
  top: number;
  width: number;
  height: number;
  /** Labels with a larger rank are placed first; an overlapping label of a lower rank hides. */
  rank: number;
  /** Shown even when it overlaps another label (the hovered node's label). */
  always?: boolean;
  /** Moved into the box when it sticks out (when its node is in the box). */
  keepInside?: boolean;
  /** Skip positions that would crop the text at the canvas edge. */
  requireFit?: boolean;
  /** Maps and topics may cover a faint detail dot if no other position works. */
  priority?: boolean;
  gap?: number;
  /** Other places to try, in order, when the label overlaps one placed before it: moves. */
  alternatives?: readonly { dx: number; dy: number }[];
}

export interface PlacedLabel {
  visible: boolean;
  /** How far the label moves to stay in the box. */
  dx: number;
  dy: number;
  /** Where the label shows, or null when it is hidden. */
  rect: Rect | null;
}

/** Space between a kept-inside label and the edge of the box. */
export const LABEL_EDGE = 4;
/** Labels closer than this overlap. */
export const LABEL_GAP = 2;

export function overlaps(a: Rect, b: Rect, gap = 0): boolean {
  return (
    a.left < b.right + gap &&
    b.left < a.right + gap &&
    a.top < b.bottom + gap &&
    b.top < a.bottom + gap
  );
}

export function rectContains(rect: Rect, x: number, y: number): boolean {
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

/** The move that puts [start, start + size] in [LABEL_EDGE, box - LABEL_EDGE], or centres it. */
export function shiftInside(start: number, size: number, box: number): number {
  const min = LABEL_EDGE;
  const max = box - LABEL_EDGE - size;
  if (max < min) return (box - size) / 2 - start;
  if (start < min) return min - start;
  if (start > max) return max - start;
  return 0;
}

/**
 * Places labels in rank order (`always` labels first; equal ranks keep their order). A label
 * that overlaps one placed before it tries its `alternatives` in order, and hides when none is
 * free, unless it is an `always` label (shown where it is).
 */
export function placeLabels(
  labels: readonly LabelBox[],
  boxWidth: number,
  boxHeight: number,
  obstacles: readonly (Rect & { detail?: boolean })[] = [],
): PlacedLabel[] {
  const order = labels.map((_, i) => i);
  order.sort((a, b) => {
    const la = labels[a]!;
    const lb = labels[b]!;
    if (Boolean(la.always) !== Boolean(lb.always)) return la.always ? -1 : 1;
    return lb.rank - la.rank || a - b;
  });

  const result: PlacedLabel[] = labels.map(() => ({ visible: false, dx: 0, dy: 0, rect: null }));
  const placed: Rect[] = [];
  for (const i of order) {
    const label = labels[i]!;
    const moves = [{ dx: 0, dy: 0 }, ...(label.always ? [] : (label.alternatives ?? []))];
    for (const move of moves) {
      const left = label.left + move.dx;
      const top = label.top + move.dy;
      const dx = move.dx + (label.keepInside ? shiftInside(left, label.width, boxWidth) : 0);
      const dy = move.dy + (label.keepInside ? shiftInside(top, label.height, boxHeight) : 0);
      const rect = {
        left: label.left + dx,
        top: label.top + dy,
        right: label.left + dx + label.width,
        bottom: label.top + dy + label.height,
      };
      if (!label.always) {
        if (
          label.requireFit &&
          (rect.left < LABEL_EDGE ||
            rect.top < LABEL_EDGE ||
            rect.right > boxWidth - LABEL_EDGE ||
            rect.bottom > boxHeight - LABEL_EDGE)
        )
          continue;
        if (placed.some((p) => overlaps(p, rect, label.gap ?? LABEL_GAP))) continue;
        if (obstacles.some((dot) => overlaps(dot, rect, 1))) {
          if (
            label.priority &&
            !result[i]!.visible &&
            !obstacles.some((dot) => !dot.detail && overlaps(dot, rect, 1))
          ) {
            result[i] = { visible: true, dx, dy, rect };
          }
          continue;
        }
      }

      result[i] = { visible: true, dx, dy, rect };
      break;
    }
    const chosen = result[i]!.rect;
    if (chosen) placed.push(chosen);
  }
  return result;
}
