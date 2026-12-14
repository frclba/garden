import { resolveBasePath } from "@quartz-community/utils";
import { subjects } from "./subjects";
import { courses } from "./courses";
import { StudyNetwork, maxVia, type StudyPath } from "./studyRouter";

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = "", text = "") {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = text;
  return node;
}
function button(text: string, click: () => void, cls = "") {
  const b = el("button", cls, text);
  b.type = "button";
  b.onclick = click;
  return b;
}
function link(text: string, url: string, cls = "") {
  const a = el("a", cls, text);
  a.href = url;
  return a;
}
function params(path: StudyPath, index: number) {
  const p = new URLSearchParams({ study: path.id, step: String(index + 1) });
  for (const slug of path.stops ?? []) p.append("stop", slug);
  return p;
}
function href(path: StudyPath, index: number, overview = false) {
  const slug = overview ? "/" : path.steps[index]!.slug;
  return resolveBasePath(slug) + "?" + params(path, index);
}

const storageKey = "garden.study.v1.";
const lastKey = storageKey + "last";
const memory = new Map<string, string>();
function read(key: string) {
  try {
    return localStorage.getItem(key) ?? memory.get(key);
  } catch {
    return memory.get(key);
  }
}
function save(key: string, value: string) {
  memory.set(key, value);
  try {
    localStorage.setItem(key, value);
  } catch {
    /* session only */
  }
}

function progress(path: StudyPath) {
  const key = storageKey + JSON.stringify([path.id, ...path.steps.map((s) => s.slug)]);
  const saved = read(key) ?? "";
  const done = Array.from({ length: path.steps.length + 1 }, (_, i) => saved[i] === "1");
  return {
    done,
    count: done.slice(0, -1).filter(Boolean).length,
    complete: done.every(Boolean),
    set(index: number, value: boolean) {
      done[index] = value;
      save(key, done.map((v) => (v ? "1" : "0")).join(""));
    },
  };
}

const library = [...courses, ...subjects];

// Readers may type “De Rose” or “self actualization” without knowing the title’s spelling.
function searchText(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\p{M}\p{Pd}\s]/gu, "");
}

function promptFor(network: StudyNetwork, path: StudyPath, index: number) {
  const step = path.steps[index]!;
  if (step.task) return step.task;
  const previous = path.steps[index - 1];
  if (!previous)
    return (
      "Start with this question. " + path.outcome + " Write down a first answer before reading."
    );
  if (index === path.steps.length - 1)
    return (
      "Return to the opening question. " +
      path.outcome +
      " What would you revise in your first answer?"
    );
  const last = "“" + network.pages.get(previous.slug)!.text + "”";
  switch (index % 4) {
    case 1:
      return "Which idea from " + last + " does this reading extend or challenge? Give an example.";
    case 2:
      return "State the main claim in your own words. When might it fail to apply?";
    case 3:
      return "Explain the connection to " + last + " without using either title.";
    default:
      return "Find a case where this idea changes a choice. What would happen if you ignored it?";
  }
}
function nextChapter(path: StudyPath) {
  const next = subjects[subjects.indexOf(path) + 1];
  return path.subject && next?.group === path.group ? next : undefined;
}

function fromQuery(network: StudyNetwork, query: string) {
  const p = new URLSearchParams(query);
  const id = p.get("study");
  if (!id) return;
  const path =
    id === "custom" ? network.custom(p.getAll("stop")) : library.find((c) => c.id === id);
  if (!path || !network.supports(path)) return;
  const index = Number(p.get("step") ?? 1) - 1;
  return { path, index: path.steps[index] ? index : 0 };
}

function exercise(path: StudyPath, refresh: () => void) {
  const state = progress(path);
  const end = el("div", "study-exercise");
  end.append(
    el("strong", "", state.complete ? "Path complete" : "Apply what you learned"),
    el("p", "", path.project),
  );
  const finished = state.done[path.steps.length]!;
  const confirm = button(
    finished ? "Undo exercise" : "Complete exercise",
    () => {
      state.set(path.steps.length, !finished);
      refresh();
    },
    "study-primary",
  );
  confirm.disabled = state.count !== path.steps.length;
  if (confirm.disabled)
    end.append(el("small", "", "Complete the remaining notes to finish the path."));
  end.append(confirm);
  const next = nextChapter(path);
  if (next && state.complete)
    end.append(link("Next chapter · " + next.title, href(next, 0, true), "study-follow"));
  return end;
}

// A lesson remains a normal article. Only explicit study URLs add reading controls.
export function mountLesson(network: StudyNetwork, slug: string) {
  const current = fromQuery(network, location.search);
  // Folder notes wrap the article in a Quartz FolderPage component.
  const article = document.querySelector("main article");
  if (!current || !article || current.path.steps[current.index]!.slug !== slug) return;
  const { path, index } = current;
  const task = promptFor(network, path, index);
  const top = el("nav", "study-reader");
  const bottom = el("section", "study-reader");
  top.setAttribute("aria-label", "Study path");
  article.before(top);
  article.after(bottom);
  save(lastKey, params(path, index).toString());
  function refresh() {
    const state = progress(path);
    const back = link("← " + path.title, href(path, index, true), "study-back");
    top.replaceChildren(
      back,
      el("small", "", "Step " + (index + 1) + " of " + path.steps.length),
      el("p", "", task),
    );
    const actions = el("div", "study-actions");
    if (index > 0) actions.append(link("Previous", href(path, index - 1)));
    const done = state.done[index];
    actions.append(
      button(done ? "Undo step" : "Mark done", () => {
        state.set(index, !done);
        refresh();
      }),
    );
    const next = path.steps[index + 1];
    if (next) {
      const nextLink = link(
        done ? "Next note →" : "Done & next →",
        href(path, index + 1),
        "study-primary",
      );
      nextLink.onclick = () => {
        state.set(index, true);
        save(lastKey, params(path, index + 1).toString());
      };
      actions.append(nextLink);
    } else actions.append(link("View path", href(path, index, true), "study-primary"));
    bottom.replaceChildren(
      el("strong", "", done ? "Step complete" : "Try it now"),
      el("p", "", task),
      actions,
    );
    if (next) bottom.append(el("small", "", "Next · " + network.pages.get(next.slug)!.text));
    else bottom.append(exercise(path, refresh));
  }
  refresh();
  return () => {
    top.remove();
    bottom.remove();
  };
}

export interface Trace {
  slugs: string[];
  positions: number[];
  index: number;
}

// The panel lives inside the existing graph. The outline and map share the same
// selected step, including repeated visits to a junction on a custom walk.
export function mountStudy(
  graph: HTMLElement,
  network: StudyNetwork,
  slug: string,
  trace: (state: Trace | null) => void,
) {
  const host = el("section", "study");
  host.setAttribute("aria-label", "Study paths");
  graph.append(host);
  const choices = library.filter((c) => network.supports(c));
  let filter = "";
  let query = "";
  let activeWalk: ReturnType<typeof network.walk> = null;
  let activePath: StudyPath | undefined;
  function getWalk(path: StudyPath) {
    if (activePath !== path) {
      activePath = path;
      activeWalk = network.walk(path);
    }
    return activeWalk;
  }
  let pick: ((id: string) => void) | undefined;
  const isHome = graph.classList.contains("graph-container") && slug === "/";
  function setQuery(selection?: URLSearchParams) {
    if (!isHome) return;
    const u = new URL(location.href);
    if (!selection && !u.searchParams.has("study")) return;
    for (const key of ["study", "step", "stop"]) u.searchParams.delete(key);
    selection?.forEach((v, k) => u.searchParams.append(k, v));
    history.replaceState(history.state, "", u);
  }
  function screen(mode: string, ...children: HTMLElement[]) {
    if (mode !== "map") trace(null);
    pick = undefined;
    host.dataset.view = mode;
    host.replaceChildren(...children);
  }
  function close() {
    setQuery();
    const start = button("Study paths", catalog, "study-trigger");
    screen("closed", start);
  }
  function bar(label: string, back: () => void, extra?: HTMLElement) {
    const head = el("div", "study-head");
    head.append(button("← " + label, back));
    if (extra) head.append(extra);
    const dismiss = button(
      "×",
      () => {
        close();
        host.querySelector("button")?.focus();
      },
      "study-close",
    );
    dismiss.setAttribute("aria-label", "Close study paths");
    head.append(dismiss);
    return head;
  }
  function body(title: string, description: string) {
    const box = el("div", "study-body");
    const heading = el("h2", "", title);
    heading.tabIndex = -1;
    box.append(heading, el("p", "study-outcome", description));
    return box;
  }
  function catalog() {
    setQuery();
    const covered = new Set(choices.flatMap((path) => path.steps.map((s) => s.slug)));
    const chapters = choices.filter((p) => p.subject);
    const groups = [...new Set(chapters.map((p) => p.group))];
    const box = body(
      "What do you want to learn?",
      "Follow a skill across subjects or explore " +
        covered.size +
        " notes in " +
        chapters.length +
        " chapters.",
    );
    const recent = fromQuery(network, read(lastKey) ?? "");
    if (recent)
      box.append(
        button(
          (progress(recent.path).complete ? "Review · " : "Resume · ") + recent.path.title,
          () => outline(recent.path, recent.index),
          "study-resume",
        ),
      );
    const modes = el("div", "study-modes");
    const skills = button("Skills · " + (choices.length - chapters.length), () => choose(""));
    const browse = button("Subjects · " + groups.length, () => choose("*"));
    modes.append(skills, browse);
    const tools = el("div", "study-tools");
    const search = el("input");
    search.type = "search";
    search.value = query;
    const area = el("select");
    area.setAttribute("aria-label", "Choose a subject");
    const options = [["*", "All subjects"], ...groups.map((s) => [s, s])];
    for (const [value, text] of options) {
      const item = el("option", "", text);
      item.value = value!;
      area.append(item);
    }
    tools.append(area, search);
    const grid = el("div", "study-grid");
    function choose(value: string) {
      filter = value;
      query = search.value = "";
      list();
      (filter && filter !== "*" ? area : filter ? browse : skills).focus();
    }
    function list() {
      grid.replaceChildren();
      area.hidden = !filter || filter === "*";
      area.value = filter || "*";
      skills.setAttribute("aria-pressed", String(!filter));
      browse.setAttribute("aria-pressed", String(!!filter));
      search.placeholder = filter ? "Find a chapter or note" : "Search all paths and notes";
      search.setAttribute("aria-label", search.placeholder);
      const sections = new Map<string, HTMLElement>();
      const term = searchText(query);
      if (filter === "*" && !term) {
        for (const name of groups) {
          const paths = chapters.filter((p) => p.group === name);
          const count = paths.reduce((n, p) => n + p.steps.length, 0);
          const row = button("", () => choose(name), "study-choice");
          row.append(
            el("span", "", name),
            el("small", "", paths.length + " chapters · " + count + " notes"),
          );
          grid.append(row);
        }
        return;
      }
      for (const path of choices) {
        if (filter && filter !== "*" && path.group !== filter) continue;
        if (filter === "*" && !path.subject) continue;
        if (!filter && !term && path.subject) continue;
        const match = path.steps.findIndex((step) =>
          searchText(network.pages.get(step.slug)!.text).includes(term),
        );
        if (
          term &&
          match < 0 &&
          ![path.title, path.group, path.outcome].some((s) => searchText(s).includes(term))
        )
          continue;
        if (!sections.has(path.group)) {
          const section = el("section");
          section.append(el("h3", "", path.group));
          sections.set(path.group, section);
          grid.append(section);
        }
        const state = progress(path);
        const first = state.done.findIndex((d) => !d);
        const focus = term && match >= 0 ? match : path.steps[first] ? first : 0;
        const row = button("", () => outline(path, focus), "study-choice");
        const count = state.count
          ? state.count + "/" + path.steps.length
          : path.steps.length + " notes";
        const title = el("span", "", path.title);
        if (term && match >= 0)
          title.append(el("small", "", network.pages.get(path.steps[match]!.slug)!.text));
        row.append(title, el("small", "", state.complete ? "Complete" : count));
        sections.get(path.group)!.append(row);
      }
      if (!grid.childElementCount)
        grid.append(el("p", "", "No matching paths. Try another title or subject."));
    }
    search.oninput = () => {
      query = search.value;
      list();
    };
    area.onchange = () => choose(area.value);
    list();
    box.append(modes, tools, grid);
    screen(
      "panel",
      bar(
        "Graph",
        close,
        button("Custom route", () => builder(), "study-primary"),
      ),
      box,
    );
    box.querySelector("h2")?.focus({ preventScroll: true });
  }
  function builder(
    values: string[] = [slug === "/" ? "" : (network.pages.get(slug)?.text ?? ""), ""],
  ) {
    setQuery();
    const box = body(
      "Connect two notes",
      "Choose a start and a finish. Add up to four stops in any order. The graph finds the lowest-cost route through them.",
    );
    const form = el("form", "study-form");
    const list = el("datalist");
    list.id = "study-notes-" + (graph.classList.contains("graph-container") ? "inline" : "global");
    const names = new Map<string, string>();
    const pages = [...network.pages.values()].filter((page) => page.id !== "/");
    for (const page of pages) {
      const label = page.text;
      names.set(label.trim().toLowerCase(), page.id);
    }
    for (const page of pages.sort((a, b) => a.text.localeCompare(b.text))) {
      const option = el("option");
      option.value = page.text;
      list.append(option);
    }
    const inputs: HTMLInputElement[] = [];
    const snapshot = () => inputs.map((n) => n.value);
    values.forEach((value, i) => {
      const row = el("div", "study-field");
      const caption = i === 0 ? "Start" : i === values.length - 1 ? "Finish" : "Stop " + i;
      const label = el("label", "", caption);
      const input = el("input");
      input.value = value;
      input.placeholder = "Search note titles";
      input.setAttribute("list", list.id);
      input.required = true;
      inputs.push(input);
      label.append(input);
      const onMap = button("Map", () => {
        const saved = snapshot();
        const cancel = () => builder(saved);
        screen(
          "pick",
          bar("Cancel", cancel),
          el("div", "study-dock", "Select a node for " + caption.toLowerCase() + "."),
        );
        pick = (id) => {
          if (id === "/" || !network.pages.has(id)) return;
          saved[i] = network.pages.get(id)!.text;
          builder(saved);
        };
      });
      onMap.setAttribute("aria-label", "Pick " + caption.toLowerCase() + " on the graph");
      row.append(label, onMap);
      if (i > 0 && i < values.length - 1) {
        const remove = button("×", () => builder(snapshot().filter((_, j) => j !== i)));
        remove.setAttribute("aria-label", "Remove " + caption.toLowerCase());
        row.append(remove);
      }
      form.append(row);
    });
    const actions = el("div", "study-actions");
    if (inputs.length < maxVia + 2)
      actions.append(
        button("+ Add stop", () => {
          const saved = snapshot();
          saved.splice(-1, 0, "");
          builder(saved);
          const fields = host.querySelectorAll("input");
          fields[fields.length - 2]?.focus();
        }),
      );
    const submit = el("button", "study-primary", "Find route →");
    submit.type = "submit";
    actions.append(submit);
    const error = el("div", "study-error");
    error.setAttribute("role", "alert");
    form.onsubmit = (event) => {
      event.preventDefault();
      const ids = snapshot().map((v) => names.get(v.trim().toLowerCase()) ?? "");
      const unknown = ids.indexOf("");
      if (unknown >= 0) {
        error.textContent = "Choose a note from the suggestions or pick it on the map.";
        inputs[unknown]!.focus();
        return;
      }
      if (new Set(ids).size < ids.length) {
        error.textContent = "Choose a different note for each stop.";
        return;
      }
      const path = network.custom(ids);
      if (!path) {
        error.textContent = "These notes aren’t connected. Try a different stop.";
        return;
      }
      outline(path, 0);
    };
    form.append(actions, error, list);
    box.append(form);
    screen("panel", bar("Study paths", catalog), box);
  }
  function remember(path: StudyPath, index: number) {
    const selection = params(path, index);
    setQuery(selection);
    save(lastKey, selection.toString());
  }
  function outline(path: StudyPath, index: number) {
    const walk = getWalk(path);
    if (!walk) {
      screen(
        "panel",
        bar("Study paths", catalog),
        body(
          "Route unavailable",
          "A connection between these notes is missing. Choose another path.",
        ),
      );
      return;
    }
    remember(path, index);
    const state = progress(path);
    const box = body(path.title, path.outcome);
    const stats = el("div", "study-stats");
    const meter = el("progress");
    meter.value = state.count;
    meter.max = path.steps.length;
    meter.setAttribute("aria-label", "Completed notes");
    stats.append(meter, el("small", "", state.count + " of " + path.steps.length + " done"));
    if (path.stops)
      stats.append(
        button("Edit route", () => builder(path.stops!.map((id) => network.pages.get(id)!.text))),
      );
    const steps = el("ol", "study-steps");
    path.steps.forEach((s, i) => {
      const row = el("li");
      const active = i === index;
      const select = button("", () => outline(path, i), "study-stop");
      select.setAttribute("aria-expanded", String(active));
      if (active) select.setAttribute("aria-current", "step");
      if (state.done[i]) row.classList.add("is-done");
      const badge = el("span", "study-dot", state.done[i] ? "✓" : String(i + 1));
      select.append(badge, el("span", "", network.pages.get(s.slug)!.text));
      row.append(select);
      if (active) {
        const actions = el("div", "study-actions");
        actions.append(
          link("Read note →", href(path, i), "study-primary"),
          button(state.done[i] ? "Undo step" : "Mark done", () => {
            const wasDone = state.done[i];
            state.set(i, !wasDone);
            const next = path.steps.findIndex((_, j) => j > i && !state.done[j]);
            const first = path.steps.findIndex((_, j) => !state.done[j]);
            outline(path, wasDone || first < 0 ? i : next >= 0 ? next : first);
          }),
        );
        if (i > 0 && walk.positions[i]! > walk.positions[i - 1]! + 1) {
          const via = walk.slugs.slice(walk.positions[i - 1]! + 1, walk.positions[i]);
          row.append(
            el(
              "small",
              "study-via",
              "Connected through " + via.map((id) => network.pages.get(id)!.text).join(" → "),
            ),
          );
        }
        row.append(el("p", "", promptFor(network, path, i)), actions);
      }
      steps.append(row);
    });
    box.append(
      stats,
      steps,
      exercise(path, () => outline(path, index)),
    );
    if (path.subject && !filter && !query) filter = path.group;
    screen(
      "panel",
      bar(
        "Study paths",
        catalog,
        button("Show on graph", () => map(path, index), "study-primary"),
      ),
      box,
    );
    const selected = steps.children[index] as HTMLElement;
    if (index > 0) box.scrollTop = selected.offsetTop - 12;
    selected.querySelector("button")?.focus({ preventScroll: true });
  }
  function map(path: StudyPath, index: number) {
    remember(path, index);
    const slugs = path.steps.map((s) => s.slug);
    const dock = el("div", "study-dock");
    const prev = button("←", () => map(path, index - 1));
    prev.disabled = index === 0;
    prev.setAttribute("aria-label", "Previous step");
    const next = button("→", () => map(path, index + 1));
    next.disabled = index === slugs.length - 1;
    next.setAttribute("aria-label", "Next step");
    const open = link("", href(path, index));
    open.append(
      el("small", "", "Read step " + (index + 1) + " of " + slugs.length),
      el("strong", "", network.pages.get(slugs[index]!)!.text),
    );
    dock.append(prev, open, next);
    screen(
      "map",
      bar("Path", () => outline(path, index)),
      dock,
    );
    pick = (id) => {
      const i = slugs.indexOf(id, index + 1);
      const stop = i < 0 ? slugs.indexOf(id) : i;
      if (stop >= 0) map(path, stop);
    };
    trace({ ...getWalk(path)!, index });
  }

  const requested = fromQuery(network, location.search);
  if (requested && (slug === "/" || requested.path.steps[requested.index]!.slug === slug))
    outline(requested.path, requested.index);
  else close();
  return {
    pick(id: string) {
      if (!pick) return false;
      pick(id);
      return true;
    },
    dispose() {
      host.remove();
    },
  };
}
