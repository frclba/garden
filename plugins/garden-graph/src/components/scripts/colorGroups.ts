// the `path` entry only: the package root also has the JSX helpers, which import Preact
import { slugTag } from "@quartz-community/utils/path";

// Obsidian-style colour groups: a page node takes the colour of the first group whose tag the
// page has, or a tag nested under it (`area` matches `area/agency`), like Obsidian's graph
// groups with a `tag:#…` query.

/** One colour group, as written in the `colorGroups` option. */
export interface ColorGroup {
  /** A tag, with or without a leading `#`. */
  tag: string;
  /** Any CSS colour, or `var(--name)`. */
  color: string;
}

/**
 * A tag in the form used to compare tags: no leading `#` or slashes, slugified as Quartz
 * slugifies frontmatter tags for the content index, and lower case (Obsidian matches tags
 * case-insensitively). `""` when nothing is left.
 */
export function normalizeTag(tag: string): string {
  const bare = tag
    .trim()
    .replace(/^#+/, "")
    .replace(/^\/+|\/+$/g, "");
  return bare === "" ? "" : slugTag(bare).toLowerCase();
}

/**
 * The usable groups of a `colorGroups` option, in order, with normalised tags and trimmed
 * colours. Entries without a string `tag` and `color` (or with an empty one) are left out.
 */
export function readColorGroups(raw: unknown): ColorGroup[] {
  if (!Array.isArray(raw)) return [];
  const groups: ColorGroup[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const { tag, color } = item as Record<string, unknown>;
    if (typeof tag !== "string" || typeof color !== "string") continue;
    const normalized = normalizeTag(tag);
    const value = color.trim();
    if (normalized === "" || value === "") continue;
    groups.push({ tag: normalized, color: value });
  }
  return groups;
}

/** Whether `pageTag` is `groupTag` or nested under it (both normalised). */
export function tagMatches(pageTag: string, groupTag: string): boolean {
  return pageTag === groupTag || pageTag.startsWith(groupTag + "/");
}

/** The index of the first group that matches one of a page's tags, or -1. */
export function findColorGroup(
  tags: readonly string[] | undefined,
  groups: readonly Pick<ColorGroup, "tag">[],
): number {
  if (!tags || tags.length === 0 || groups.length === 0) return -1;
  const pageTags = tags.map(normalizeTag).filter((t) => t !== "");
  for (let i = 0; i < groups.length; i++) {
    const groupTag = normalizeTag(groups[i]!.tag);
    if (groupTag !== "" && pageTags.some((t) => tagMatches(t, groupTag))) return i;
  }
  return -1;
}

const VAR = /^var\(\s*(--[^\s,()]+)\s*(?:,\s*([\s\S]*?))?\s*\)$/;

/**
 * `color` with a `var(--name)` or `var(--name, fallback)` replaced by the custom property's
 * value, read with `lookup` (the computed style of the graph element). A value that is itself
 * a `var()` is followed too. Any other colour is returned as is; `""` when the property is not
 * set and there is no fallback.
 */
export function resolveCssVar(color: string, lookup: (name: string) => string): string {
  let value = color.trim();
  for (let depth = 0; depth < 8; depth++) {
    const match = VAR.exec(value);
    if (!match) return value;
    const own = (lookup(match[1]!) || "").trim();
    value = own !== "" ? own : (match[2] ?? "").trim();
    if (value === "") return "";
  }
  return value;
}

/** What decides a node's fill. */
export interface NodeColorState<C> {
  /** The page the graph is drawn for. */
  isCurrent: boolean;
  /** A tag node (`tags/…`). */
  isTag: boolean;
  /** The colour of the page's colour group, or null. */
  group: C | null;
  visited: boolean;
}

/**
 * A node's colour: the current page keeps the focused colour, tag nodes keep the tag colour,
 * a page in a colour group gets the group's colour (also when visited), other pages the
 * visited or the default colour.
 */
export function pickNodeColor<C>(
  state: NodeColorState<C>,
  colors: { focused: C; tag: C; visited: C; node: C },
): C {
  if (state.isCurrent) return colors.focused;
  if (state.isTag) return colors.tag;
  if (state.group !== null) return state.group;
  if (state.visited) return colors.visited;
  return colors.node;
}
