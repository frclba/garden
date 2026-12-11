import { describe, expect, it } from "vitest";
import {
  findColorGroup,
  normalizeTag,
  pickNodeColor,
  readColorGroups,
  resolveCssVar,
  tagMatches,
} from "../src/components/scripts/colorGroups";

const groups = readColorGroups([
  { tag: "map", color: "var(--dark)" },
  { tag: "area/agency", color: "#FA5252" },
  { tag: "area/mind", color: "#7950F2" },
  { tag: "area", color: "#868E96" },
]);

describe("normalizeTag", () => {
  it("drops a leading # and outer slashes", () => {
    expect(normalizeTag("#area/agency")).toBe("area/agency");
    expect(normalizeTag("##map")).toBe("map");
    expect(normalizeTag("/area/agency/")).toBe("area/agency");
    expect(normalizeTag("  #map  ")).toBe("map");
  });

  it("slugifies like Quartz's frontmatter tags, in lower case", () => {
    expect(normalizeTag("Area/Self Help")).toBe("area/self-help");
    expect(normalizeTag("MAP")).toBe("map");
  });

  it("gives an empty string for an empty tag", () => {
    expect(normalizeTag("")).toBe("");
    expect(normalizeTag("#")).toBe("");
    expect(normalizeTag("/")).toBe("");
  });
});

describe("tagMatches", () => {
  it("matches the tag itself and nested tags only", () => {
    expect(tagMatches("area/agency", "area/agency")).toBe(true);
    expect(tagMatches("area/agency", "area")).toBe(true);
    expect(tagMatches("area/agency/x", "area")).toBe(true);
    expect(tagMatches("areas/agency", "area")).toBe(false);
    expect(tagMatches("area/agency", "area/age")).toBe(false);
    expect(tagMatches("area", "area/agency")).toBe(false);
  });
});

describe("findColorGroup", () => {
  it("gives the first group whose tag a page has", () => {
    expect(findColorGroup(["map"], groups)).toBe(0);
    expect(findColorGroup(["area/agency"], groups)).toBe(1);
    expect(findColorGroup(["area/mind"], groups)).toBe(2);
  });

  it("matches a parent tag", () => {
    expect(findColorGroup(["area/wealth"], groups)).toBe(3);
  });

  it("uses group order, not the order of the page's tags", () => {
    expect(findColorGroup(["area/agency", "map"], groups)).toBe(0);
    expect(findColorGroup(["area/wealth", "area/mind"], groups)).toBe(2);
  });

  it("compares tags with a leading # and in any case", () => {
    expect(findColorGroup(["#Area/Agency"], groups)).toBe(1);
    expect(findColorGroup(["area/agency"], [{ tag: "#AREA/agency" }])).toBe(0);
  });

  it("gives -1 when nothing matches", () => {
    expect(findColorGroup(["book"], groups)).toBe(-1);
    expect(findColorGroup([], groups)).toBe(-1);
    expect(findColorGroup(undefined, groups)).toBe(-1);
    expect(findColorGroup(["map"], [])).toBe(-1);
  });
});

describe("resolveCssVar", () => {
  const vars: Record<string, string> = {
    "--dark": " #2b2b2b ",
    "--accent": "var(--dark)",
    "--empty": "",
  };
  const lookup = (name: string) => vars[name] ?? "";

  it("reads a custom property", () => {
    expect(resolveCssVar("var(--dark)", lookup)).toBe("#2b2b2b");
    expect(resolveCssVar("var( --dark )", lookup)).toBe("#2b2b2b");
  });

  it("follows a property whose value is a var()", () => {
    expect(resolveCssVar("var(--accent)", lookup)).toBe("#2b2b2b");
  });

  it("uses the fallback of an unset property", () => {
    expect(resolveCssVar("var(--missing, #fff)", lookup)).toBe("#fff");
    expect(resolveCssVar("var(--empty, var(--dark))", lookup)).toBe("#2b2b2b");
    expect(resolveCssVar("var(--missing, rgb(1, 2, 3))", lookup)).toBe("rgb(1, 2, 3)");
  });

  it("gives an empty string for an unset property without a fallback", () => {
    expect(resolveCssVar("var(--missing)", lookup)).toBe("");
  });

  it("returns other colours as they are", () => {
    expect(resolveCssVar("#FA5252", lookup)).toBe("#FA5252");
    expect(resolveCssVar("oklch(0.6 0.2 30)", lookup)).toBe("oklch(0.6 0.2 30)");
    expect(resolveCssVar("color-mix(in srgb, var(--dark), white)", lookup)).toBe(
      "color-mix(in srgb, var(--dark), white)",
    );
  });

  it("stops on a property that refers to itself", () => {
    expect(resolveCssVar("var(--loop)", (name) => (name === "--loop" ? "var(--loop)" : ""))).toBe(
      "var(--loop)",
    );
  });
});

describe("pickNodeColor", () => {
  const colors = { focused: "focused", tag: "tag", visited: "visited", node: "node" };
  const state = { isCurrent: false, isTag: false, group: null, visited: false };

  it("keeps the focused colour for the current page, also in a group", () => {
    expect(pickNodeColor({ ...state, isCurrent: true, group: "red" }, colors)).toBe("focused");
  });

  it("keeps the tag colour for tag nodes", () => {
    expect(pickNodeColor({ ...state, isTag: true }, colors)).toBe("tag");
  });

  it("gives a page in a group the group's colour, also when visited", () => {
    expect(pickNodeColor({ ...state, group: "red" }, colors)).toBe("red");
    expect(pickNodeColor({ ...state, group: "red", visited: true }, colors)).toBe("red");
  });

  it("keeps the visited and default colours for other pages", () => {
    expect(pickNodeColor({ ...state, visited: true }, colors)).toBe("visited");
    expect(pickNodeColor(state, colors)).toBe("node");
  });
});
