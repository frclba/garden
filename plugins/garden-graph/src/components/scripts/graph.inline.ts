import { removeAllChildren, simplifySlug, resolveBasePath } from "@quartz-community/utils";
import { cssColorToRgb } from "./cssColor";
import { findColorGroup, resolveCssVar } from "./colorGroups";
import { isHub, nodeGroups } from "./clusters";
import { getCurrentGraphSlug } from "./currentSlug";
import { readGraphConfig, type GraphConfig } from "./graphConfig";
import { buildGraphData, contentBySlug, type GraphContentEntry } from "./graphData";
import { mountSpace, type Paint, type SpacePage, type SpaceRoute } from "./space";
import { mountLesson, mountStudy } from "./study";
import { StudyNetwork } from "./studyRouter";

declare const fetchData: Promise<Record<string, GraphContentEntry>>;

interface MountedGraph {
  recolor(): void;
  dispose(): void;
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};

/** The first full sentence of a note, after the line of links to its parents. */
function claimOf(text = "") {
  const lines = text.split("\n", 12).map((line) => line.trim());
  const claim = lines.find(
    (line) => line.length > 24 && /[.!?…:”"’)]$/.test(line) && !line.startsWith("Summary of"),
  );
  return (claim ?? "").slice(0, 220).replace(/&(?:amp|lt|gt|quot|#39);/g, (e) => ENTITIES[e]!);
}

/** The colours of the theme and of the areas, as they are now. */
function readPaint(graph: HTMLElement, pages: SpacePage[], config: GraphConfig): Paint {
  const styles = getComputedStyle(graph);
  const read = (name: string) => styles.getPropertyValue(name).trim();
  const color = (value: string, fallback: string) => cssColorToRgb(value)?.color ?? fallback;
  const ink = color(read("--dark"), "rgb(30, 30, 30)");
  const known = new Map<number, string>();
  const groupColor = (index: number) => {
    if (index < 0) return color(read("--gray"), ink);
    if (!known.has(index)) {
      known.set(index, color(resolveCssVar(config.colorGroups[index]!.color, read), ink));
    }
    return known.get(index)!;
  };
  const areaGroups = config.clusterTags.map((tag) => findColorGroup([tag], config.colorGroups));
  const hubGroup = findColorGroup([config.hubTag], config.colorGroups);
  return {
    fills: pages.map((page) => {
      if (page.home) return color(read("--secondary"), ink);
      if (page.area >= 0) return groupColor(areaGroups[page.area]!);
      return page.hub ? groupColor(hubGroup) : groupColor(-1);
    }),
    ink,
    paper: color(read("--light"), "rgb(250, 250, 250)"),
    accent: color(read("--secondary"), ink),
    font: read("--bodyFont") || "sans-serif",
    title: read("--headerFont") || "sans-serif",
  };
}

async function drawGraph(
  graph: HTMLElement,
  slug: string,
  stale: () => boolean,
  close?: () => void,
): Promise<MountedGraph | undefined> {
  const config = readGraphConfig(JSON.parse(graph.dataset.cfg || "{}"));
  const data = contentBySlug(await fetchData);
  if (stale()) return;
  removeAllChildren(graph);

  const site = config.depth < 0;
  const graphData = buildGraphData(data, slug, config);
  const groups = nodeGroups(
    graphData.nodes.map((n) => n.id),
    data,
    config.colorGroups,
    config.clusterTags,
  );
  const pages = graphData.nodes.map(({ id, text, tags }): SpacePage => ({
    id,
    title: text,
    claim: site ? claimOf(data.get(id)?.content) : "",
    area: groups.get(id)?.cluster ?? -1,
    group: tags.find((tag) => tag.startsWith("context/"))?.slice(8) ?? "",
    hub: isHub(tags, config.hubTag),
    home: id === "/",
  }));

  let study: ReturnType<typeof mountStudy> | undefined;
  const space = mountSpace(graph, pages, graphData.links, {
    scope: site ? "site" : "page",
    focus: slug,
    scrolls: config.touchScroll,
    paint: () => readPaint(graph, pages, config),
    href: (id) => resolveBasePath(id),
    open(id) {
      close?.();
      const url = new URL(resolveBasePath(id), location.href);
      const { spaNavigate } = window as { spaNavigate?: (url: URL, isBack?: boolean) => void };
      if (spaNavigate) spaNavigate(url, false);
      else location.assign(url);
    },
    close,
    pick: (id) => study?.pick(id) ?? false,
  });
  if (site) {
    study = mountStudy(graph, new StudyNetwork(graphData), slug, (state: SpaceRoute | null) =>
      space.route(state),
    );
  }
  return space;
}

let localGraphs: MountedGraph[] = [];
let globalGraphs: MountedGraph[] = [];
let generation = 0;
let localWatch: IntersectionObserver | undefined;

function clearLocal() {
  generation++;
  localWatch?.disconnect();
  localGraphs.forEach((graph) => graph.dispose());
  localGraphs = [];
}

function drawLocal() {
  clearLocal();
  const mine = generation;
  const slug = simplifySlug(getCurrentGraphSlug() as never) || "/";
  // Drawn when it is about to scroll into view. A hidden graph is never drawn.
  localWatch = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        localWatch!.unobserve(target);
        drawGraph(target as HTMLElement, slug, () => mine !== generation)
          .then((graph) => graph && localGraphs.push(graph))
          .catch((err) => console.error("[Graph]", err));
      }
    },
    { rootMargin: "200px" },
  );
  document
    .querySelectorAll(".graph-container")
    .forEach((container) => localWatch!.observe(container));
}

const globalOuters = () =>
  Array.from(document.querySelectorAll<HTMLElement>(".global-graph-outer"));
const globalOpen = () => globalOuters().some((outer) => outer.classList.contains("active"));

function clearGlobal() {
  globalGraphs.forEach((graph) => graph.dispose());
  globalGraphs = [];
}

function hideGlobal() {
  clearGlobal();
  for (const outer of globalOuters()) {
    outer.classList.remove("active");
    const sidebar = outer.closest<HTMLElement>(".sidebar");
    if (sidebar) sidebar.style.zIndex = "";
  }
}

function showGlobal() {
  clearGlobal();
  const slug = simplifySlug(getCurrentGraphSlug() as never) || "/";
  for (const outer of globalOuters()) {
    outer.classList.add("active");
    const sidebar = outer.closest<HTMLElement>(".sidebar");
    if (sidebar) sidebar.style.zIndex = "1";
    const container = outer.querySelector<HTMLElement>(".global-graph-container");
    if (!container) continue;
    drawGraph(container, slug, () => !outer.classList.contains("active"), hideGlobal)
      .then((graph) => graph && globalGraphs.push(graph))
      .catch((err) => console.error("[Graph]", err));
  }
}

const toggleGlobal = () => (globalOpen() ? hideGlobal() : showGlobal());

document.addEventListener("click", (e) => {
  const path = e.composedPath() as Element[];
  const on = (name: string) => path.some((node) => node.classList?.contains(name));
  if (on("global-graph-icon")) toggleGlobal();
  else if (globalOpen() && !on("global-graph-container")) hideGlobal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && globalOpen()) hideGlobal();
  if (e.key === "g" && (e.ctrlKey || e.metaKey) && !e.shiftKey) {
    e.preventDefault();
    toggleGlobal();
  }
});

let removeLesson: (() => void) | undefined;
function drawPage() {
  drawLocal();
  removeLesson?.();
  removeLesson = undefined;
  if (new URLSearchParams(location.search).has("study")) {
    const current = simplifySlug(getCurrentGraphSlug() as never);
    const article = document.querySelector("main article");
    fetchData.then((raw) => {
      if (!article?.isConnected || removeLesson) return;
      const full = buildGraphData(contentBySlug(raw), "/", { depth: -1, showTags: false });
      removeLesson = mountLesson(new StudyNetwork(full), current);
    });
  }
}

// Draw once per page. This script draws the page it loads on itself, and Quartz then fires `nav`
// for that same page. Every navigation fires `prenav` first, which allows the next draw; `render`
// (a page's content replaced in place) always draws again.
let drawn = false;
function drawOnce() {
  if (drawn) return;
  drawn = true;
  drawPage();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", drawOnce);
else drawOnce();
document.addEventListener("prenav", () => {
  drawn = false;
  removeLesson?.();
  removeLesson = undefined;
  clearLocal();
  hideGlobal();
});
document.addEventListener("nav", drawOnce);
document.addEventListener("render", drawPage);
document.addEventListener("themechange", () =>
  [...localGraphs, ...globalGraphs].forEach((graph) => graph.recolor()),
);
