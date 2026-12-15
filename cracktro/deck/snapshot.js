CracktroDeck.slide({
  id: "snapshot",
  css: `
    .cz.sn h2 { font-size:58px; max-width:1680px; }
    .cz.sn .body { display:grid; grid-template-rows:minmax(0,1fr) auto; gap:12px; min-height:0; }
    .cz.sn .sn-stage { position:relative; min-height:0; }
    .cz.sn .sn-stage > * { position:absolute; inset:0; }
    .cz.sn svg { width:100%; height:100%; display:block; overflow:visible; }
    .cz.sn svg text { font:500 18px var(--mono); fill:var(--muted); }
    .cz.sn svg .cap { font:600 17px var(--mono); letter-spacing:.1em; fill:var(--muted); }
    .cz.sn svg .case { font:650 24px var(--sans); fill:var(--ink); }
    .cz.sn svg .lane { font:500 17px var(--mono); fill:var(--muted); }
    .cz.sn svg .v { font:650 24px var(--sans); fill:var(--ink); }
    .cz.sn svg .vs { font:500 19px var(--sans); fill:var(--muted); }
    .cz.sn svg .hi { fill:var(--ac); }
    .cz.sn svg .tick { stroke:var(--muted); stroke-opacity:.35; stroke-width:1; }
    .cz.sn svg .rail { stroke:var(--muted); stroke-opacity:.45; stroke-width:1.2; stroke-dasharray:2 6; }
    .cz.sn svg .ok { fill:var(--ink); fill-opacity:.82; }
    .cz.sn svg .to { fill:none; stroke:var(--ink); stroke-width:3.4; stroke-linecap:round; }
    .cz.sn svg .un { fill:none; stroke:var(--ink); stroke-opacity:.8; stroke-width:2.6; }
    .cz.sn svg .peak .to { stroke:var(--ac); }
    .cz.sn svg .peak .ok { fill:var(--ac); fill-opacity:.9; }
    .cz.sn svg .bg { fill:color-mix(in srgb, var(--ac) 9%, transparent); stroke:var(--ac); stroke-width:1.6; }
    .cz.sn svg .bar { stroke:var(--muted); stroke-opacity:.5; stroke-width:1.5; }
    .cz.sn .sn-stage [data-step] .m { opacity:1; transition:opacity .25s ease; }
    .cz.sn .sn-stage [data-step].cr-reveal-future .m { opacity:0; }
    .cz.sn .sn-census { display:grid; grid-template-columns:1fr auto; column-gap:18px; align-items:center; font:400 19px/1.45 var(--mono); color:var(--muted); border-top:1px solid color-mix(in srgb, var(--muted) 45%, transparent); padding-top:10px; }
    .cz.sn .sn-census p { margin:0; }
    .cz.sn .sn-census code { color:var(--ink); white-space:nowrap; }
    .cz.sn .sn-census .cr-evb { margin:0; white-space:nowrap; width:max-content; justify-self:end; align-items:center; }
    .cz.sn .sn-census .cr-evb > * { flex:none; width:auto; }
  `,
  build: ({ h, s, head, foot, link, step, stage }) => {
    // Illustrative only: per-seed replay outcomes are schematic, not a recorded sweep.
    const SX = k => 470 + k * 62, R = 11;
    const t = (x, y, str, cls = "", anchor = "start") => s("text", { x, y, class: cls, "text-anchor": anchor }, str);
    // Shape carries the outcome, not colour: ● recorded answer, ✕ demonstrated timeout, ○ unknown.
    const mark = (code, x, y, i) => {
      const style = `transition-delay:${(i * 0.06).toFixed(2)}s`;
      if (code === "o") return s("circle", { class: "m ok", cx: x, cy: y, r: R, style });
      if (code === "x") return s("path", { class: "m to", d: `M${x - 10} ${y - 10}L${x + 10} ${y + 10}M${x + 10} ${y - 10}L${x - 10} ${y + 10}`, style });
      return s("circle", { class: "m un", cx: x, cy: y, r: R - 1, style });
    };
    const laneRow = (label, y, pattern) => s("g", {},
      t(450, y + 6, label, "lane", "end"),
      s("line", { class: "rail", x1: SX(0), y1: y, x2: SX(9), y2: y }),
      ...[...pattern].map((c, k) => mark(c, SX(k), y, k)));
    const CASES = [
      { y: 140, name: "Stable divergence", base: "oooooooooo", cur: "xxxxxxxxxx",
        verdict: "Every replay diverges", sub: ["Regression: keep the oracle,", "fix the solver."] },
      { y: 305, name: "Seed-sensitive timeout", base: "oxooxoxoox", cur: "xooxoxooxo", peak: true,
        verdict: "Timeouts flip with the seed, then and now", sub: ["The oracle is unreliable: propose a", "reviewed retirement, per-seed evidence."] },
      { y: 470, name: "Seed-dependent unknown", base: "oooooooooo", cur: "o?oo?oo?oo",
        verdict: "Unknown is not a timeout", sub: ["Incompleteness, not expiry:", "keep the oracle; diagnose."] },
    ];
    const caseGroup = c => s("g", { class: c.peak ? "peak" : "" },
      c.peak ? s("rect", { class: "bg", x: 0, y: c.y - 70, width: 1680, height: 150, rx: 14 }) : null,
      t(24, c.y - 34, c.name.toUpperCase(), c.peak ? "cap hi" : "cap"),
      laneRow("baseline z3", c.y, c.base),
      laneRow("current z3", c.y + 50, c.cur),
      s("line", { class: "bar", x1: 1150, y1: c.y - 18, x2: 1150, y2: c.y + 68 }),
      t(1176, c.y + 2, c.verdict, c.peak ? "v hi" : "v"),
      t(1176, c.y + 34, c.sub[0], "vs"), t(1176, c.y + 60, c.sub[1], "vs"));
    const svg = (label, ...kids) => s("svg", { viewBox: "0 0 1680 560", preserveAspectRatio: "xMidYMid meet", ...(label ? { role: "img", "aria-label": label } : { "aria-hidden": "true" }) }, ...kids);
    const axis = svg("Illustrative replay strip: stored oracle answer sat; the divergent query is replayed under ten random seeds on the baseline and current solver",
      t(24, 20, "STORED ORACLE SAYS sat · REPLAY THE DIVERGENT QUERY UNDER TEN RANDOM SEEDS", "cap"),
      t(450, 62, "seed", "lane", "end"),
      ...Array.from({ length: 10 }, (_, k) => t(SX(k), 62, String(k), "lane", "middle")),
      mark("o", 1188, 56, 0), t(1208, 62, "sat", "lane"),
      mark("x", 1290, 56, 0), t(1310, 62, "timeout", "lane"),
      mark("?", 1430, 56, 0), t(1450, 62, "unknown", "lane"),
      ...Array.from({ length: 10 }, (_, k) => s("line", { class: "tick", x1: SX(k), y1: 76, x2: SX(k), y2: 540 })));
    const layer = (n, c, label) => step(n, h("div", {}, svg(label, caseGroup(c))));

    const inv = window.Coz3Inventory || { files: [], revision: "", snapshot: "" };
    const replayFiles = inv.files.filter(f => /determinism|snapshot/i.test(f.path));
    const kind = f => f.category === "compiled-agent" ? "compiled agent" : "ordinary";
    const evidence = CracktroDeck.evidence({
      kind: "yaml", title: "Public CI replays a corpus and compares exact traces",
      file: ".github/workflows/determinism.yml", first: 173,
      lines: ["      - name: Compare repetitions and configurations", "        run: |", "          python3 scripts/determinism/run.py compare --input reports --out comparison \\", "            --profiles gcc gcc-unsigned-char clang libcxx libcxx-random apple-clang msvc"],
      mark: [173, 175], note: "Z3's public determinism check replays one regression corpus and compares traces across repetitions and build profiles. It tests reproducibility; it is not a seed sweep of snapshot oracles.",
      href: "https://github.com/Z3Prover/z3/blob/67ab3505fd1c54cd2bdfae9f8aa3c93e6d5a3a11/.github/workflows/determinism.yml?plain=1#L173-L176",
    });

    const el = h("section", { class: "slide cz loop sn" },
      head("Replay before you blame / snapshot oracles", "Replay first: a changed answer may indict the oracle, not the solver.", "Retiring an oracle needs demonstrated timeouts on both solvers, not just unknowns."),
      h("div", { class: "body" },
        h("div", { class: "sn-stage" },
          h("div", {}, axis),
          layer(1, CASES[0], "Illustrative stable divergence: the baseline solver answers sat on all ten seeds; the current solver times out on all ten. A regression: keep the oracle and fix the solver."),
          layer(2, CASES[1], "Illustrative seed-sensitive timeout: both baseline and current solver time out on some seeds and answer sat on others. The stored oracle is unreliable; propose a reviewed retirement with per-seed evidence."),
          layer(3, CASES[2], "Illustrative seed-dependent unknown: the current solver answers unknown on three seeds without timing out. Unknown is not timeout evidence; keep the oracle and diagnose.")),
        step(3, h("div", { class: "sn-census" },
          h("p", {}, `Public Z3 census · ${inv.revision.slice(0, 7)} · ${inv.snapshot} · replay-related files present, not activity: `,
            ...replayFiles.flatMap((f, i) => [i ? " · " : "", h("code", {}, f.path.replace(".github/workflows/", "")), ` ${kind(f)}`]),
            replayFiles.some(f => /snapshot/i.test(f.path)) ? "" : " · none named snapshot"),
          evidence))),
      foot("ILLUSTRATIVE · per-seed outcomes are schematic; no sweep was run for this slide", link("Census snapshot ↗", "./data/public-inventory.json")));
    return { group: "loop", notes: "What: An illustrative replay strip. The divergent query is replayed under ten random seeds on the solver that produced the stored answer and on the current one. Stable divergence: every replay differs, so it is a regression; keep the oracle and fix the solver. Seed-sensitive timeout (peak): both solvers time out on some seeds and answer on others, so the stored oracle is unreliable and the right change is a reviewed oracle retirement with per-seed evidence. Seed-dependent unknown: unknown is incompleteness, not timeout evidence; the oracle stays.\nWhy: Trusting every baseline hides flaky oracles; deleting baselines on demand hides regressions. The bar is demonstrated timeouts and instability that predates the current solver. All ten current runs timing out is a regression, not flakiness.\nWhen: Pause on the middle strip. Outcomes are schematic; no sweep was run. The public census at a15196e names determinism.yml and determinism-comment.yml (ordinary CI) as replay-related files: presence, not activity, and they check trace reproducibility across builds, not snapshot oracles. No public Z3 workflow file is named snapshot.", ...stage(el, 3) };
  },
});
