// Short names, and the boxes of labels in screen pixels.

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
