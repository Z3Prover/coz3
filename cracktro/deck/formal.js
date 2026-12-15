CracktroDeck.slide({
  id: "formal",
  css: `
    .cz.fl h2 { font-size:62px; max-width:1680px; }
    .cz.fl .body { grid-template-columns:minmax(0,1.62fr) minmax(0,1fr); gap:44px; align-items:start; align-content:start; }
    .cz.fl .fl-cap { font:500 19px/1.4 var(--mono); color:var(--muted); letter-spacing:.05em; margin:0 0 12px; }
    .cz.fl .fl-cap b { color:var(--ac); font-weight:600; }
    .cz.fl .fl-plot { position:relative; }
    .cz.fl .fl-plot > div { position:absolute; inset:0; }
    .cz.fl .fl-plot > div.fl-base { position:relative; }
    .cz.fl svg.fl-grid { width:100%; height:auto; display:block; overflow:visible; }
    .cz.fl .fl-grid .t { fill:none; stroke:var(--muted); stroke-opacity:.42; stroke-width:.7; }
    .cz.fl .fl-grid .on { fill:var(--ac); stroke:none; }
    .cz.fl .fl-grid .ln { fill:none; stroke:var(--ac); stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; }
    .cz.fl .fl-grid .box { fill:none; stroke:var(--ac); stroke-width:1.3; stroke-dasharray:3.5 2.5; }
    .cz.fl .fl-grid .fork { fill:none; stroke:var(--ink); stroke-width:1.2; }
    .cz.fl .fl-grid .gap { fill:url(#fl-hatch); stroke:var(--ac); stroke-width:1.5; transform-box:fill-box; transform-origin:center; transition:transform .45s cubic-bezier(.2,1.4,.4,1) var(--d,0s), opacity .3s ease var(--d,0s); }
    .cz.fl .fl-gaps.cr-reveal-future .gap { transform:scale(.2); opacity:0; }
    .cz.fl .fl-grid .hl { stroke:var(--ink); stroke-width:1.7; }
    .cz.fl .fl-lay, .cz.fl .fl-lens, .cz.fl .fl-base { transition:opacity .4s ease; }
    .cz.fl .fl-lay.cr-reveal-future { opacity:0; }
    .cz.fl .fl-lay:not(.cr-reveal-current):not(.cr-reveal-future) { opacity:.26; }
    .cz.fl .fl-lens:not(.cr-reveal-current):not(.cr-reveal-future) { opacity:.42; }
    .cz.fl:has(.fl-gaps:not(.cr-reveal-future)) .fl-lay { opacity:.14; }
    .cz.fl:has(.fl-gaps:not(.cr-reveal-future)) .fl-base { opacity:.35; }
    @media (prefers-reduced-motion: reduce) { .cz.fl .fl-grid .gap { transition:none; } }
    .cz.fl .fl-side { display:grid; gap:20px; align-content:start; }
    .cz.fl .fl-lens { display:grid; grid-template-columns:44px 1fr; column-gap:14px; align-items:start; }
    .cz.fl .fl-lens svg { width:36px; height:36px; margin-top:2px; }
    .cz.fl .fl-lens h3 { font-size:28px; line-height:1.2; margin:0; }
    .cz.fl .fl-lens p { margin:4px 0 0; font:400 20px/1.4 var(--mono); color:var(--muted); }
    .cz.fl .fl-lens .cr-evb { margin:10px 0 0; }
    .cz.fl .fl-key { display:flex; align-items:center; gap:12px; margin:14px 0 0; font:500 21px/1.4 var(--mono); color:var(--ink); }
    .cz.fl .fl-key svg { width:30px; height:30px; flex:none; }
    .cz.fl .fl-key .hl { stroke:var(--ink); stroke-width:1.7; }
    .cz.fl .fl-key .gap { stroke:var(--ac); stroke-width:1.5; }
    .cz.fl .fl-peak { border-left:4px solid var(--ac); padding:6px 0 6px 22px; }
    .cz.fl .fl-peak h3 { margin:0; font:680 40px/1.16 var(--display); letter-spacing:-.02em; color:var(--ink); }
    .cz.fl .fl-peak p { margin:10px 0 0; font:500 22px/1.4 var(--mono); color:var(--muted); }
  `,
  build: ({ h, s, head, foot, link, step, stage }) => {
    const COLS = 14, ROWS = 7, G = 20, at = (c, r) => [10 + G * c, 10 + G * r];
    const key = (c, r) => `${c},${r}`;
    const trace = { shared: [[0, 3], [1, 3], [2, 3]], a: [[2, 3], [3, 2], [4, 1], [5, 1], [6, 0]], b: [[2, 3], [3, 4], [4, 4], [5, 5], [6, 6]] };
    const traceDots = [...trace.shared, ...trace.a.slice(1), ...trace.b.slice(1)];
    const spec = [];
    for (let c = 8; c <= 10; c++) for (let r = 2; r <= 4; r++) spec.push([c, r]);
    const fstar = [[1, 0], [3, 0], [9, 0], [12, 1], [0, 6], [4, 3], [13, 5], [2, 6], [10, 6], [7, 3]];
    const lit = new Set([...traceDots, ...spec, ...fstar].map(([c, r]) => key(c, r)));
    const cells = Array.from({ length: COLS * ROWS }, (_, i) => [i % COLS, Math.floor(i / COLS)]);
    const gaps = cells.filter(p => !lit.has(key(...p)));
    const gapDelay = ([c, r]) => `${(Math.hypot(c - 7, r - 3) * .045).toFixed(2)}s`;

    // Lenses differ by shape and stroke pattern, not only colour: circle+line = trace, square+dashed box = spec, diamond = client.
    const circ = ([c, r]) => { const [x, y] = at(c, r); return s("circle", { class: "on", cx: x, cy: y, r: 4.4 }); };
    const sq = ([c, r]) => { const [x, y] = at(c, r); return s("rect", { class: "on", x: x - 4, y: y - 4, width: 8, height: 8 }); };
    const dia = ([c, r]) => { const [x, y] = at(c, r); return s("path", { class: "on", d: `M${x} ${y - 5.4}L${x + 5.4} ${y}L${x} ${y + 5.4}L${x - 5.4} ${y}Z` }); };
    const poly = pts => s("polyline", { class: "ln", points: pts.map(p => at(...p).join(",")).join(" ") });
    const traceLayer = () => [poly([...trace.shared, ...trace.a.slice(1)]), poly(trace.b), ...traceDots.map(circ),
      s("circle", { class: "fork", cx: at(2, 3)[0], cy: at(2, 3)[1], r: 8.5 })];
    const specLayer = () => { const [x0, y0] = at(8, 2), [x1, y1] = at(10, 4); return [s("rect", { class: "box", x: x0 - 9, y: y0 - 9, width: x1 - x0 + 18, height: y1 - y0 + 18, rx: 3 }), ...spec.map(sq)]; };
    const tile = ([c, r], cls, style) => { const [x, y] = at(c, r); return s("rect", { class: cls, x: x - 8, y: y - 8, width: 16, height: 16, rx: 2, ...(style ? { style } : {}) }); };
    const svg = (label, ...kids) => s("svg", { class: "fl-grid", viewBox: `0 0 ${COLS * G} ${ROWS * G}`, ...(label ? { role: "img", "aria-label": label } : { "aria-hidden": "true" }) }, ...kids);
    const hatchDef = id => s("defs", {}, s("pattern", { id, width: 4, height: 4, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, s("line", { class: "hl", x1: 0, y1: 0, x2: 0, y2: 4 })));
    const hatch = hatchDef("fl-hatch");
    const layer = (n, label, kids) => step(n, h("div", { class: "fl-lay" }, svg(label, ...kids)));

    const glyph = kind => s("svg", { viewBox: "0 0 20 20", "aria-hidden": "true" },
      kind === "trace" ? [s("polyline", { class: "ln", points: "2,10 10,10 18,4" }), s("circle", { class: "on", cx: 10, cy: 10, r: 4 })]
        : kind === "spec" ? [s("rect", { class: "box", x: 2, y: 2, width: 16, height: 16, rx: 2 }), s("rect", { class: "on", x: 6, y: 6, width: 8, height: 8 })]
          : [s("path", { class: "on", d: "M10 3L17 10L10 17L3 10Z" })]);
    const lens = (n, kind, name, limit, extra) => step(n, h("div", { class: "fl-lens" }, h("div", { class: "fl-grid" }, glyph(kind)), h("div", {}, h("h3", {}, name), h("p", {}, limit), extra)));

    const evidence = CracktroDeck.evidence({
      kind: "yaml", title: "Public F* integration keeps failing queries",
      file: ".github/workflows/fstar-master-build.yml", first: 28,
      lines: ["      fstar_otherflags:", '        description: "Extra FStar OTHERFLAGS"', "        required: false", '        default: "--log_failing_queries --proof_recovery"', "      fstar_run_tests:", '        description: "Run the FStar test suite (make test) after the build"'],
      mark: [31, 33], note: "The public F* workflow logs failing queries and can run the test suite: configuration, not a proof. Census a15196e (2026-12-14) lists fstar-master-build.yml (ordinary YAML) and fstar-nfv-audit.lock.yml (compiled agent): files present, not runs.",
      href: "https://github.com/Z3Prover/z3/blob/67ab3505fd1c54cd2bdfae9f8aa3c93e6d5a3a11/.github/workflows/fstar-master-build.yml?plain=1#L28-L33",
    });

    const el = h("section", { class: "slide cz loop fl" },
      head("Lit means seen, not covered", "Stacked, traces, specs and F* still leave gaps, so a person decides"),
      h("div", { class: "body" },
        h("div", {},
          h("p", { class: "fl-cap" }, h("b", {}, "ILLUSTRATIVE"), " · cell = one solver behaviour; no scale"),
          h("div", { class: "fl-plot" },
            h("div", { class: "fl-base" }, svg("", ...cells.map(p => tile(p, "t")))),
            layer(1, "Illustrative trace lens: two runs forking from one shared prefix", traceLayer()),
            layer(2, "Illustrative spec lens: one block of behaviours a contract covers", specLayer()),
            layer(3, "Illustrative downstream lens: scattered behaviours one F* client exercises", fstar.map(dia)),
            step(4, h("div", { class: "fl-gaps" }, svg("Illustrative: hatched cells are behaviours no lens reached", hatch, ...gaps.map(p => tile(p, "gap", `--d:${gapDelay(p)}`))))))),
        h("div", { class: "fl-side" },
          lens(1, "trace", "Trace · DeepStab", "Where two runs forked, not which was right."),
          lens(2, "spec", "Spec + tests · DeepStar", "The inferred promise, not every input."),
          lens(3, "client", "Downstream · F*", "Only the queries one client sends.", evidence),
          step(4, h("div", { class: "fl-peak" }, h("h3", {}, "What stays dark goes to a person."), h("p", { class: "fl-key" }, s("svg", { viewBox: "0 0 20 20", "aria-hidden": "true" }, hatchDef("fl-hatch-key"), s("rect", { class: "gap", x: 2, y: 2, width: 16, height: 16, rx: 2, style: "fill:url(#fl-hatch-key)" })), "No lens reached it"))))),
      foot("Schematic lenses; sources behind Show evidence"));
    return { group: "loop", notes: `What: One illustrative grid of solver behaviours. Three lenses light it in turn: trace comparison (DeepStab, circles on a forking line), specification-guided tests (DeepStar, squares in a dashed contract box) and a downstream F* client build (scattered diamonds). Each earlier lens fades to a light tint as the next one lights. On the last step every lens is muted and the cells no lens reached pop in, hatched at full contrast: what stays dark goes to a person.\nWhy: Each lens answers a narrower question than 'is the solver right?'. A trace explains one fork, a generated test checks an inferred promise, a passing client build covers what that client sends. Stacked, they still are not a proof.\nWhen: Pause as the hatched gap lights up, then hand off to the authority boundary. The grid has no scale; a lit cell means one lens showed that behaviour, not a coverage share. Behind Show evidence, the census filenames show F* workflow files are present at revision a15196e (2026-12-14), not that they ran; the pinned excerpt is configuration only. The bench NFV experiment is retired and not presented as active.`, ...stage(el, 4) };
  },
});
