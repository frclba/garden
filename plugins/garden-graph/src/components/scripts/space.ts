// The graph as a globe, on a plain canvas (no library). Home is in the middle, each area is one land
// on the globe with its map in the middle of it. There are three levels:
//
//   all   the globe; a drag turns it, a tap on a land goes to that area
//   area  the same globe, close to one land; a tap picks a note
//   note  one note, with every note it links to in a ball round it; a tap walks to the next note
//
// A page's own small graph is the last level alone, where a tap opens the page.
import { overlaps, rectContains, shortLabel, type Rect } from "./labels";
import { ballPlace, seatNotes, type Vec } from "./seats";

export interface SpacePage {
  id: string;
  title: string;
  /** The first claim of the note, for the card. */
  claim: string;
  /** Index of the page's area; -1 for none. */
  area: number;
  /** The page's group inside its area; "" for none. */
  group: string;
  hub: boolean;
  home: boolean;
}

export interface Paint {
  /** The colour of each page, `rgb(r, g, b)`, in the order of the pages. */
  fills: string[];
  ink: string;
  paper: string;
  accent: string;
  font: string;
  /** The font of the names of areas. */
  title: string;
}

export interface SpaceOptions {
  /** `site`: all three levels. `page`: only the links of `focus`. */
  scope: "site" | "page";
  /** The page to start from. */
  focus?: string;
  /** One finger up or down scrolls the page, while nothing is picked. */
  scrolls: boolean;
  paint: () => Paint;
  href: (id: string) => string;
  open: (id: string) => void;
  /** Shows a close button that calls this. */
  close?: () => void;
  /** Takes a tap on a page first (a study path does); true when it did something. */
  pick?: (id: string) => boolean;
}

export interface SpaceRoute {
  slugs: string[];
  positions: number[];
  index: number;
}

interface Dot extends SpacePage, Vec {
  near: Dot[];
  body: Body | null;
  /** Its place on the globe. */
  seat: Vec;
  /** Where it is going. */
  to: Vec;
  /** Strength now and wanted, 0 to 1. */
  a: number;
  toA: number;
  /** Radius now and wanted. */
  r: number;
  toR: number;
  fill: string;
  /** While something is under the pointer: strength of the others, and of the thing itself. */
  k: number;
  toK: number;
  lit: number;
  /** On screen: middle, radius, scale and depth (towards the reader). */
  sx: number;
  sy: number;
  sr: number;
  s: number;
  vz: number;
  /** How much its seat faces the reader: 1 in front, -1 behind. */
  face: number;
  /** Its label: strength, move from the dot, and which place it took last. */
  la: number;
  wantLabel: boolean;
  /** It had a label when nothing was under the pointer. */
  named: boolean;
  lx: number;
  ly: number;
  spot: number;
  rect: Rect | null;
}

/** An area: a land on the globe. */
interface Body {
  hub: Dot | null;
  notes: Dot[];
  label: string;
  /** The middle of the land, and the angle from there to its farthest note. */
  at: Vec;
  reach: number;
  a: number;
  toA: number;
  k: number;
  lit: number;
  la: number;
  rect: Rect | null;
  /** The links inside the area: up to three short ones of each note, then the others. */
  net: [Dot, Dot][];
  rest: [Dot, Dot][];
  /** The links to other areas. */
  across: [Dot, Dot][];
}
type View =
  | { kind: "all" }
  | { kind: "area"; body: Body }
  | { kind: "note"; dot: Dot }
  | { kind: "route"; stops: Dot[]; walk: Dot[]; index: number };

const TAU = Math.PI * 2;

/** Sizes in the space: the globe has radius 1. */
const NOTE_R = 0.0085;
const HUB_R = 0.026;
const HOME_R = 0.034;
const FOCUS_R = 0.042;
const ORBIT = 0.42;
const TAP_SLOP = 9;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const dot3 = (a: Vec, b: Vec) => a.x * b.x + a.y * b.y + a.z * b.z;
const angle = (a: Vec, b: Vec) => Math.acos(clamp(dot3(a, b), -1, 1));
/** The colour, see-through. */
const rgba = (color: string, alpha: number) =>
  color.replace("rgb(", "rgba(").replace(")", `, ${alpha})`);
function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text = "") {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = text;
  return node;
}

export function mountSpace(
  host: HTMLElement,
  pages: SpacePage[],
  links: readonly { source: string; target: string }[],
  options: SpaceOptions,
) {
  const site = options.scope === "site";
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const zero = (): Vec => ({ x: 0, y: 0, z: 0 });

  // --- The notes, their links and their places -------------------------------------------------

  const dots: Dot[] = pages.map((page) => ({
    ...page,
    ...zero(),
    near: [],
    body: null,
    seat: zero(),
    to: zero(),
    a: 0,
    toA: 1,
    r: 0,
    toR: NOTE_R,
    fill: "gray",
    k: 1,
    toK: 1,
    lit: 0,
    sx: 0,
    sy: 0,
    sr: 0,
    s: 0,
    vz: 0,
    face: 0,
    la: 0,
    wantLabel: false,
    named: false,
    lx: 0,
    ly: 0,
    spot: 0,
    rect: null,
  }));
  const byId = new Map(dots.map((d) => [d.id, d]));
  const seen = new Set<string>();
  for (const link of links) {
    const a = byId.get(link.source);
    const b = byId.get(link.target);
    if (!a || !b || a === b) continue;
    const key = a.id < b.id ? a.id + "\n" + b.id : b.id + "\n" + a.id;
    if (seen.has(key)) continue;
    seen.add(key);
    a.near.push(b);
    b.near.push(a);
  }
  const home = dots.find((d) => d.home);
  /** How much a note is linked, 0 to 7: a well linked note is a little bigger. */
  const linked = (d: Dot) => Math.sqrt(Math.min(50, d.near.length));
  const noteR = (d: Dot) => (d.home ? HOME_R : d.hub ? HUB_R : NOTE_R + 0.0011 * linked(d));

  const bodies: Body[] = [];

  function addBody(hub: Dot | null, notes: Dot[]) {
    const body: Body = {
      hub,
      notes,
      label: hub ? shortLabel(hub.title) : "",
      at: { x: 0, y: 1, z: 0 },
      reach: 0,
      a: 0,
      toA: 1,
      k: 1,
      lit: 0,
      la: 0,
      rect: null,
      net: [],
      rest: [],
      across: [],
    };
    for (const d of hub ? [hub, ...notes] : notes) d.body = body;
    bodies.push(body);
    return body;
  }
  if (site) {
    const areas = new Map<number, Dot[]>();
    for (const d of dots) {
      if (d.home || d.area < 0) continue;
      if (!areas.has(d.area)) areas.set(d.area, []);
      areas.get(d.area)!.push(d);
    }
    const lands = [...areas.values()].map((all) => {
      const hub = all.find((d) => d.hub) ?? null;
      return addBody(
        hub,
        all.filter((d) => d !== hub),
      );
    });
    const middles = seatNotes(lands.map((land) => land.notes));
    lands.forEach((land, i) => {
      land.at = middles[i]!;
      land.reach = Math.max(0.25, ...land.notes.map((d) => angle(d.seat, land.at)));
      if (land.hub) land.hub.seat = land.at;
    });
    // A map without an area of its own is on the pole. A page in no area floats close to home.
    const loose = dots.filter((d) => !d.home && !d.body);
    loose.forEach((d, i) => {
      if (d.hub) d.seat = addBody(d, []).at;
      else {
        const p = ballPlace(i, loose.length);
        d.seat = { x: p.x * 0.14, y: p.y * 0.14, z: p.z * 0.14 };
      }
    });
    const short = new Set<string>();
    const key = (a: Dot, b: Dot) => (a.id < b.id ? a.id + "\n" + b.id : b.id + "\n" + a.id);
    for (const { notes } of lands) {
      for (const d of notes) {
        d.near
          .filter((n) => n.body === d.body && !n.hub && angle(n.seat, d.seat) < 0.42)
          .sort((a, b) => dot3(b.seat, d.seat) - dot3(a.seat, d.seat))
          .slice(0, 3)
          .forEach((n) => short.add(key(d, n)));
      }
    }
    for (const d of dots) {
      for (const n of d.near) {
        if (d.body && d.body === n.body) {
          if (d.id < n.id) (short.has(key(d, n)) ? d.body.net : d.body.rest).push([d, n]);
        } else {
          d.body?.across.push([d, n]);
        }
      }
    }
  }
  let width = 0;
  let height = 0;
  // --- The page ----------------------------------------------------------------------------------

  const viewport = el("div", "graph-viewport");
  const canvas = document.createElement("canvas");
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", "Graph");
  const ctx = canvas.getContext("2d")!;
  const card = el("a", "graph-card");
  const cardTitle = el("strong", "");
  const cardClaim = el("span", "");
  card.append(cardTitle, cardClaim);
  card.hidden = true;
  const back = el("button", "graph-back", "←");
  back.type = "button";
  back.setAttribute("aria-label", "Back");
  back.hidden = true;
  viewport.append(canvas);
  host.append(viewport, back, card);
  if (options.close) {
    const close = el("button", "graph-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    close.onclick = options.close;
    host.append(close);
  }

  // --- Colours -----------------------------------------------------------------------------------

  let paint = options.paint();
  function dress() {
    dots.forEach((d, i) => (d.fill = paint.fills[i] ?? paint.ink));
  }
  dress();

  // --- The camera --------------------------------------------------------------------------------

  interface Camera extends Vec {
    /** Log of the distance, so that a flight feels even. */
    far: number;
    /** From where the distance counts: 1 is the ground of the globe, 0 is the note in view. */
    ground: number;
    yaw: number;
    pitch: number;
    /** Depth of the thing in view, for the fade of what is far. */
    ext: number;
    /** Pixels the picture moves up, to leave room for the card. */
    lift: number;
    /** Pixels the picture moves aside, so that a zoom goes to the pointer. */
    panX: number;
    panY: number;
  }
  const cam: Camera = {
    ...zero(),
    far: 1,
    ground: 1,
    yaw: 0.35,
    pitch: 0.45,
    ext: 1,
    lift: 0,
    panX: 0,
    panY: 0,
  };
  // Two steps of easing: a flight starts and ends softly, and can be turned at any time.
  const mid: Camera = { ...cam };
  const goal: Camera = { ...cam };
  const camKeys = Object.keys(cam) as (keyof Camera)[];
  const inPixels = new Set<keyof Camera>(["lift", "panX", "panY"]);
  let zoom = 1;
  let baseFar = 1.6;
  let focal = 500;
  let cosY = 1;
  let sinY = 0;
  let cosP = 1;
  let sinP = 0;

  function aim(from: Camera) {
    cosY = Math.cos(from.yaw);
    sinY = Math.sin(from.yaw);
    cosP = Math.cos(from.pitch);
    sinP = Math.sin(from.pitch);
  }
  const seenFrom = (v: Vec): Vec => {
    const x = v.x * cosY - v.z * sinY;
    const z = v.x * sinY + v.z * cosY;
    return { x, y: v.y * cosP - z * sinP, z: v.y * sinP + z * cosP };
  };
  const inWorld = (v: Vec): Vec => {
    const y = v.y * cosP + v.z * sinP;
    const z = -v.y * sinP + v.z * cosP;
    return { x: v.x * cosY + z * sinY, y, z: -v.x * sinY + z * cosY };
  };
  /** The distance at which a ball of radius `r` is `px` wide on screen (from its middle). */
  const fit = (r: number, px: number) => r * Math.sqrt(1 + (focal / Math.max(20, px)) ** 2);

  // --- The levels --------------------------------------------------------------------------------

  let view: View = { kind: "all" };
  const trail: View[] = [];
  let hover: Dot | null = null;
  let hoverBody: Body | null = null;
  /** The notes round the note in view, which a drag rolls, and the middle they roll round. */
  let rolling: Dot[] = [];
  let rollAt: Vec = zero();
  /** The line of the study path, when there is one. */
  let walk: Dot[] = [];

  /** The notes round a note, one area after the other. Every map links home, so home stays out. */
  const ringOf = (dot: Dot) =>
    dot.near
      .filter((d) => !site || !d.home)
      .sort((a, b) => a.area - b.area || b.near.length - a.near.length);

  const PITCH = 1.3;
  /** The camera's turn that puts this place of the globe in front. */
  function outside(at: Vec) {
    const flat = Math.hypot(at.x, at.z);
    if (flat < 0.01 && at.y < 0.01) return { yaw: goal.yaw, pitch: goal.pitch };
    const yaw = flat < 0.01 ? goal.yaw : Math.atan2(at.x, at.z);
    const turns = Math.round((goal.yaw - yaw) / TAU);
    return { yaw: yaw + turns * TAU, pitch: clamp(Math.atan2(at.y, flat), -PITCH, PITCH) };
  }
  /** The height over the ground at which an angle of the globe is `px` wide on screen. */
  const above = (reach: number, px: number) => {
    const r = Math.sin(Math.min(1.2, reach));
    return Math.max(0.35, (focal * r) / px - (1 - Math.sqrt(1 - r * r)));
  };
  function layout() {
    focal = 1.5 * Math.min(width, height);
    const roomY = height - goal.lift * 2;
    const half = Math.min(width, roomY) / 2;
    walk = [];
    rolling = [];
    // Up close, dots have a size in pixels: `px(8)` is the radius in space that shows as 8 px.
    const px = (n: number) => (n * baseFar) / focal;
    const bead = width < 600 ? 6 : 8;
    for (const d of dots) {
      d.to = { ...d.seat };
      d.toR = noteR(d);
    }
    if (view.kind === "all") {
      for (const d of dots) d.toA = 1;
      for (const b of bodies) b.toA = 1;
      // On a phone it sits a little lower, clear of the buttons in the corners.
      goal.lift = width < 600 ? -9 : 0;
      baseFar = fit(1, half * (width < 600 ? 0.9 : 0.88)) - 1;
      Object.assign(goal, zero(), { ext: 1, ground: 1 });
    } else if (view.kind === "area") {
      const { body } = view;
      for (const d of dots) d.toA = d.body === body ? 1 : 0.3;
      for (const b of bodies) b.toA = b === body ? 1 : 0.25;
      baseFar = above(body.reach, half * 0.86);
      for (const d of body.notes) d.toR = px(bead * 0.62 * (0.75 + 0.07 * linked(d)));
      if (body.hub) body.hub.toR = px(bead * 1.1);
      Object.assign(goal, zero(), { ext: 1, ground: 1 }, outside(body.at));
    } else if (view.kind === "note") {
      const { dot } = view;
      const at = dot.seat;
      for (const d of dots) d.toA = 0.045;
      for (const b of bodies) b.toA = 0.05;
      const near = ringOf(dot);
      const facing = outside(at);
      // Turn the ring of notes with the camera, so the same note always looks the same.
      const c = Math.cos(facing.yaw);
      const s = Math.sin(facing.yaw);
      near.forEach((d, i) => {
        const p = ballPlace(i, near.length);
        d.to = {
          x: at.x + (p.x * c + p.z * s) * ORBIT,
          y: at.y + p.y * ORBIT,
          z: at.z + (-p.x * s + p.z * c) * ORBIT,
        };
        d.toA = 1;
      });
      dot.toA = 1;
      baseFar = fit(ORBIT, half * (site ? 0.74 : 0.72));
      for (const d of near) d.toR = px(bead * (d.hub ? 1.35 : 0.75 + 0.07 * linked(d)));
      dot.toR = px(bead * 2);
      Object.assign(goal, at, { ext: ORBIT, ground: 0 }, facing);
      rolling = near;
      rollAt = at;
    } else {
      const stop = view.stops[view.index]!;
      for (const d of dots) d.toA = 0.15;
      for (const b of bodies) b.toA = 0.12;
      for (const d of view.walk) d.toA = 1;
      for (const d of view.stops) d.toR = 0.026;
      stop.toR = FOCUS_R;
      walk = view.walk;
      baseFar = above(0.9, half * 0.9);
      Object.assign(goal, zero(), { ext: 1, ground: 1 }, outside(stop.seat));
    }
    goal.far = Math.log(baseFar / zoom);
  }

  function showCard(d: Dot | null) {
    card.hidden = !d;
    if (d) {
      cardTitle.textContent = d.title;
      cardClaim.textContent = d.claim;
      card.href = options.href(d.id);
    }
    goal.lift = d ? card.offsetHeight / 2 + 4 : 0;
  }

  function show(next: View) {
    view = next;
    zoom = 1;
    goal.panX = goal.panY = 0;
    spinLeft = 0;
    roll.x = roll.y = 0;
    setHover(null, null);
    if (site) {
      host.dataset.level = next.kind;
      back.hidden = next.kind === "all" || next.kind === "route";
      showCard(next.kind === "note" ? next.dot : next.kind === "area" ? next.body.hub : null);
    }
    canvas.style.touchAction = options.scrolls && (next.kind === "all" || !site) ? "pan-y" : "none";
    layout();
    wake();
  }
  function go(next: View) {
    trail.push(view);
    show(next);
  }
  const same = (a: View, b: View) =>
    a.kind === b.kind &&
    (a.kind !== "area" || a.body === (b as typeof a).body) &&
    (a.kind !== "note" || a.dot === (b as typeof a).dot);
  /** One level out: from a note to its area, from an area to the whole. */
  function out() {
    if (!site || view.kind === "all" || view.kind === "route") return;
    const next: View =
      view.kind === "note" && view.dot.body?.notes.length
        ? { kind: "area", body: view.dot.body }
        : { kind: "all" };
    if (next.kind === "all") trail.length = 0;
    else while (trail.length && !same(trail.at(-1)!, next)) trail.pop();
    if (trail.length) trail.pop();
    show(next);
  }
  back.onclick = () => {
    const last = trail.pop();
    if (last) show(last);
    else out();
  };
  card.onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (view.kind === "note") options.open(view.dot.id);
    else if (view.kind === "area" && view.body.hub) options.open(view.body.hub.id);
  };

  function choose(d: Dot) {
    if (options.pick?.(d.id)) return;
    if (!site) {
      if (d.id !== options.focus) options.open(d.id);
    } else if (d.home) {
      trail.length = 0;
      show({ kind: "all" });
    } else if (d.hub && d.body?.notes.length) {
      if (view.kind === "area" && view.body === d.body) options.open(d.id);
      else go({ kind: "area", body: d.body });
    } else if (view.kind === "note" && view.dot === d) options.open(d.id);
    else go({ kind: "note", dot: d });
  }
  function enter(body: Body) {
    if (body.notes.length) go({ kind: "area", body });
    else if (body.hub) choose(body.hub);
  }

  // --- What is under the finger ------------------------------------------------------------------

  /** On this side of the globe, 0 to 1. Away from its seat a note is always in view. */
  function facing(d: Dot) {
    if (!site || lit.has(d)) return 1;
    return clamp((d.face - 0.18) / 0.2, 0, 1);
  }
  function dotAt(x: number, y: number, reach: number): Dot | null {
    let best: Dot | null = null;
    let named: Dot | null = null;
    let low = Infinity;
    for (const d of dots) {
      if (d.toA < 0.25 || d.a < 0.2 || (d.home && site) || facing(d) < 0.3) continue;
      if (d.rect && d.la > 0.4 && rectContains(d.rect, x, y)) named ??= d;
      // Of two dots at the same distance, the one in front.
      const edge = Math.hypot(x - d.sx, y - d.sy) - d.sr;
      const cost = Math.max(0, edge) + (d.vz < 0 ? 9 : 0);
      if (edge < reach && cost < low) [best, low] = [d, cost];
    }
    // Right on a dot is that dot, also where the name of another note runs over it.
    return low < 2 ? best : (named ?? best);
  }
  function bodyAt(x: number, y: number, reach: number): Body | null {
    const named = bodies.find((b) => b.rect && b.la > 0.3 && rectContains(b.rect, x, y));
    return named ?? dotAt(x, y, reach)?.body ?? null;
  }
  function tap(d: Dot | null, body: Body | null) {
    if (view.kind === "all") {
      if (body) enter(body);
    } else if (!d) out();
    else if (view.kind === "area" && d.body && d.body !== view.body) enter(d.body);
    else choose(d);
  }
  function setHover(d: Dot | null, b: Body | null) {
    if (d === hover && b === hoverBody) return;
    hover = d;
    hoverBody = b;
    // Its name, as it was before it grew: the pointer that is on it stays on it.
    held = d?.rect && {
      left: d.rect.left - d.sx,
      right: d.rect.right - d.sx,
      top: d.rect.top - d.sy,
      bottom: d.rect.bottom - d.sy,
    };
    const near = d && new Set([d, ...d.near]);
    const focus = view.kind === "note" ? view.dot : null;
    for (const e of dots) e.toK = !near || e === focus || near.has(e) ? 1 : 0.2;
    canvas.style.cursor = d || b ? "pointer" : "grab";
    wake();
  }
  let held: Rect | null | undefined = null;
  /** Where the mouse rests on the picture. */
  let mouse: { x: number; y: number } | null = null;

  /** Lights what is under the mouse, and keeps it while the mouse stays close. */
  function look() {
    if (!mouse || fingers.size) return;
    const { x, y } = mouse;
    if (view.kind === "all") {
      // Between two dots of an area is still that area.
      const wide = bodyAt(x, y, 64);
      setHover(null, wide && wide === hoverBody ? wide : bodyAt(x, y, 30));
      return;
    }
    let d = dotAt(x, y, 11);
    if (hover && d !== hover) {
      const edge = Math.hypot(x - hover.sx, y - hover.sy) - hover.sr;
      const onName = held && rectContains(held, x - hover.sx, y - hover.sy);
      const onOther = d && Math.hypot(x - d.sx, y - d.sy) - d.sr < 2;
      if (!onOther && (onName || (!d && edge < 18))) d = hover;
    }
    // A page's own dot leads nowhere from that page.
    setHover(!site && d?.id === options.focus ? null : d, null);
  }

  // --- Drag, pinch, wheel and keys ---------------------------------------------------------------

  const roll = { x: 0, y: 0 };
  /** Radians the globe still turns by itself: one slow lap, then it rests. */
  let spinLeft = 0;

  /** Turns the globe, or rolls the notes round a note, by this many radians on screen. */
  function rollBy(x: number, y: number) {
    if (view.kind !== "note") {
      const pitch = clamp(goal.pitch + y, -PITCH, PITCH);
      for (const c of [cam, mid, goal]) {
        c.yaw -= x;
        c.pitch += pitch - goal.pitch;
      }
      goal.pitch = pitch;
      return;
    }
    aim(cam);
    const cx = Math.cos(x);
    const sx = Math.sin(x);
    const cy = Math.cos(y);
    const sy = Math.sin(y);
    const turn = (v: Vec) => {
      const p = seenFrom(v);
      const x1 = p.x * cx + p.z * sx;
      const z1 = -p.x * sx + p.z * cx;
      return inWorld({ x: x1, y: p.y * cy - z1 * sy, z: p.y * sy + z1 * cy });
    };
    for (const d of rolling) {
      for (const p of [d as Vec, d.to]) {
        const v = turn({ x: p.x - rollAt.x, y: p.y - rollAt.y, z: p.z - rollAt.z });
        p.x = rollAt.x + v.x;
        p.y = rollAt.y + v.y;
        p.z = rollAt.z + v.z;
      }
    }
  }
  /** Pixels that a finger moves for one radian. */
  const grip = () => Math.max(60, (focal * goal.ext) / Math.exp(cam.far));

  function zoomBy(by: number, x: number, y: number): boolean {
    const next = zoom * by;
    if (site && view.kind === "all" && next > 1.75) {
      // Far enough in: go to the land under the fingers.
      const near = bodyAt(x, y, 60);
      if (near) {
        enter(near);
        return true;
      }
    }
    if (site && view.kind !== "all" && view.kind !== "route" && next < 0.62) {
      out();
      return true;
    }
    const was = zoom;
    zoom = clamp(next, least(), site ? 4 : 3);
    goal.far = Math.log(baseFar / zoom);
    // What is under the pointer stays under it.
    const grow = zoom / was;
    const dx = x - width / 2;
    const dy = y - height / 2 + goal.lift;
    if (view.kind === "note") {
      const room = Math.max(0, zoom - 1) / 2;
      goal.panX = clamp(dx + (goal.panX - dx) * grow, -width * room, width * room);
      goal.panY = clamp(dy + (goal.panY - dy) * grow, -height * room, height * room);
    } else {
      const part = (1 - 1 / grow) / grip();
      goal.yaw += dx * part;
      goal.pitch = clamp(goal.pitch - dy * part, -PITCH, PITCH);
    }
    wake();
    return false;
  }
  /** The smallest zoom. In the page the whole picture is the end, and the page scrolls on. */
  const least = () =>
    options.scrolls && (!site || view.kind === "all" || view.kind === "route") ? 1 : 0.6;

  const fingers = new Map<number, { x: number; y: number }>();
  let press: { x: number; y: number; at: number } | null = null;
  let moved = false;
  /** A pinch that changed the level does nothing more until the fingers lift. */
  let spent = false;
  const point = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };
  const spread = () => {
    const [a, b] = [...fingers.values()] as [Vec, Vec];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
  };
  canvas.onpointerdown = (e) => {
    if (e.pointerType === "mouse" && e.button) return;
    canvas.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, point(e));
    spinLeft = 0;
    roll.x = roll.y = 0;
    const mice = e.pointerType === "mouse";
    if (!mice) setHover(null, null);
    if (fingers.size === 1) {
      press = { ...point(e), at: performance.now() };
      moved = spent = false;
      // What is under the finger answers at once.
      if (mice) return;
      if (site && view.kind === "all") setHover(null, bodyAt(press.x, press.y, 34));
      else if (site) setHover(dotAt(press.x, press.y, 20), null);
    } else moved = true;
  };
  canvas.onpointermove = (e) => {
    const p = point(e);
    const last = fingers.get(e.pointerId);
    if (!last) {
      if (e.pointerType !== "mouse") return;
      mouse = p;
      look();
      return;
    }
    if (mouse) mouse = p;
    if (fingers.size === 1) {
      if (!moved && press && Math.hypot(p.x - press.x, p.y - press.y) < TAP_SLOP) return;
      if (!moved) {
        moved = true;
        setHover(null, null);
        canvas.style.cursor = "grabbing";
        fingers.set(e.pointerId, p);
        return;
      }
      if (spent) return;
      const x = (p.x - last.x) / grip();
      const y = (p.y - last.y) / grip();
      rollBy(x, y);
      roll.x = mix(roll.x, x * 60, 0.35);
      roll.y = mix(roll.y, y * 60, 0.35);
      lastMove = performance.now();
      fingers.set(e.pointerId, p);
      wake();
      return;
    }
    const before = spread();
    fingers.set(e.pointerId, p);
    if (spent || fingers.size > 2) return;
    const now = spread();
    rollBy((now.x - before.x) / grip(), (now.y - before.y) / grip());
    spent = zoomBy(now.d / before.d, now.x, now.y);
  };
  let lastMove = 0;
  const lift = (e: PointerEvent) => {
    if (!fingers.delete(e.pointerId)) return;
    const p = point(e);
    // A click takes what is lit.
    const [d, body] =
      e.pointerType === "mouse" ? [hover, hoverBody] : [dotAt(p.x, p.y, 20), bodyAt(p.x, p.y, 34)];
    if (e.pointerType !== "mouse") setHover(null, null);
    if (!hover && !hoverBody) canvas.style.cursor = "grab";
    if (e.type === "pointerup" && !moved && press) tap(d, body);
    // A finger that stopped before it lifted throws nothing.
    if (performance.now() - lastMove > 70 || still.matches || spent) roll.x = roll.y = 0;
    if (fingers.size) roll.x = roll.y = 0;
    wake();
  };
  canvas.onpointerup = lift;
  canvas.onpointercancel = lift;
  canvas.onpointerleave = (e) => {
    if (e.pointerType !== "mouse") return;
    mouse = null;
    if (!fingers.size) setHover(null, null);
  };
  let wheelRest = 0;
  let wheelAt = -Infinity;
  /** One turn of the wheel is for the page or for the graph, from its start to its end. */
  let wheelPage = false;
  const pageWheel = (e: WheelEvent) => {
    if (e.target === canvas) return;
    wheelAt = performance.now();
    wheelPage = true;
  };
  if (options.scrolls) addEventListener("wheel", pageWheel, { passive: true, capture: true });
  canvas.addEventListener(
    "wheel",
    (e) => {
      const now = performance.now();
      const box = canvas.getBoundingClientRect();
      const fresh = now - wheelAt > 220;
      wheelAt = now;
      const pinch = e.ctrlKey || e.metaKey;
      if (options.scrolls && !pinch) {
        if (fresh) {
          // The page takes it when the graph has nothing left to zoom out, and on the way back up
          // to its top. (A note's small graph stays in view while the page scrolls.)
          const whole = zoom <= least() + 0.01;
          const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
          wheelPage = sideways || (whole && (e.deltaY > 0 || box.top < 0 || (site && scrollY > 0)));
        }
        if (wheelPage) return;
      }
      e.preventDefault();
      if (now < wheelRest) return;
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      const by = Math.exp(-clamp(delta, -60, 60) * (e.ctrlKey ? 0.012 : 0.004));
      if (zoomBy(by, e.clientX - box.left, e.clientY - box.top)) wheelRest = now + 700;
    },
    { passive: false },
  );
  canvas.onkeydown = (e) => {
    const step = 0.28;
    if (e.key === "ArrowLeft") rollBy(-step, 0);
    else if (e.key === "ArrowRight") rollBy(step, 0);
    else if (e.key === "ArrowUp") rollBy(0, -step);
    else if (e.key === "ArrowDown") rollBy(0, step);
    else if (e.key === "+" || e.key === "=") zoomBy(1.25, width / 2, height / 2);
    else if (e.key === "-") zoomBy(0.8, width / 2, height / 2);
    else if (e.key === "Enter") {
      const y = height / 2 - cam.lift;
      tap(dotAt(width / 2, y, 20), bodyAt(width / 2, y, 34));
    } else if (e.key === "Backspace") out();
    else return;
    e.preventDefault();
    wake();
  };

  // --- Labels ------------------------------------------------------------------------------------

  const sizes = new Map<string, { lines: string[]; w: number }>();

  /** The text in at most two lines of `max` pixels. */
  function fold(text: string, font: string, max: number) {
    const key = font + max + text;
    const known = sizes.get(key);
    if (known) return known;
    ctx.font = font;
    const fits = (t: string) => ctx.measureText(t).width <= max;
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let line = "";
    while (words.length) {
      const next = line ? line + " " + words[0] : words[0]!;
      if (!line || fits(next)) {
        line = next;
        words.shift();
      } else if (lines.length) break;
      else {
        lines.push(line);
        line = "";
      }
    }
    if (words.length || !fits(line)) {
      while (line.length > 1 && !fits(line + "…")) line = line.slice(0, -1);
      line = line.trimEnd() + "…";
    }
    lines.push(line);
    const size = { lines, w: Math.max(...lines.map((l) => ctx.measureText(l).width)) };
    sizes.set(key, size);
    return size;
  }
  function write(lines: string[], x: number, y: number, lead: number, alpha: number, ink: string) {
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = rgba(paint.paper, 0.86);
    ctx.lineWidth = 4;
    ctx.fillStyle = ink;
    lines.forEach((line, i) => ctx.strokeText(line, x, y + i * lead));
    lines.forEach((line, i) => ctx.fillText(line, x, y + i * lead));
    ctx.globalAlpha = 1;
  }

  // --- Drawing -----------------------------------------------------------------------------------

  /** Far things are faint. */
  const fog = (vz: number) => mix(0.3, 1, clamp((vz / cam.ext + 1) / 1.7, 0, 1));
  const order = dots.slice();
  let ratio = 1;
  /** How much the pointer is on a note, 0 to 1. */
  let veil = 0;
  /** The notes that are out of their seats, or on the path of a lesson. */
  let lit = new Set<Dot>();

  function project() {
    aim(cam);
    const depth = Math.exp(cam.far) + cam.ground;
    const across = width / 2 + cam.panX;
    const middle = height / 2 - cam.lift + cam.panY;
    for (const d of dots) {
      const v = seenFrom({ x: d.x - cam.x, y: d.y - cam.y, z: d.z - cam.z });
      d.s = focal / Math.max(0.05, depth - v.z);
      d.sx = across + v.x * d.s;
      d.sy = middle - v.y * d.s;
      d.vz = v.z;
      d.face = seenFrom(d.seat).z;
      d.sr = Math.max(d.home || d.hub ? 3 : 1.1, d.r * d.s);
    }
  }

  /** A note is a dot. Home and the maps are bigger, with a ring. */
  function showDot(d: Dot, alpha: number) {
    if (alpha < 0.01) return;
    ctx.globalAlpha = Math.min(1, alpha);
    // A thin edge in the colour of the page keeps the dot clear of the lines under it.
    if (alpha > 0.5) {
      ctx.fillStyle = paint.paper;
      ctx.beginPath();
      ctx.arc(d.sx, d.sy, d.sr * (d.home || d.hub ? 1.55 : 1) + 1.2, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = d.hub && !d.home ? paint.ink : d.fill;
    ctx.beginPath();
    ctx.arc(d.sx, d.sy, d.sr, 0, TAU);
    ctx.fill();
    if (d.home || d.hub) {
      ctx.globalAlpha *= 0.6;
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(d.sx, d.sy, d.sr * 1.55, 0, TAU);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  /** The body of the globe: it veils the far side, and catches light at its edge. */
  function drawBall(alpha: number) {
    const middle = seenFrom({ x: -cam.x, y: -cam.y, z: -cam.z });
    const away = Math.exp(cam.far) + cam.ground - middle.z;
    if (away < 1.05 || alpha < 0.02) return;
    const s = focal / away;
    const x = width / 2 + cam.panX + middle.x * s;
    const y = height / 2 - cam.lift + cam.panY - middle.y * s;
    const r = focal / Math.sqrt(away * away - 1);
    const body = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r);
    body.addColorStop(0, rgba(paint.paper, 0.5 * alpha));
    body.addColorStop(0.8, rgba(paint.paper, 0.62 * alpha));
    body.addColorStop(1, rgba(paint.paper, 0.4 * alpha));
    const light = ctx.createRadialGradient(x, y, r * 0.72, x, y, r);
    light.addColorStop(0, rgba(paint.accent, 0));
    light.addColorStop(1, rgba(paint.accent, 0.1 * alpha));
    for (const fill of [body, light]) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
    }
    const edge = ctx.createLinearGradient(x - r * 0.6, y - r, x + r * 0.6, y + r);
    edge.addColorStop(0, rgba(paint.accent, 0.6 * alpha));
    edge.addColorStop(0.6, rgba(paint.accent, 0.12 * alpha));
    edge.addColorStop(1, rgba(paint.accent, 0.2 * alpha));
    ctx.strokeStyle = edge;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.stroke();
  }

  function draw() {
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = ctx.lineJoin = "round";
    project();
    const line = (a: Dot, b: Dot) => {
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
    };
    order.sort((a, b) => a.vz - b.vz);
    const focus = view.kind === "note" ? view.dot : null;
    lit = new Set<Dot>(focus ? [focus, ...rolling] : walk);

    if (site) {
      const shell = home ? home.a : 0;
      const strength = (b: Body | null) => b?.k ?? 1;
      const stroke = (links: [Dot, Dot][], color: string, alpha: number) => {
        if (alpha < 0.02) return;
        ctx.strokeStyle = rgba(color, alpha);
        ctx.beginPath();
        for (const [d, e] of links) {
          if (d.face + e.face > 0.5 && !lit.has(d) && !lit.has(e)) line(d, e);
        }
        ctx.stroke();
      };
      /** The far side is dots alone. The near side has lines too: more of them from close by. */
      const half = (front: boolean) => {
        for (const b of front ? bodies : []) {
          const color = b.notes[0]?.fill ?? paint.ink;
          // An area that is dimmed has no lines.
          const alpha = clamp((b.a * strength(b) - 0.4) / 0.6, 0, 1) * mix(1, 0.2, veil);
          const close = view.kind === "area" ? clamp((zoom - 0.9) / 1.4, 0.12, 1) : 0;
          ctx.lineWidth = 1;
          stroke(b.net, color, alpha * 0.6);
          ctx.lineWidth = 0.7;
          stroke(b.rest, color, alpha * 0.34 * close);
        }
        for (const maps of [false, true]) {
          for (const d of order) {
            if (d.hub !== maps || d.home || lit.has(d) || d.face > 0.25 !== front) continue;
            showDot(d, d.a * d.k * strength(d.body) * (front ? mix(0.55, 1, facing(d)) : 0.38));
          }
        }
      };
      half(false);
      drawBall(shell);
      if (home && !lit.has(home)) showDot(home, home.a * strength(null) * 0.9);
      // The area under the finger shows where it leads, on this side of the globe.
      for (const b of bodies) {
        if (b.lit < 0.02) continue;
        ctx.strokeStyle = rgba(b.notes[0]?.fill ?? paint.ink, 0.16 * b.lit);
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (const [d, e] of b.across) if (d.face > 0.3 && e.face > 0.3) line(d, e);
        ctx.stroke();
      }
      half(true);
      // The note under the finger, and the notes it links to.
      for (const h of dots) {
        if (h.lit < 0.02 || lit.has(h)) continue;
        const near = h.near.filter((d) => !d.home);
        const seen = (d: Dot) => h.lit * mix(0.25, 1, facing(d));
        ctx.lineWidth = 1.4;
        for (const d of near) {
          ctx.strokeStyle = rgba(h.fill, 0.9 * seen(d));
          ctx.beginPath();
          line(h, d);
          ctx.stroke();
        }
        for (const d of near) showDot(d, Math.max(d.a * facing(d), seen(d)));
        showDot(h, Math.max(h.a, h.lit));
      }
    }
    // The path of a lesson.
    if (view.kind === "route") {
      ctx.strokeStyle = rgba(paint.accent, 0.8);
      ctx.lineWidth = 2;
      ctx.beginPath();
      walk.forEach((d, i) => i && line(walk[i - 1]!, d));
      ctx.stroke();
      for (const d of order) if (lit.has(d)) showDot(d, d.a);
    }

    // The note in view and the notes it links to.
    if (focus) {
      // Far notes are faint, but not when the pointer asks for them.
      const shown = (d: Dot) => d.a * d.k * mix(fog(d.vz), 1, Math.max(d.lit, veil * d.toK));
      const ringed = order.filter((d) => d !== focus && lit.has(d));
      if (ringed.length < 40) {
        ctx.strokeStyle = rgba(paint.ink, 0.1 * mix(1, 0.3, veil));
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (const d of ringed) for (const e of d.near) if (d.id < e.id && lit.has(e)) line(d, e);
        ctx.stroke();
      }
      for (const h of ringed) {
        if (h.lit < 0.02) continue;
        ctx.strokeStyle = rgba(h.fill, 0.75 * h.lit);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (const e of h.near) if (e !== focus && lit.has(e)) line(h, e);
        ctx.stroke();
      }
      const spokes = (front: boolean) => {
        ringed.forEach((d) => {
          if (d.vz >= focus.vz !== front) return;
          const alpha = shown(d) * mix(0.85, 1, d.lit);
          const beam = ctx.createLinearGradient(focus.sx, focus.sy, d.sx, d.sy);
          beam.addColorStop(0, rgba(focus.fill, alpha * 0.35));
          beam.addColorStop(1, rgba(d.fill, alpha));
          ctx.strokeStyle = beam;
          ctx.lineWidth = mix(1.2, 2.4, d.lit);
          ctx.beginPath();
          line(focus, d);
          ctx.stroke();
        });
      };
      spokes(false);
      for (const d of ringed) if (d.vz < focus.vz) showDot(d, shown(d));
      spokes(true);
      showDot(focus, focus.a);

      for (const d of ringed) if (d.vz >= focus.vz) showDot(d, shown(d));
    }
    drawLabels(focus);
  }

  let labelsMove = false;
  function drawLabels(focus: Dot | null) {
    const small = width < 600;
    const placed: Rect[] = [];
    const free = (r: Rect, gap = 3) =>
      r.left > 3 &&
      r.right < width - 3 &&
      r.top > 3 &&
      r.bottom < height - 3 - cam.lift * 2 &&
      !placed.some((p) => overlaps(p, r, gap));
    const boxOf = (x: number, y: number, w: number, h: number): Rect => ({
      left: x - w / 2,
      top: y,
      right: x + w / 2,
      bottom: y + h,
    });
    const ease = (now: number, want: number) => {
      const next = still.matches ? want : now + (want - now) * 0.16;
      if (Math.abs(next - want) < 0.02) return want;
      labelsMove = true;
      return next;
    };
    // Room for the buttons in the top corners.
    placed.push({ left: 0, top: 0, right: site ? 56 : 0, bottom: site ? 52 : 0 });
    placed.push({ left: width - 52, top: 0, right: width, bottom: 52 });
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    // Names of the areas on this side of the globe, under their maps.
    for (const b of bodies.slice().sort((a, b) => b.hub!.vz - a.hub!.vz)) {
      const { hub } = b;
      if (!hub) continue;
      const font = `600 ${small ? 13.5 : 16}px ${paint.title}`;
      const { w } = fold(b.label, font, 400);
      const rect = boxOf(hub.sx, hub.sy + hub.sr * 1.55 + 3, w, small ? 16 : 18);
      const shift = Math.max(0, 5 - rect.left) - Math.max(0, rect.right - width + 5);
      rect.left += shift;
      rect.right += shift;
      const want = view.kind === "all" && hub.face > 0.2 && free(rect);
      if (want) placed.push(rect);
      b.la = ease(b.la, want ? 1 : 0);
      b.rect = want ? rect : null;
      if (b.la < 0.02) continue;
      ctx.font = font;
      const dim = (1 + 2 * b.k) / 3;
      write([b.label], (rect.left + rect.right) / 2, rect.top, 16, b.la * dim, paint.ink);
    }
    // Names of the notes. `want` in order of rank; each takes the first free place round its dot.
    const size = small || !site ? 12.5 : 13.5;
    const lead = size * 1.16;
    const wide = !site ? 112 : small ? 108 : 150;
    const plain = `500 ${size}px ${paint.font}`;
    const strong = `700 ${size + (site ? 2.5 : 1)}px ${paint.font}`;
    for (const d of dots) d.wantLabel = false;
    /** The dots in front, which a name should not hide. */
    const solid =
      view.kind === "area"
        ? view.body.notes.filter((d) => d.face > 0.3)
        : rolling.filter((d) => d.vz > 0);
    const boxOfDot = (d: Dot): Rect => boxOf(d.sx, d.sy - d.sr * 0.8, d.sr * 1.6, d.sr * 1.6);
    const middle = focus ?? (view.kind === "area" ? view.body.hub : null);
    if (middle) placed.push(boxOfDot(middle));

    /** The names stay where they are while the pointer is on a note; those in its way go. */
    const calm = !!hover && Math.abs(goal.far - cam.far) < 0.01;
    const widthOf = (d: Dot) => (d === focus || d === hover ? wide * 1.5 : wide);
    const place = (d: Dot, font: string, step: number, how?: "must" | "kept") => {
      if (how === "kept" && !d.named) return;
      const { lines, w } = fold(d.title, font, widthOf(d));
      const h = lines.length * step;
      const gap = d.sr + 3;
      const spots = [
        { x: 0, y: gap },
        { x: 0, y: -gap - h },
        { x: gap + w / 2 + 2, y: -h / 2 },
        { x: -gap - w / 2 - 2, y: -h / 2 },
      ];
      // The place it had stays its first choice, so that names do not jump.
      // First a place that hides no other note, then any free place.
      const tries =
        d === focus
          ? [8]
          : how === "kept"
            ? [d.spot + 4]
            : [...(how ? [d.spot + 4] : []), d.spot, 0, 1, 2, 3, d.spot + 4, 4, 5, 6, 7];
      if (how === "must" && d !== focus) tries.push(d.spot + 8);
      for (const i of tries) {
        const s = { ...spots[i % 4]! };
        const forced = i > 7;
        // A name that has to show stays inside the picture.
        if (forced)
          s.x = clamp(s.x, 4 + w / 2 - d.sx, Math.max(4 + w / 2, width - 4 - w / 2) - d.sx);
        const rect = boxOf(d.sx + s.x, d.sy + s.y, w, h);
        if (!forced && !free(rect)) continue;
        if (i < 4 && solid.some((o) => o !== d && overlaps(boxOfDot(o), rect))) continue;
        if (d.la < 0.05) {
          d.lx = s.x;
          d.ly = s.y;
        }
        d.spot = i % 4;
        d.lx = Math.abs(s.x - d.lx) < 0.5 ? s.x : ((labelsMove = true), mix(d.lx, s.x, 0.2));
        d.ly = Math.abs(s.y - d.ly) < 0.5 ? s.y : ((labelsMove = true), mix(d.ly, s.y, 0.2));
        d.wantLabel = true;
        d.rect = rect;
        placed.push(rect);
        return;
      }
    };
    /** The note under the pointer, the notes it links to, then the others. */
    const placeAll = (ranked: Dot[]) => {
      if (hover && hover !== focus) place(hover, strong, lead * 1.15, "must");
      const near = new Set(hover && hover !== focus ? hover.near : []);
      for (const d of ranked) if (near.has(d)) place(d, plain, lead);
      for (const d of ranked) if (!near.has(d)) place(d, plain, lead, calm ? "kept" : undefined);
    };

    if (view.kind === "area") {
      const { body } = view;
      // The names nearest to the middle of the picture first: a turn of the globe shows new ones.
      const front = body.notes
        .filter((d) => d.face > 0.35 && d !== hover)
        .map((d) => ({
          d,
          rank:
            Math.min(40, d.near.length) / 60 -
            Math.hypot(d.sx - width / 2, d.sy - height / 2 + cam.lift) / width +
            (d.la > 0.3 ? 0.2 : 0),
        }))
        .sort((a, b) => b.rank - a.rank);
      placeAll(front.slice(0, 60).map(({ d }) => d));
    } else if (focus) {
      place(focus, strong, lead * 1.18, "must");
      const ringed = rolling
        .filter((d) => d !== hover && d.vz > -ORBIT * (rolling.length > 16 ? 0.25 : 1.1))
        .map((d) => ({ d, rank: d.vz + (d.la > 0.3 ? 0.12 : 0) }))
        .sort((a, b) => b.rank - a.rank);
      placeAll(ringed.map(({ d }) => d));
    } else if (view.kind === "route") {
      const { stops, index } = view;
      place(stops[index]!, strong, lead * 1.15, "must");
      for (const d of stops) if (d !== stops[index]) place(d, plain, lead);
    }
    if (!hover) for (const d of dots) d.named = d.wantLabel;

    for (const d of order) {
      if (!d.wantLabel) d.rect = null;
      if (!d.wantLabel && d.la === 0) continue;
      d.la = ease(d.la, d.wantLabel ? 1 : 0);
      if (d.la < 0.02) continue;
      const big = d === focus || d === hover || (view.kind === "route" && d.toR === FOCUS_R);
      const font = big ? strong : plain;
      const { lines } = fold(d.title, font, widthOf(d));
      ctx.font = font;
      const step = big ? lead * 1.16 : lead;
      const strength = d.la * Math.min(1, d.a * 1.2) * d.k * (big ? 1 : mix(0.4, 1, fog(d.vz)));
      write(lines, d.sx + d.lx, d.sy + d.ly, step, strength, paint.ink);
    }
  }

  // --- Time --------------------------------------------------------------------------------------

  let frame = 0;
  let last = 0;
  let onScreen = true;
  let ended = false;

  /** One step of everything that moves. True while something still moves. */
  function step(dt: number): boolean {
    let moving = false;
    const jump = still.matches;
    const k = jump ? 1 : 1 - Math.exp(-dt * 7.5);
    for (const key of camKeys) {
      mid[key] += (goal[key] - mid[key]) * k;
      cam[key] += (mid[key] - cam[key]) * k;
      if (Math.abs(goal[key] - cam[key]) > (inPixels.has(key) ? 0.2 : 0.0004)) moving = true;
      else if (Math.abs(goal[key] - mid[key]) < 0.0002) cam[key] = mid[key] = goal[key];
    }
    const kp = jump ? 1 : 1 - Math.exp(-dt * 4.6);
    const ka = jump ? 1 : 1 - Math.exp(-dt * 6);
    // The answer to the pointer: quick, but never a blink.
    const kh = jump ? 1 : 1 - Math.exp(-dt * 14);
    const near = (now: number, want: number) => {
      if (Math.abs(want - now) < 0.004) return want;
      moving = true;
      return now + (want - now) * kh;
    };
    for (const d of dots) {
      const far = Math.abs(d.to.x - d.x) + Math.abs(d.to.y - d.y) + Math.abs(d.to.z - d.z);
      if (far > 0.0006) {
        d.x += (d.to.x - d.x) * kp;
        d.y += (d.to.y - d.y) * kp;
        d.z += (d.to.z - d.z) * kp;
        moving = true;
      }
      d.a += (d.toA - d.a) * ka;
      d.r += (d.toR - d.r) * ka;
      if (Math.abs(d.toA - d.a) > 0.004) moving = true;
      else d.a = d.toA;
      d.k = near(d.k, d.toK);
      d.lit = near(d.lit, d === hover ? 1 : 0);
    }
    for (const b of bodies) {
      b.a += (b.toA - b.a) * ka;
      if (Math.abs(b.toA - b.a) > 0.004) moving = true;
      b.k = near(b.k, hoverBody && hoverBody !== b ? 0.35 : 1);
      b.lit = near(b.lit, b === hoverBody ? 1 : 0);
    }
    veil = near(veil, hover ? 1 : 0);
    if (!fingers.size && (roll.x || roll.y)) {
      rollBy(roll.x * dt, roll.y * dt);
      const slow = Math.exp(-dt * 2.6);
      roll.x *= slow;
      roll.y *= slow;
      if (Math.hypot(roll.x, roll.y) < 0.012) roll.x = roll.y = 0;
      moving = true;
    }
    if (spinLeft > 0 && !mouse && view.kind === "all" && !jump) {
      const turn = Math.min(0.11, spinLeft * 0.5 + 0.01) * dt;
      spinLeft -= turn;
      for (const c of [cam, mid, goal]) c.yaw -= turn;
      moving = true;
    }
    return moving;
  }

  function tick(now: number) {
    frame = 0;
    if (ended || !onScreen || !width || !height) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    labelsMove = false;
    const moving = step(dt);
    draw();
    if (moving || labelsMove) frame = requestAnimationFrame(tick);
    else {
      last = 0;
      // The picture came to rest under a mouse that did not move.
      look();
    }
  }
  /** Draws until nothing moves. At rest nothing runs. */
  function wake() {
    if (!frame && !ended) frame = requestAnimationFrame(tick);
  }

  function resize() {
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    if (!w || !h || (w === width && h === height)) return;
    width = w;
    height = h;
    ratio = Math.min(devicePixelRatio || 1, w * h > 700000 ? 2 : 3);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    if (site && !card.hidden) goal.lift = card.offsetHeight / 2 + 4;
    layout();
    // The size changed, not the place: no flight.
    cam.far = mid.far = goal.far;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    tick(performance.now());
  }
  const sizeWatch = new ResizeObserver(resize);
  const screenWatch = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)!.isIntersecting;
    last = 0;
    if (onScreen) wake();
  });

  const first = options.focus ? byId.get(options.focus) : undefined;
  if (first && !first.home) {
    if (site && first.hub && first.body?.notes.length) show({ kind: "area", body: first.body });
    else show({ kind: "note", dot: first });
  } else {
    show({ kind: "all" });
    spinLeft = TAU;
  }
  sizeWatch.observe(viewport);
  screenWatch.observe(viewport);
  document.fonts?.ready.then(() => {
    sizes.clear();
    wake();
  });
  if (first && !first.home) {
    // Start at the note, not on a flight to it.
    resize();
    Object.assign(cam, goal);
    Object.assign(mid, goal);
    Object.assign(first, first.to);
    for (const d of first.near) Object.assign(d, { x: first.x, y: first.y, z: first.z });
  }

  return {
    /** Follows a new theme. */
    recolor() {
      paint = options.paint();

      sizes.clear();
      dress();

      wake();
    },
    /** Shows a lesson's path, or goes back to the whole. */
    route(state: SpaceRoute | null) {
      if (state) {
        const all = state.slugs.map((slug) => byId.get(slug)!);
        const stops = state.positions.map((i) => all[i]!);
        trail.length = 0;
        show({ kind: "route", walk: all, stops, index: state.index });
      } else if (view.kind === "route") show({ kind: "all" });
    },
    dispose() {
      ended = true;
      removeEventListener("wheel", pageWheel, { capture: true });
      cancelAnimationFrame(frame);
      sizeWatch.disconnect();
      screenWatch.disconnect();
      host.replaceChildren();
      delete host.dataset.level;
    },
  };
}
