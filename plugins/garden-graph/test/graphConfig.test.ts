import { describe, expect, it } from "vitest";
import { readGraphConfig } from "../src/components/scripts/graphConfig";

describe("the graph script's settings", () => {
  it("keeps the values it is given, and fills in the missing ones", () => {
    const given = {
      depth: 0,
      removeTags: ["x"],
      showTags: false,
      touchScroll: true,
      colorGroups: [{ tag: "area/agency", color: "#FA5252" }],
      clusterTags: ["area/agency"],
      hubTag: "map",
    };
    expect(readGraphConfig(given)).toEqual(given);
    expect(readGraphConfig(undefined)).toEqual({
      depth: 1,
      removeTags: [],
      showTags: true,
      touchScroll: false,
      colorGroups: [],
      clusterTags: [],
      hubTag: "map",
    });
  });

  it("takes the cluster tags from the colour groups, without the hub tag, when not given", () => {
    const colorGroups = [
      { tag: "map", color: "var(--dark)" },
      { tag: "#Area/Mind", color: "#7950F2" },
      { tag: "area/tech", color: "#228BE6" },
    ];
    expect(readGraphConfig({ colorGroups }).clusterTags).toEqual(["area/mind", "area/tech"]);
    expect(readGraphConfig({ colorGroups, hubTag: "" })).toMatchObject({
      hubTag: "",
      clusterTags: ["map", "area/mind", "area/tech"],
    });
    expect(
      readGraphConfig({ colorGroups, clusterTags: ["area/tech", "#Area/Body"] }).clusterTags,
    ).toEqual(["area/tech", "area/body"]);
    expect(readGraphConfig({ colorGroups, clusterTags: [] }).clusterTags).toEqual([]);
  });

  it("reads colour groups, normalising tags and leaving out unusable entries", () => {
    const config = readGraphConfig({
      colorGroups: [
        { tag: "#Area/Agency", color: " #FA5252 " },
        { tag: "map", color: "var(--dark)" },
        { tag: "", color: "red" },
        { tag: "x", color: "" },
        { tag: "y" },
        "z",
        null,
      ],
    });
    expect(config.colorGroups).toEqual([
      { tag: "area/agency", color: "#FA5252" },
      { tag: "map", color: "var(--dark)" },
    ]);
    expect(readGraphConfig({ colorGroups: "map" }).colorGroups).toEqual([]);
  });
});
