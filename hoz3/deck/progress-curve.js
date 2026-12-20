// Progress curve: all 105 HOZ3_PROGRESS.md rows of Z3 drawn in four stretches against Vampire's flat 2,390.
// Annotated jumps carry their taxonomy category; the Peak zooms into rows 87-91 where the raw total crosses first
// (Lambda lifting 2,398, inside ±10 noise) but the paired-adjusted total only passes at Cantor diagonal witnesses (2,395).
// Data: node hoz3/refresh/progress-vs-vampire.mjs --file .cracktro-work/raw/HOZ3_PROGRESS.md (Z3Prover/z3@geoff 1cab5fbd);
// row categories from .cracktro-work/research/taxonomy.json (commit runLabel → category). Refresh plan: hoz3/refresh/progress-vs-vampire.md.
(() => {
  const PVV_SHA = "1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4";
  const PVV_VAMPIRE = 2390;
  // [run label, Z3 solved] for the 105 progress rows, in table order (row 1 = baseline).
  const PVV_SERIES = [
    ["baseline",2078], ["Pre-witness reference",2040], ["Lambda witnesses",2011], ["Pre-predicate reference",2088],
    ["Constant predicate witnesses",2085], ["Pre-projection reference",2088], ["Projection witnesses",2090], ["Pre-universal predicate reference",2093],
    ["Universal predicate literals",2092], ["Relational equality",2091], ["Compound predicate witnesses",2102], ["Defined lambda witnesses",2103],
    ["Guarded lambda definitions",2103], ["Nested lambda witnesses",2108], ["Leibniz equality",2110], ["Boolean truth table witnesses",2110],
    ["Mixed-binder Leibniz equality",2114], ["Iteration witnesses",2119], ["Equality relation witnesses",2127], ["Joint constant predicate witnesses",2112],
    ["Pointwise lambda definitions",2131], ["Predicate separation",2132], ["Pointwise predicate elimination",2132], ["Constant function witnesses",2141],
    ["THF connective arguments",2140], ["Nested existential lambda definitions",2153], ["Function observation elimination",2152], ["Quantified identity witnesses",2149],
    ["Mixed-binder constant outputs",2153], ["Subset witness elimination",2154], ["Image predicate elimination",2151], ["Single function observations",2148],
    ["Function space equality",2142], ["Pointwise choice functions",2164], ["Choice-gated pointwise functions",2162], ["Equality relation instances",2154],
    ["Curried pattern loop guard",2182], ["Function witness instances",2189], ["Leibniz variable instances",2199], ["Bounded equational overlaps",2200],
    ["Diagonal function witnesses",2194], ["Preserve polymorphic lambda definitions",2242], ["Universal diagonal conflicts",2239], ["Singleton predicate witnesses",2241],
    ["Guarded lambda closure instances",2243], ["Nested equational witnesses",2235], ["Goal disequality instances",2241], ["Goal disequality term literals",2249],
    ["Induction goal instances",2251], ["Diagonal existential consequences",2253], ["Nested Leibniz instances",2255], ["Ground Leibniz instances",2256],
    ["Guarded hypothesis triggers",2253], ["Lambda-pattern instances",2257], ["Nested universal clauses",2265], ["Existential witness instances",2263],
    ["Covering nested-universal splits",2264], ["Defined-constant witnesses",2267], ["Hypothesis Skolem witnesses",2258], ["Definition witnesses via unit facts",2271],
    ["Surjectivity hypothesis instances",2272], ["Primitive equality witnesses",2275], ["Joint primitive equality witnesses",2279], ["Primitive equality hypothesis instances",2278],
    ["Extensionality equivalence instances",2277], ["Equational induction instances",2281], ["Identity projection instances",2285], ["Empty family instances",2286],
    ["Pair instances",2283], ["Lifted fact witnesses",2286], ["Chain rule triggers",2292], ["Horn saturation",2295],
    ["Lambda argument soundness",2291], ["Lambda chain step triggers",2295], ["Verified hypothesis match witnesses",2302], ["Pulled Skolem witness patterns",2306],
    ["Polarity equivalence of Boolean equations",2312], ["Projection and equation witnesses",2311], ["Untriggered case splits at equation witnesses",2316], ["Horn facts seeded from negative goals",2316],
    ["Guard comprehension witnesses",2311], ["Joint match witnesses",2318], ["Singleton witnesses",2323], ["First-order uncurrying",2355],
    ["Narrowing witnesses",2350], ["Skolem set-witness trigger fallback",2356], ["Injective inverses",2355], ["Unification witnesses",2372],
    ["Lambda lifting",2398], ["Goal induction",2401], ["Diagonal witnesses",2400], ["Extremal instances",2412],
    ["Surjection instances",2416], ["Partial pointwise functions",2411], ["Skolemized function variables",2441], ["Point induction",2454],
    ["Singleton sorts",2453], ["Lambda instances",2441], ["Complement instances",2451], ["Witness sets (initial, regressions)",2440],
    ["Witness sets (refined)",2447], ["Projection congruence",2447], ["Commutativity (initial, regression)",2451], ["Commutativity (refined)",2451],
    ["Endofunction commutativity",2450],
  ];
  // Per-row taxonomy category: b baseline, r reference re-run, a algorithmic, h heuristic, s special-purpose matching.
  const PVV_CAT = "brhrhrhrhshaahshshhhasahaashhssasaahahsahahshhhhshsshhahahhhshhhsshsshhaahhaashahhhaaasaassssaasahhhhssss";
  // [row index, paired-adjusted Z3 total] from Investigations (reported from SEV009^5 on).
  const PVV_ADJUSTED = [[75,2307],[76,2308],[79,2312],[80,2313],[81,2314],[82,2315],[83,2344],[84,2347],[85,2350],[86,2354],[87,2360],
    [88,2388],[89,2390],[90,2395],[91,2398],[92,2399],[93,2404],[94,2423],[95,2433],[96,2434],[97,2436],[98,2437],[100,2438],[101,2439],[103,2440],[104,2441]];
  const PVV_NOISE = 10;
  const N = PVV_SERIES.length;
  const Z = PVV_SERIES.map(r => r[1]);
  const idx = label => PVV_SERIES.findIndex(r => r[0] === label);
  const PVV_BASE = 0, PVV_FINAL = N - 1, PVV_PEAK = Z.indexOf(Math.max(...Z));
  const PVV_CROSS = Z.findIndex(v => v > PVV_VAMPIRE);
  const PVV_ADJ_CROSS = PVV_ADJUSTED.find(([, v]) => v > PVV_VAMPIRE)[0];
  const ADJ = new Map(PVV_ADJUSTED);
  const SUM = { a: 0, h: 0, s: 0, r: 0 }, ROWS = { a: 0, h: 0, s: 0, r: 0 };
  for (let i = 1; i < N; i++) { SUM[PVV_CAT[i]] += Z[i] - Z[i - 1]; ROWS[PVV_CAT[i]]++; }
  const CAT = { a: ["alg", "algorithmic"], h: ["heur", "heuristic"], s: ["match", "special-purpose"], r: ["ref", "reference re-runs"] };

  const X0 = 230, X1 = 1700, YT = 290, YB = 690, VMIN = 2000, VMAX = 2470;
  const X = i => X0 + i * (X1 - X0) / (N - 1);
  const Y = v => YB - (v - VMIN) * (YB - YT) / (VMAX - VMIN);
  const f = n => n.toFixed(1);
  const fmt = n => window.CracktroMeasurements.format({ value: n, digits: 0 });
  const sg = n => (n >= 0 ? "+" : "−") + fmt(Math.abs(n));

  // Jumps annotated on the chart: [label, display name, chip left, chip top, stage, leader anchor x, y].
  const JUMPS = [
    ["Curried pattern loop guard", "Curried-pattern loop guard", 560, 598, 1, 660, 598],
    ["Preserve polymorphic lambda definitions", "Polymorphic λ-definitions", 850, 505, 1, 880, 505],
    ["First-order uncurrying", "First-order uncurrying", 1110, 472, 2, 1300, 472],
    ["Lambda lifting", "Lambda lifting", 1450, 472, 2, 1500, 472],
    ["Skolemized function variables", "Skolemized function variables", 960, 204, 4, 1270, 240],
    ["Point induction", "Point induction · peak", 1330, 204, 4, 1500, 262],
  ];
  const STAGE_END = [0, idx("Preserve polymorphic lambda definitions"), PVV_CROSS, PVV_CROSS, PVV_FINAL];

  // Zoom inset around the crossing.
  const ZI0 = 86, ZI1 = 90, ZX0 = 76, ZX1 = 564, ZYT = 50, ZYB = 200, ZV0 = 2345, ZV1 = 2425;
  const ZX = i => ZX0 + (i - ZI0) * (ZX1 - ZX0) / (ZI1 - ZI0);
  const ZY = v => ZYB - (v - ZV0) * (ZYB - ZYT) / (ZV1 - ZV0);

  const css = `
    .pvv { position: absolute; inset: 0; color: var(--chalk); font: 400 24px/1.35 var(--sans); }
    .pvv-kicker { position: absolute; left: 140px; top: 70px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .pvv h2 { position: absolute; left: 140px; top: 108px; width: 1640px; margin: 0; font: 700 58px/1.1 var(--display); }
    .pvv-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
    .pvv-grid { stroke: color-mix(in srgb, var(--both) 18%, transparent); stroke-width: 1; }
    .pvv-axis { stroke: color-mix(in srgb, var(--both) 55%, transparent); stroke-width: 2; }
    .pvv-tick { font: 500 18px var(--mono); fill: var(--both); }
    .pvv-vamp { stroke: var(--vampire); stroke-width: 4; stroke-dasharray: 14 8; }
    .pvv-vlbl { font: 700 21px var(--mono); fill: var(--vampire); paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; }
    .pvv-line { fill: none; stroke: var(--z3); stroke-width: 4; stroke-linejoin: round; stroke-linecap: round;
      stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.3s cubic-bezier(.4,0,.3,1); }
    .pvv-line.on { stroke-dashoffset: 0; }
    .pvv-zlbl { font: 700 21px var(--mono); fill: var(--z3); paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; }
    .pvv-dot { fill: var(--z3); stroke: var(--chalk); stroke-width: 2; }
    .pvv-gap { stroke: var(--both); stroke-width: 2; fill: none; }
    .pvv-gapt { font: 700 22px var(--mono); fill: var(--chalk); paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; }
    .pvv-band { fill: color-mix(in srgb, var(--z3) 16%, transparent); stroke: none; }
    .pvv-adj { fill: var(--slate); stroke: var(--chalk); stroke-width: 2; }
    .pvv-mk { stroke: var(--chalk); stroke-width: 2; }
    .pvv-mk.raw { fill: var(--z3); }
    .pvv-mk.adj { fill: var(--slate); }
    .pvv-mkt { font: 600 17px var(--mono); fill: var(--chalk); paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; }
    .pvv-rise { stroke-width: 9; stroke-linecap: round; }
    .pvv-rise.alg { stroke: var(--cat-alg); } .pvv-rise.match { stroke: var(--cat-match); }
    .pvv-lead { stroke: color-mix(in srgb, var(--chalk) 55%, transparent); stroke-width: 1.5; fill: none; }
    .pvv-note { font: 400 17px var(--sans); fill: var(--both); paint-order: stroke; stroke: var(--surface); stroke-width: 4px; stroke-linejoin: round; }
    .pvv-g { opacity: 0; transition: opacity 0.5s; }
    .pvv-g.on { opacity: 1; }
    .pvv-g.dim { opacity: 0.35; }
    .pvv-zbox { fill: none; stroke: var(--ui-accent); stroke-width: 2; stroke-dasharray: 6 5; }
    .pvv-g.on.off { opacity: 0; visibility: hidden; }

    .pvv-chip { position: absolute; width: max-content; min-width: 240px; box-sizing: border-box; padding: 6px 12px 7px; border-radius: 8px; background: var(--slate);
      border: 2px solid color-mix(in srgb, var(--both) 35%, var(--slate)); border-left-width: 8px; opacity: 0; transition: opacity 0.5s; }
    .pvv-chip.alg { border-left-color: var(--cat-alg); } .pvv-chip.match { border-left-color: var(--cat-match); }
    .pvv-chip.on { opacity: 1; } .pvv-chip.dim { opacity: 1; }
    /* Dim the ink colour, not the card or its opacity, so the curve never shows through and text stays >= 4.5:1. */
    .pvv-chip.dim :is(b, span, span i) { color: var(--dim); }
    .pvv-chip b { display: block; font: 700 19px/1.2 var(--sans); white-space: nowrap; }
    .pvv-chip span { font: 600 16px/1.2 var(--mono); color: var(--both); white-space: nowrap; }
    .pvv-chip span i { font-style: normal; font-weight: 800; color: var(--chalk); }

    .pvv-zoom { position: absolute; left: 660px; top: 178px; width: 600px; height: 250px; box-sizing: border-box; border-radius: 12px;
      background: var(--slate); border: 2px solid var(--ui-accent); opacity: 0; visibility: hidden; transition: opacity 0.5s, visibility 0.5s; }
    .pvv-zoom.on { opacity: 1; visibility: visible; }
    .pvv-zoom h3 { position: absolute; left: 16px; top: 8px; margin: 0; display: flex; align-items: center; gap: 8px; font: 700 18px/1.2 var(--mono); letter-spacing: 0.04em; color: var(--ui-accent); text-transform: uppercase; }
    .pvv-zsvg { position: absolute; left: 0; top: 0; width: 600px; height: 250px; overflow: visible; }
    .pvv-zt { font: 600 15px var(--mono); fill: var(--both); }
    .pvv-zv { font: 700 17px var(--mono); }
    .pvv-zv.raw { fill: var(--z3); } .pvv-zv.adj { fill: var(--chalk); } .pvv-zv.v { fill: var(--vampire); }
    .pvv-zline { fill: none; stroke: var(--z3); stroke-width: 3; }
    .pvv-zadj { fill: none; stroke: var(--chalk); stroke-width: 2; stroke-dasharray: 5 4; }
    .pvv-zring { fill: none; stroke: var(--ui-accent); stroke-width: 3; }

    .pvv-read { position: absolute; left: 140px; top: 742px; width: 1640px; height: 200px; }
    .pvv-panel { position: absolute; inset: 0; display: grid; grid-template-columns: 560px 1fr; column-gap: 48px; align-content: start;
      opacity: 0; visibility: hidden; transition: opacity 0.4s; }
    .pvv-panel.on { opacity: 1; visibility: visible; }
    .pvv-lbl { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; margin: 0 0 4px; font: 600 18px/1.2 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--both); }
    .pvv-num { margin: 0; font: 800 50px/1.1 var(--display); color: var(--chalk); white-space: nowrap; }
    .pvv-num .z { color: var(--z3); } .pvv-num .v { color: var(--vampire); } .pvv-num .a { color: var(--ui-accent); }
    .pvv-small { margin: 4px 0 0; font: 400 22px/1.38 var(--sans); color: var(--chalk); }
    .pvv-small b { color: var(--ui-accent); }
    .pvv-bars { display: grid; grid-template-columns: 210px 1fr; gap: 6px 12px; align-items: center; font: 600 18px/1 var(--mono); }
    .pvv-bars .k { color: var(--both); white-space: nowrap; }
    .pvv-bar { display: flex; align-items: center; gap: 10px; height: 24px; color: var(--chalk); white-space: nowrap; }
    .pvv-bar i { display: block; height: 22px; border-radius: 4px; background: var(--both); }
    .pvv-bar i.alg { background: var(--cat-alg); } .pvv-bar i.heur { background: var(--cat-heur); } .pvv-bar i.match { background: var(--cat-match); }
    .pvv-bar i.ref { background: repeating-linear-gradient(135deg, var(--both) 0 5px, transparent 5px 9px); border: 2px solid var(--both); box-sizing: border-box; }
    .pvv-panel.on .pvv-bar i { animation: pvv-grow 0.8s 0.3s cubic-bezier(.2,.8,.3,1) both; transform-origin: left center; }
    @keyframes pvv-grow { from { transform: scaleX(0); } to { transform: none; } }

    .pvv-src { position: absolute; left: 140px; top: 966px; width: 1640px; margin: 0; font: 400 18px/1.3 var(--mono); color: var(--both); opacity: 0.9; }
    .pvv-cue { position: absolute; left: 140px; bottom: 30px; margin: 0; font: 500 21px/1.2 var(--mono); color: var(--both); }

    .pvv.instant *, .still .pvv *, .pvv.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .pvv * { transition: none !important; animation: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "progress-curve",
    scope: true,
    css,
    build: ({ h, s, stepper }) => {
      const D = window.CracktroDeck;
      const pts = (a, b) => Z.slice(a, b + 1).map((v, k) => `${f(X(a + k))},${f(Y(v))}`).join(" ");

      // Axes and grid.
      const grid = [];
      for (let v = 2000; v <= 2400; v += 100) {
        grid.push(s("line", { class: "pvv-grid", x1: X0, x2: X1, y1: f(Y(v)), y2: f(Y(v)) }),
          s("text", { class: "pvv-tick", x: X0 - 14, y: f(Y(v) + 6), "text-anchor": "end" }, fmt(v)));
      }
      for (const [r, t] of [[1, "row 1 · 12-16"], [25, "row 25"], [50, "row 50"], [75, "row 75"], [105, "row 105 · 12-18"]]) {
        grid.push(s("line", { class: "pvv-axis", x1: f(X(r - 1)), x2: f(X(r - 1)), y1: YB, y2: YB + 8 }),
          s("text", { class: "pvv-tick", x: f(X(r - 1)), y: YB + 32, "text-anchor": r === 1 ? "start" : r === 105 ? "end" : "middle" }, t));
      }
      grid.push(s("line", { class: "pvv-axis", x1: X0, x2: X1, y1: YB, y2: YB }),
        s("text", { class: "pvv-tick", x: X0 - 14, y: YT - 14, "text-anchor": "end" }, "solved"));
      const vy = f(Y(PVV_VAMPIRE));
      const vamp = [s("line", { class: "pvv-vamp", x1: X0, x2: X1, y1: vy, y2: vy }),
        s("text", { class: "pvv-vlbl", x: X1 + 12, y: f(Y(PVV_VAMPIRE) + 26) }, `Vampire ${fmt(PVV_VAMPIRE)}`)];

      // Stage 0: baseline and gap.
      const g0 = s("g", { class: "pvv-g" },
        s("path", { class: "pvv-gap", d: `M${X0 + 10} ${vy} h10 V${f(Y(Z[0]) - 12)} h-10` }),
        s("text", { class: "pvv-gapt", x: X0 + 30, y: f((Y(PVV_VAMPIRE) + Y(Z[0])) / 2 + 8) }, `${fmt(PVV_VAMPIRE - Z[0])} behind`),
        s("circle", { class: "pvv-dot", cx: X0, cy: f(Y(Z[0])), r: 8 }),
        s("text", { class: "pvv-zlbl", x: X0 + 30, y: f(Y(Z[0]) - 40) }, `Z3 ${fmt(Z[0])}`));

      // Line stretches, drawn per stage.
      const lines = [1, 2, 4].map(st => s("polyline", { class: "pvv-line", pathLength: 1, points: pts(STAGE_END[st - (st === 4 ? 2 : 1)], STAGE_END[st]) }));
      const stageOfLine = [1, 2, 4];

      const g1note = s("g", { class: "pvv-g" },
        s("text", { class: "pvv-note", x: 292, y: 652 }, "early dip: overlapping sweeps;"),
        s("text", { class: "pvv-note", x: 292, y: 680 }, "re-runs restore the level"));

      // Jumps: coloured riser + leader + chip.
      const jumpEls = JUMPS.map(([label, name, cx, cy, stage, ax, ay]) => {
        const i = idx(label), d = Z[i] - Z[i - 1], cat = CAT[PVV_CAT[i]];
        const px = X(i), py = Y(Z[i]);
        const g = s("g", { class: "pvv-g" },
          s("line", { class: "pvv-lead", x1: ax, y1: ay, x2: f(px), y2: f(py + (ay < py ? -8 : 8)) }),
          s("line", { class: `pvv-rise ${cat[0]}`, x1: f(px), x2: f(px), y1: f(Y(Z[i - 1])), y2: f(py) }));
        const chip = h("div", { class: `pvv-chip ${cat[0]}`, style: `left:${cx}px;top:${cy}px` },
          h("b", {}, name), h("span", {}, h("i", {}, `${sg(d)}`), ` · ${cat[1]} · row ${i + 1}`));
        return { stage, g, chip, i, d };
      });

      // Stage 2: raw cross marker. Stage 3: adjusted dots, noise band, adjusted cross marker.
      const cx = X(PVV_CROSS), acx = X(PVV_ADJ_CROSS);
      const gRaw = s("g", { class: "pvv-g" },
        s("path", { class: "pvv-mk raw", d: `M${f(cx)} ${f(Y(PVV_VAMPIRE) - 9)} l9 9 l-9 9 l-9 -9 z` }));
      const a0 = PVV_ADJUSTED[0][0];
      const bandOf = (lo, hi) => { const r = Z.slice(lo, hi + 1);
        return [...r.map((v, k) => `${f(X(lo + k))},${f(Y(v + PVV_NOISE))}`), ...r.map((v, k) => `${f(X(lo + k))},${f(Y(v - PVV_NOISE))}`).reverse()].join(" "); };
      const gAdjLate = s("g", { class: "pvv-g" },
        s("polygon", { class: "pvv-band", points: bandOf(PVV_ADJ_CROSS, N - 1) }),
        ...PVV_ADJUSTED.filter(([i]) => i > PVV_ADJ_CROSS).map(([i, v]) => s("circle", { class: "pvv-adj", cx: f(X(i)), cy: f(Y(v)), r: 4.5 })));
      const gZbox = s("g", { class: "pvv-g" },
        s("rect", { class: "pvv-zbox", x: f(X(ZI0) - 8), y: f(Y(2425)), width: f(X(ZI1) - X(ZI0) + 16), height: f(Y(2345) - Y(2425)), rx: 6 }),
        s("line", { class: "pvv-zbox", x1: 1260, y1: 330, x2: f(X(ZI0) - 8), y2: f(Y(2405)) }));
      const gAdj = s("g", { class: "pvv-g" },
        s("polygon", { class: "pvv-band", points: bandOf(a0, PVV_ADJ_CROSS) }),
        ...PVV_ADJUSTED.filter(([i]) => i <= PVV_ADJ_CROSS).map(([i, v]) => s("circle", { class: "pvv-adj", cx: f(X(i)), cy: f(Y(v)), r: 4.5 })),
        s("path", { class: "pvv-mk adj", d: `M${f(acx)} ${f(Y(PVV_VAMPIRE) - 9)} l9 9 l-9 9 l-9 -9 z` }));

      // Stage 4: final label.
      const gEnd = s("g", { class: "pvv-g" },
        s("circle", { class: "pvv-dot", cx: f(X(PVV_FINAL)), cy: f(Y(Z[PVV_FINAL])), r: 7 }),
        s("text", { class: "pvv-zlbl", x: X1 + 12, y: f(Y(Z[PVV_FINAL]) + 2) }, `Z3 ${fmt(Z[PVV_FINAL])}`),
        s("text", { class: "pvv-tick", x: X1 + 12, y: f(Y(Z[PVV_FINAL]) - 22) }, "final"));

      const svg = h("svg", { class: "pvv-svg", viewBox: "0 0 1920 1080", role: "img",
        "aria-label": `Line chart of Z3 solved over 105 progress rows, ${fmt(Z[0])} to ${fmt(Z[PVV_FINAL])} (peak ${fmt(Z[PVV_PEAK])}), against Vampire's constant ${fmt(PVV_VAMPIRE)}.` },
        ...grid, ...vamp, gAdj, gAdjLate, gZbox, g0, g1note, ...lines, ...jumpEls.map(j => j.g), gRaw, gEnd);

      // Zoom inset (Peak).
      const zr = [];
      for (const v of [2360, 2390, 2420]) zr.push(s("text", { class: "pvv-zt", x: ZX0 - 10, y: f(ZY(v) + 5), "text-anchor": "end" }, fmt(v)));
      const zband = [...Z.slice(ZI0, ZI1 + 1).map((v, k) => `${f(ZX(ZI0 + k))},${f(ZY(v + PVV_NOISE))}`),
        ...Z.slice(ZI0, ZI1 + 1).map((v, k) => `${f(ZX(ZI0 + k))},${f(ZY(v - PVV_NOISE))}`).reverse()].join(" ");
      const zpts = Z.slice(ZI0, ZI1 + 1).map((v, k) => `${f(ZX(ZI0 + k))},${f(ZY(v))}`).join(" ");
      const zadj = [];
      for (let i = ZI0; i <= ZI1; i++) zadj.push(`${f(ZX(i))},${f(ZY(ADJ.get(i)))}`);
      const ZNAMES = { 87: "Unif.", 88: "λ-lift", 89: "Goal", 90: "Cantor" };
      const zsvg = h("svg", { class: "pvv-zsvg", viewBox: "0 0 600 250", "aria-hidden": "true" },
        s("polygon", { class: "pvv-band", points: zband }),
        s("line", { class: "pvv-vamp", x1: ZX0 - 6, x2: ZX1 + 6, y1: f(ZY(PVV_VAMPIRE)), y2: f(ZY(PVV_VAMPIRE)) }),
        ...zr,
        s("polyline", { class: "pvv-zline", points: zpts }),
        s("polyline", { class: "pvv-zadj", points: zadj.join(" ") }),
        ...Object.entries(ZNAMES).map(([i, n]) => s("text", { class: "pvv-zt", x: f(ZX(+i)), y: 228, "text-anchor": "middle" }, n)),
        ...Z.slice(ZI0, ZI1 + 1).map((v, k) => s("circle", { class: "pvv-dot", cx: f(ZX(ZI0 + k)), cy: f(ZY(v)), r: 5 })),
        ...Array.from({ length: ZI1 - ZI0 + 1 }, (_, k) => s("circle", { class: "pvv-adj", cx: f(ZX(ZI0 + k)), cy: f(ZY(ADJ.get(ZI0 + k))), r: 5 })),
        s("text", { class: "pvv-zv raw", x: f(ZX(PVV_CROSS) - 10), y: f(ZY(Z[PVV_CROSS]) - 12), "text-anchor": "end" }, `${fmt(Z[PVV_CROSS])} raw`),
        s("text", { class: "pvv-zv adj", x: f(ZX(PVV_CROSS) + 10), y: f(ZY(ADJ.get(PVV_CROSS)) + 24) }, `${fmt(ADJ.get(PVV_CROSS))}`),
        s("circle", { class: "pvv-zring", cx: f(ZX(PVV_ADJ_CROSS)), cy: f(ZY(ADJ.get(PVV_ADJ_CROSS))), r: 11 }),
        s("text", { class: "pvv-zv adj", x: f(ZX(PVV_ADJ_CROSS) + 4), y: f(ZY(ADJ.get(PVV_ADJ_CROSS)) + 36), "text-anchor": "end" }, `${fmt(ADJ.get(PVV_ADJ_CROSS))} paired`),
        s("text", { class: "pvv-zv v", x: ZX0 + 2, y: f(ZY(PVV_VAMPIRE) - 10) }, "Vampire"));
      const liftEv = window.CracktroDeck.evidence({ kind: "markdown", file: "HOZ3_PROGRESS.md", href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L4571-L4574", title: "Lambda lifting: measured vs adjusted", first: 4571,
        lines: ["`ITP180^2`, `ITP234^1`, `NUM656^4`, `NUM657^4`, `SEU735^1`) on recheck,", "at 2.2–3.3 s. There were no paired losses, contradictory verdicts, or", "new errors. The adjusted total is **2,388**, 28 above the previous", "adjusted total; the table and graphic show the measured **2,398**."],
        mark: [4573, 4574], note: "The first row above Vampire (raw 2,398) is 2,388 after paired rechecks, still 2 below 2,390." });
      const zoom = h("div", { class: "pvv-zoom", role: "img",
        "aria-label": "Zoom on rows 87 to 91: raw totals with a ±10 noise band and paired-adjusted totals. Lambda lifting raw 2,398 but adjusted 2,388; Goal induction adjusted 2,390; Cantor diagonal witnesses adjusted 2,395, first above Vampire." },
        zsvg, h("h3", {}, "zoom rows 87–91 · ● raw ±10  ○ paired", liftEv));

      // Readout panels.
      const crossEv = window.CracktroDeck.evidence({ kind: "markdown", file: "HOZ3_PROGRESS.md", href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L4747-L4749", title: "Cantor diagonal witnesses: adjusted 2,395", first: 4747,
        lines: ["There were no paired losses, contradictory verdicts, or new errors. The", "adjusted total is **2,395**, 5 above the previous adjusted total; the", "table and graphic show the measured **2,400**."],
        mark: [4748], note: "First paired-adjusted total above Vampire's 2,390 (table row: Diagonal witnesses)." });
      const rowsEv = window.CracktroDeck.evidence({ kind: "markdown", file: "HOZ3_PROGRESS.md", href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L94-L97", title: "Rows 88–91 of the progress table", first: 94,
        lines: ["| Unification witnesses | 2372 | 2390 | 233 | 4495 |", "| Lambda lifting | 2398 | 2390 | 220 | 4495 |", "| Goal induction | 2401 | 2390 | 217 | 4495 |", "| Diagonal witnesses | 2400 | 2390 | 217 | 4495 |"],
        mark: [95], note: "Lambda lifting is the first row whose measured Z3 total exceeds Vampire's 2,390." });
      const endEv = window.CracktroDeck.evidence({ kind: "markdown", file: "HOZ3_PROGRESS.md", href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L102-L111", title: "Peak and final rows", first: 102,
        lines: ["| Point induction | 2454 | 2390 | 202 | 4495 |", "| Singleton sorts | 2453 | 2390 | 203 | 4495 |", "| Lambda instances | 2441 | 2390 | 205 | 4495 |", "| Complement instances | 2451 | 2390 | 202 | 4495 |", "| Witness sets (initial, regressions) | 2440 | 2390 | 205 | 4495 |", "| Witness sets (refined) | 2447 | 2390 | 203 | 4495 |", "| Projection congruence | 2447 | 2390 | 203 | 4495 |", "| Commutativity (initial, regression) | 2451 | 2390 | 202 | 4495 |", "| Commutativity (refined) | 2451 | 2390 | 202 | 4495 |", "| Endofunction commutativity | 2450 | 2390 | 198 | 4495 |"],
        mark: [102, 111], note: "Peak 2,454 at Point induction; the last ten rows wobble 2,440–2,454 and end at 2,450." });

      const j = l => jumpEls.find(x => PVV_SERIES[x.i][0] === l);
      const iPoly = idx("Preserve polymorphic lambda definitions");
      const maxSum = Math.max(...Object.values(SUM));
      const bar = (k, extra) => [h("span", { class: "k" }, CAT[k][1]),
        h("div", { class: "pvv-bar" }, h("i", { class: CAT[k][0], style: `width:${(SUM[k] / maxSum * 520).toFixed(0)}px` }), `${sg(SUM[k])} · ${ROWS[k]} rows${extra || ""}`)];
      const panels = [
        h("div", { class: "pvv-panel" },
          h("p", { class: "pvv-lbl" }, "row 1 · baseline · 2026-12-16"),
          h("p", { class: "pvv-num" }, h("span", { class: "z" }, fmt(Z[0])), " vs ", h("span", { class: "v" }, fmt(PVV_VAMPIRE))),
          h("p", { class: "pvv-small" }, `Z3 starts ${fmt(PVV_VAMPIRE - Z[0])} behind. Vampire 5.1.2's portfolio was measured once and reused, so its line is flat; every Z3 row is a fresh 4,495-problem sweep.`)),
        h("div", { class: "pvv-panel" },
          h("p", { class: "pvv-lbl" }, `rows 1–${iPoly + 1}`),
          h("p", { class: "pvv-num" }, h("span", { class: "a" }, sg(Z[iPoly] - Z[0])), " solved"),
          h("p", { class: "pvv-small" }, "Many small witness rows, then two steep ones, both ", h("b", {}, "algorithmic"),
            `: a loop guard for curried multi-patterns (${sg(j("Curried pattern loop guard").d)}) and keeping polymorphic λ-definitions for type instantiation (${sg(j("Preserve polymorphic lambda definitions").d)}).`)),
        h("div", { class: "pvv-panel" },
          h("p", { class: "pvv-lbl" }, `row ${PVV_CROSS + 1} · first raw row above Vampire`, rowsEv),
          h("p", { class: "pvv-num" }, h("span", { class: "z" }, fmt(Z[PVV_CROSS])), " > ", h("span", { class: "v" }, fmt(PVV_VAMPIRE))),
          h("p", { class: "pvv-small" }, `First-order uncurrying (${sg(j("First-order uncurrying").d)}) and lambda lifting (${sg(j("Lambda lifting").d)}) push the measured total over the line, by ${Z[PVV_CROSS] - PVV_VAMPIRE}: inside the ±${PVV_NOISE} run-to-run noise.`)),
        h("div", { class: "pvv-panel" },
          h("p", { class: "pvv-lbl" }, `paired-adjusted · rows ${PVV_CROSS + 1}–${PVV_ADJ_CROSS + 1}`, crossEv),
          h("p", { class: "pvv-num" }, [PVV_CROSS, PVV_CROSS + 1, PVV_ADJ_CROSS].map(i => fmt(ADJ.get(i))).join(" → ")),
          h("p", { class: "pvv-small" }, `Rechecking only the changed problems, Lambda lifting was still ${PVV_VAMPIRE - ADJ.get(PVV_CROSS)} short, Goal induction tied, and `,
            h("b", {}, "Cantor diagonal witnesses"), " is the first real pass (table row: Diagonal witnesses).")),
        h("div", { class: "pvv-panel" },
          h("p", { class: "pvv-lbl" }, `where the +${Z[PVV_FINAL] - Z[0]} came from`, endEv),
          h("div", {},
            h("p", { class: "pvv-num" }, h("span", { class: "z" }, fmt(Z[PVV_PEAK])), " peak · ", h("span", { class: "z" }, fmt(Z[PVV_FINAL]))),
            h("p", { class: "pvv-small" }, `Final: ${sg(Z[PVV_FINAL] - PVV_VAMPIRE)} raw, ${sg(PVV_ADJUSTED[PVV_ADJUSTED.length - 1][1] - PVV_VAMPIRE)} paired-adjusted (${fmt(PVV_ADJUSTED[PVV_ADJUSTED.length - 1][1])}).`)),
          h("div", { class: "pvv-bars" }, ...bar("a"), ...bar("s"), ...bar("h"), ...bar("r", " (undo early dip)"))),
      ];
      const read = h("div", { class: "pvv-read", role: "group", "aria-live": "polite", "aria-label": "Curve readout" }, ...panels);
      const cue = h("p", { class: "pvv-cue" }, "");
      const CUES = ["Press → draw the first 42 rows", "Press → draw to the first raw cross", "Press → zoom: raw vs paired-adjusted", "Press → draw to the end", "Next → is solving count the whole story?"];

      const el = h("section", { class: "slide pvv" },
        h("p", { class: "pvv-kicker" }, "Progress vs Vampire"),
        h("h2", {}, "Algorithmic jumps carried Z3 past Vampire's flat 2,390"),
        h("div", { class: "hz-pane", "aria-hidden": "true", style: "left:110px;top:192px;width:1790px;height:762px" }),
        svg, ...jumpEls.map(x => x.chip), zoom, read,
        h("p", { class: "pvv-src" }, `Source: HOZ3_PROGRESS.md table + Investigations · Z3Prover/z3@geoff 1cab5fb · TPTP v10.0.0, 4,495 THF, 5 s · raw row Δ; deck taxonomy`),
        cue);

      const ctl = stepper(4, {
        stillClass: "still",
        describe: [
          `Rows 1–${iPoly + 1} draw: an early load dip, then the curried-pattern loop guard (${sg(j("Curried pattern loop guard").d)}) and polymorphic λ-definitions (${sg(j("Preserve polymorphic lambda definitions").d)}), both algorithmic, lift Z3 to ${fmt(Z[iPoly])}.`,
          `Rows to ${PVV_CROSS + 1} draw: first-order uncurrying (${sg(j("First-order uncurrying").d)}) and lambda lifting (${sg(j("Lambda lifting").d)}) take the raw total to ${fmt(Z[PVV_CROSS])}, 8 above Vampire, inside ±${PVV_NOISE} noise.`,
          `Peak: zoom on rows 87–91 with a ±${PVV_NOISE} band and paired-adjusted dots: ${fmt(ADJ.get(PVV_CROSS))} at Lambda lifting, ${fmt(ADJ.get(PVV_CROSS + 1))} at Goal induction, ${fmt(ADJ.get(PVV_ADJ_CROSS))} at Cantor diagonal witnesses, the first real pass.`,
          `The rest draws: Skolemized function variables (${sg(j("Skolemized function variables").d)}) and point induction (${sg(j("Point induction").d)}) reach the ${fmt(Z[PVV_PEAK])} peak; final ${fmt(Z[PVV_FINAL])}. Algorithmic rows gave ${sg(SUM.a)} of the ${sg(Z[PVV_FINAL] - Z[0])} rise.`,
        ],
        onStep: (step, total, meta) => {
          el.classList.toggle("instant", !!(meta && (meta.instant || meta.direction < 0)) || D.reducedMotion());
          g0.classList.toggle("on", true);
          g1note.classList.toggle("on", step >= 1);
          g1note.classList.toggle("off", step >= 2);
          lines.forEach((l, k) => l.classList.toggle("on", step >= stageOfLine[k]));
          for (const x of jumpEls) {
            const on = step >= x.stage;
            const dim = on && step === 3;
            x.g.classList.toggle("on", on); x.chip.classList.toggle("on", on);
            x.g.classList.toggle("dim", dim); x.chip.classList.toggle("dim", dim);
          }
          gRaw.classList.toggle("on", step >= 2);
          gAdj.classList.toggle("on", step >= 3);
          gAdjLate.classList.toggle("on", step >= 4);
          gZbox.classList.toggle("on", step === 3);
          gEnd.classList.toggle("on", step >= 4);
          zoom.classList.toggle("on", step === 3);
          panels.forEach((p, k) => p.classList.toggle("on", k === step));
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "progress",
        notes: `What: All 105 measured rows: Z3 climbs from ${fmt(Z[0])} to ${fmt(Z[PVV_FINAL])} (peak ${fmt(Z[PVV_PEAK])}) against Vampire's flat ${fmt(PVV_VAMPIRE)}; the biggest single steps are algorithmic (polymorphic λ-definitions, uncurrying, Skolemized function variables, loop guard, lambda lifting).\nWhy: The first raw row above Vampire, Lambda lifting at ${fmt(Z[PVV_CROSS])}, is inside ±${PVV_NOISE} noise and was ${fmt(ADJ.get(PVV_CROSS))} after paired rechecks; the paired-adjusted total first passes at Cantor diagonal witnesses (${fmt(ADJ.get(PVV_ADJ_CROSS))}). Final is ${fmt(Z[PVV_FINAL])} measured vs ${fmt(PVV_ADJUSTED[PVV_ADJUSTED.length - 1][1])} adjusted; Vampire is one reused measurement at lower concurrency.\nWhen: Four presses: early rows, run to the raw cross, zoom on raw vs paired (peak), rest of the week with the category split; then ask whether solving count is the whole story.`,
        el,
        ...ctl,
      };
    },
  });
})();
