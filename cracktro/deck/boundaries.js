CracktroDeck.slide({
  id: "boundaries",
  css: `
    .cz.bd h2 { font-size:60px; max-width:1680px; }
    .cz.bd .body { align-content:start; gap:14px; }
    .cz.bd .bd-stage { position:relative; width:100%; aspect-ratio:1680 / 470; }
    .cz.bd .bd-stage > div { position:absolute; inset:0; }
    .cz.bd svg { width:100%; height:100%; display:block; overflow:visible; }
    .cz.bd svg text { font:500 18px var(--mono); fill:var(--muted); }
    .cz.bd svg .cap { font:600 18px var(--mono); letter-spacing:.1em; fill:var(--muted); }
    .cz.bd svg .cap.hi { fill:var(--ac); }
    .cz.bd svg .lbl { font:650 26px var(--sans); fill:var(--ink); }
    .cz.bd svg .lbl.mute { fill:var(--muted); }
    .cz.bd svg .say { font:650 26px var(--sans); fill:var(--ink); }
    .cz.bd svg .peak { font:680 32px var(--sans); fill:var(--ac); letter-spacing:-.01em; }
    .cz.bd svg .zoneA { fill:color-mix(in srgb, var(--muted) 7%, transparent); stroke:var(--muted); stroke-opacity:.35; stroke-width:1.5; }
    .cz.bd svg .zoneB { fill:color-mix(in srgb, var(--ac) 9%, transparent); stroke:var(--ac); stroke-opacity:.55; stroke-width:1.5; }
    .cz.bd svg .chip { fill:none; stroke:var(--muted); stroke-opacity:.55; stroke-width:1.5; }
    .cz.bd svg .agent { fill:none; stroke:var(--muted); stroke-width:2; stroke-dasharray:6 5; }
    .cz.bd svg .box { fill:color-mix(in srgb, var(--ink) 5%, transparent); stroke:var(--ink); stroke-opacity:.7; stroke-width:2; }
    .cz.bd svg .box.hi { stroke:var(--ac); stroke-opacity:1; stroke-width:2.6; }
    .cz.bd svg .line { stroke:var(--ac); stroke-width:5; stroke-dasharray:14 9; }
    .cz.bd svg .wire { stroke:var(--ac); stroke-width:3; fill:none; }
    .cz.bd svg .ghost { stroke:var(--muted); stroke-width:2.4; stroke-dasharray:8 7; fill:none; }
    .cz.bd svg .bar { stroke:var(--ac); stroke-width:8; stroke-linecap:round; }
    .cz.bd svg .doc { fill:color-mix(in srgb, var(--ac) 14%, transparent); stroke:var(--ac); stroke-width:2.6; }
    .cz.bd svg .struck { text-decoration:line-through; }
    .cz.bd svg #bd-ah path { fill:var(--ac); }
    .cz.bd .bd-proof { display:grid; grid-template-columns:minmax(0,1fr) auto; column-gap:24px; row-gap:4px; align-items:center; border-top:1px solid #53677d80; padding-top:12px; }
    .cz.bd .bd-proof p { margin:0; grid-column:1; font:400 19px/1.45 var(--mono); color:var(--muted); }
    .cz.bd .bd-proof p.say { font:600 25px/1.3 var(--sans); color:var(--ink); }
    .cz.bd .bd-proof p.say em { color:var(--ac); font-style:normal; }
    .cz.bd .bd-proof code { color:var(--ink); }
    .cz.bd .bd-proof .cr-evb { margin:0; white-space:nowrap; width:max-content; justify-self:end; align-items:center; grid-column:2; grid-row:1 / span 2; }
    .cz.bd .bd-proof .cr-evb > * { flex:none; width:auto; }
  `,
  build: ({ h, s, head, foot, link, step, stage }) => {
    const VB = "0 0 1680 470", LX = 860;
    const svg = (label, ...kids) => s("svg", { viewBox: VB, ...(label ? { role: "img", "aria-label": label } : { "aria-hidden": "true" }) }, ...kids);
    const t = (x, y, str, cls, anchor = "middle") => s("text", { x, y, class: cls, "text-anchor": anchor }, str);
    const chip = (y, str) => s("g", {}, s("rect", { class: "chip", x: 240, y, width: 250, height: 50, rx: 10 }), t(365, y + 32, str, ""));

    // Step 0: two zones split by the authority line; its one gap is the only gate. Agent side muted and reversible; people side accented and durable.
    const map = svg("Illustrative authority map: a muted agent zone where work is reversible, an accented people zone where it becomes durable, split by a vertical authority line",
      s("rect", { class: "zoneA", x: 0, y: 40, width: 820, height: 400, rx: 18 }),
      s("rect", { class: "zoneB", x: 900, y: 40, width: 780, height: 400, rx: 18 }),
      t(22, 26, "AGENT ZONE · REVERSIBLE", "cap", "start"),
      t(922, 26, "PEOPLE ZONE · DURABLE", "cap hi", "start"),
      s("circle", { class: "agent", cx: 120, cy: 200, r: 58 }), t(120, 209, "agent", "lbl mute"),
      chip(110, "read the code"), chip(175, "run the tests"), chip(240, "draft a change"),
      s("rect", { class: "box", x: 1380, y: 120, width: 270, height: 120, rx: 14 }),
      t(1515, 172, "main", "lbl"), t(1515, 206, "durable history", ""),
      s("line", { class: "line", x1: LX, y1: 8, x2: LX, y2: 136 }), s("line", { class: "line", x1: LX, y1: 226, x2: LX, y2: 446 }),
      t(LX, 468, "AUTHORITY LINE", "cap hi"));

    const defs = s("defs", {}, s("marker", { id: "bd-ah", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto" }, s("path", { d: "M0 0L10 5L0 10z" })));
    // Step 1: only a proposal crosses, at one gate, into review.
    const cross = svg("Only a proposal crosses the line: a pull request, issue or discussion enters review, where people accept, revise or decline before anything reaches main",
      defs,
      s("path", { class: "wire", d: `M490 265C640 265 640 180 ${LX - 44} 180` }),
      s("path", { class: "wire", d: `M${LX + 44} 180L966 180`, "marker-end": "url(#bd-ah)" }),
      s("path", { class: "doc", d: `M${LX - 40} 146h60l20 20v48h-80z` }),
      t(LX, 192, "PR", "lbl"),
      s("rect", { class: "box hi", x: 972, y: 120, width: 300, height: 120, rx: 14 }),
      t(1122, 172, "Review", "lbl"), t(1122, 206, "accept · revise · decline", ""),
      s("path", { class: "wire", d: "M1272 180L1374 180", "marker-end": "url(#bd-ah)" }),
      t(930, 300, "Only a proposal crosses:", "say", "start"),
      t(930, 336, "a PR, an issue or a discussion.", "", "start"));

    // Step 2 (peak): the direct write stops at the line.
    const blocked = svg("Peak: a direct merge or push to main from the agent zone ends in a bar at the authority line; nothing durable happens without a person",
      s("path", { class: "ghost", d: `M150 252C200 390 260 400 360 400L${LX - 20} 400` }),
      s("line", { class: "bar", x1: LX - 14, y1: 374, x2: LX - 14, y2: 426 }),
      t(400, 388, "merge · push to main", "struck", "start"),
      t(930, 410, "By design, no merge crosses. People decide.", "peak", "start"));

    const inv = window.Coz3Inventory || { files: [], revision: "", snapshot: "", compiledAgentYaml: 0 };
    const cs = inv.files.find(f => /code-simplifier\.lock\.yml$/.test(f.path));
    const evidence = CracktroDeck.evidence({
      kind: "yaml", title: "Public agent workflow names a mediated PR output",
      file: ".github/workflows/code-simplifier.md", first: 23,
      lines: ["safe-outputs:", "  report-failure-as-issue: false", "  create-pull-request:", '    title-prefix: "[code-simplifier] "', "    labels: [refactoring, code-quality, automation]", "    reviewers: [copilot]", "    expires: 1d"],
      mark: [23, 25, 28], note: "The public source specifies a PR output and requested reviewer; this is not a claim that review happened or that an output was adopted.",
      href: "https://github.com/Z3Prover/z3/blob/67ab3505fd1c54cd2bdfae9f8aa3c93e6d5a3a11/.github/workflows/code-simplifier.md?plain=1#L23-L29",
    });
    const census = cs ? `code-simplifier.lock.yml is 1 of ${inv.compiledAgentYaml} compiled agent workflow files · Z3Prover/z3 ${inv.revision.slice(0, 7)} · ${inv.snapshot} · the census lists files, not their outputs`
      : "code-simplifier is not in the loaded census snapshot";

    const el = h("section", { class: "slide cz loop bd" },
      head("People decide merges / authority line", "The agent proposes up to the line; people decide past it."),
      h("div", { class: "body" },
        h("div", { class: "bd-stage" },
          h("div", {}, map),
          step(1, h("div", {}, cross)),
          step(2, h("div", {}, blocked))),
        step(3, h("div", { class: "bd-proof" },
          h("p", { class: "say" }, "Public code-simplifier asks for a PR and a reviewer (copilot). ", h("em", {}, "Configuration shows the crossing, not that review happened.")),
          h("p", {}, census), evidence))),
      foot("ILLUSTRATIVE authority model · not a security audit or universal guarantee", link("Census ↗", "./data/public-inventory.json")));
    return { group: "loop", notes: "What: An illustrative authority map. Left, the agent zone (muted): reading code, running tests and drafting a change are reversible. Right, the people zone (accent): review, then main, where change becomes durable. A dashed authority line splits them. Only a proposal (PR, issue or discussion) crosses; a direct merge or push stops at the line.\nWhy: Autonomy is safe to grant up to the point where consequences become durable; the line makes that point visible instead of implied by an agent label.\nWhen: Pause on the blocked merge (the peak). Then open Show evidence: the pinned public code-simplifier source (67ab350) names a create-pull-request output with a requested reviewer, which is copilot, so the excerpt alone does not show a human decision or a completed review. The census (a15196e, 2026-12-14) shows its compiled .lock.yml is one of 18 compiled agent workflow files; it does not record which outputs any file uses, whether it is enabled, or whether anything merged.", ...stage(el, 3) };
  },
});
