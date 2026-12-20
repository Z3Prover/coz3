// Unique solves: an exact-area 2×2 mosaic of the 4,495 THF problems (columns = Vampire solves / fails, then each
// column split by Z3), the union outline, then the two exclusive cells peel out into aligned bars (371 vs 311) and,
// at the Peak, split by SZS status: Vampire's 311 are all proofs, a third of Z3's 371 are models (CSA 118, Sat 5).
// Data: node hoz3/refresh/z3-vs-vampire-unique.mjs --file .cracktro-work/raw/HOZ3.md (Z3Prover/z3@geoff 1cab5fbd,
// Z3 92be8aed6, Vampire 5.1.2). Refresh plan: hoz3/refresh/z3-vs-vampire-unique.md.
(() => {
  const UNIQ_TOTALS = { suite: 4495, z3: 2450, vampire: 2390, both: 2079, z3Only: 371, vampireOnly: 311, neither: 1734, union: 2761 };
  // [SZS status, count, model?] for each exclusive cell (helper keys z3Only.byStatus, vampireOnly.byStatus).
  const UNIQ_Z3_STATUS = [["Theorem", 179, false], ["Unsatisfiable", 69, false], ["CounterSatisfiable", 118, true], ["Satisfiable", 5, true]];
  const UNIQ_V_STATUS = [["Theorem", 309, false], ["ContradictoryAxioms", 1, false], ["Unsatisfiable", 1, false]];
  // Whole-suite model verdicts (statusAll): Vampire CSA 3 + Sat 1; Z3 CSA 121 + Sat 6.
  const UNIQ_MODELS_ALL = { vampire: 4, z3: 127 };
  const T = UNIQ_TOTALS;
  const fmt = n => window.CracktroMeasurements.format({ value: n, digits: 0 });
  const Z3_MODELS = UNIQ_Z3_STATUS.filter(r => r[2]).reduce((n, r) => n + r[1], 0);
  const Z3_PROOFS = T.z3Only - Z3_MODELS;

  // Mosaic (SVG units): area of every cell ∝ its count; G is a small visual gap.
  const MX = 60, MY = 64, MW = 700, MH = 540, G = 6;
  const cV = MW * T.vampire / T.suite, cN = MW - cV;
  const hB = MH * T.both / T.vampire, hZ = MH * T.z3Only / (T.suite - T.vampire);
  const X2 = MX + cV + G / 2;
  const CELLS = {
    both: [MX, MY, cV - G / 2, hB - G / 2],
    vOnly: [MX, MY + hB + G / 2, cV - G / 2, MH - hB - G / 2],
    zOnly: [X2, MY, cN - G / 2, hZ - G / 2],
    neither: [X2, MY + hZ + G / 2, cN - G / 2, MH - hZ - G / 2],
  };
  // Bars: one common scale for both exclusive sets.
  const BX = 880, K = 2.0, BH = 84, BZY = 120, BVY = 330;

  const css = `
    .uq { position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.35 var(--sans); }
    .uq-kicker { position: absolute; left: 140px; top: 84px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .uq h2 { position: absolute; left: 140px; top: 124px; width: 1640px; margin: 0; font: 700 62px/1.1 var(--display); }
    .uq-svg { position: absolute; left: 140px; top: 236px; width: 1640px; height: 640px; overflow: visible; }

    .uq-r { transition: transform 0.9s cubic-bezier(.5,0,.3,1), fill 0.5s, opacity 0.5s; }
    .uq-r.both { fill: color-mix(in srgb, var(--vampire) 55%, var(--surface)); }
    .uq-r.vo { fill: var(--vampire); }
    .uq.s0 .uq-r.vo, .uq.s0 .uq-r.zo { opacity: 0; }
    .uq-r.zo, .uq-r.ne { fill: color-mix(in srgb, var(--both) 16%, var(--surface)); }
    .uq.s1 .uq-r.both, .uq.s2 .uq-r.both, .uq.s3 .uq-r.both, .uq.s4 .uq-r.both { fill: color-mix(in srgb, var(--both) 32%, var(--surface)); }
    .uq.s1 .uq-r.zo, .uq.s2 .uq-r.zo, .uq.s3 .uq-r.zo, .uq.s4 .uq-r.zo { fill: var(--z3); }
    .uq-seam { stroke: var(--slate); stroke-width: 3; opacity: 0; transition: opacity 0.4s; }
    .uq.s4 .uq-seam { opacity: 1; }
    .uq-ghost { fill: none; stroke: var(--both); stroke-width: 2; stroke-dasharray: 6 5; opacity: 0; transition: opacity 0.5s; }
    .uq.s3 .uq-ghost, .uq.s4 .uq-ghost { opacity: 0.7; }
    .uq.s4 .uq-r.model { fill: color-mix(in srgb, var(--z3) 22%, var(--surface)); }
    .uq-mbox { fill: none; stroke: var(--z3); stroke-width: 3; stroke-dasharray: 8 5; opacity: 0; transition: opacity 0.4s; }
    .uq.s4 .uq-mbox { opacity: 1; }

    .uq-t { font: 600 22px var(--mono); fill: var(--chalk); transition: opacity 0.4s; }
    .uq-t.big { font: 700 30px var(--display); }
    .uq-t.mut { fill: var(--both); font-weight: 400; }
    .uq-t.z { fill: var(--z3); }
    .uq-t.v { fill: var(--vampire); }
    .uq-t.on-z { fill: var(--slate); }
    .uq-t.acc { fill: var(--chalk); font-weight: 700; }
    .uq-f1, .uq-f2, .uq-f3, .uq-f4, .uq-f34 { opacity: 0; transition: opacity 0.45s; }
    .uq.s1 .uq-f1, .uq.s2 .uq-f1, .uq.s3 .uq-f1, .uq.s4 .uq-f1 { opacity: 1; }
    .uq.s2 .uq-f2 { opacity: 1; }
    .uq.s3 .uq-f3 { opacity: 1; }
    .uq.s3 .uq-f34, .uq.s4 .uq-f34 { opacity: 1; }
    .uq.s4 .uq-f4 { opacity: 1; }
    /* De-emphasise by colour and weight, not opacity, so the labels keep AA contrast on their cells. */
    .uq.s3 .uq-c0, .uq.s4 .uq-c0 { fill: var(--both); font-weight: 400; }
    .uq-s0 { transition: opacity 0.4s; }
    .uq.s1 .uq-s0, .uq.s2 .uq-s0, .uq.s3 .uq-s0, .uq.s4 .uq-s0 { opacity: 0; }
    .uq-union { fill: none; stroke: var(--chalk); stroke-width: 4; stroke-linejoin: round; opacity: 0; transition: opacity 0.5s; }
    .uq.s2 .uq-union { opacity: 1; }
    .uq-line { stroke: var(--both); stroke-width: 2; fill: none; }
    .uq-line.acc { stroke: var(--chalk); stroke-width: 3; }
    .uq-line.z { stroke: var(--z3); stroke-width: 3; }
    .uq-line.v { stroke: var(--vampire); stroke-width: 3; }
    .uq-dash { stroke-dasharray: 5 5; }

    .uq-read { position: absolute; left: 1020px; width: 760px; }
    .uq-panel { position: absolute; left: 0; width: 760px; opacity: 0; visibility: hidden; transition: opacity 0.45s; }
    .uq-panel.on { opacity: 1; visibility: visible; }
    .uq-panel.hi { top: 300px; }
    .uq-panel.lo { top: 712px; }
    .uq-lbl { display: flex; align-items: center; min-height: 34px; margin: 0 0 12px; font: 600 18px/1.25 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--both); }
    .uq-ev { margin-left: 10px; vertical-align: middle; }
    .uq-num { margin: 0 0 10px; font: 800 76px/1 var(--display); color: var(--chalk); white-space: nowrap; }
    .uq-num.acc { color: var(--chalk); }
    .uq-num small { font-size: 32px; font-weight: 600; color: var(--both); }
    .uq-p { margin: 0 0 10px; font: 400 23px/1.35 var(--sans); }
    .uq-p b { font-weight: 700; }
    .uq-p .z, .uq-list .z { color: var(--z3); }
    .uq-p .v, .uq-list .v { color: var(--vampire); }
    .uq-list { display: grid; grid-template-columns: auto auto; justify-content: start; gap: 4px 18px; margin: 0 0 12px; font: 500 23px/1.3 var(--mono); }
    .uq-list .n { text-align: right; font-weight: 700; }
    .uq-fine { margin: 0; font: 400 19px/1.35 var(--sans); color: var(--both); }

    .uq-take { position: absolute; left: 140px; top: 900px; width: 1640px; margin: 0; font: 500 27px/1.35 var(--sans); transition: opacity 0.5s; }
    .uq-take.hid { opacity: 0; }
    .uq-take .z { color: var(--z3); font-weight: 700; }
    .uq-take .v { color: var(--vampire); font-weight: 700; }
    .uq-src { position: absolute; left: 140px; top: 978px; margin: 0; font: 400 19px/1.2 var(--mono); color: var(--both); opacity: 0.85; }
    .uq-cue { position: absolute; left: 140px; bottom: 30px; margin: 0; font: 500 21px/1.2 var(--mono); color: var(--both); }

    .uq.instant *, .still .uq *, .uq.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .uq * { transition: none !important; animation: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "unique-solves",
    scope: true,
    css,
    build: ({ h, s, stepper }) => {
      const D = window.CracktroDeck;
      const f1 = n => n.toFixed(1);

      // Pieces: both, neither, Vampire-only segments, Z3-only segments. Exclusive segments tile their mosaic cell
      // left-to-right in proportion to their counts, then move to bars on a common scale.
      const pieces = [];
      const add = (cls, mosaic, bar) => {
        const r = s("rect", { class: `uq-r ${cls}`, width: 1, height: 1 });
        pieces.push({ r, mosaic, bar: bar || mosaic });
      };
      add("both", CELLS.both);
      add("ne", CELLS.neither);
      // Step 0 shows only the Vampire split: both/neither stretch over their whole column.
      const col = (top, bot) => [top[0], top[1], top[2], bot[1] + bot[3] - top[1]];
      pieces[0].col = col(CELLS.both, CELLS.vOnly);
      pieces[1].col = col(CELLS.zOnly, CELLS.neither);
      const segs = (cell, rows, total, by, cls) => {
        let acc = 0;
        const out = [];
        rows.forEach(([name, n, model]) => {
          const [x, y, w, hh] = cell;
          const last = acc + n === total;
          const m = [x + w * acc / total, y, w * n / total + (last ? 0 : 1.2), hh];
          const b = [BX + K * acc, by, K * n + (last ? 0 : 1.2), BH];
          add(`${cls}${model ? " model" : ""}`, m, b);
          out.push({ name, n, model, x0: BX + K * acc, x1: BX + K * (acc + n) });
          acc += n;
        });
        return out;
      };
      const zSeg = segs(CELLS.zOnly, UNIQ_Z3_STATUS, T.z3Only, BZY, "zo");
      const vSeg = segs(CELLS.vOnly, UNIQ_V_STATUS, T.vampireOnly, BVY, "vo");
      const place = (p, [x, y, w, hh], delay) => {
        p.r.style.transform = `translate(${f1(x)}px, ${f1(y)}px) scale(${f1(w)}, ${f1(hh)})`;
        p.r.style.transitionDelay = `${delay}ms`;
      };

      const cx = c => CELLS[c][0] + CELLS[c][2] / 2;
      const cy = c => CELLS[c][1] + CELLS[c][3] / 2;
      const txt = (cls, x, y, anchor, ...kids) => s("text", { class: `uq-t ${cls}`, x: f1(x), y: f1(y), "text-anchor": anchor }, ...kids);


      // Mosaic labels.
      const mosaicLabels = [
        txt("mut", MX + cV / 2, MY - 22, "middle", "Vampire solves ", s("tspan", { class: "uq-t v" }, fmt(T.vampire))),
        txt("mut", X2 + cN / 2, MY - 22, "middle", "Vampire fails ", s("tspan", { class: "uq-t" }, fmt(T.suite - T.vampire))),
        txt("big uq-s0", cx("both"), cy("both"), "middle", "Vampire solved"),
        txt("big uq-f1 uq-c0", cx("both"), cy("both") - 6, "middle", "both"),
        txt("big uq-f1 uq-c0", cx("both"), cy("both") + 34, "middle", fmt(T.both)),
        txt("uq-f1 on-z", cx("vOnly"), cy("vOnly") + 8, "middle", `Vampire only ${T.vampireOnly}`),
        txt("uq-f1 on-z", cx("zOnly"), cy("zOnly") + 8, "middle", `Z3 only ${T.z3Only}`),
        txt("mut uq-f1 uq-c0", cx("neither"), cy("neither") + 40, "middle", `neither ${fmt(T.neither)}`),
        txt("mut uq-s0", cx("neither"), cy("neither"), "middle", "unsolved by Vampire"),
        txt("acc uq-f2", cx("neither"), MY + hZ + 64, "middle", `union ${fmt(T.union)}`),
        txt("mut", MX, MY + MH + 30, "start", "area ∝ problems · 4,495 TPTP THF"),
      ];
      // The Z3-only label must stay readable on blue only while the cell is in the mosaic.
      const zLab = mosaicLabels[6];
      const vLab = mosaicLabels[5];
      const o = 6;
      const union = s("path", { class: "uq-union", d: `M${MX - o},${MY - o} H${MX + MW + o} V${f1(MY + hZ + o / 2)} H${f1(X2 - G / 2)} V${MY + MH + o} H${MX - o} Z` });
      const ghosts = ["zOnly", "vOnly"].map(c => s("rect", { class: "uq-ghost", x: f1(CELLS[c][0]), y: f1(CELLS[c][1]), width: f1(CELLS[c][2]), height: f1(CELLS[c][3]) }));

      // Bars: titles, the +60 difference (step 3), status labels and proof/model brackets (step 4).
      const zEnd = BX + K * T.z3Only, vEnd = BX + K * T.vampireOnly;
      const seamsOf = seg => seg.slice(1).map(g => s("line", { class: "uq-seam", x1: f1(g.x0), x2: f1(g.x0), y1: 0, y2: 0 }));
      const zSeams = seamsOf(zSeg), vSeams = seamsOf(vSeg).slice(0, 1);
      zSeams.forEach(l => { l.setAttribute("y1", BZY); l.setAttribute("y2", BZY + BH); });
      vSeams.forEach(l => { l.setAttribute("y1", BVY); l.setAttribute("y2", BVY + BH); });
      const bk = (x0, x1, y, cls) => s("path", { class: `uq-line ${cls}`, d: `M${f1(x0)},${y - 10} V${y} H${f1(x1)} V${y - 10}` });
      const z0 = zSeg[0], z1 = zSeg[1], zc = zSeg[2], zs = zSeg[3];
      const modelBox = [s("rect", { class: "uq-mbox", x: f1(zc.x0 + 1.5), y: BZY + 1.5, width: f1(zs.x1 - zc.x0 - 3), height: BH - 3 })];
      const barArt = [
        s("line", { class: "uq-line uq-f34", x1: BX, x2: BX, y1: BZY - 50, y2: BVY + BH + 16 }),
        txt("z uq-f34", BX, BZY - 16, "start", `Z3 only · ${T.z3Only}`),
        txt("v uq-f34", BX, BVY - 16, "start", `Vampire only · ${T.vampireOnly}`),
        s("line", { class: "uq-line acc uq-dash uq-f3", x1: f1(vEnd), x2: f1(vEnd), y1: BZY, y2: BVY + BH }),
        bk(vEnd, zEnd, BZY + BH + 22, "acc uq-f3"),
        txt("acc uq-f3", (vEnd + zEnd) / 2, BZY + BH + 52, "middle", `+${T.z3Only - T.vampireOnly}`),
        // Step 4: status names inside the wide segments; small ones are named in the bracket captions.
        txt("on-z uq-f4", (z0.x0 + z0.x1) / 2, BZY + BH / 2 + 8, "middle", `Theorem ${z0.n}`),
        txt("on-z uq-f4", (z1.x0 + z1.x1) / 2, BZY + BH / 2 + 8, "middle", `Unsat ${z1.n}`),
        txt("z uq-f4", (zc.x0 + zc.x1) / 2, BZY + BH / 2 + 8, "middle", `CSA ${zc.n}`),
        txt("on-z uq-f4", (vSeg[0].x0 + vSeg[0].x1) / 2, BVY + BH / 2 + 8, "middle", `Theorem ${vSeg[0].n}`),
        bk(z0.x0, z1.x1 - 3, BZY + BH + 22, "z uq-f4"),
        txt("z uq-f4", (z0.x0 + z1.x1) / 2, BZY + BH + 52, "middle", `proofs ${Z3_PROOFS}`),
        bk(zc.x0 + 3, zs.x1, BZY + BH + 22, "z uq-f4"),
        txt("z uq-f4", (zc.x0 + zs.x1) / 2, BZY + BH + 52, "middle", `models ${Z3_MODELS} · one third`),
        txt("mut uq-f4", zs.x1, BZY + BH + 78, "end", `CSA ${zc.n} + Sat ${zs.n}`),
        bk(BX, vEnd, BVY + BH + 22, "v uq-f4"),
        txt("v uq-f4", (BX + vEnd) / 2, BVY + BH + 52, "middle", `proofs ${T.vampireOnly} · models 0`),
        txt("mut uq-f4", vEnd + 14, BVY + BH / 2 + 8, "start", "+ CA 1, Unsat 1"),
      ];
      const svg = h("svg", { class: "uq-svg", viewBox: "0 0 1640 640", role: "img",
        "aria-label": `Exact-area mosaic of ${fmt(T.suite)} THF problems: both solve ${fmt(T.both)}, Z3 only ${T.z3Only}, Vampire only ${T.vampireOnly}, neither ${fmt(T.neither)}; union ${fmt(T.union)}. Z3-only by status: Theorem 179, Unsatisfiable 69, CounterSatisfiable 118, Satisfiable 5; Vampire-only: Theorem 309, ContradictoryAxioms 1, Unsatisfiable 1.` },
        ...pieces.map(p => p.r), ...modelBox, ...ghosts, union, ...zSeams, ...vSeams, ...mosaicLabels, ...barArt);

      const evH = D.evidence({
        kind: "markdown", title: "HOZ3.md header: who solves how many", file: "HOZ3.md", first: 11,
        lines: ["Z3 checkout revision: `92be8aed6`.", "- Vampire: **2390/4495 solved**. `vampire … --mode portfolio --schedule casc --cores 1 … -t 5`; …; 6 workers.", "- Z3: **2450/4495 solved**. `z3-endofunction-92be8aed6 -tptp -T:5 …`; …; 16 workers."],
        mark: [12, 13],
        note: "Totals from the header (commands abridged). Both / Z3-only / Vampire-only / neither are the set intersections of the 4,495 per-problem rows below it, computed by hoz3/refresh/z3-vs-vampire-unique.mjs.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L11-L13",
      });
      const evV = D.evidence({
        kind: "markdown", title: "Exclusive rows: one of each", file: "HOZ3.md", first: 29,
        lines: ["| `Problems/ALG/ALG253^1.p` | 1.634 s / Theorem | 5.000 s / Timeout |"],
        mark: [29],
        note: "Columns: Vampire, then Z3. A Vampire-only theorem; the matching Z3-only rows have Vampire 'Timeout' (367) or 'Exit 4' (4).",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L29",
      });
      const evM = D.evidence({
        kind: "markdown", title: "SEV029^5: a Z3-only counter-model", file: "HOZ3.md", first: 3459,
        lines: ["| `Problems/SEV/SEV028^5.p` | 0.237 s / Theorem | 0.166 s / Theorem |", "| `Problems/SEV/SEV029^5.p` | 4.995 s / Timeout | 0.046 s / CounterSatisfiable |", "| `Problems/SEV/SEV030^5.p` | 4.918 s / Timeout | 0.051 s / Theorem |"],
        mark: [3460],
        note: "Columns: Vampire, then Z3. Z3 reports CounterSatisfiable in 0.046 s; Vampire times out. All 192 non-Theorem Z3-only verdicts match the TPTP header status (research/compare.md).",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L3459-L3461",
      });
      [evH, evV, evM].forEach(e => e.classList.add("uq-ev"));

      const panels = [
        h("div", { class: "uq-panel hi" },
          h("p", { class: "uq-lbl" }, "TPTP v10.0.0 THF · 5 s", evH),
          h("p", { class: "uq-num" }, fmt(T.suite), " ", h("small", {}, "problems")),
          h("p", { class: "uq-p" }, "Split by ", h("b", { class: "v" }, "Vampire 5.1.2"), ": it solves ", h("b", { class: "v" }, fmt(T.vampire)), ", fails ", h("b", {}, fmt(T.suite - T.vampire)), "."),
          h("p", { class: "uq-fine" }, "Every cell's area is proportional to its problem count.")),
        h("div", { class: "uq-panel hi" },
          h("p", { class: "uq-lbl" }, "then split each column by Z3"),
          h("div", { class: "uq-list" },
            h("span", { class: "n" }, fmt(T.both)), h("span", {}, "both"),
            h("span", { class: "n z" }, String(T.z3Only)), h("span", { class: "z" }, "Z3 only"),
            h("span", { class: "n v" }, String(T.vampireOnly)), h("span", { class: "v" }, "Vampire only"),
            h("span", { class: "n" }, fmt(T.neither)), h("span", {}, "neither")),
          h("p", { class: "uq-fine" }, `Z3 ${fmt(T.z3)} = ${fmt(T.both)} + ${T.z3Only} · Vampire ${fmt(T.vampire)} = ${fmt(T.both)} + ${T.vampireOnly}`)),
        h("div", { class: "uq-panel hi" },
          h("p", { class: "uq-lbl" }, "run both as a portfolio"),
          h("p", { class: "uq-num acc" }, fmt(T.union), " ", h("small", {}, `union · ${Math.round(100 * T.union / T.suite)}%`)),
          h("p", { class: "uq-p" }, h("b", { class: "v" }, `+${T.vampireOnly}`), " over Z3 alone, ", h("b", { class: "z" }, `+${T.z3Only}`), " over Vampire alone."),
          h("p", { class: "uq-fine" }, `Neither solves ${fmt(T.neither)} (${Math.round(100 * T.neither / T.suite)}%) within 5 s.`)),
        h("div", { class: "uq-panel lo" },
          h("p", { class: "uq-lbl" }, "the exclusive cells, same scale", evV),
          h("p", { class: "uq-p" }, "Z3 leads by ", h("b", {}, `${T.z3Only - T.vampireOnly}`), ", well beyond ±10 run noise."),
          h("p", { class: "uq-fine" }, "Z3-only: Vampire times out 367×, rejects the input 4× (Exit 4). Vampire-only: Z3 times out 310×, gives up 1×.")),
        h("div", { class: "uq-panel lo" },
          h("p", { class: "uq-lbl" }, "split by SZS status", evM),
          h("p", { class: "uq-p" }, "Vampire's 311 are all proofs. ", h("b", { class: "z" }, `${Z3_MODELS} of Z3's ${T.z3Only}`), " are models: a counter-model shows a conjecture is ", h("i", {}, "not"), " a theorem."),
          h("p", { class: "uq-fine" }, `Refutation rarely yields one. Whole suite: Vampire reports CSA/Sat ${UNIQ_MODELS_ALL.vampire}×, Z3 ${UNIQ_MODELS_ALL.z3}×.`)),
      ];
      const read = h("div", { class: "uq-read", role: "group", "aria-live": "polite", "aria-label": "Unique-solves readout" }, ...panels);

      const take = h("p", { class: "uq-take" },
        "Complementary, not nested: ", h("span", { class: "z" }, `${T.z3Only}`), " vs ", h("span", { class: "v" }, `${T.vampireOnly}`),
        ", and a third of Z3's side is models, not proofs.");
      const cue = h("p", { class: "uq-cue" }, "");
      const CUES = ["Press → split by Z3", "Press → the union", "Press → pull out the exclusive cells", "Press → split by SZS status", "Next → what lets Z3 win the 371?"];
      const el = h("section", { class: "slide uq s0" },
        h("p", { class: "uq-kicker" }, "Problem by problem"),
        h("h2", {}, "371 vs 311 unique solves, and not the same kind"),
        h("div", { class: "hz-pane", "aria-hidden": "true", style: "left:110px;top:234px;width:1774px;height:648px" }),
        svg, read, take,
        h("p", { class: "uq-src" }, "Source: HOZ3.md per-problem table · Z3Prover/z3@geoff 1cab5fb (2026-12-19) · Z3 92be8aed6 vs Vampire 5.1.2 casc · TPTP v10.0.0 THF, 5 s"),
        cue);

      const ctl = stepper(4, {
        stillClass: "still",
        describe: [
          `Each Vampire column splits by Z3 into four exact-area cells: both ${fmt(T.both)}, Z3 only ${T.z3Only} (blue), Vampire only ${T.vampireOnly} (orange), neither ${fmt(T.neither)}.`,
          `A bright outline wraps the three solved cells: the union is ${fmt(T.union)} (61%), +${T.vampireOnly} over Z3 alone and +${T.z3Only} over Vampire alone.`,
          `The two exclusive cells slide out into bars on one scale: Z3 only ${T.z3Only} vs Vampire only ${T.vampireOnly}, a +60 lead; dashed outlines stay in the mosaic.`,
          `Peak: the bars split by SZS status. Vampire-only is 311 proofs, 0 models. Z3-only is solid Theorem 179 and Unsatisfiable 69 (248 proofs) plus a dashed, hollow block of models CounterSatisfiable 118 + Satisfiable 5 = 123, a third. Next: what lets Z3 win the 371?`,
        ],
        onStep: (step, total, meta) => {
          el.classList.toggle("instant", !!(meta && (meta.instant || meta.direction < 0)) || D.reducedMotion());
          for (let k = 0; k <= total; k++) el.classList.toggle(`s${k}`, k === step);
          pieces.forEach((p, i) => {
            place(p, step >= 3 ? p.bar : step === 0 && p.col ? p.col : p.mosaic, step === 3 ? 120 * (i % 4) : 0);
          });
          zLab.style.opacity = step >= 3 ? "0" : "";
          vLab.style.opacity = step >= 3 ? "0" : "";
          panels.forEach((p, i) => p.classList.toggle("on", i === step));
          take.classList.toggle("hid", step < total);
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "versus",
        notes: "What: Exact-area mosaic of 4,495 THF problems: both solve 2,079, Z3 only 371, Vampire only 311, neither 1,734; union 2,761. Peak: Vampire's 311 are all proofs; 123 of Z3's 371 are models (CSA 118, Sat 5).\nWhy: Answers how Z3 compares problem by problem: complementary, not nested, and the edge is partly a different kind of answer. Vampire measured once (6 concurrent) vs Z3 16 concurrent; 5 s includes start-up; noise about ±10.\nWhen: Four presses: split by Z3, union, pull out the exclusive cells (+60), split by SZS status; hand over to what lets Z3 win the 371.",
        el,
        ...ctl,
      };
    },
  });
})();
