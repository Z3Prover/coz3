// Why Z3 wins: two machines race on one Z3-only problem (SEV180^5, a Cantor-style conjecture that is false):
// Vampire must refute Γ ∪ {¬φ} and times out; Z3 finds a one-element counter-model in 0.059 s. Then the 371
// Z3-only problems split into reason branches (models 123, GRA Ramsey 68, set theory 68, ITP 81, rest 27,
// Vampire-rejected theory input 4); each press lights one mechanism, the last says honestly where Z3 does not win.
// Data: node hoz3/refresh/why-z3-wins.mjs --file .cracktro-work/raw/HOZ3.md (Z3Prover/z3@geoff 1cab5fbd,
// Z3 92be8aed6, Vampire 5.1.2). Reasons: .cracktro-work/research/compare.md. Refresh plan: hoz3/refresh/why-z3-wins.md.
(() => {
  // [key, count, label, mechanism line, edge?] — helper keys classes.*.count, in compare.md order.
  const WZ_CLASSES = [
    ["models", 123, "counter-models & models", "MBQI: M ⊨ Γ ∪ {¬φ} · ∋ SEV180^5", true],
    ["gra", 68, "GRA Ramsey refutations", "ground terms + CDCL case split", true],
    ["sets", 68, "set-theory theorems", "E-matching definitions · λ-witness", true],
    ["itp", 81, "ITP exports", "Vampire-only ITP: 91", false],
    ["rest", 27, "other theorems", "mechanism not traced", false],
    ["theory", 4, "of 363 inputs Vampire rejects", "theory reasoning: no win yet", false],
  ];
  const WZ = { z3Only: 371, modelsAllZ3: 127, modelsAllV: 4, exit4: 363, exit4GaveUp: 107, exit4Timeout: 251, itpV: 91, graSuite: 188, graV: 2 };
  const WZ_RACE = { z3: 0.059, vampire: 4.91, limit: 5 };
  const EDGE = WZ_CLASSES.filter(c => c[4]).reduce((n, c) => n + c[1], 0);

  // Flow geometry (SVG units in a 1000 × 640 box).
  const K = 1.4, SX = 40, SW = 40, TX = 420, TW = 40, GAP = 18, Y0 = 10;
  const css = `
    .wz { position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.35 var(--sans); }
    .wz-kicker { position: absolute; left: 140px; top: 84px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .wz h2 { position: absolute; left: 140px; top: 124px; width: 1640px; margin: 0; font: 700 62px/1.1 var(--display); }
    .wz-fade { transition: opacity 0.5s; }
    .wz:not(.s0) .wz-race { opacity: 0; visibility: hidden; }
    .wz.s0 .wz-flowv { opacity: 0; visibility: hidden; }

    .wz-race { position: absolute; left: 140px; top: 232px; width: 1640px; height: 650px; }
    .wz-phi { margin: 0 0 18px; font: 500 27px/1.3 var(--mono); }
    .wz-phi .mut { color: var(--both); font-size: 21px; }
    .wz-m { position: absolute; top: 74px; width: 800px; height: 570px; box-sizing: border-box; padding: 22px 28px; border-radius: 14px; border: 2px solid; background: var(--surface); }
    .wz-m.v { left: 0; border-color: var(--vampire); }
    .wz-m.z { left: 840px; border-color: var(--z3); }
    .wz-ml { margin: 0 0 8px; font: 600 19px/1.2 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; }
    .wz-m.v .wz-ml { color: var(--vampire); }
    .wz-m.z .wz-ml { color: var(--z3); }
    .wz-goal { margin: 0 0 14px; font: 600 34px/1.25 var(--mono); }
    .wz-rows { display: grid; grid-template-columns: auto 1fr; gap: 6px 18px; margin: 0 0 12px; font: 500 25px/1.3 var(--mono); }
    .wz-rows .k { color: var(--both); }
    .wz-p { margin: 0 0 8px; font: 400 22px/1.35 var(--sans); }
    .wz-p .z { color: var(--z3); font-weight: 700; }
    .wz-p .v { color: var(--vampire); font-weight: 700; }
    .wz-fine { margin: 0; font: 400 18px/1.35 var(--sans); color: var(--both); }
    .wz-clock { position: absolute; left: 28px; right: 28px; bottom: 74px; height: 22px; border-radius: 4px; background: color-mix(in srgb, var(--both) 14%, var(--surface)); }
    .wz-bar { position: absolute; inset: 0; transform-origin: 0 50%; transform: scaleX(0); border-radius: 4px; }
    .wz-m.v .wz-bar { background: var(--vampire); }
    .wz-m.z .wz-bar { background: var(--z3); }
    .wz-axis { position: absolute; left: 28px; right: 28px; bottom: 44px; display: flex; justify-content: space-between; font: 400 16px/1 var(--mono); color: var(--both); }
    .wz-stamp { position: absolute; right: 28px; bottom: 108px; margin: 0; padding: 6px 14px; border: 2px solid; border-radius: 8px; font: 700 24px/1.2 var(--mono); background: var(--surface); opacity: 0; }
    .wz-m.v .wz-stamp { color: var(--vampire); }
    .wz-m.z .wz-stamp { color: var(--z3); }
    .wz-cell { opacity: 0; }
    .wz-race.run .wz-m.v .wz-bar { transform: scaleX(${WZ_RACE.vampire / WZ_RACE.limit}); transition: transform 3s linear; }
    .wz-race.run .wz-m.z .wz-bar { transform: scaleX(${WZ_RACE.z3 / WZ_RACE.limit}); transition: transform 0.05s linear; }
    .wz-race.run .wz-cell { opacity: 1; transition: opacity 0.35s calc(0.15s + var(--d, 0s)); }
    .wz-race.run .wz-m.z .wz-stamp { opacity: 1; transition: opacity 0.3s 1.5s; }
    .wz-race.run .wz-m.v .wz-stamp { opacity: 1; transition: opacity 0.3s 3s; }

    .wz-svg { position: absolute; left: 140px; top: 236px; width: 1000px; height: 640px; overflow: visible; }
    .wz-rib { transition: fill 0.5s, opacity 0.5s; fill: var(--both); opacity: 0.14; }
    .wz-rib.on { fill: var(--z3); opacity: 0.6; }
    .wz-rib.off { fill: var(--both); opacity: 0.32; }
    .wz-node { fill: var(--both); opacity: 0.45; transition: fill 0.5s, opacity 0.5s; }
    .wz-node.on { fill: var(--z3); opacity: 1; }
    .wz-node.src { fill: var(--z3); opacity: 1; }
    .wz-t { font: 600 22px var(--mono); fill: var(--chalk); transition: opacity 0.5s; }
    .wz-t.n { font: 800 30px var(--display); }
    .wz-t.mut { fill: var(--both); font-weight: 400; font-size: 18px; }
    .wz-t.z { fill: var(--z3); }
    .wz-t.dim { fill: var(--dim); }
    .wz-brk { fill: none; stroke-width: 3; opacity: 0; transition: opacity 0.5s; }
    .wz-brk.z { stroke: var(--z3); }
    .wz-brk.m { stroke: var(--both); stroke-dasharray: 6 5; }
    .wz.s4 .wz-brk, .wz.s4 .wz-bt { opacity: 1; }
    .wz-bt { opacity: 0; }

    .wz-read { position: absolute; left: 1250px; top: 236px; width: 590px; }
    .wz-panel { position: absolute; left: 0; top: 0; width: 590px; opacity: 0; visibility: hidden; transition: opacity 0.45s; }
    .wz-panel.on { opacity: 1; visibility: visible; }
    .wz-lbl { display: flex; align-items: center; gap: 10px; min-height: 34px; margin: 0 0 12px; font: 600 18px/1.25 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--both); }
    .wz-rule { margin: 0 0 14px; padding: 12px 16px; border-left: 4px solid var(--z3); background: var(--surface); font: 500 22px/1.5 var(--mono); }
    .wz-rule .v { color: var(--vampire); }
    .wz-rule .z { color: var(--z3); }
    .wz-rule .mut { color: var(--both); font-size: 18px; }
    .wz-k6 { float: right; width: 190px; height: 190px; margin: 0 0 6px 14px; overflow: visible; }
    .wz-e { stroke: var(--both); stroke-width: 2.5; }
    .wz-e.b { stroke-dasharray: 6 5; }
    .wz-e.tri { stroke: var(--z3); stroke-width: 5; }
    .wz-v { fill: var(--chalk); }
    .wz-vl { font: 600 19px var(--sans); fill: var(--both); paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; }
    .wz-cmp { display: grid; grid-template-columns: 172px auto 1fr; align-items: center; gap: 6px 12px; margin: 0 0 6px; font: 500 19px/1.2 var(--mono); }
    .wz-cmp .bar { height: 22px; border-radius: 3px; }
    .wz-cmp b { font: 700 20px var(--mono); white-space: nowrap; }
    .wz-cmp b.z { color: var(--z3); }
    .wz-cmp b.v { color: var(--vampire); }
    .wz-cmp .bz { background: var(--z3); }
    .wz-cmp .bv { background: var(--vampire); }
    .wz-cmp .bx { position: relative; border: 2px dashed var(--vampire); box-sizing: border-box; }
    .wz-cmp .bx i { position: absolute; left: 0; top: 0; bottom: 0; background: var(--z3); outline: 2px solid var(--z3); }

    .wz-take { position: absolute; left: 140px; top: 916px; width: 1640px; margin: 0; font: 500 27px/1.35 var(--sans); transition: opacity 0.5s; }
    .wz-take.hid { opacity: 0; }
    .wz-take .z { color: var(--z3); font-weight: 700; }
    .wz-src { position: absolute; left: 140px; top: 978px; margin: 0; font: 400 19px/1.2 var(--mono); color: var(--both); opacity: 0.85; }
    .wz-cue { position: absolute; left: 140px; bottom: 30px; margin: 0; font: 500 21px/1.2 var(--mono); color: var(--both); }

    .wz.instant *, .still .wz *, .wz.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .wz * { transition: none !important; animation: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "why-z3-wins",
    scope: true,
    css,
    build: ({ h, s, stepper }) => {
      const D = window.CracktroDeck;
      const f1 = n => n.toFixed(1);

      // ---- Step 0: the race on SEV180^5 ----
      const cell = (d, ...kids) => h("span", { class: "wz-cell", style: `--d:${d}s` }, ...kids);
      const evRace = window.CracktroDeck.evidence({ kind: "markdown", title: "SEV180^5: Vampire times out, Z3 finds a counter-model", file: "HOZ3.md", first: 3598,
        lines: ["| `Problems/SEV/SEV180^5.p` | 4.910 s / Timeout | 0.059 s / CounterSatisfiable |"],
        mark: [3598], note: "Columns: Vampire, then Z3. TPTP's own header status for SEV180^5 is CounterSatisfiable. The one-element model on the slide is checked by hand; Z3's model may differ.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L3598" });
      const axis = () => h("div", { class: "wz-axis" }, ...[0, 1, 2, 3, 4, 5].map(t => h("span", {}, t === 5 ? "5 s limit" : `${t} s`)));
      const vBox = h("div", { class: "wz-m v" },
        h("p", { class: "wz-ml" }, "Vampire 5.1.2 · refute"),
        h("p", { class: "wz-goal" }, "Γ ∪ {¬φ} ⊢ ⊥ ?"),
        h("div", { class: "wz-rows" }, h("span", { class: "k" }, "¬φ ⟿"), h("span", {}, "Q (G (J F))"), h("span", {}), h("span", {}, "¬ Q F")),
        h("p", { class: "wz-p" }, "Saturate: every inference is sound, and φ is ", h("b", {}, "false"), " in some model, so ⊥ never comes."),
        h("p", { class: "wz-p" }, "Saying ", h("b", { class: "v" }, "CounterSatisfiable"), " needs the search space exhausted. On higher-order input it rarely is."),
        h("div", { class: "wz-clock" }, h("div", { class: "wz-bar" })), axis(),
        h("p", { class: "wz-stamp" }, `Timeout · ${WZ_RACE.vampire.toFixed(2)} s`));
      const zBox = h("div", { class: "wz-m z" },
        h("p", { class: "wz-ml" }, "Z3 · find a model (MBQI)"),
        h("p", { class: "wz-goal" }, "find M, |ι| = 1, M ⊨ Γ ∪ {¬φ}"),
        h("div", { class: "wz-rows" },
          cell(0, h("span", { class: "k" }, "ι")), cell(0, "{ e }"),
          cell(0.15, h("span", { class: "k" }, "F, G")), cell(0.15, "λx. ⊥ ,  λx y. ⊤"),
          cell(0.3, h("span", { class: "k" }, "J, Q")), cell(0.3, "λP. e ,  λP. P e"),
          cell(0.6, h("span", { class: "k" }, "check")), cell(0.6, "Q (G (J F)) = ⊤,  Q F = ⊥")),
        h("p", { class: "wz-p" }, cell(0.9, "Both clauses of ¬φ hold, so ", h("b", { class: "z" }, "M ⊭ φ"), ": φ is not a theorem.")),
        h("p", { class: "wz-fine" }, "One counter-model, checked by hand; Z3's own may differ."),
        h("div", { class: "wz-clock" }, h("div", { class: "wz-bar" })), axis(),
        h("p", { class: "wz-stamp" }, `CounterSatisfiable · ${WZ_RACE.z3.toFixed(3)} s`));
      const race = h("div", { class: "wz-race wz-fade" },
        h("p", { class: "wz-phi" }, "SEV180^5 (Cantor)   φ ≡ ¬Q (G (J F)) ∨ Q F   ", evRace, h("br"),
          h("span", { class: "mut" }, "F : ι→o · G : ι→ι→o · J : (ι→o)→ι · Q : (ι→o)→o  —  one problem, two machines, 5 s limit")),
        vBox, zBox);

      // ---- Steps 1–4: the 371 split by reason ----
      const tot = WZ.z3Only * K;
      let sy = Y0, ty = Y0;
      const flows = WZ_CLASSES.map(([key, n, label, mech, edge]) => {
        const hgt = n * K;
        const f = { key, n, label, mech, edge, s0: sy, t0: ty, hgt };
        sy += hgt; ty += hgt + GAP;
        return f;
      });
      // Label centres: node centres pushed apart to keep two-line labels readable.
      let last = -Infinity;
      flows.forEach(f => { f.ly = Math.max(f.t0 + f.hgt / 2, last + 56); last = f.ly; });
      const ribbon = f => {
        const x0 = SX + SW, x1 = TX, mx = (x0 + x1) / 2;
        const a = f.s0, b = f.s0 + f.hgt, c = f.t0, d = f.t0 + f.hgt;
        return `M${x0},${f1(a)} C${mx},${f1(a)} ${mx},${f1(c)} ${x1},${f1(c)} V${f1(d)} C${mx},${f1(d)} ${mx},${f1(b)} ${x0},${f1(b)} Z`;
      };
      flows.forEach(f => {
        f.rib = s("path", { class: "wz-rib", d: ribbon(f) });
        f.node = s("rect", { class: "wz-node", x: TX, y: f1(f.t0), width: TW, height: f1(Math.max(f.hgt, 3)) });
        const lx = TX + TW + 18;
        f.num = s("text", { class: "wz-t n", x: lx, y: f1(f.ly + 2), "text-anchor": "start" }, String(f.n));
        f.lab = s("text", { class: "wz-t", x: lx + 70, y: f1(f.ly - 2), "text-anchor": "start" }, f.label);
        f.sub = s("text", { class: "wz-t mut", x: lx + 70, y: f1(f.ly + 22), "text-anchor": "start" }, f.mech);
      });
      const edgeTop = flows[0].t0, edgeBot = flows[2].t0 + flows[2].hgt;
      const restTop = flows[3].t0, restBot = Math.max(flows[5].ly + 26, flows[5].t0 + 4);
      const BKX = 950;
      const brk = (y0, y1, cls) => s("path", { class: `wz-brk ${cls}`, d: `M${BKX - 14},${f1(y0)} H${BKX} V${f1(y1)} H${BKX - 14}` });
      const svg = h("svg", { class: "wz-svg wz-flowv wz-fade", viewBox: "0 0 1000 640", role: "img",
        "aria-label": `The ${WZ.z3Only} Z3-only problems split by reason: counter-models and models 123, GRA Ramsey refutations 68, set-theory theorems 68, ITP exports 81, other theorems 27, Vampire-rejected theory input 4.` },
        ...flows.map(f => f.rib),
        s("rect", { class: "wz-node src", x: SX, y: Y0, width: SW, height: f1(tot) }),
        s("text", { class: "wz-t n z", x: SX + SW / 2, y: Y0 - 18, "text-anchor": "middle" }, String(WZ.z3Only)),
        s("text", { class: "wz-t mut", x: SX - 12, y: f1(Y0 + tot / 2), "text-anchor": "middle", transform: `rotate(-90 ${SX - 12} ${f1(Y0 + tot / 2)})` }, "Z3 only, Vampire not"),
        ...flows.map(f => f.node), ...flows.flatMap(f => [f.num, f.lab, f.sub]),
        brk(edgeTop, edgeBot, "z"), brk(restTop, restBot, "m"),
        s("text", { class: "wz-t z wz-bt", x: BKX + 12, y: f1((edgeTop + edgeBot) / 2 - 6), "text-anchor": "start" }, String(EDGE)),
        s("text", { class: "wz-t mut wz-bt", x: BKX + 12, y: f1((edgeTop + edgeBot) / 2 + 18), "text-anchor": "start" }, "Z3's edge"),
        s("text", { class: "wz-t wz-bt", x: BKX + 12, y: f1((restTop + restBot) / 2 - 6), "text-anchor": "start" }, String(WZ.z3Only - EDGE)),
        s("text", { class: "wz-t mut wz-bt", x: BKX + 12, y: f1((restTop + restBot) / 2 + 18), "text-anchor": "start" }, "no claim"));

      // K6 for the Ramsey panel: solid = r, dashed = b; one dashed (monochromatic) triangle highlighted.
      const P = [...Array(6)].map((_, i) => [95 + 72 * Math.cos(Math.PI / 2 + i * Math.PI / 3), 95 - 72 * Math.sin(Math.PI / 2 + i * Math.PI / 3)]);
      const NAMES = ["c", "Fc", "F²c", "F³c", "F⁴c", "F⁵c"];
      const edges = [];
      for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
        const d = j - i, blue = d === 2 || d === 4, tri = blue && i % 2 === 0;
        edges.push(s("line", { class: `wz-e${blue ? " b" : ""}${tri ? " tri" : ""}`, x1: f1(P[i][0]), y1: f1(P[i][1]), x2: f1(P[j][0]), y2: f1(P[j][1]) }));
      }
      const k6 = h("svg", { class: "wz-k6", viewBox: "0 0 190 190", role: "img", "aria-label": "Complete graph on six ground terms c to F⁵c, edges solid (r) or dashed (b); the dashed triangle c, F²c, F⁴c is highlighted." },
        ...edges, ...P.map(([x, y]) => s("circle", { class: "wz-v", cx: f1(x), cy: f1(y), r: 6 })),
        ...P.map(([x, y], i) => s("text", { class: "wz-vl", x: f1(95 + 1.28 * (x - 95)), y: f1(100 + 1.24 * (y - 95)), "text-anchor": "middle" }, NAMES[i])));

      const evModels = window.CracktroDeck.evidence({ kind: "markdown", title: "SYN990^1: a Z3-only Satisfiable verdict", file: "HOZ3.md", first: 4034,
        lines: ["| `Problems/SYN/SYN990^1.p` | 4.917 s / Timeout | 0.054 s / Satisfiable |"],
        mark: [4034], note: "Columns: Vampire, then Z3. Z3-only models: CounterSatisfiable 118 + Satisfiable 5 = 123; whole suite Z3 127, Vampire 4. All match TPTP header statuses.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L4034" });
      const evGra = window.CracktroDeck.evidence({ kind: "markdown", title: "GRA081^1: Harary–Hell 001", file: "HOZ3.md", first: 825,
        lines: ["| `Problems/GRA/GRA081^1.p` | 4.976 s / Timeout | 0.168 s / Unsatisfiable |"],
        mark: [825], note: "Columns: Vampire, then Z3. All 68 Z3-only GRA rows are Unsatisfiable (0.17–1.9 s); Vampire solves 2 of 188 GRA problems. Mechanism inferred from problem shape (medium confidence); TPTP rates GRA081^1 0.00, so other systems do solve it.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L825" });
      const evSets = window.CracktroDeck.evidence({ kind: "markdown", title: "SEU579^1: powerset monotonicity, ~100 definitions", file: "HOZ3.md", first: 2783,
        lines: ["| `Problems/SEU/SEU579^1.p` | 4.931 s / Timeout | 0.078 s / Theorem |"],
        mark: [2783], note: "Columns: Vampire, then Z3. Set-theory class = Z3-only Theorems in SEU (32), SEV (30), SYO (6). SEV021^5 (line 3450) is the λ-witness example: Z3 0.061 s, Vampire 5.000 s timeout.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L2783" });
      const evItp = window.CracktroDeck.evidence({ kind: "markdown", title: "ITP003: one problem, two encodings, two winners", file: "HOZ3.md", first: 973,
        lines: ["| `Problems/ITP/ITP003^1.p` | 0.456 s / Theorem | 5.000 s / Timeout |"],
        mark: [973], note: "Columns: Vampire, then Z3. Two lines later, ITP003^3 is Z3-only (Z3 0.205 s, Vampire 4.960 s timeout). ITP: Z3-only 81, Vampire-only 91.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L973" });
      const evTh = window.CracktroDeck.evidence({ kind: "markdown", title: "DAT002^1: Vampire exits 4, Z3 proves it", file: "HOZ3.md", first: 335,
        lines: ["| `Problems/DAT/DAT002^1.p` | 0.034 s / Exit 4 (no SZS status) | 0.045 s / Theorem |"],
        mark: [335], note: "Columns: Vampire, then Z3. Vampire 5.1.2 exits 4 on 363 problems ('higher-order is currently not compatible with theory reasoning', DH0, distinct objects). Z3 on those 363: Theorem 4, GaveUp 107, Timeout 251, Exit 103 1.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L335" });

      const BK = 0.8; // px per problem, shared by the three bars
      const panels = [
        h("div", { class: "wz-panel" }),
        h("div", { class: "wz-panel" },
          h("p", { class: "wz-lbl" }, "123 = CounterSatisfiable 118 + Sat 5", evModels),
          h("div", { class: "wz-rule" },
            h("div", {}, h("span", { class: "v" }, "refute"), "  Γ ∪ {¬φ} ⊢ ⊥"),
            h("div", { class: "mut" }, "⇒ Theorem; silent when φ is false"),
            h("div", {}, h("span", { class: "z" }, "model"), "  ∃M. |M| = n ∧ M ⊨ Γ ∪ {¬φ}"),
            h("div", { class: "mut" }, "⇒ CounterSatisfiable (Satisfiable without φ)")),
          h("p", { class: "wz-p" }, h("b", { class: "z" }, "MBQI"), ": read M off the E-graph (functions as finite tables); for each ∀x̄.ψ with M ⊭ ψ[ā], add an instance ψ[t̄]; none left ⇒ sat."),
          h("p", { class: "wz-p" }, "Whole suite: Z3 reports a model ", h("b", { class: "z" }, `${WZ.modelsAllZ3}×`), ", Vampire ", h("b", { class: "v" }, `${WZ.modelsAllV}×`), ".")),
        h("div", { class: "wz-panel" },
          h("p", { class: "wz-lbl" }, "68 Unsatisfiable · GRA081^1 0.168 s", evGra),
          k6,
          h("div", { class: "wz-rule" },
            h("div", {}, "inj F ∧ ¬surj F ⊢"),
            h("div", {}, "  c, Fc, …, F⁵c distinct"),
            h("div", { class: "mut" }, "15 edges, each r ∨ b, no mono △"),
            h("div", { class: "mut" }, "R(3,3) = 6 ⇒ ⊥"),
            h("div", { class: "mut" }, "K6: solid r · dashed b")),
          h("p", { class: "wz-p", style: "clear: both" }, h("b", { class: "z" }, "DPLL(T)"), ": E-matching makes the ground terms; CDCL splits the 2¹⁵ colourings and learns. Saturation is weak on such case splits (likely)."),
          h("p", { class: "wz-fine" }, `Vampire times out on all 68 and solves ${WZ.graV} of ${WZ.graSuite} GRA problems. Mechanism inferred, medium confidence.`)),
        h("div", { class: "wz-panel" },
          h("p", { class: "wz-lbl" }, "68 Theorems · SEU 32 · SEV 30 · SYO 6", evSets),
          h("div", { class: "wz-rule" },
            h("div", {}, "(a) Γ = {∀X Y. X ⊆ Y ⇔ …} ×~100"),
            h("div", { class: "mut" }, "E-matching on full applications: SEU579^1 0.078 s"),
            h("div", {}, "(b) ∀P. ψ(P) ⊢ ψ[λx. t]"),
            h("div", { class: "mut" }, "lambda lifting supplies λx. t: SEV021^5 0.061 s")),
          h("p", { class: "wz-p" }, "First-order in substance, or one ", h("b", { class: "z" }, "right instance"), " away. Vampire must clausify ~100 definitions or guess λx. t by primitive substitution, inside 5 s."),
          h("p", { class: "wz-fine" }, "Medium confidence: Z3's side is documented in investigations, Vampire's inferred.")),
        h("div", { class: "wz-panel" },
          h("p", { class: "wz-lbl" }, "where Z3 does not win"),
          h("div", { class: "wz-cmp" },
            h("span", {}, "Z3-only ITP"), h("div", { class: "bar bz", style: `width:${f1(81 * BK)}px` }), h("b", { class: "z" }, "81"),
            h("span", {}, "Vamp-only ITP"), h("div", { class: "bar bv", style: `width:${f1(WZ.itpV * BK)}px` }), h("b", { class: "v" }, String(WZ.itpV), " ", evItp)),
          h("p", { class: "wz-p" }, "ITP is a wash, split by encoding (ITP003^3 vs ITP003^1)."),
          h("div", { class: "wz-cmp" },
            h("span", {}, "Vamp exit 4"), h("div", { class: "bar bx", style: `width:${f1(WZ.exit4 * BK)}px` }, h("i", { style: `width:${f1(4 * BK)}px` })), h("b", {}, `${WZ.exit4} → 4 `, evTh)),
          h("p", { class: "wz-p" }, "Theories: ", h("b", {}, "no win"), `. Vampire rejects ${WZ.exit4}; Z3 solves 4, gives up on ${WZ.exit4GaveUp}, times out on ${WZ.exit4Timeout}.`)),
      ];
      const read = h("div", { class: "wz-read wz-flowv wz-fade", role: "group", "aria-live": "polite", "aria-label": "Mechanism readout" }, ...panels);

      const take = h("p", { class: "wz-take" },
        "Models plus ground-instance refutations: ", h("span", { class: "z" }, `${EDGE} of ${WZ.z3Only}`),
        ". Not on ITP, not (yet) on theory input.");
      const cue = h("p", { class: "wz-cue" }, "");
      const CUES = ["Press → 122 more like it", "Press → Ramsey graphs", "Press → set theory", "Press → where Z3 does not win", "Next → and where does Vampire still win?"];
      const el = h("section", { class: "slide wz s0" },
        h("p", { class: "wz-kicker" }, "What Z3 solves alone"),
        h("h2", {}, "Z3 wins where a model or the right instances decide"),
        h("div", { class: "hz-pane", "aria-hidden": "true", style: "left:110px;top:198px;width:1774px;height:708px" }),
        race, svg, read, take,
        h("p", { class: "wz-src" }, "Source: HOZ3.md per-problem table · Z3Prover/z3@geoff 1cab5fb (2026-12-19) · Z3 92be8aed6 vs Vampire 5.1.2 · TPTP v10.0.0 THF, 5 s"),
        cue);

      const LIT = [[], ["models"], ["gra"], ["sets"], []];
      const ctl = stepper(4, {
        stillClass: "still",
        describe: [
          `The race gives way to a flow: the ${WZ.z3Only} Z3-only problems split into six branches. Counter-models and models (123) light up blue; the readout contrasts refutation Γ ∪ {¬φ} ⊢ ⊥ with model finding M ⊨ Γ ∪ {¬φ}. Z3 reports models 127 times in the suite, Vampire 4.`,
          "The GRA branch (68 Unsatisfiable) lights up: a K6 on ground terms c … F⁵c with one monochromatic triangle; DPLL(T) case split vs saturation.",
          "The set-theory branch (68 Theorems) lights up: E-matching on ~100 definitions (SEU579^1) and a λ-witness from lambda lifting (SEV021^5).",
          `Final: brackets mark ${EDGE} as Z3's edge and ${WZ.z3Only - EDGE} with no claim. ITP is 81 Z3-only vs 91 Vampire-only; Vampire rejects ${WZ.exit4} theory problems but Z3 solves only 4 of them; 27 other theorems untraced. Next: where does Vampire still win?`,
        ],
        onStep: (step, total, meta) => {
          const instant = !!(meta && (meta.instant || meta.direction < 0)) || D.reducedMotion();
          el.classList.toggle("instant", instant);
          for (let k = 0; k <= total; k++) el.classList.toggle(`s${k}`, k === step);
          race.classList.remove("run");
          if (step === 0) {
            if (!instant) void race.offsetWidth;
            race.classList.add("run");
          }
          flows.forEach(f => {
            const on = LIT[step].includes(f.key) || (step === total && f.edge);
            const off = step === total && !f.edge;
            f.rib.classList.toggle("on", on);
            f.rib.classList.toggle("off", off);
            f.node.classList.toggle("on", on);
            [f.lab, f.sub].forEach(t => t.classList.toggle("dim", step < total && !on));
          });
          panels.forEach((p, i) => p.classList.toggle("on", i === step));
          take.classList.toggle("hid", step < total);
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "versus",
        notes: "What: One Z3-only problem raced on two machines (SEV180^5: Vampire refutes and times out at 4.91 s; Z3 finds a counter-model in 0.059 s; a hand-checked one-element model is shown), then the 371 Z3-only split by reason: models 123, GRA Ramsey 68, set theory 68 = 259; ITP 81 (Vampire-only ITP 91), other 27, theory 4 of Vampire's 363 rejects.\nWhy: Answers what lets Z3 win the 371: answers that are models, and refutations that need the right ground instances. Honest limits: ITP is a wash, theory input is not a Z3 win (4 of 363), GRA and set-theory mechanisms, and Vampire lacking a higher-order model finder, are inferred.\nWhen: Race plays on entry; four presses: models, GRA, set theory, where Z3 does not win; then ask where Vampire still wins.",
        el,
        ...ctl,
      };
    },
  });
})();
