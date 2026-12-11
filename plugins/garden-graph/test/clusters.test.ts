import { describe, expect, it } from "vitest";
import {
  anchorRadius,
  clusterAnchors,
  clusterLayout,
  CROSS_LINK_SHARE,
  crossCluster,
  HUB_STRENGTH,
  hubForce,
  isHub,
  linkStrength,
  LOOSE_SHARE,
  mostCommon,
  nodeGroups,
  parentFolders,
  readClusterTags,
  readHubTag,
  sameCluster,
  type ClusterNode,
  type SimulationNode,
} from "../src/components/scripts/clusters";
import { readColorGroups } from "../src/components/scripts/colorGroups";

const colorGroups = readColorGroups([
  { tag: "map", color: "var(--dark)" },
  { tag: "area/agency", color: "#FA5252" },
  { tag: "area/mind", color: "#7950F2" },
  { tag: "area/tech", color: "#228BE6" },
]);
const clusterTags = readClusterTags(undefined, colorGroups, "map");

describe("readHubTag", () => {
  it("defaults to map, normalises a tag, and turns hubs off with an empty tag", () => {
    expect(readHubTag(undefined)).toBe("map");
    expect(readHubTag(null)).toBe("map");
    expect(readHubTag("#Hub/MOC")).toBe("hub/moc");
    expect(readHubTag("")).toBe("");
  });
});

describe("readClusterTags", () => {
  it("defaults to the colour groups' tags without the hub tag", () => {
    expect(clusterTags).toEqual(["area/agency", "area/mind", "area/tech"]);
  });

  it("leaves out tags nested under the hub tag, and keeps all with no hub tag", () => {
    const groups = readColorGroups([
      { tag: "map/area", color: "red" },
      { tag: "area/mind", color: "blue" },
    ]);
    expect(readClusterTags(undefined, groups, "map")).toEqual(["area/mind"]);
    expect(readClusterTags(undefined, groups, "")).toEqual(["map/area", "area/mind"]);
  });

  it("uses a given list as is: normalised, in order, without duplicates or non-tags", () => {
    expect(
      readClusterTags(["#Area/Tech", "area/agency", "area/tech", "", 3, "map"], colorGroups, "map"),
    ).toEqual(["area/tech", "area/agency", "map"]);
    expect(readClusterTags([], colorGroups, "map")).toEqual([]);
  });
});

describe("isHub", () => {
  it("finds the hub tag, or a tag nested under it", () => {
    expect(isHub(["map", "area/agency"], "map")).toBe(true);
    expect(isHub(["#Map/Area"], "map")).toBe(true);
    expect(isHub(["maps"], "map")).toBe(false);
    expect(isHub(["map"], "")).toBe(false);
    expect(isHub(undefined, "map")).toBe(false);
  });
});

describe("parentFolders", () => {
  it("lists the folders a page or folder page is in, outermost first", () => {
    expect(parentFolders("a/b/c")).toEqual(["a/", "a/b/"]);
    expect(parentFolders("a/b/")).toEqual(["a/"]);
    expect(parentFolders("a")).toEqual([]);
    expect(parentFolders("/")).toEqual([]);
  });
});

describe("mostCommon", () => {
  it("gives the index with the most votes, or -1 on a tie or no votes", () => {
    expect(
      mostCommon(
        new Map([
          [2, 3],
          [0, 1],
        ]),
      ),
    ).toBe(2);
    expect(
      mostCommon(
        new Map([
          [2, 2],
          [0, 2],
        ]),
      ),
    ).toBe(-1);
    expect(mostCommon(new Map())).toBe(-1);
    expect(mostCommon(undefined)).toBe(-1);
  });
});

describe("nodeGroups: cluster assignment", () => {
  const pages = new Map<string, { tags?: string[] }>([
    ["a", { tags: ["area/agency"] }],
    ["b", { tags: ["area/mind/stoicism"] }],
    ["c", { tags: ["area/tech", "area/agency"] }],
    ["d", { tags: ["map", "area/mind"] }],
    ["e", { tags: ["book"] }],
    ["f", {}],
  ]);
  const groups = nodeGroups(pages.keys(), pages, colorGroups, clusterTags);

  it("puts a page in the cluster of its cluster tag, a nested tag too", () => {
    expect(groups.get("a")).toEqual({ colorGroup: 1, cluster: 0 });
    expect(groups.get("b")).toEqual({ colorGroup: 2, cluster: 1 });
  });

  it("takes the first cluster tag in clusterTags order, as colour groups do", () => {
    expect(groups.get("c")).toEqual({ colorGroup: 1, cluster: 0 });
  });

  it("gives a hub its area's cluster and the hub's colour group", () => {
    expect(groups.get("d")).toEqual({ colorGroup: 0, cluster: 1 });
  });

  it("leaves a page without a cluster tag out of every cluster", () => {
    expect(groups.get("e")).toEqual({ colorGroup: -1, cluster: -1 });
    expect(groups.get("f")).toEqual({ colorGroup: -1, cluster: -1 });
  });

  it("follows the order of an explicit clusterTags list", () => {
    const reordered = readClusterTags(["area/tech", "area/agency"], colorGroups, "map");
    const regrouped = nodeGroups(["c", "b"], pages, colorGroups, reordered);
    expect(regrouped.get("c")).toEqual({ colorGroup: 1, cluster: 0 });
    expect(regrouped.get("b")).toEqual({ colorGroup: 2, cluster: -1 });
  });

  it("puts a tag node in the cluster of its tag, in no colour group", () => {
    const tagGroups = nodeGroups(
      ["tags/area/mind", "tags/area/mind/stoicism", "tags/book"],
      pages,
      colorGroups,
      clusterTags,
    );
    expect(tagGroups.get("tags/area/mind")).toEqual({ colorGroup: -1, cluster: 1 });
    expect(tagGroups.get("tags/area/mind/stoicism")).toEqual({ colorGroup: -1, cluster: 1 });
    expect(tagGroups.get("tags/book")).toEqual({ colorGroup: -1, cluster: -1 });
  });
});

describe("nodeGroups: folder pages without tags", () => {
  const pages = new Map<string, { tags?: string[] }>([
    ["/", { tags: [] }],
    ["notes/", { tags: [] }],
    ["notes/a", { tags: ["area/agency"] }],
    ["notes/b", { tags: ["area/agency"] }],
    ["notes/c", { tags: ["area/mind"] }],
    ["notes/d", { tags: [] }],
    ["notes/e", { tags: ["book"] }],
    // a subfolder's pages count for the folders above it
    ["notes/deep/", { tags: [] }],
    ["notes/deep/x", { tags: ["area/tech"] }],
    // a folder page with tags keeps its own
    ["tagged/", { tags: ["area/tech"] }],
    ["tagged/y", { tags: ["area/mind"] }],
    // two groups tie: none
    ["split/", {}],
    ["split/p", { tags: ["area/agency"] }],
    ["split/q", { tags: ["area/mind"] }],
    // the maps folder: all maps (one colour group), each in another cluster (a tie)
    ["maps/", { tags: [] }],
    ["maps/agency", { tags: ["map", "area/agency"] }],
    ["maps/mind", { tags: ["map", "area/mind"] }],
    // no page with a group: none
    ["empty/", { tags: [] }],
    ["empty/z", { tags: [] }],
    // a similar slug is not in the folder
    ["notes-x/", { tags: [] }],
    ["tags/", { tags: [] }],
    ["tags/area/agency", { tags: [] }],
  ]);
  const groups = nodeGroups(pages.keys(), pages, colorGroups, clusterTags);

  it("takes the most common colour group and cluster of the pages in its folder", () => {
    expect(groups.get("notes/")).toEqual({ colorGroup: 1, cluster: 0 });
  });

  it("counts the pages of subfolders, and gives subfolders their own pages' groups", () => {
    expect(groups.get("notes/deep/")).toEqual({ colorGroup: 3, cluster: 2 });
  });

  it("keeps a folder page's own tags", () => {
    expect(groups.get("tagged/")).toEqual({ colorGroup: 3, cluster: 2 });
  });

  it("gives none on a tie, decided separately for the colour group and the cluster", () => {
    expect(groups.get("split/")).toEqual({ colorGroup: -1, cluster: -1 });
    expect(groups.get("maps/")).toEqual({ colorGroup: 0, cluster: -1 });
  });

  it("gives none when no page in the folder has a group", () => {
    expect(groups.get("empty/")).toEqual({ colorGroup: -1, cluster: -1 });
    expect(groups.get("notes-x/")).toEqual({ colorGroup: -1, cluster: -1 });
  });

  it("does not treat the home page or the tag index as folders", () => {
    expect(groups.get("/")).toEqual({ colorGroup: -1, cluster: -1 });
    expect(groups.get("tags/")).toEqual({ colorGroup: -1, cluster: -1 });
  });

  it("counts every page of the site, not only the nodes asked for", () => {
    const one = nodeGroups(["notes/"], pages, colorGroups, clusterTags);
    expect([...one.keys()]).toEqual(["notes/"]);
    expect(one.get("notes/")).toEqual({ colorGroup: 1, cluster: 0 });
  });

  it("follows the colour groups it is given (e.g. only the usable ones)", () => {
    const usable = colorGroups.filter((group) => !["area/agency", "area/tech"].includes(group.tag));
    // the agency and tech pages no longer vote for a colour group: the mind page is left
    // (area/mind is group 1 of [map, area/mind]); the clusters do not change
    expect(nodeGroups(["notes/"], pages, usable, clusterTags).get("notes/")).toEqual({
      colorGroup: 1,
      cluster: 0,
    });
  });
});

describe("clusterAnchors / anchorRadius", () => {
  it("puts the anchors evenly on the circle, the first at the top, then clockwise", () => {
    const anchors = clusterAnchors(4, 100);
    const expected = [
      [0, -100],
      [100, 0],
      [0, 100],
      [-100, 0],
    ];
    expect(anchors).toHaveLength(4);
    anchors.forEach((point, i) => {
      expect(point.x).toBeCloseTo(expected[i]![0]!);
      expect(point.y).toBeCloseTo(expected[i]![1]!);
    });
    expect(clusterAnchors(0, 100)).toEqual([]);
  });

  it("leaves the gap between neighbouring islands, and between each island and the centre", () => {
    const radii = [50, 30, 80, 20, 60];
    const gap = 10;
    const radius = anchorRadius(radii, 40, gap);
    const anchors = clusterAnchors(radii.length, radius);
    for (let i = 0; i < radii.length; i++) {
      const j = (i + 1) % radii.length;
      const distance = Math.hypot(anchors[i]!.x - anchors[j]!.x, anchors[i]!.y - anchors[j]!.y);
      expect(distance).toBeGreaterThanOrEqual(radii[i]! + radii[j]! + gap - 1e-9);
      expect(radius).toBeGreaterThanOrEqual(radii[i]! + 40 + gap);
    }
    // one island sits off the centre island; none needs no circle
    expect(anchorRadius([50], 40, 10)).toBe(100);
    expect(anchorRadius([], 40, 10)).toBe(0);
  });
});

describe("clusterLayout", () => {
  const options = { strength: 0.5, repelForce: 0.5, linkDistance: 30 };
  const node = (cluster: number, extra: Partial<ClusterNode> = {}): ClusterNode => ({
    cluster,
    hub: false,
    center: false,
    ...extra,
  });

  it("is off with no strength or no node in a cluster", () => {
    expect(clusterLayout([node(0)], { ...options, strength: 0 })).toBeNull();
    expect(clusterLayout([node(-1), node(-1)], options)).toBeNull();
    expect(clusterLayout([], options)).toBeNull();
  });

  it("pulls each page to its cluster's anchor, only clusters with pages get one", () => {
    // clusters 0, 2 and 5 have pages: three anchors, a third of the circle apart
    const nodes = [node(0), node(2), node(5), node(2), node(0, { hub: true })];
    const layout = clusterLayout(nodes, options)!;
    expect(layout.anchors).toHaveLength(3);
    const [a0, a2, a5] = layout.anchors;
    expect(layout.targets[0]).toEqual({ ...a0, strength: 0.5 });
    expect(layout.targets[1]).toEqual({ ...a2, strength: 0.5 });
    expect(layout.targets[2]).toEqual({ ...a5, strength: 0.5 });
    expect(layout.targets[3]).toEqual({ ...a2, strength: 0.5 });
    // a hub goes to its anchor too (hubForce then pulls it to its island's middle)
    expect(layout.targets[4]).toEqual({ ...a0, strength: 0.5 });
    // the first cluster at the top
    expect(a0!.x).toBeCloseTo(0);
    expect(a0!.y).toBeLessThan(0);
  });

  it("pulls the centre node hard to the middle, and nodes in no cluster gently", () => {
    const nodes = [
      node(-1, { center: true, hub: true }),
      node(-1),
      node(1, { center: true }),
      node(1),
    ];
    const layout = clusterLayout(nodes, options)!;
    expect(layout.targets[0]).toEqual({ x: 0, y: 0, strength: HUB_STRENGTH });
    expect(layout.targets[1]).toEqual({ x: 0, y: 0, strength: 0.5 * LOOSE_SHARE });
    // the centre node stays in the middle even when it is in a cluster
    expect(layout.targets[2]).toEqual({ x: 0, y: 0, strength: HUB_STRENGTH });
    expect(layout.targets[3]!.strength).toBe(0.5);
  });

  it("spreads the anchors wider for larger islands and stronger repulsion", () => {
    const small = clusterLayout([node(0), node(1)], options)!;
    const many = clusterLayout(
      [...Array(200)].map((_, i) => node(i % 2)),
      options,
    )!;
    const repelled = clusterLayout([node(0), node(1)], { ...options, repelForce: 2 })!;
    const radius = (layout: typeof small) => Math.hypot(layout.anchors[0]!.x, layout.anchors[0]!.y);
    expect(radius(many)).toBeGreaterThan(radius(small));
    expect(radius(repelled)).toBeGreaterThan(radius(small));
    expect(many.extent).toBeGreaterThan(radius(many));
    expect(many.chargeRange).toBeGreaterThan(0);
  });
});

describe("links between clusters", () => {
  it("tells links between two clusters from links inside one", () => {
    expect(crossCluster(0, 1)).toBe(true);
    expect(crossCluster(1, 1)).toBe(false);
    expect(crossCluster(-1, 1)).toBe(false);
    expect(crossCluster(-1, -1)).toBe(false);
    expect(sameCluster(1, 1)).toBe(true);
    expect(sameCluster(0, 1)).toBe(false);
    expect(sameCluster(-1, -1)).toBe(false);
  });

  it("keeps d3's default link strength inside a cluster, weaker between two", () => {
    expect(linkStrength(4, 2, false)).toBe(0.5);
    expect(linkStrength(4, 2, true)).toBe(0.5 * CROSS_LINK_SHARE);
    expect(linkStrength(0, 0, false)).toBe(1);
  });
});

describe("hubForce", () => {
  const simNode = (cluster: number, x: number, y: number, extra: Partial<SimulationNode> = {}) => ({
    cluster,
    hub: false,
    center: false,
    x,
    y,
    vx: 0,
    vy: 0,
    ...extra,
  });

  it("pulls each hub towards the middle of the other pages of its cluster", () => {
    const hub = simNode(0, 0, 0, { hub: true });
    const nodes = [hub, simNode(0, 10, 0), simNode(0, 30, 20), simNode(1, -100, -100)];
    const force = hubForce(1);
    force.initialize(nodes);
    force(0.5);
    // middle of cluster 0's pages: (20, 10)
    expect(hub.vx).toBeCloseTo(10);
    expect(hub.vy).toBeCloseTo(5);
    // pages are left alone
    expect(nodes[1]!.vx).toBe(0);
    expect(nodes[3]!.vx).toBe(0);
  });

  it("leaves a hub alone in its cluster, a hub in none, and the centre node", () => {
    const alone = simNode(2, 5, 5, { hub: true });
    const loose = simNode(-1, 5, 5, { hub: true });
    const center = simNode(0, 5, 5, { hub: true, center: true });
    const nodes = [alone, loose, center, simNode(0, 50, 50)];
    const force = hubForce();
    force.initialize(nodes);
    force(1);
    for (const n of [alone, loose, center]) expect([n.vx, n.vy]).toEqual([0, 0]);
  });
});
