// @ts-nocheck
import { removeAllChildren, simplifySlug, resolveBasePath } from "@quartz-community/utils";
import { bindTouches } from "./gestures";
import { mountLesson, mountStudy } from "./study";
import { StudyNetwork } from "./studyRouter";
import { getCurrentGraphSlug } from "./currentSlug";
import { buildGraphData, contentBySlug } from "./graphData";
import { readGraphConfig } from "./graphConfig";
import { cssColorToRgb } from "./cssColor";
import { pickNodeColor, resolveCssVar } from "./colorGroups";
import { clusterLayout, crossCluster, isHub, linkStrength, nodeGroups } from "./clusters";
import { contextOf, contextTargets, dotRadius, readingPaths } from "./hierarchy";
import { overlaps, placeLabels, rectContains, shortLabel } from "./labels";
import { pickDot, pickReach, TAP_SLOP } from "./pick";

(function () {
  // Hub labels are this much larger than other labels…
  var HUB_LABEL_SIZE = 1.25;
  // …and, like the hovered node's label, never smaller on screen than this many pixels, so they
  // can be read in the zoomed-out overview.
  var MIN_HUB_LABEL_PX = 13;
  var MIN_HOVER_LABEL_PX = 12;
  // In a graph narrower than this (a phone), hub labels show the short name (see shortLabel).
  var SHORT_LABEL_WIDTH = 600;
  // In the island graphs (the whole site), a page's label shows once it is this many pixels tall
  // on screen (fully from the second size on), and only where it covers no other label.
  var PAGE_LABEL_MIN_PX = 7;
  var PAGE_LABEL_FULL_PX = 9;
  // A hub's label is placed before every page's label.
  var HUB_LABEL_RANK = 1e6;
  // A page's label sits above its dot: its bottom this share of its height above the dot's middle
  // (1.2: a fifth of its height). Where that place is taken, it may go as far below.
  var PAGE_LABEL_ANCHOR_Y = 1.2;
  // Pages in an island keep this much more room round their dot, so their labels overlap less.
  var ISLAND_NODE_PAD = 9;
  // In the island graphs, a link inside one area takes the area's colour at this opacity; a link
  // between two areas stays neutral and fainter, so the bridges show without hiding the islands.
  var AREA_LINK_ALPHA = 0.28;
  var CROSS_LINK_ALPHA = 0.05;

  function getSlugFromUrl() {
    return getCurrentGraphSlug();
  }

  function loadScript(src, integrity) {
    var existing = document.querySelector('script[src="' + src + '"]');
    if (existing) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.integrity = integrity;
      script.crossOrigin = "anonymous";
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  // d3 and PixiJS load when a graph is first drawn (a local graph scrolled into
  // view, or the global graph opened), not on every page load: on phones the
  // local graph sits below the article.
  var librariesPromise = null;
  function loadLibraries() {
    if (!librariesPromise) {
      librariesPromise = Promise.all([
        // Exact versions (with their hashes), and PixiJS's minified build: the
        // unminified one is 2.5 MB of script to parse.
        loadScript(
          "https://cdn.jsdelivr.net/npm/d3@7.9.2/dist/d3.min.js",
          "sha384-LxfWGZyh6PaLjBRPf7NWiEYs9Mn0UQ6ZmqbLLZhxlOBBNWF2a2K0Pfc5efkrNnhQ",
        ),
        loadScript(
          "https://cdn.jsdelivr.net/npm/pixi.js@8.23.0/dist/pixi.min.js",
          "sha384-IGfYrdVH+mWT/lAfomOiw9gRIY0pOGCN3enQE3TBB6FWluTVVh4hlXDzNotZYUcv",
        ),
      ]).catch(function (err) {
        // Try again on the next render.
        librariesPromise = null;
        throw err;
      });
    }
    return librariesPromise;
  }

  function showLoadError(container) {
    container.textContent = "Graph could not load. Check your network connection.";
    container.style.display = "flex";
    container.style.alignItems = "center";
    container.style.justifyContent = "center";
    container.style.color = "var(--gray)";
    container.style.fontSize = "0.9rem";
  }

  initGraph();

  function initGraph() {
    // Set by renderGraph once the libraries have loaded.
    var d3;
    var PIXI;

    var localStorageKey = "graph-visited";

    function getVisited() {
      try {
        return new Set(JSON.parse(localStorage.getItem(localStorageKey) || "[]"));
      } catch {
        return new Set();
      }
    }

    function addToVisited(slug) {
      var visited = getVisited();
      visited.add(slug);
      try {
        localStorage.setItem(localStorageKey, JSON.stringify(Array.from(visited)));
      } catch {
        /* private browsing */
      }
    }

    // Resolves CSS color values containing calc()/var() that PixiJS cannot parse:
    // the browser's CSS engine evaluates the expression (see cssColor.ts).
    function resolveColor(value, fallback) {
      var resolved = cssColorToRgb(value);
      return resolved ? resolved.color : fallback;
    }

    // Obsidian's graph takes its colours from hidden `.graph-view.color-*`
    // elements, styled by `--graph-node`, `--graph-line`… or by a theme's rules
    // on those classes. Read them the same way, so Obsidian themes (e.g. via
    // @quartz-themes/core) colour this graph as they colour Obsidian's. Without
    // such a theme, graph.scss gives these classes Quartz's palette.
    var GRAPH_COLOR_CLASSES = {
      node: "color-fill",
      focused: "color-fill-focused",
      tag: "color-fill-tag",
      line: "color-line",
      lineHighlight: "color-line-highlight",
      text: "color-text",
    };

    // Computed colours can be oklch(), color(srgb …) or color-mix() results, which
    // PixiJS can't parse: convert them to rgb() (see cssColor.ts).
    function parseRgb(value) {
      return cssColorToRgb(value);
    }

    function readGraphColors(container) {
      var holder = document.createElement("div");
      holder.setAttribute("aria-hidden", "true");
      holder.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;visibility:hidden";
      var els = {};
      for (var key in GRAPH_COLOR_CLASSES) {
        var el = document.createElement("div");
        el.className = "graph-view " + GRAPH_COLOR_CLASSES[key];
        holder.appendChild(el);
        els[key] = el;
      }
      container.appendChild(holder);
      var out = {};
      for (var key in els) {
        var cs = getComputedStyle(els[key]);
        var c = parseRgb(cs.color);
        if (c) {
          var opacity = parseFloat(cs.opacity);
          if (!isNaN(opacity)) c.alpha *= opacity;
        }
        out[key] = c;
      }
      holder.remove();
      return out;
    }

    async function renderGraph(graph, fullSlug, renderGeneration) {
      var slug = simplifySlug(fullSlug);
      if (slug === "") slug = "index";
      var visited = getVisited();
      removeAllChildren(graph);

      if (renderGeneration !== undefined && renderGeneration !== currentRenderGeneration) {
        console.log("[Graph] Stale render, skipping");
        return function () {};
      }

      try {
        await loadLibraries();
      } catch (err) {
        console.error("[Graph] Failed to load libraries:", err);
        showLoadError(graph);
        return function () {};
      }
      d3 = window.d3;
      PIXI = window.PIXI;
      // A navigation while the libraries loaded makes this render stale.
      if (renderGeneration !== undefined && renderGeneration !== currentRenderGeneration) {
        return function () {};
      }

      var config = readGraphConfig(JSON.parse(graph.dataset["cfg"] || "{}"));
      var enableDrag = config.drag;
      var enableZoom = config.zoom;
      var depth = config.depth;
      var scale = config.scale;
      var repelForce = config.repelForce;
      var centerForce = config.centerForce;
      var linkDistance = config.linkDistance;
      var fontSize = config.fontSize;
      var opacityScale = config.opacityScale;
      var removeTags = config.removeTags;
      var showTags = config.showTags;
      var focusOnHover = config.focusOnHover;
      var enableRadial = config.enableRadial;
      var colorGroups = config.colorGroups;
      var clusterStrength = config.clusterStrength;
      var edgeOpacity = config.edgeOpacity;
      var touchScroll = config.touchScroll;
      var clusterTags = config.clusterTags;
      var hubTag = config.hubTag;
      // The global graph (the whole site) labels its hubs at every zoom.
      var labelHubs = depth < 0;

      var data;
      try {
        data = contentBySlug(await fetchData);
      } catch (err) {
        console.error("[Graph] Error loading data:", err);
        return function () {};
      }

      const viewport = document.createElement("div");
      viewport.className = "graph-viewport";
      const controls = document.createElement("div");
      controls.className = "graph-controls";
      if (enableZoom) graph.append(controls);
      graph.append(viewport);
      var width = viewport.clientWidth;
      var height = viewport.clientHeight;

      var graphData = buildGraphData(data, slug, {
        depth: depth,
        showTags: showTags,
        removeTags: removeTags,
      });

      var nodes = [];
      var nodeMap = new Map();
      graphData.nodes.forEach(function (n) {
        var node = {
          id: n.id,
          text: n.text,
          tags: n.tags,
          x: Math.random() * width - width / 2,
          y: Math.random() * height - height / 2,
          vx: 0,
          vy: 0,
        };
        nodes.push(node);
        nodeMap.set(n.id, node);
      });

      var graphLinks = graphData.links.map(function (link) {
        return { source: nodeMap.get(link.source), target: nodeMap.get(link.target) };
      });

      var degree = graphData.degree;
      function nodeRadius(d) {
        return 2 + Math.sqrt(degree.get(d.id) || 0);
      }

      var styles = getComputedStyle(document.documentElement);
      var secondary = resolveColor(styles.getPropertyValue("--secondary").trim(), "#c792ea");
      var tertiary = resolveColor(styles.getPropertyValue("--tertiary").trim(), "#82aaff");
      var gray = resolveColor(styles.getPropertyValue("--gray").trim(), "#6c6c6c");
      var lightgray = resolveColor(styles.getPropertyValue("--lightgray").trim(), "#d4d4d4");
      var dark = resolveColor(styles.getPropertyValue("--dark").trim(), "#1a1a1a");
      var light = resolveColor(styles.getPropertyValue("--light").trim(), "#f5f5f5");
      var bodyFont = styles.getPropertyValue("--bodyFont").trim() || "inherit";

      var themed = readGraphColors(graph);
      var pick = function (key, fallback) {
        return themed[key] || { color: fallback, alpha: 1 };
      };
      var nodeFill = pick("node", gray);
      var focusedFill = pick("focused", secondary);
      var tagStroke = pick("tag", tertiary);
      var lineColor = pick("line", lightgray);
      var lineHighlight = pick("lineHighlight", gray);
      var labelColor = pick("text", dark);
      var visitedFill = { color: tertiary, alpha: 1 };

      // Colour groups (the `colorGroups` option). Their colours are resolved on every draw, and
      // a theme change redraws the graph, so a `var(--name)` colour follows the current theme.
      // A `var()` is read where the graph is, as the theme colours above are: themes (e.g.
      // @quartz-themes/core) set variables on `body`, which `:root` does not see.
      // A group whose colour can't be resolved is left out.
      var graphStyles = getComputedStyle(graph);
      var usableGroups = [];
      var groupFills = [];
      for (var cgIndex = 0; cgIndex < colorGroups.length; cgIndex++) {
        var cg = colorGroups[cgIndex];
        var cgValue = resolveCssVar(cg.color, function (name) {
          return graphStyles.getPropertyValue(name);
        });
        var cgFill = cgValue ? cssColorToRgb(cgValue) : null;
        if (cgFill) {
          usableGroups.push(cg);
          groupFills.push(cgFill);
        } else {
          console.warn(
            '[Graph] colorGroups: cannot use the colour "' + cg.color + '" (tag "' + cg.tag + '")',
          );
        }
      }
      function groupFill(d) {
        return d.colorGroup === -1 ? null : groupFills[d.colorGroup];
      }

      // Each node's colour group and cluster (a folder page without tags takes the most common
      // of its folder's pages), and the hubs. The global graph has the home page in its middle;
      // a local graph, its own page.
      var groups = nodeGroups(
        nodes.map(function (n) {
          return n.id;
        }),
        data,
        usableGroups,
        clusterTags,
      );
      var centerId = depth < 0 ? "/" : slug;
      for (var gi = 0; gi < nodes.length; gi++) {
        var groupsOf = groups.get(nodes[gi].id);
        nodes[gi].colorGroup = groupsOf.colorGroup;
        nodes[gi].cluster = groupsOf.cluster;
        nodes[gi].hub = isHub(nodes[gi].tags, hubTag);
        nodes[gi].center = nodes[gi].id === centerId;
      }

      // Area islands: every node is pulled to its cluster's anchor (see clusters.ts). Null when
      // clusterStrength is 0 or no node is in a cluster.
      var layout = clusterLayout(nodes, {
        strength: clusterStrength,
        repelForce: repelForce,
        linkDistance: linkDistance,
      });
      var paths =
        layout && labelHubs && nodes.some((n) => n.hub && !n.center)
          ? readingPaths(graphLinks)
          : null;
      if (paths) {
        layout.targets = contextTargets(nodes, layout.targets, 4 * linkDistance);
        for (var page of nodes) {
          page.context = contextOf(page);
          // The map points to the article that names each group.
          page.contextEntry = !!page.context && nodeMap.get(paths.parents.get(page.id))?.hub;
        }
      }
      function screenRadius(d, k) {
        return paths ? dotRadius(d, k) : nodeRadius(d) * k;
      }
      // Hub labels show the short name (see shortLabel) round the hub ring of the islands, and
      // in a narrow graph (a phone); the hovered hub shows its full name.
      var shortHubLabels = labelHubs && (layout !== null || width < SHORT_LABEL_WIDTH);
      if (layout) {
        // Reopening the full map should leave the same neighbours in the same places.
        var random = d3.randomLcg(0.5);
        var jitter = Math.max(linkDistance, 10);
        for (var ti = 0; ti < nodes.length; ti++) {
          var target = layout.targets[ti];
          nodes[ti].tx = target.x;
          nodes[ti].ty = target.y;
          nodes[ti].ts = target.strength;
          // Start near the anchor: the islands form at once, without nodes crossing the graph.
          nodes[ti].x = target.x + (random() - 0.5) * 2 * jitter;
          nodes[ti].y = target.y + (random() - 0.5) * 2 * jitter;
        }
      }

      // Both directions share a single stroke. The overview draws every link between notes, and
      // from the maps only the reading paths: a map's other links show on focus.
      var drawnLinks = [];
      var drawnPairs = new Set();
      for (var di = 0; di < graphLinks.length; di++) {
        var gl = graphLinks[di];
        if (gl.source === gl.target) continue;
        var pair =
          gl.source.id < gl.target.id
            ? gl.source.id + "\n" + gl.target.id
            : gl.target.id + "\n" + gl.source.id;
        if (drawnPairs.has(pair)) continue;
        drawnPairs.add(pair);
        drawnLinks.push({
          source: gl.source,
          target: gl.target,
          onPath:
            !paths ||
            paths.parents.get(gl.target.id) === gl.source.id ||
            paths.parents.get(gl.source.id) === gl.target.id,
          main: paths && (gl.source.hub || gl.target.hub),
          // The colour of a link inside one area; -1 for a link that joins two areas.
          tint: gl.source.colorGroup === gl.target.colorGroup ? gl.source.colorGroup : -1,
        });
      }

      var app = new PIXI.Application();
      await app.init({
        width: width,
        height: height,
        antialias: true,
        backgroundAlpha: 0,
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
        eventMode: "static",
        // Rendered on demand (see requestRender), not on every frame: a graph at
        // rest costs nothing.
        autoStart: false,
      });
      app.ticker.stop();
      // PixiJS's system ticker (pointer-over checks, the renderer's scheduled GC tasks) would
      // otherwise keep a requestAnimationFrame loop running for as long as a graph exists, idle
      // or not. It is advanced on the frames this graph renders instead (renderFrame).
      PIXI.Ticker.system.autoStart = false;
      PIXI.Ticker.system.stop();

      viewport.appendChild(app.canvas);

      var stage = new PIXI.Container();
      app.stage.addChild(stage);

      var charge = d3.forceManyBody().strength(-100 * repelForce);
      var linkForce = d3.forceLink(graphLinks).distance(linkDistance);
      if (layout) {
        // Islands repel their neighbours only: the whole graph pushing on every island would
        // move it off its anchor, away from its hub.
        charge.distanceMax(layout.chargeRange);
        // Links between islands pull more weakly, so they don't drag the islands together.
        linkForce.strength(function (l) {
          // A passing reference should not pull a note out of its subject group.
          if ((l.source.context || l.target.context) && l.source.context !== l.target.context)
            return 0.015;
          return linkStrength(
            degree.get(l.source.id) || 0,
            degree.get(l.target.id) || 0,
            crossCluster(l.source.cluster, l.target.cluster),
          );
        });
      }

      var simulation = d3
        .forceSimulation(nodes)
        .force("charge", charge)
        .force("center", d3.forceCenter().strength(centerForce))
        .force("link", linkForce)
        .force(
          "collide",
          d3
            .forceCollide()
            .radius(function (d) {
              return nodeRadius(d) + (layout ? ISLAND_NODE_PAD : 0);
            })
            .iterations(3),
        );

      if (layout) {
        simulation
          .force(
            "clusterX",
            d3
              .forceX(function (d) {
                return d.tx;
              })
              .strength(function (d) {
                return d.ts;
              }),
          )
          .force(
            "clusterY",
            d3
              .forceY(function (d) {
                return d.ty;
              })
              .strength(function (d) {
                return d.ts;
              }),
          );
      } else if (enableRadial) {
        // The ring would pull the islands into each other.
        var radius = (Math.min(width, height) / 2) * 0.8;
        simulation.force("radial", d3.forceRadial(radius).strength(0.2));
      }

      // All links are drawn as one path per state (three Graphics objects), not one
      // Graphics object per link, so a large graph is a few draw batches.
      var mainLinkGfx = new PIXI.Graphics();
      var linkGfx = new PIXI.Graphics();
      var activeLinkGfx = new PIXI.Graphics();
      mainLinkGfx.eventMode = "none";
      linkGfx.eventMode = "none";
      activeLinkGfx.eventMode = "none";
      var nodesContainer = new PIXI.Container();
      var labelsContainer = new PIXI.Container();
      labelsContainer.eventMode = "none";
      stage.addChild(mainLinkGfx);
      stage.addChild(linkGfx);
      stage.addChild(activeLinkGfx);
      stage.addChild(nodesContainer);
      stage.addChild(labelsContainer);

      var study;
      var route = null;
      var originalTransform;
      var routeLine = new PIXI.Graphics();
      routeLine.eventMode = "none";
      stage.addChildAt(routeLine, 3);
      function setRoute(state) {
        if (!state && !route) return;
        if (state) {
          const entering = !route;
          if (entering) originalTransform = currentTransform;
          route = {
            ...state,
            ids: new Set(state.slugs),
            lessons: new Set(state.positions.map((i) => state.slugs[i])),
            current: state.slugs[state.positions[state.index]],
          };
          // Zoom to the whole walk once. Keep user pan/zoom when advancing a step.
          if (enableZoom && entering) fitRoute();
        } else {
          route = null;
          if (enableZoom && originalTransform)
            d3.select(app.canvas).call(zoom.transform, originalTransform);
        }

        updateHoverInfo(null);
      }

      function fitRoute() {
        const points = route.slugs.map((id) => nodeMap.get(id));
        const [x0, x1] = d3.extent(points, (p) => p.x);
        const [y0, y1] = d3.extent(points, (p) => p.y);
        const k = Math.min(
          5,
          Math.max(
            0.12,
            Math.min((width - 82) / Math.max(1, x1 - x0), (height - 80) / Math.max(1, y1 - y0)),
          ),
        );
        const target = d3.zoomIdentity
          .translate(
            width / 2 - (k * (width + x0 + x1)) / 2,
            height / 2 - (k * (height + y0 + y1)) / 2,
          )
          .scale(k);
        d3.select(app.canvas).call(zoom.transform, target);
      }
      function drawRoute() {
        const unit = 1 / currentTransform.k;
        const selected = route.positions[route.index];
        const end = route.positions[route.index + 1] ?? selected;
        const start = selected === end ? (route.positions[route.index - 1] ?? 0) : selected;
        for (let i = 1; i < route.slugs.length; i++) {
          const a = nodeMap.get(route.slugs[i - 1]),
            b = nodeMap.get(route.slugs[i]);
          const active = i > start && i <= end;
          const x = a.x + width / 2,
            y = a.y + height / 2;
          const dx = b.x - a.x,
            dy = b.y - a.y;
          routeLine.moveTo(x, y).lineTo(x + dx, y + dy);
          const length = Math.hypot(dx, dy);
          if (length > 28 * unit) {
            const u = (dx / length) * unit,
              v = (dy / length) * unit;
            const mx = x + dx * 0.55,
              my = y + dy * 0.55;
            routeLine
              .moveTo(mx - 5 * u - 3 * v, my - 5 * v + 3 * u)
              .lineTo(mx, my)
              .lineTo(mx - 5 * u + 3 * v, my - 5 * v - 3 * u);
          }
          routeLine.stroke({
            width: (active ? 2.6 : 1.45) * unit,
            color: active ? secondary : dark,
            alpha: active ? 1 : 0.46,
          });
        }
        const here = nodeMap.get(route.current);
        routeLine
          .circle(here.x + width / 2, here.y + height / 2, 10 * unit)
          .stroke({ width: 2 * unit, color: secondary });
      }
      var nodeRenderData = [];
      var hoveredNodeId = null;
      var hoveredNeighbours = new Set();
      var dragStartTime = 0;
      var dragStartX = 0;
      var dragStartY = 0;
      var dragging = false;
      // The pointer type of the last press: a finger gets a larger reach (see pick.ts).
      var lastPointerType = "mouse";
      // The labels drawn in the last frame, on screen: a press on one picks its node.
      var labelHits = [];
      var currentTransform = d3.zoomIdentity;
      // Labels fade in when zoomed in (and show for the hovered node).

      // The current page keeps the focused colour and tag nodes the tag colour; a page in a
      // colour group gets the group's colour, also when visited (see pickNodeColor).
      function nodeColor(d) {
        var isTag = d.id.startsWith("tags/");
        return pickNodeColor(
          {
            isCurrent: d.id === slug,
            isTag: isTag,
            group: isTag ? null : groupFill(d),
            visited: visited.has(d.id),
          },
          { focused: focusedFill, tag: tagStroke, visited: visitedFill, node: nodeFill },
        );
      }

      var renderQueued = false;
      var stopAnimation = false;
      var dispose = function () {
        stopAnimation = true;
        resizeObserver?.disconnect();
        study?.dispose();
        simulation.stop();
        try {
          app.destroy(true);
        } catch (_) {
          // PixiJS may throw if WebGL context was already lost.
        }
      };

      function requestRender() {
        if (renderQueued || stopAnimation) return;
        // removed from the page (e.g. its content replaced) without a cleanup: stop for good
        if (!app.canvas.isConnected) {
          dispose();
          return;
        }
        renderQueued = true;
        requestAnimationFrame(renderFrame);
      }

      function updateHoverInfo(newHoveredId) {
        hoveredNodeId = newHoveredId;
        hoveredNeighbours = new Set();
        if (newHoveredId !== null) {
          hoveredNeighbours.add(newHoveredId);
          for (var i = 0; i < graphLinks.length; i++) {
            var l = graphLinks[i];
            if (l.source.id === newHoveredId || l.target.id === newHoveredId) {
              hoveredNeighbours.add(l.source.id);
              hoveredNeighbours.add(l.target.id);
            }
          }
        }
        requestRender();
      }

      // Text is rasterised into its own texture, so labels are created only when
      // first shown, instead of one per node up front.
      // A hub's label (in the global graph) is a little larger and bolder, with a halo of the
      // background colour. The home page in the middle shows its name on focus.
      function isLabelledHub(d) {
        return labelHubs && d.hub && !d.center;
      }

      // On the hub ring of the islands, a hub's label points to the middle of the graph, where
      // there is room (or, where that place is taken, away from it), a few pixels off its dot:
      // the angle of the hub from the middle, or null (the label sits above the dot).
      function hubRingAngle(d) {
        return layout && (d.x !== 0 || d.y !== 0) ? Math.atan2(d.y, d.x) : null;
      }

      // How far a hub's label on the ring is from the middle of its dot, in graph units.
      function hubLabelOffset(d, k) {
        return (screenRadius(d, k) * 1.55 + 3) / k;
      }

      // Local graphs use the same legible, tappable labels as the island map.
      const local = depth >= 0;
      const placeTitles = !!paths || local;
      function ensureLabel(nodeData) {
        if (nodeData.label) return nodeData.label;
        var hub = isLabelledHub(nodeData.simulationData);
        var style = {
          fontSize: placeTitles ? 14 : fontSize * 15,
          fill: labelColor.color,
          fontFamily: bodyFont,
        };
        if (placeTitles) {
          style.align = "center";
          style.wordWrap = true;
          style.wordWrapWidth = Math.min(170, width * 0.62);
          style.breakWords = true;
        }
        if (hub || placeTitles) {
          style.fontWeight = hub ? "700" : "500";
          style.stroke = { color: light, width: 3, join: "round" };
        }
        var text = nodeData.simulationData.text;
        var label = new PIXI.Text({
          text: hub && shortHubLabels ? shortLabel(text) : text,
          style: style,
          resolution: window.devicePixelRatio * (placeTitles ? 2 : 4),
        });
        label.anchor.set(0.5, hub || placeTitles ? 1 : PAGE_LABEL_ANCHOR_Y);
        label.eventMode = "none";
        labelsContainer.addChild(label);
        nodeData.label = label;
        return label;
      }

      function drawLinks() {
        routeLine.clear();
        mainLinkGfx.clear();
        linkGfx.clear();
        activeLinkGfx.clear();
        if (route) {
          drawRoute();
          return;
        }
        var cx = width / 2;
        var cy = height / 2;
        var anyActive = false;
        var anyMain = false;
        // Lines share one stroke per colour (-1: between areas).
        var byTint = new Map();
        for (var i = 0; i < drawnLinks.length; i++) {
          var l = drawnLinks[i];
          var active =
            hoveredNodeId !== null &&
            (l.source.id === hoveredNodeId || l.target.id === hoveredNodeId);
          if (!active && l.main && !l.onPath) continue;
          if (!active && !l.main) {
            if (!byTint.has(l.tint)) byTint.set(l.tint, []);
            byTint.get(l.tint).push(l);
            continue;
          }
          var g = active ? activeLinkGfx : mainLinkGfx;
          if (active) anyActive = true;
          else anyMain = true;
          g.moveTo(l.source.x + cx, l.source.y + cy);
          g.lineTo(l.target.x + cx, l.target.y + cy);
        }
        var dim = hoveredNodeId !== null ? 0.2 : 1;
        var alpha = dim * edgeOpacity * lineColor.alpha;
        var unit = paths ? 1 / currentTransform.k : 1;
        byTint.forEach(function (links, tint) {
          for (var link of links) {
            linkGfx.moveTo(link.source.x + cx, link.source.y + cy);
            linkGfx.lineTo(link.target.x + cx, link.target.y + cy);
          }
          var fill = paths && groupFills[tint];
          linkGfx.stroke({
            width: unit,
            color: fill ? fill.color : lineColor.color,
            alpha: !paths ? alpha : dim * (fill ? AREA_LINK_ALPHA : CROSS_LINK_ALPHA),
          });
        });
        if (anyMain) {
          mainLinkGfx.stroke({ width: unit, color: lineColor.color, alpha: alpha });
        }
        if (anyActive) {
          activeLinkGfx.stroke({
            width: paths ? 1.25 * unit : unit,
            color: lineHighlight.color,
            alpha: paths ? lineHighlight.alpha * 0.75 : lineHighlight.alpha,
          });
        }
      }

      function renderFrame(now) {
        renderQueued = false;
        if (stopAnimation) return;
        PIXI.Ticker.system.update(now);
        var cx = width / 2;
        var cy = height / 2;
        var k = currentTransform.k;
        // Visible area, in graph coordinates, for culling labels.
        var minX = -currentTransform.x / k;
        var minY = -currentTransform.y / k;
        var maxX = minX + width / k;
        var maxY = minY + height / k;
        var defaultScale = 1 / scale;
        // The label scale that draws a label `px` pixels tall on screen at this zoom.
        var labelPx = fontSize * 15 * k;
        var minHubScale = labelPx > 0 ? MIN_HUB_LABEL_PX / labelPx : 0;
        var minHoverScale = labelPx > 0 ? MIN_HOVER_LABEL_PX / labelPx : 0;
        // Fade note labels out below the default local zoom.
        var pageLabelAlpha = labelHubs
          ? Math.min(
              1,
              Math.max(
                0,
                (labelPx * defaultScale - PAGE_LABEL_MIN_PX) /
                  (PAGE_LABEL_FULL_PX - PAGE_LABEL_MIN_PX),
              ),
            )
          : Math.min(1, Math.max(0, (k * opacityScale - 0.5) * 2));
        // Labels placed after the loop, so none covers another (see placeOverviewLabels): hub
        // labels, the hovered node's label, and in the island graphs every shown label.
        var toPlace = [];
        var obstacles = [];

        for (var i = 0; i < nodeRenderData.length; i++) {
          var n = nodeRenderData[i];
          var d = n.simulationData;
          var x = d.x + cx;
          var y = d.y + cy;
          n.gfx.position.set(x, y);
          var dimmed =
            hoveredNodeId !== null && (paths || focusOnHover) && !hoveredNeighbours.has(d.id);
          n.gfx.alpha = dimmed ? 0.2 : 1;

          var isHovered = d.id === hoveredNodeId;
          var hub = isLabelledHub(d);
          // Hub labels always show (fainter while another node is hovered); other labels show
          // when big enough (see pageLabelAlpha), and for the hovered node. In the island
          // graphs, a page away from the hovered node hides its label.
          var labelAlpha;
          if (isHovered) labelAlpha = 1;
          else if (hub) labelAlpha = dimmed ? 0.3 : 1;
          else if (labelHubs && dimmed) labelAlpha = 0;
          else labelAlpha = pageLabelAlpha;
          var onScreen = x >= minX - 50 && x <= maxX + 50 && y >= minY - 20 && y <= maxY + 20;
          if (placeTitles) {
            var r = screenRadius(d, k);
            var detail = !hub && !d.center;
            var related = hoveredNeighbours.has(d.id);
            var obstacle = true;
            if (local) {
              detail = false;
            } else if (route) {
              const selected = d.id === route.current;
              const lesson = route.lessons.has(d.id);
              obstacle = route.ids.has(d.id);
              detail = false;
              r = selected ? 6 : lesson ? 4 : obstacle ? 2.6 : 1;
              n.gfx.alpha = obstacle ? 1 : 0.09;
              labelAlpha = selected || (isHovered && obstacle) ? 1 : lesson ? 0.9 : 0;
            } else {
              n.gfx.alpha = dimmed ? 0.16 : detail && !related ? 0.82 : 1;
              if (!hub && !isHovered) {
                // All notes enter at the same zoom. The available space determines which fit.
                labelAlpha =
                  d.center || dimmed ? 0 : related ? 1 : Math.min(1, Math.max(0, (k - 0.85) * 4));
              }
            }
            n.gfx.scale.set(r / (nodeRadius(d) * k));
            onScreen = x >= minX && x <= maxX && y >= minY && y <= maxY;
            if (onScreen && obstacle) {
              var px = x * k + currentTransform.x;
              var py = y * k + currentTransform.y;
              obstacles.push({
                gfx: n.gfx,
                detail: detail,
                left: px - r,
                top: py - r,
                right: px + r,
                bottom: py + r,
              });
            }
          }
          if (labelAlpha > 0 && onScreen) {
            var label = ensureLabel(n);
            label.visible = true;
            label.alpha = labelAlpha;
            if (hub) {
              var hubText = shortHubLabels && !isHovered ? shortLabel(d.text) : d.text;
              if (label.text !== hubText) label.text = hubText;
              var angle = hubRingAngle(d);
              if (angle !== null) {
                var cos = Math.cos(angle);
                var sin = Math.sin(angle);
                var off = hubLabelOffset(d, k);
                var horizontal = Math.abs(cos) > 0.8;
                label.anchor.set(
                  horizontal ? 0.5 + Math.sign(cos) * 0.5 : 0.5 - cos * 0.36,
                  horizontal ? 0.5 + sin * 0.65 : 0.5 + Math.sign(sin) * 0.5,
                );
                label.position.set(
                  x - (horizontal ? off * Math.sign(cos) : 0),
                  y - (horizontal ? 0 : off * Math.sign(sin)),
                );
              } else {
                label.anchor.set(0.5, 1);
                label.position.set(x, y - nodeRadius(d) - 1);
              }
              label.scale.set(Math.max(defaultScale * HUB_LABEL_SIZE, minHubScale));
            } else if (placeTitles) {
              label.position.set(x, y - (r + 3) / k);
            } else {
              label.position.set(x, y);
              label.scale.set(
                isHovered ? Math.max(defaultScale * 1.1, minHoverScale) : defaultScale,
              );
            }
            if (placeTitles) {
              var size = hub ? Math.min(19, (width < 370 ? 11 : 12) + k * 4) : isHovered ? 14 : 13;
              label.scale.set(size / (14 * k));
            }
            toPlace.push(n);
          } else if (n.label) {
            n.label.visible = false;
          }
        }
        placeOverviewLabels(toPlace, obstacles);
        drawLinks();
        app.render();
      }

      // Leave space for the names of the maps and their contexts. Keep the final
      // screen rectangles for hit testing so a tap follows the label even after it moves.
      function placeOverviewLabels(list, obstacles) {
        var k = currentTransform.k;
        var tx = currentTransform.x;
        var ty = currentTransform.y;
        var boxes = [];
        for (var i = 0; i < list.length; i++) {
          var d = list[i].simulationData;
          var label = list[i].label;
          var w = label.width * k;
          var h = label.height * k;
          var nodeX = (d.x + width / 2) * k + tx;
          var nodeY = (d.y + height / 2) * k + ty;
          var alternatives = null;
          var ringAngle = isLabelledHub(d) ? hubRingAngle(d) : null;
          if (ringAngle !== null) {
            var offPx = hubLabelOffset(d, k) * k;
            var mx = nodeX - (label.position.x * k + tx) + (label.anchor.x - 0.5) * w;
            var my = nodeY - (label.position.y * k + ty) + (label.anchor.y - 0.5) * h;
            var side = Math.sign(d.x) || 1;
            var vertical = Math.sign(d.y) || 1;
            alternatives = [
              { dx: mx, dy: my - vertical * (h / 2 + offPx) },
              { dx: mx - side * (w / 2 + offPx), dy: my },
              { dx: mx - side * (w / 2 + offPx), dy: my + 6 },
              { dx: mx - side * (w / 2 + offPx), dy: my - 6 },
              { dx: mx + side * w * 0.28, dy: my - vertical * (h / 2 + offPx) },
              { dx: mx - side * w * 0.28, dy: my - vertical * (h / 2 + offPx) },
              { dx: mx - side * (w / 2 + offPx), dy: my + vertical * h * 0.65 },
              { dx: mx, dy: my + vertical * (h / 2 + offPx) },
              { dx: mx + side * (w / 2 + offPx), dy: my },
              { dx: mx + side * w * 0.28, dy: my + vertical * (h / 2 + offPx) },
              { dx: mx - side * w * 0.28, dy: my + vertical * (h / 2 + offPx) },
            ];
          } else if (placeTitles) {
            var offset = screenRadius(d, k) + 3;
            alternatives = [
              { dx: 0, dy: h + 2 * offset },
              { dx: w / 2 + offset, dy: h / 2 + offset },
              { dx: -w / 2 - offset, dy: h / 2 + offset },
            ];
          } else if (labelHubs && !isLabelledHub(d)) {
            alternatives = [{ dx: 0, dy: (2 * PAGE_LABEL_ANCHOR_Y - 1) * h }];
          }
          boxes.push({
            alternatives: alternatives,
            left: label.position.x * k + tx - label.anchor.x * w,
            top: label.position.y * k + ty - label.anchor.y * h,
            width: w,
            height: h,
            rank: route
              ? route.current === d.id
                ? HUB_LABEL_RANK
                : 0
              : isLabelledHub(d)
                ? HUB_LABEL_RANK + (degree.get(d.id) || 0)
                : d.contextEntry
                  ? 1
                  : 0,
            requireFit: placeTitles,
            priority: d.contextEntry || isLabelledHub(d),
            gap: route ? 10 : paths ? (isLabelledHub(d) ? 2 : Math.max(12, 55 / k)) : undefined,
            always: route ? d.id === route.current : d.id === hoveredNodeId,
            keepInside:
              (route || isLabelledHub(d) || d.contextEntry || d.id === hoveredNodeId) &&
              nodeX >= 0 &&
              nodeX <= width &&
              nodeY >= 0 &&
              nodeY <= height,
          });
        }
        var placed = placeLabels(boxes, width, height, obstacles);
        labelHits = [];
        for (var j = 0; j < list.length; j++) {
          var p = placed[j];
          var shown = list[j].label;
          if (!p.visible) {
            shown.visible = false;
            continue;
          }
          shown.position.set(shown.position.x + p.dx / k, shown.position.y + p.dy / k);
          labelHits.push({ rect: p.rect, node: list[j].simulationData });
          // When no position clears every small dot, give the title a quiet background.
          if (boxes[j].priority || boxes[j].always) {
            for (var dot of obstacles) {
              if (dot.detail && overlaps(dot, p.rect, 1)) dot.gfx.alpha = 0.08;
            }
          }
        }
      }

      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var isTagNode = node.id.startsWith("tags/");
        var color = nodeColor(node);

        var gfx = new PIXI.Graphics();
        gfx.circle(0, 0, nodeRadius(node));
        if (isTagNode) {
          gfx.fill({ color: light });
          gfx.stroke({ width: 2, color: color.color, alpha: color.alpha });
        } else {
          gfx.fill({ color: color.color, alpha: color.alpha });
        }

        if (paths && (node.center || node.hub)) {
          var radius = nodeRadius(node);
          gfx.circle(0, 0, radius * 1.48);
          gfx.stroke({ width: radius * 0.19, color: color.color, alpha: 0.6 });
        }
        gfx.eventMode = "static";
        gfx.cursor = "pointer";
        gfx.label = node.id;

        (function (n) {
          gfx.on("pointerover", function () {
            if (!dragging) updateHoverInfo(n.id);
          });
          gfx.on("pointerleave", function () {
            if (!dragging) updateHoverInfo(null);
          });
        })(node);

        nodesContainer.addChild(gfx);
        nodeRenderData.push({ simulationData: node, gfx: gfx, label: null });
      }

      // The node a press is on: the node of a label under it, or else the nearest dot within
      // reach (more for a finger). Everything on screen, in the canvas's pixels.
      var dragSubject = function (event) {
        for (var j = labelHits.length - 1; j >= 0; j--) {
          if (rectContains(labelHits[j].rect, event.x, event.y)) return labelHits[j].node;
        }
        var k = currentTransform.k;
        var dots = nodes.map(function (n) {
          if (route && !route.lessons.has(n.id)) return { x: Infinity, y: Infinity, r: 0 };
          return {
            x: (n.x + width / 2) * k + currentTransform.x,
            y: (n.y + height / 2) * k + currentTransform.y,
            r: screenRadius(n, k),
          };
        });
        var i = pickDot(dots, event.x, event.y, pickReach(lastPointerType, k));
        return i < 0 ? null : nodes[i];
      };

      if (enableDrag) {
        var dragStarted = function (event) {
          if (!event.active) simulation.alphaTarget(1).restart();
          event.subject.fx = event.subject.x;
          event.subject.fy = event.subject.y;
          var mouseSimX = (event.x - currentTransform.x) / currentTransform.k - width / 2;
          var mouseSimY = (event.y - currentTransform.y) / currentTransform.k - height / 2;
          event.subject.__dragOffset = {
            x: mouseSimX - event.subject.x,
            y: mouseSimY - event.subject.y,
          };
          dragStartTime = Date.now();
          dragStartX = event.x;
          dragStartY = event.y;
          dragging = true;
          updateHoverInfo(event.subject.id);
        };

        var dragDragged = function (event) {
          var mouseSimX = (event.x - currentTransform.x) / currentTransform.k - width / 2;
          var mouseSimY = (event.y - currentTransform.y) / currentTransform.k - height / 2;
          event.subject.fx = mouseSimX - event.subject.__dragOffset.x;
          event.subject.fy = mouseSimY - event.subject.__dragOffset.y;
        };

        var dragEnded = function (event) {
          if (!event.active) simulation.alphaTarget(0);
          event.subject.fx = null;
          event.subject.fy = null;
          dragging = false;
          updateHoverInfo(null);

          // A short press that did not move opens the node; a quick drag does not.
          var moved = Math.hypot(event.x - dragStartX, event.y - dragStartY);
          if (Date.now() - dragStartTime < 500 && moved < TAP_SLOP) {
            if (study?.pick(event.subject.id)) return;
            var target = resolveBasePath(event.subject.id);
            window.location.href = target;
          }
        };

        var drag = d3
          .drag()
          .container(app.canvas)
          .subject(dragSubject)
          .on("start", dragStarted)
          .on("drag", dragDragged)
          .on("end", dragEnded);
        // On a small screen, a two-finger pinch often begins on top of a node.
        // Reserve node dragging for the mouse, and hit-test a touch only after release.
        if (enableZoom) drag.touchable(false);

        // Pointer events come before the touch and mouse events that d3 reads.
        app.canvas.addEventListener(
          "pointerdown",
          function (e) {
            lastPointerType = e.pointerType;
          },
          true,
        );
        d3.select(app.canvas).call(drag);
      } else {
        for (var i = 0; i < nodeRenderData.length; i++) {
          (function (nodeData) {
            nodeData.gfx.on("click", function () {
              if (study?.pick(nodeData.simulationData.id)) return;
              var target = resolveBasePath(nodeData.simulationData.id);
              window.location.href = target;
            });
          })(nodeRenderData[i]);
        }
      }

      const initialScale = () =>
        layout ? Math.min(1, Math.max(0.1, (Math.min(width, height) / 2 - 16) / layout.extent)) : 1;
      const overview = () => {
        const k = initialScale();
        return d3.zoomIdentity.translate((width * (1 - k)) / 2, (height * (1 - k)) / 2).scale(k);
      };
      const canvas = d3.select(app.canvas);
      var zoom;
      const scrollPage = () =>
        touchScroll && !route && currentTransform.k <= initialScale() + 0.001;
      function resetView() {
        if (route) fitRoute();
        else canvas.call(zoom.transform, overview());
      }
      if (enableZoom) {
        const zoomed = function (event) {
          currentTransform = event.transform;
          stage.scale.set(currentTransform.k, currentTransform.k);
          stage.position.set(currentTransform.x, currentTransform.y);
          app.canvas.style.touchAction = scrollPage() ? "pan-y" : "none";
          requestRender();
        };
        zoom = d3
          .zoom()
          .extent(() => [
            [0, 0],
            [width, height],
          ])
          .scaleExtent([Math.min(0.25, initialScale()), paths ? 7 : 4])
          .touchable(false)
          .on("zoom", zoomed);
        canvas.call(zoom);
        bindTouches(
          app.canvas,
          {
            current: () => currentTransform,
            limits: () => zoom.scaleExtent(),
            scrollPage,
            transform: ({ x, y, k }) =>
              canvas.call(zoom.transform, d3.zoomIdentity.translate(x, y).scale(k)),
            tap: (point) => {
              lastPointerType = "touch";
              const page = dragSubject?.(point);
              updateHoverInfo(null);
              if (page && !study?.pick(page.id)) window.location.href = resolveBasePath(page.id);
            },
          },
          TAP_SLOP,
        );
        function control(label, caption, run) {
          const b = document.createElement("button");
          b.type = "button";
          b.title = label;
          b.setAttribute("aria-label", label);
          b.textContent = caption;
          b.onclick = run;
          controls.append(b);
        }
        control("Zoom out", "−", () => canvas.call(zoom.scaleBy, 1 / 1.6));
        control("Reset graph view", "Reset", resetView);
        control("Zoom in", "+", () => canvas.call(zoom.scaleBy, 1.6));
        resetView();
      } else if (layout) {
        currentTransform = overview();
        stage.scale.set(currentTransform.k, currentTransform.k);
        stage.position.set(currentTransform.x, currentTransform.y);
      }

      // The study panel, the path dock and screen rotation can all change the
      // available canvas. Measure the space left after laying out the controls.
      var resizeObserver = new ResizeObserver(() => {
        const w = viewport.clientWidth,
          h = viewport.clientHeight;
        if (stopAnimation || !w || !h || (w === width && h === height)) return;
        const oldWidth = width,
          oldHeight = height,
          oldScale = initialScale();
        width = w;
        height = h;
        app.renderer.resize(width, height);
        if (zoom) {
          zoom.scaleExtent([Math.min(0.25, initialScale()), paths ? 7 : 4]);
          // Preserve the graph point at the centre, including the view saved
          // behind a path while the dock or a screen rotation changes its size.
          const resized = (t) =>
            Math.abs(t.k - oldScale) < 0.001
              ? overview()
              : d3.zoomIdentity
                  .translate(
                    t.x + ((w - oldWidth) * (1 - t.k)) / 2,
                    t.y + ((h - oldHeight) * (1 - t.k)) / 2,
                  )
                  .scale(t.k);
          if (route) {
            originalTransform = resized(originalTransform);
            fitRoute();
          } else canvas.call(zoom.transform, resized(currentTransform));
        }
        requestRender();
      });
      resizeObserver.observe(viewport);

      // The simulation's timer runs until the layout settles (and again while a node is
      // dragged); a frame is rendered per tick, and on zoom or hover. At rest nothing runs.
      if (paths) study = mountStudy(graph, new StudyNetwork(graphData), slug, setRoute);
      simulation.on("tick", requestRender);
      simulation.restart();
      requestRender();
      return dispose;
    }

    var localCleanups = [];
    var globalCleanups = [];
    var currentRenderGeneration = 0;

    function cleanupLocal() {
      for (var i = 0; i < localCleanups.length; i++) {
        localCleanups[i]();
      }
      localCleanups = [];
    }

    function cleanupGlobal() {
      for (var i = 0; i < globalCleanups.length; i++) {
        globalCleanups[i]();
      }
      globalCleanups = [];
    }

    var globalContainers = [];
    var globalIcons = [];
    var documentClickHandler = null;
    var documentKeydownHandler = null;
    var iconClickHandler = null;

    function hideGlobalGraph() {
      cleanupGlobal();
      for (var i = 0; i < globalContainers.length; i++) {
        globalContainers[i].classList.remove("active");
        var sidebar = globalContainers[i].closest(".sidebar");
        if (sidebar) {
          sidebar.style.zIndex = "";
        }
      }
    }

    function anyGlobalGraphActive() {
      for (var i = 0; i < globalContainers.length; i++) {
        if (globalContainers[i].classList.contains("active")) {
          return true;
        }
      }
      return false;
    }

    function showGlobalGraph() {
      cleanupGlobal();
      var currentSlug = getSlugFromUrl();
      for (var i = 0; i < globalContainers.length; i++) {
        var container = globalContainers[i];
        container.classList.add("active");
        var sidebar = container.closest(".sidebar");
        if (sidebar) {
          sidebar.style.zIndex = "1";
        }

        var graphContainer = container.querySelector(".global-graph-container");
        if (graphContainer) {
          (function (gc) {
            renderGraph(gc, currentSlug, undefined)
              .then(function (cleanup) {
                globalCleanups.push(cleanup);
              })
              .catch(function (err) {
                console.error("[Graph] Global render error:", err);
              });
          })(graphContainer);
        }
      }
    }

    function toggleGlobalGraph() {
      if (anyGlobalGraphActive()) {
        hideGlobalGraph();
      } else {
        showGlobalGraph();
      }
    }

    function renderLocal() {
      cleanupLocal();
      var thisGeneration = ++currentRenderGeneration;
      var slug = getSlugFromUrl();
      addToVisited(slug);

      function render(container) {
        renderGraph(container, slug, thisGeneration)
          .then(function (cleanup) {
            if (thisGeneration === currentRenderGeneration) {
              localCleanups.push(cleanup);
            } else {
              cleanup();
            }
          })
          .catch(function (err) {
            console.error("[Graph] Local render error:", err);
          });
      }

      // Drawn when about to scroll into view; a hidden graph (e.g. a sidebar a
      // layout hides) is never drawn.
      var observer = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (!entries[i].isIntersecting) continue;
            observer.unobserve(entries[i].target);
            render(entries[i].target);
          }
        },
        { rootMargin: "200px" },
      );
      localCleanups.push(function () {
        observer.disconnect();
      });
      var localContainers = document.querySelectorAll(".graph-container");
      for (var i = 0; i < localContainers.length; i++) {
        observer.observe(localContainers[i]);
      }
    }

    var removeLesson;
    function handleNav(e) {
      var slug = e.detail ? e.detail.url : getSlugFromUrl();
      addToVisited(simplifySlug(slug));

      renderLocal();
      removeLesson?.();
      removeLesson = undefined;
      if (new URLSearchParams(location.search).has("study")) {
        const current = simplifySlug(getSlugFromUrl());
        const article = document.querySelector("main article");
        Promise.resolve(fetchData).then((raw) => {
          if (!article?.isConnected || removeLesson) return;
          const full = buildGraphData(contentBySlug(raw), "/", { depth: -1, showTags: false });
          removeLesson = mountLesson(new StudyNetwork(full), current);
        });
      }

      globalContainers = Array.from(document.querySelectorAll(".global-graph-outer"));

      if (iconClickHandler) {
        for (var i = 0; i < globalIcons.length; i++) {
          globalIcons[i].removeEventListener("click", iconClickHandler);
        }
      }

      globalIcons = Array.from(document.querySelectorAll(".global-graph-icon"));
      iconClickHandler = function () {
        toggleGlobalGraph();
      };
      for (var i = 0; i < globalIcons.length; i++) {
        globalIcons[i].addEventListener("click", iconClickHandler);
      }

      if (documentClickHandler) {
        document.removeEventListener("click", documentClickHandler);
      }
      documentClickHandler = function (e) {
        if (anyGlobalGraphActive()) {
          var inContainer = e
            .composedPath()
            .some((node) => node.classList?.contains("global-graph-container"));
          var inIcon = e.target.closest(".global-graph-icon");
          if (!inContainer && !inIcon) {
            hideGlobalGraph();
          }
        }
      };
      document.addEventListener("click", documentClickHandler);

      if (documentKeydownHandler) {
        document.removeEventListener("keydown", documentKeydownHandler);
      }
      documentKeydownHandler = function (e) {
        if (e.key === "Escape") {
          if (anyGlobalGraphActive()) {
            hideGlobalGraph();
          }
          return;
        }

        if (e.key === "g" && (e.ctrlKey || e.metaKey) && !e.shiftKey) {
          e.preventDefault();
          toggleGlobalGraph();
        }
      };
      document.addEventListener("keydown", documentKeydownHandler);

      if (anyGlobalGraphActive()) {
        showGlobalGraph();
      }
    }

    // Draw once per page. This script draws the page it loads on itself, and Quartz then fires
    // `nav` for that same page (after every script registered its listener), which drew the
    // local graph a second time. Every navigation fires `prenav` first, which allows the next
    // draw; `render` (a page's content replaced in place, e.g. an encrypted page unlocked)
    // always redraws.
    var drawnForPage = false;
    function handleNavOnce(e) {
      if (drawnForPage) return;
      drawnForPage = true;
      handleNav(e);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        handleNavOnce({ detail: { url: getSlugFromUrl() } });
      });
    } else {
      handleNavOnce({ detail: { url: getSlugFromUrl() } });
    }
    document.addEventListener("prenav", function () {
      drawnForPage = false;
      removeLesson?.();
      removeLesson = undefined;
      cleanupLocal();
      cleanupGlobal();
    });
    document.addEventListener("nav", handleNavOnce);
    document.addEventListener("render", handleNav);

    function handleThemeChange() {
      renderLocal();
      if (anyGlobalGraphActive()) {
        showGlobalGraph();
      }
    }
    document.addEventListener("themechange", handleThemeChange);
  }
})();
