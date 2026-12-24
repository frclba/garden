// Gives every note a seat on a globe of radius 1: each area is one land, each group is one part of
// its land, and notes that link to each other sit close.

export interface Vec {
  x: number;
  y: number;
  z: number;
}

export interface Seated {
  near: Seated[];
  group: string;
  seat: Vec;
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

function unit(v: Vec): Vec {
  const l = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / l, y: v.y / l, z: v.z / l };
}

/** Place `i` of `n` places spread evenly on a ball of radius 1. */
export function ballPlace(i: number, n: number): Vec {
  const y = 1 - (2 * (i + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  return { x: r * Math.sin(i * GOLDEN), y, z: r * Math.cos(i * GOLDEN) };
}

const apart = (a: Vec, b: Vec) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2;
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

/**
 * Cuts places into lands of these sizes. Each land is one piece: a place goes to the nearest middle,
 * and a land that is too small pulls harder until it has its size. Moves `middles` as it goes.
 */
function carve(places: Vec[], sizes: number[], middles: Vec[], all: number) {
  const pull = sizes.map((size) => (4 * size) / all);
  const wanted = sizes.map((size) => (size * places.length) / sum(sizes));
  for (let round = 0; round < 70; round++) {
    const got = sizes.map(() => ({ x: 0, y: 0, z: 0, count: 0 }));
    for (const p of places) {
      let land = got[0]!;
      let low = Infinity;
      middles.forEach((middle, i) => {
        const cost = apart(p, middle) - pull[i]!;
        if (cost < low) [land, low] = [got[i]!, cost];
      });
      land.x += p.x;
      land.y += p.y;
      land.z += p.z;
      land.count++;
    }
    got.forEach((land, i) => {
      pull[i]! += (2.2 * (wanted[i]! - land.count)) / all;
      if (!land.count) return;
      const to = unit(land);
      const from = middles[i]!;
      middles[i] = unit({
        x: from.x + (to.x - from.x) * 0.3,
        y: from.y + (to.y - from.y) * 0.3,
        z: from.z + (to.z - from.z) * 0.3,
      });
    });
  }
  // The best places first, so that the empty ones are left on the borders.
  const lands: Vec[][] = sizes.map(() => []);
  const bids = places.flatMap((place, spot) =>
    middles.map((middle, land) => ({
      place,
      spot,
      land,
      cost: apart(place, middle) - pull[land]!,
    })),
  );
  const used = new Set<number>();
  for (const { place, spot, land } of bids.sort((a, b) => a.cost - b.cost)) {
    if (used.has(spot) || lands[land]!.length === sizes[land]) continue;
    used.add(spot);
    lands[land]!.push(place);
  }
  return lands;
}

/** Seats the notes of each area, and returns the middle of each land. The north pole stays free. */
export function seatNotes(areas: Seated[][]): Vec[] {
  const total = sum(areas.map((notes) => notes.length));
  const all = Math.ceil(total * 1.6);
  const places = Array.from({ length: all }, (_, i) => ballPlace(i, all)).filter((p) => p.y < 0.93);
  // An area gets some more places than notes. The empty ones are the sea between two lands.
  const sizes = areas.map((notes) => Math.ceil(notes.length * 1.12) + 1);
  const middles = areas.map((_, i) => ballPlace(i, areas.length));
  carve(places, sizes, middles, all);

  // Two areas with many links between them become neighbours.
  const areaOf = new Map(areas.flatMap((notes, i) => notes.map((d) => [d, i] as const)));
  const ties = areas.map(() => areas.map(() => 0));
  for (const [d, i] of areaOf) {
    for (const n of d.near) {
      const j = areaOf.get(n);
      if (j !== undefined && j !== i) ties[i]![j]!++;
    }
  }
  const strain = () =>
    sum(ties.flatMap((row, i) => row.map((tie, j) => tie * apart(middles[i]!, middles[j]!))));
  for (let best = strain(), better = true; better;) {
    better = false;
    for (let i = 0; i < areas.length; i++) {
      for (let j = 0; j < i; j++) {
        [middles[i], middles[j]] = [middles[j]!, middles[i]!];
        const now = strain();
        if (now < best - 1e-6) [best, better] = [now, true];
        else [middles[i], middles[j]] = [middles[j]!, middles[i]!];
      }
    }
  }

  const lands = carve(places, sizes, middles, all);
  const groups: Seated[][] = [];
  areas.forEach((notes, i) => {
    const byName = new Map<string, Seated[]>();
    for (const d of notes) byName.set(d.group, [...(byName.get(d.group) ?? []), d]);
    const mine = [...byName.values()].sort((a, b) => b.length - a.length);
    // The place in the very middle is for the map of the area.
    const land = lands[i]!.slice(1, notes.length + 1);
    const starts = mine.map((_, k) => land[Math.floor(((k + 0.5) / mine.length) * land.length)]!);
    const parts = carve(
      land,
      mine.map((group) => group.length),
      starts,
      all,
    );
    mine.forEach((group, k) => {
      group.forEach((d, n) => (d.seat = parts[k]![n]!));
      if (group.length > 1) groups.push(group);
    });
  });

  // Two notes of a group trade seats when that makes their links shorter.
  let seed = 7;
  const random = (n: number) => {
    seed = (seed * 48271) % 2147483647;
    return seed % n;
  };
  const cost = (d: Seated, at: Vec) => d.near.reduce((far, n) => far + apart(at, n.seat), 0);
  for (const group of groups) {
    for (let i = 0; i < group.length * 24; i++) {
      const a = group[random(group.length)]!;
      const b = group[random(group.length)]!;
      if (a === b) continue;
      const now = cost(a, a.seat) + cost(b, b.seat);
      if (cost(a, b.seat) + cost(b, a.seat) < now) [a.seat, b.seat] = [b.seat, a.seat];
    }
  }
  return middles;
}
