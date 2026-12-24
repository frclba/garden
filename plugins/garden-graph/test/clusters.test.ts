import { describe, expect, it } from "vitest";
import {
  isHub,
  mostCommon,
  nodeGroups,
  parentFolders,
  readClusterTags,
  readHubTag,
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
