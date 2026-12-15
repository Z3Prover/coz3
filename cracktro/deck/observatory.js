CracktroDeck.slide({
  id: "observatory",
  css: `
    .cz.ob h2 { font-size:68px; max-width:1680px; }
    .cz.ob .body { grid-template-columns:1120px minmax(0,1fr); gap:56px; align-items:center; }
    .cz.ob .ob-stack { position:relative; width:1120px; height:520px; }
    .cz.ob .ob-stack > div { position:absolute; inset:0; }
    .cz.ob svg { width:1120px; height:520px; display:block; overflow:visible; }
    .cz.ob svg text { font:500 21px var(--mono); fill:var(--muted); }
    .cz.ob svg .hd { font-size:17px; letter-spacing:.1em; }
    .cz.ob svg .ans { fill:var(--ink); }
    .cz.ob svg .ax { stroke:var(--muted); stroke-opacity:.5; stroke-width:1.2; }
    .cz.ob svg .lim { stroke:var(--ink); stroke-width:1.6; stroke-dasharray:6 5; }
    .cz.ob svg .a { fill:none; stroke:var(--muted); stroke-width:2.4; }
    .cz.ob svg .b { fill:var(--muted); }
    .cz.ob svg .cn { stroke:var(--muted); stroke-width:3; stroke-linecap:round; }
    .cz.ob svg .hi { fill:none; stroke:var(--ac); stroke-width:2; stroke-dasharray:7 5; }
    .cz.ob svg .acn { stroke:var(--ac); stroke-width:5; stroke-linecap:round; }
    .cz.ob svg .ab { fill:var(--ac); }
    .cz.ob svg .at { fill:var(--ac); font-weight:700; }
    .cz.ob .ob-ctx .nf { transition:opacity .4s ease; }
    .cz.ob:has(.ob-peak:not(.cr-reveal-future)) .ob-ctx .nf { opacity:.38; }
    .cz.ob:has(.ob-peak:not(.cr-reveal-future)) .ob-ctx .fx { fill:var(--ac); font-weight:700; }
    .cz.ob .ob-side { display:grid; gap:22px; align-content:center; }
    .cz.ob .ob-key { display:grid; gap:8px; font:400 21px/1.45 var(--mono); color:var(--muted); }
    .cz.ob .ob-key b { color:var(--ink); font-weight:600; }
    .cz.ob .ob-big { font:760 76px/1 var(--display); letter-spacing:-.04em; color:var(--ac); }
    .cz.ob .ob-big small { display:block; margin-top:10px; font:500 25px/1.35 var(--sans); letter-spacing:0; color:var(--ink); }
    .cz.ob .ob-q { display:grid; gap:12px; }
    .cz.ob .ob-q p { font:600 26px/1.3 var(--display); }
    .cz.ob .ob-q p span { display:block; font:400 21px/1.4 var(--sans); color:var(--muted); }
    .cz.ob .ob-q .ob-census { font:400 17px/1.45 var(--mono); color:var(--muted); border-top:1px solid #53677d80; padding-top:12px; }
    .cz.ob .ob-q .ob-census code { color:var(--ink); white-space:nowrap; }
  `,
  build: ({ h, s, head, foot, link, step, stage }) => {
    // Illustrative pairs only: invented inputs, answers and seconds; no solver was run.
    const rows = [
      ["sat", 0.30, "sat", 0.33], ["unsat", 1.2, "unsat", 1.1], ["sat", 0.18, "unsat", 0.17], ["unknown", 3.2, "unknown", 3.0],
      ["unsat", 2.4, "unsat", 2.6], ["sat", 0.45, "sat", 5.6], ["timeout", 10, "timeout", 10], ["sat", 0.7, "sat", 0.66],
    ];
    const FLIP = 2, SLOW = 5;
    const y = i => 82 + i * 50, X0 = 440, X1 = 1060;
    const x = t => X0 + (Math.log10(t) + 1) / 2 * (X1 - X0);
    const T = (props, text) => s("text", props, text);
    const svg = (label, ...kids) => s("svg", { viewBox: "0 0 1120 520", ...(label ? { role: "img", "aria-label": label } : { "aria-hidden": "true" }) }, ...kids);

    const base = svg("Illustrative per-input comparison. Eight inputs, one per row. Left: the answer from solver revision A. Right: run time on a log scale from 0.1 to 10 seconds, with a dashed timeout limit at 10 seconds. Hollow circles are revision A.",
      T({ class: "hd", x: 0, y: 36 }, "INPUT"), T({ class: "hd", x: 150, y: 36 }, "REV A"), T({ class: "hd", x: 300, y: 36 }, "REV B"),
      T({ class: "hd", x: X0, y: 36 }, "TIME · LOG SCALE"),
      s("line", { class: "ax", x1: X0, x2: X0, y1: 56, y2: 450 }),
      s("line", { class: "lim", x1: X1, x2: X1, y1: 56, y2: 450 }),
      ...[[0.1, "0.1 s"], [1, "1 s"]].map(([t, l]) => T({ x: x(t), y: 486, "text-anchor": t === 0.1 ? "start" : "middle" }, l)),
      T({ x: X1, y: 486, "text-anchor": "middle" }, "10 s timeout"),
      ...rows.flatMap(([a, ta], i) => [
        T({ x: 0, y: y(i) + 7 }, `input ${i + 1}`),
        T({ class: "ans", x: 150, y: y(i) + 7 }, a),
        s("circle", { class: "a", cx: x(ta), cy: y(i), r: 9 }),
      ]));

    const runB = svg("",
      ...rows.flatMap(([, ta, b, tb], i) => {
        const nf = i === FLIP || i === SLOW ? "" : " nf";
        return [
          T({ class: `ans${nf}${i === FLIP ? " fx" : ""}`, x: 300, y: y(i) + 7 }, b),
          Math.abs(x(tb) - x(ta)) > 20 && s("line", { class: `cn${nf}`, x1: x(ta) + 9, x2: x(tb) - 9, y1: y(i), y2: y(i) }),
          s("circle", { class: `b${nf}`, cx: x(tb), cy: y(i), r: 9 }),
        ].filter(Boolean);
      }));

    const [, fa, , ftb] = rows[FLIP], [, sa, , stb] = rows[SLOW];
    const peak = svg("",
      s("rect", { class: "hi", x: -12, y: y(FLIP) - 22, width: 1100, height: 44, rx: 8 }),
      s("rect", { class: "hi", x: -12, y: y(SLOW) - 22, width: 1100, height: 44, rx: 8 }),
      s("circle", { class: "ab", cx: x(ftb), cy: y(FLIP), r: 9 }),
      T({ class: "at", x: x(fa) + 40, y: y(FLIP) + 7 }, "▲ answer flipped"),
      s("line", { class: "acn", x1: x(sa) + 9, x2: x(stb) - 9, y1: y(SLOW), y2: y(SLOW) }),
      s("circle", { class: "ab", cx: x(stb), cy: y(SLOW), r: 9 }),
      T({ class: "at", x: x(sa) - 24, y: y(SLOW) + 7, "text-anchor": "end" }, "▲ ≈12× slower"));

    const inv = window.Coz3Inventory || { files: [], revision: "", snapshot: "" };
    const reporter = inv.files.find(f => /compare-stats-anomaly-reporter/.test(f.path));

    const el = h("section", { class: "slide cz ob" },
      head("A change marks the question / CoZ3 compare runs", "Compare two runs, and the change points at the question to ask."),
      h("div", { class: "body" },
        h("div", { class: "ob-stack" },
          h("div", {}, base),
          step(1, h("div", { class: "ob-ctx" }, runB)),
          step(2, h("div", { class: "ob-peak" }, peak))),
        h("div", { class: "ob-side" },
          h("div", { class: "ob-key" },
            h("span", {}, "○ ", h("b", {}, "rev A"), "  ● ", h("b", {}, "rev B")),
            h("span", {}, "Same inputs, same options"),
            h("span", {}, "timeout = no answer within the limit")),
          step(2, h("p", { class: "ob-big" }, "2 of 8", h("small", {}, "inputs changed; six held steady."))),
          step(3, h("div", { class: "ob-q" },
            h("p", {}, "Flipped answer?", h("span", {}, "Which run is right? Replay before blaming.")),
            h("p", {}, "Slower?", h("span", {}, "Regression or noise? Rerun with the same options.")),
            reporter && h("p", { class: "ob-census" }, "Public Z3 census · ", `${inv.revision.slice(0, 7)} · ${inv.snapshot}: `,
              h("code", {}, reporter.path.replace(".github/workflows/", "")), " is present (configuration, not activity)"))))),
      foot("ILLUSTRATIVE · invented inputs and times; no solver was run", link("Compare runs in CoZ3 ↗", "https://z3prover.github.io/coz3/compare_stats.html")));
    return { group: "observe", notes: "What: An illustrative per-input comparison of two solver revisions on the same inputs and options: answer columns plus a log-scale time dumbbell. Six rows hold steady; one answer flips (sat to unsat) and one input is about 12 times slower with the same answer.\nWhy: Comparing runs turns single answers into evidence. The change does not diagnose anything; it says which question to ask: which answer is right, or is the slowdown a regression or noise.\nWhen: Pause at the peak and let the two marked rows pop before naming them. Every input, answer and time is invented; no solver was run. The census line only shows that a public compare-stats reporter workflow file exists at the pinned revision; it says nothing about runs or results.", ...stage(el, 3) };
  },
});
