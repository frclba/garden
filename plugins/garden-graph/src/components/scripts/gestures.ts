// Keep the graph point beneath the fingers stationary as their midpoint moves.
export interface Contact {
  x: number;
  y: number;
}

interface View extends Contact {
  k: number;
}

function span(a: Contact, b: Contact = a) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) };
}

export function moveView(view: View, from: Contact[], to: Contact[], limits: number[]): View {
  if (!from.length || from.length !== to.length) return view;
  const a = span(from[0]!, from[1]);
  const b = span(to[0]!, to[1]);
  const k =
    a.distance > 0
      ? Math.min(limits[1]!, Math.max(limits[0]!, (view.k * b.distance) / a.distance))
      : view.k;
  return { k, x: b.x - ((a.x - view.x) * k) / view.k, y: b.y - ((a.y - view.y) * k) / view.k };
}

// Touch navigation owns the whole gesture, including fingers landing on dots.
// Keep one-finger page scrolling while the inline graph is at its overview.
export function bindTouches(
  canvas: HTMLCanvasElement,
  controls: {
    current: () => View;
    limits: () => number[];
    scrollPage: () => boolean;
    transform: (view: View) => void;
    tap: (position: Contact) => void;
  },
  slop: number,
) {
  let initial: Contact[] = [];
  let view: View;
  let canTap = false;
  let pan = false;
  function points(e: TouchEvent) {
    const rect = canvas.getBoundingClientRect();
    return Array.from(e.targetTouches, (t) => ({
      x: t.clientX - rect.left,
      y: t.clientY - rect.top,
    }));
  }
  function begin(e: TouchEvent) {
    initial = points(e);
    view = controls.current();
    canTap = e.type === "touchstart" && initial.length === 1;
    pan = initial.length > 1 || !controls.scrollPage();
    if (initial.length > 1 && e.cancelable) e.preventDefault();
  }
  canvas.addEventListener("touchstart", begin, { passive: false });
  canvas.addEventListener(
    "touchmove",
    (e) => {
      const current = points(e);
      if (!initial.length || current.length !== initial.length) return;
      if (
        canTap &&
        Math.hypot(current[0]!.x - initial[0]!.x, current[0]!.y - initial[0]!.y) >= slop
      )
        canTap = false;
      if (!pan) return;
      if (e.cancelable) e.preventDefault();
      if (!canTap) controls.transform(moveView(view, initial, current, controls.limits()));
    },
    { passive: false },
  );
  canvas.addEventListener(
    "touchend",
    (e) => {
      if (e.targetTouches.length) {
        begin(e);
        return;
      }
      if (canTap && initial[0]) {
        if (e.cancelable) e.preventDefault();
        controls.tap(initial[0]);
      }
      initial = [];
      canTap = false;
    },
    { passive: false },
  );
  canvas.addEventListener("touchcancel", () => {
    initial = [];
    canTap = false;
  });
}
