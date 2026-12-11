import { describe, expect, it } from "vitest";
import { readGraphConfig } from "../src/components/scripts/graphConfig";

describe("the graph script's settings", () => {
  it("keeps explicit zeros", () => {
    const config = readGraphConfig({
      repelForce: 0,
      centerForce: 0,
      linkDistance: 0,
      fontSize: 0,
      opacityScale: 0,
      depth: 0,
    });
    expect(config).toMatchObject({
      repelForce: 0,
      centerForce: 0,
      linkDistance: 0,
      fontSize: 0,
      opacityScale: 0,
      depth: 0,
    });
  });

  it("keeps explicit false", () => {
    const config = readGraphConfig({
      drag: false,
      zoom: false,
      showTags: false,
      focusOnHover: false,
      enableRadial: false,
      touchScroll: false,
    });
    expect(config).toMatchObject({
      drag: false,
      zoom: false,
      showTags: false,
      focusOnHover: false,
      enableRadial: false,
      touchScroll: false,
    });
  });

  it("reads touchScroll as a boolean, off unless set", () => {
    expect(readGraphConfig({ touchScroll: true }).touchScroll).toBe(true);
    expect(readGraphConfig({}).touchScroll).toBe(false);
    expect(readGraphConfig({ touchScroll: "yes" }).touchScroll).toBe(false);
  });

  it("keeps the values it is given", () => {
    const given = {
      drag: false,
      zoom: true,
      depth: -1,
      scale: 0.9,
      repelForce: 2,
      centerForce: 0.1,
      linkDistance: 50,
      fontSize: 1,
      opacityScale: 3,
      removeTags: ["x"],
      showTags: true,
      focusOnHover: true,
      enableRadial: true,
      clusterStrength: 0.5,
      edgeOpacity: 0.2,
      touchScroll: true,
      colorGroups: [{ tag: "area/agency", color: "#FA5252" }],
      clusterTags: ["area/agency"],
      hubTag: "map",
    };
    expect(readGraphConfig(given)).toEqual(given);
  });

  it("fills in missing values", () => {
    expect(readGraphConfig({})).toEqual({
      drag: true,
      zoom: true,
      depth: 1,
      scale: 1,
      repelForce: 0.5,
      centerForce: 0.3,
      linkDistance: 30,
      fontSize: 0.6,
      opacityScale: 1,
      removeTags: [],
      showTags: true,
      focusOnHover: false,
      enableRadial: false,
      clusterStrength: 0,
      edgeOpacity: 1,
      touchScroll: false,
      colorGroups: [],
      clusterTags: [],
      hubTag: "map",
    });
    expect(readGraphConfig(undefined).centerForce).toBe(0.3);
    expect(readGraphConfig({ centerForce: null, removeTags: null }).centerForce).toBe(0.3);
  });

  it("keeps clusterStrength and edgeOpacity between 0 and 1", () => {
    expect(readGraphConfig({ clusterStrength: 2, edgeOpacity: -1 })).toMatchObject({
      clusterStrength: 1,
      edgeOpacity: 0,
    });
    expect(readGraphConfig({ clusterStrength: 0, edgeOpacity: 0 })).toMatchObject({
      clusterStrength: 0,
      edgeOpacity: 0,
    });
    expect(readGraphConfig({ clusterStrength: "x", edgeOpacity: NaN })).toMatchObject({
      clusterStrength: 0,
      edgeOpacity: 1,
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

  it("keeps a scale above 0 (labels are drawn at 1 / scale)", () => {
    expect(readGraphConfig({ scale: 0 }).scale).toBe(1);
    expect(readGraphConfig({ scale: -1 }).scale).toBe(1);
    expect(readGraphConfig({ scale: 0.2 }).scale).toBe(0.2);
  });
});
