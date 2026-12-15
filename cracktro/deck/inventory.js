CracktroDeck.slide({
  id: "inventory",
  css: `
    .cz.iv { padding:60px 120px 118px; gap:18px; }
    .cz.iv h2 { font-size:56px; max-width:1680px; }
    .cz.iv .body { align-content:start; gap:26px; margin-top:8px; }
    .cz.iv .iv-wall { position:relative; height:400px; }
    .cz.iv .iv-cell { position:absolute; width:22px; height:84px; border:1px solid #8a99a8a0; border-radius:3px; background:color-mix(in srgb, var(--muted) 18%, transparent); box-sizing:border-box; transition:left .9s cubic-bezier(.6,0,.2,1), top .9s cubic-bezier(.6,0,.2,1); }
    .cz.iv .iv-cell.ag { border-color:var(--ac); background:color-mix(in srgb, var(--ac) 55%, transparent); }
    .cz.iv .iv-wall.named .iv-cell.nm { outline:2px solid var(--ink); outline-offset:2px; }
    .cz.iv .iv-wall.still .iv-cell { transition:none !important; }
    .cz.iv .iv-hd { position:absolute; display:flex; align-items:baseline; gap:10px; font:500 23px/1.2 var(--mono); color:var(--muted); white-space:nowrap; transition:opacity .5s; }
    .cz.iv .iv-hd b { font:700 50px/1 var(--mono); color:var(--ink); }
    .cz.iv .iv-hd.ag b { color:var(--ac); }
    .cz.iv .iv-wall[data-mode="tree"] .g, .cz.iv .iv-wall[data-mode="group"] .t { opacity:0; }
    .cz.iv .iv-lab { position:absolute; height:30px; display:flex; align-items:center; gap:12px; padding-left:30px; font:500 22px/1 var(--mono); color:var(--ink); white-space:nowrap; opacity:0; transition:opacity .45s; }
    .cz.iv .iv-lab i { font-style:normal; font-weight:700; font-size:18px; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); }
    .cz.iv .iv-tick { position:absolute; width:0; border-left:2px solid var(--ink); opacity:0; transition:opacity .45s; }
    .cz.iv .iv-wall.named :is(.iv-lab, .iv-tick) { opacity:1; }
    .cz.iv .iv-say { font:620 34px/1.3 var(--display); color:var(--ink); min-height:44px; }
    .cz.iv .iv-say em { font-style:normal; color:var(--ac); }
    .cz.iv .iv-close { display:flex; align-items:center; justify-content:space-between; gap:30px; }
    .cz.iv .iv-close .statement { font-size:34px; }
    .cz.iv .iv-close .cr-evb { margin-top:0; flex:none; }
    @media(prefers-reduced-motion:reduce) { .cz.iv :is(.iv-cell, .iv-hd, .iv-lab, .iv-tick) { transition:none; } }
  `,
  build: ({ h, head, foot, link, step, stage }) => {
    const data = window.Coz3Inventory;
    const name = f => f.path.split("/").pop();
    const files = data.files, N = files.length;
    const isAg = f => f.category === "compiled-agent";
    const agents = files.filter(isAg).length, ordinary = N - agents;
    const pct = Math.round(100 * agents / N);
    // Public workflow files that earlier slides named; the Peak labels only these.
    const refs = { "fstar-master-build.yml": "formal", "fstar-nfv-audit.lock.yml": "formal", "determinism.yml": "snapshot", "compare-stats-anomaly-reporter.lock.yml": "observatory", "code-simplifier.lock.yml": "boundaries" };
    const named = files.filter(f => refs[name(f)]);
    const namedAg = named.filter(isAg).length, namedOrd = named.length - namedAg;
    const P = 28, AG_Y = 116, ORD_Y = 228, CH = 84, LH = 30;
    // Tree order: one row as listed in .github/workflows/. Grouped: agents row above ordinary row.
    let ai = 0, oi = 0;
    const tree = files.map((f, k) => [k * P, ORD_Y]);
    const group = files.map(f => isAg(f) ? [ai++ * P, AG_Y] : [oi++ * P, ORD_Y]);
    const cells = files.map(f => h("div", { class: `iv-cell${isAg(f) ? " ag" : ""}${refs[name(f)] ? " nm" : ""}`, title: `${f.path} · ${isAg(f) ? "compiled agent workflow" : "ordinary workflow"} · blob ${f.blob.slice(0, 7)}` }));
    const place = (map, motion) => cells.forEach((c, k) => {
      const [x, y] = map[k];
      // Rows never cross: vertical and horizontal phases are separate, and every horizontal slide runs at one speed so cells in a row keep their gaps.
      if (motion) {
        const dx = Math.abs(parseFloat(c.style.left) - x) / 1400, dy = parseFloat(c.style.top) !== y;
        c.style.transition = motion > 0
          ? `top .35s ease 0s, left ${dx}s linear .35s`
          : `left ${dx}s linear 0s, top .35s ease ${dy ? 0.82 : 0}s`;
      }
      c.style.left = `${x}px`; c.style.top = `${y}px`;
    });
    const pos = (e, x, y) => (e.style.left = `${x}px`, e.style.top = `${y}px`, e);
    // Staircase labels: the rightmost named cell gets the level nearest its row, so ticks never cross labels.
    const labels = [];
    const lay = (list, above) => [...list].sort((a, b) => group[files.indexOf(b)][0] - group[files.indexOf(a)][0]).forEach((f, lvl) => {
      const [x] = group[files.indexOf(f)];
      const y = above ? AG_Y - 44 - lvl * 36 : ORD_Y + CH + 14 + lvl * 36;
      labels.push(pos(h("span", { class: "iv-lab", "aria-hidden": "true" }, name(f), h("i", {}, `↩ ${refs[name(f)]}`)), x, y));
      const tick = h("span", { class: "iv-tick", "aria-hidden": "true" });
      tick.style.height = `${above ? AG_Y - y - LH - 4 : y - ORD_Y - CH - 4}px`;
      labels.push(pos(tick, x + 10, above ? y + LH + 2 : ORD_Y + CH + 2));
    });
    lay(named.filter(isAg), true);
    lay(named.filter(f => !isAg(f)), false);
    const hd = (cls, x, y, ...kids) => pos(h("div", { class: `iv-hd ${cls}`, "aria-hidden": "true" }, ...kids), x, y);
    const wall = h("div", { class: "iv-wall", role: "img",
      "aria-label": `Unit chart, one cell per file: ${N} direct-child workflow files in public ${data.repository} at revision ${data.revision.slice(0, 7)}. First in tree order, then grouped: ${agents} compiled agent .lock.yml files above ${ordinary} ordinary YAML files. Labelled: the ${named.length} files earlier slides named, ${namedAg} agent and ${namedOrd} ordinary: ${named.map(f => `${name(f)} (${refs[name(f)]})`).join(", ")}.` },
      ...cells, ...labels,
      hd("t", 0, AG_Y + 30, h("b", {}, String(N)), "workflow files, in .github/workflows/ order"),
      hd("ag g", agents * P + 20, AG_Y + 18, h("b", {}, String(agents)), "compiled agent .lock.yml"),
      hd("g", ordinary * P + 20, ORD_Y + 18, h("b", {}, String(ordinary)), "ordinary .yml"));
    const say = h("p", { class: "iv-say", "aria-live": "polite" });
    const lines = [
      ["One folder, one cell per file; ", h("em", {}, `${agents} are compiled agents`), "."],
      ["Grouped: agents are ", h("em", {}, `${agents} of ${N}, about ${pct}%`), "; ordinary CI is the larger part."],
      ["The five files this talk named span both kinds: ", h("em", {}, `${namedAg} agent, ${namedOrd} ordinary`), "."],
    ];
    let prev = null;
    const onStep = i => {
      const mode = i >= 1 ? "group" : "tree";
      const jump = prev == null || Math.abs(i - prev) !== 1 || CracktroDeck.reducedMotion();
      wall.classList.toggle("still", jump);
      wall.dataset.mode = mode;
      place(mode === "group" ? group : tree, jump || (i >= 1) === (prev >= 1) ? 0 : i > prev ? 1 : -1);
      wall.classList.toggle("named", i >= 2);
      say.replaceChildren(...lines[Math.min(i, 2)]);
      prev = i;
    };
    const evidence = CracktroDeck.evidence({
      kind: "yaml", title: "A .lock.yml is compiled from an agent source",
      file: ".github/workflows/code-simplifier.lock.yml", first: 20,
      lines: ["# To update this file, edit github/gh-aw/.github/workflows/code-simplifier.md@6762bfba6ae426a03aac46e8f68701461c667404 and run:", "#   gh aw compile", "# Not all edits will cause changes to this file.", "#"],
      mark: [20, 21], note: "The compiled header is why the census counts the .lock.yml suffix as an agent workflow; it says nothing about whether the workflow is enabled or succeeds.",
      href: "https://github.com/Z3Prover/z3/blob/a15196ee1b24a0135de456cadb0231d52665f697/.github/workflows/code-simplifier.lock.yml?plain=1#L20-L23",
    });
    const el = h("section", { class: "slide cz loop iv" },
      head(`${agents} of ${N} are agents / measured public census`, `Agents are ${agents} of ${N} Z3 workflow files; the five this talk named span both kinds`),
      h("div", { class: "body" },
        wall, say,
        step(3, h("div", { class: "iv-close" },
          h("p", { class: "statement" }, h("em", {}, "A file is not a run:"), " present ≠ enabled ≠ successful."),
          evidence))),
      foot(`MEASURED · ${data.repository} @ ${data.revision.slice(0, 7)} · ${data.snapshot} · direct-child .yml/.yaml`,
        link("Pinned tree ↗", data.source), link("Reproduce ↗", "./refresh/public-inventory.md"), link("JSON ↗", "./data/public-inventory.json")));
    const base = stage(el, 3, onStep);
    return { group: "loop", notes: `What: A measured unit chart, one cell per direct-child workflow file in public ${data.repository} at revision ${data.revision} (snapshot ${data.snapshot}, non-truncated Git tree, historical entries included). It opens in tree order, then groups ${data.compiledAgentYaml} compiled agent .lock.yml | ${data.ordinaryYaml} ordinary YAML (disjoint, sum ${N}). The peak labels only the ${named.length} files earlier slides named: ${namedAg} agent, ${namedOrd} ordinary. Every other cell stays unlabelled; hover a cell for its path.\nWhy: Answers "is this all agentic now?" with a part-to-whole count, and shows that the files this talk leaned on are not all agents: the F* build and the determinism check are ordinary workflows. Show evidence quotes the compiled header that defines the .lock.yml category.\nWhen: Use after boundaries. A file is not a run: presence says nothing about enabled status, success, review practice or adoption. No efficacy, activity or bench claim.`,
      ...base, still() { prev = null; base.still(); } };
  },
});
