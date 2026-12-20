// Change taxonomy: the 112 feature commits of Z3Prover/z3@geoff as a commit ruler (one square per commit, grouped by
// kind of change), then a Marimekko (width = commits, height = mean paired gains, area = gains), then a skyline of one
// bar per commit sorted tallest first, then the ≤1-gain waterline. Category assignment is a judgement call.
// Data: node hoz3/refresh/change-taxonomy.mjs (classification in hoz3/refresh/data/change-taxonomy.json, base ca83088..head
// 1cab5fbd; paired gains from HOZ3_PROGRESS.md rechecks). Refresh plan: hoz3/refresh/change-taxonomy.md.
(() => {
  // [id, label, CSS token, criterion, paired gains per commit (sorted, descending)]
  const CT_CATS = [
    ["alg", "Algorithmic", "--cat-alg", "Φ ⟿ T(Φ) for every Φ: changes the procedure, no shape test",
      [29, 28, 26, 26, 23, 19, 7, 6, 5, 5, 4, 4, 4, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0]],
    ["heur", "General-purpose heuristic", "--cat-heur", "∀x.ψ ⟿ ∀x.ψ ∧ ψ[w], w ∈ Σ: adds candidate witnesses; sound by construction",
      [11, 8, 8, 5, 5, 4, 4, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]],
    ["match", "Special-purpose matching", "--cat-match", "fires only if φ ≅ idiom: Leibniz, Cantor, induction, Church pairs…",
      [10, 6, 5, 4, 4, 4, 3, 3, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0]],
  ];
  // The six largest commits (all algorithmic), paired gains each.
  const CT_TOP = [["uncurry first-order problems", 29], ["lift λs with ∃-bodies", 28], ["un-Skolemize pointwise choice", 26],
    ["keep polymorphic λ-definitions", 26], ["curried-pattern loop guard", 23], ["Skolemize function variables", 19]];
  const U = 9.4, BW = 7, GAP = 36, X0 = 18, BASE = 440, K = 13.5, W = 1160, H = 470;

  const sum = xs => xs.reduce((n, x) => n + x, 0);
  const N = sum(CT_CATS.map(c => c[4].length));
  const G = sum(CT_CATS.map(c => sum(c[4])));
  const pct = (a, b) => Math.round((100 * a) / b);
  const blocks = [];
  CT_CATS.reduce((x, c) => { blocks.push({ x, w: c[4].length * U - (U - BW) }); return x + c[4].length * U + GAP; }, X0);
  const LOW = CT_CATS.map(c => c[4].filter(g => g <= 1).length);
  const TOP6 = sum(CT_TOP.map(t => t[1]));

  const css = `
    .ct { position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.35 var(--sans); }
    .ct-kicker { position: absolute; left: 140px; top: 84px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .ct h2 { position: absolute; left: 140px; top: 124px; width: 1640px; margin: 0; font: 700 62px/1.1 var(--display); }

    .ct-chart { position: absolute; left: 140px; top: 240px; width: ${W}px; height: ${H}px; overflow: visible; }
    .ct-alg { fill: var(--cat-alg); stroke: var(--cat-alg); }
    .ct-heur { fill: var(--cat-heur); stroke: var(--cat-heur); }
    .ct-match { fill: var(--cat-match); stroke: var(--cat-match); }
    .ct-sq { stroke-width: 0; transition: opacity 0.4s, stroke-width 0.3s; }
    .ct-bar, .ct-blk { stroke-width: 0; transform-box: fill-box; transform-origin: 50% 100%; transform: scaleY(0); transition: transform 0.8s cubic-bezier(.4,0,.2,1), opacity 0.4s; }
    .ct-blk { opacity: 0.85; }
    .ct.s0 .ct-blk { transform: scaleY(var(--eq)); opacity: 0.55; }
    .ct.s1 .ct-blk { transform: scaleY(1); }
    .ct-eq { opacity: 0; transition: opacity 0.4s; }
    .ct.s0 .ct-eq { opacity: 1; }
    .ct.s1 .ct-eq { opacity: 0.5; }
    .ct.s1 .ct-eqt { opacity: 0; }
    .ct-eql { stroke: var(--chalk); stroke-width: 1.6; stroke-dasharray: 2 4; }
    .ct-eqt { font: 600 20px var(--mono); fill: var(--chalk); }
    .ct.s2 .ct-blk, .ct.s3 .ct-blk { transform: scaleY(1); opacity: 0.16; }
    .ct-mean { stroke-width: 2; stroke-dasharray: 6 5; opacity: 0; transition: opacity 0.4s; }
    .ct.s2 .ct-mean, .ct.s3 .ct-mean { opacity: 0.9; }
    .ct.s2 .ct-bar, .ct.s3 .ct-bar { transform: scaleY(1); }
    .ct.s3 .ct-bar.hi { opacity: 0.4; }
    .ct.s3 .ct-sq.hi { opacity: 0.35; }
    .ct.s3 .ct-gl tspan.sm { opacity: 0; }
    .ct.s3 .ct-blk { opacity: 0.06; }
    .ct.s3 .ct-mean { opacity: 0.35; }
    .ct.s3 .ct-sq.low { stroke: var(--chalk); stroke-width: 1.6; }
    .ct-gl { font: 800 30px var(--display); fill: var(--chalk); opacity: 0; transition: opacity 0.4s; }
    .ct-gl tspan.sm { font: 500 19px var(--mono); fill: var(--both); }
    .ct.s1 .ct-gl, .ct.s2 .ct-gl, .ct.s3 .ct-gl { opacity: 1; }
    .ct-br { stroke: var(--chalk); stroke-width: 2; fill: none; }
    .ct-brt { font: 700 22px var(--mono); fill: var(--chalk); }
    .ct-brg, .ct-water { opacity: 0; transition: opacity 0.4s; }
    .ct.s2 .ct-brg { opacity: 1; }
    .ct.s3 .ct-brg { opacity: 1; }
    .ct.s3 .ct-br { opacity: 0.45; }
    .ct.s3 .ct-brt { fill: var(--dim); }
    .ct.s3 .ct-water { opacity: 1; }
    .ct-wl { stroke: var(--chalk); stroke-width: 1.6; stroke-dasharray: 2 4; }
    .ct-wt { font: 600 19px var(--mono); fill: var(--chalk); }
    .ct-wc { font: 700 21px var(--mono); fill: var(--chalk); }

    .ct-defs { position: absolute; left: 140px; top: 716px; width: ${W}px; height: 140px; }
    .ct-def { position: absolute; top: 0; margin: 0; }
    .ct-def b { display: block; font: 700 23px/1.2 var(--sans); }
    .ct-def .n { display: block; margin: 2px 0 4px; font: 500 19px/1.25 var(--mono); color: var(--both); }
    .ct-def .c { display: block; font: 400 18px/1.3 var(--mono); color: var(--chalk); }

    .ct-read { position: absolute; left: 1340px; top: 240px; width: 440px; height: 600px; }
    .ct-panel { position: absolute; inset: 0; opacity: 0; visibility: hidden; transition: opacity 0.45s; }
    .ct-panel.on { opacity: 1; visibility: visible; }
    .ct-lbl { display: flex; align-items: center; min-height: 34px; margin: 0 0 14px; font: 600 18px/1.25 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--both); }
    .ct-ev { margin-left: 10px; vertical-align: middle; }
    .ct-num { margin: 0 0 10px; font: 800 76px/1 var(--display); white-space: nowrap; }
    .ct-num small { font-size: 30px; font-weight: 600; color: var(--both); }
    .ct-p { margin: 0 0 12px; font: 400 23px/1.35 var(--sans); }
    .ct-p b { font-weight: 700; }
    .ct-fine { margin: 0; font: 400 19px/1.35 var(--sans); color: var(--both); }
    .ct-pair { display: grid; grid-template-columns: 96px 1fr; gap: 4px 12px; align-items: center; margin: 0 0 16px; font: 500 18px/1.2 var(--mono); }
    .ct-pair .k { color: var(--both); }
    .ct-pair .bar { display: flex; align-items: center; gap: 10px; }
    .ct-pair .bar i { display: block; height: 22px; border-radius: 2px; }
    .ct-pair .bar i.c { box-sizing: border-box; border: 2.5px solid; background: transparent; }
    .ct-pair .bar b { font-weight: 700; color: var(--chalk); }
    .ct-pname { grid-column: 1 / -1; font: 700 20px/1.2 var(--sans); }
    .ct-list { display: grid; grid-template-columns: auto 1fr; gap: 4px 14px; margin: 4px 0 14px; font: 400 21px/1.3 var(--sans); }
    .ct-list b { font: 700 20px/1.3 var(--mono); text-align: right; }

    .ct-take { position: absolute; left: 140px; top: 884px; width: 1640px; margin: 0; font: 500 27px/1.35 var(--sans); transition: opacity 0.5s; }
    .ct-take.hid { opacity: 0; }
    .ct-src { position: absolute; left: 140px; top: 966px; width: 1640px; margin: 0; font: 400 19px/1.25 var(--mono); color: var(--both); opacity: 0.85; }
    .ct-cue { position: absolute; left: 140px; bottom: 34px; margin: 0; font: 500 21px/1.2 var(--mono); color: var(--both); }

    .ct.instant *, .still .ct *, .ct.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .ct * { transition: none !important; animation: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "change-taxonomy",
    scope: true,
    css,
    build: ({ h, s, stepper }) => {
      const D = window.CracktroDeck;
      const col = c => `var(${c[2]})`;

      const squares = [], bars = [], extras = [];
      CT_CATS.forEach((c, ci) => {
        const { x, w } = blocks[ci];
        const gains = c[4], mean = sum(gains) / gains.length;
        gains.forEach((g, j) => {
          const bx = x + j * U;
          squares.push(s("rect", { class: `ct-sq ct-${c[0]} ${g <= 1 ? "low" : "hi"}`, x: bx, y: BASE + 8, width: BW, height: BW, rx: 1.5 }));
          if (g > 0) bars.push(s("rect", { class: `ct-bar ct-${c[0]} ${g <= 1 ? "low" : "hi"}`, x: bx, y: BASE - g * K, width: BW, height: g * K, style: `transition-delay: ${Math.min(j * 12, 400)}ms` }));
        });
        extras.push(
          s("rect", { class: `ct-blk ct-${c[0]}`, x, y: BASE - mean * K, width: w, height: mean * K, style: `--eq: ${(G / N / mean).toFixed(3)}` }),
          s("line", { class: `ct-mean ct-${c[0]}`, x1: x, x2: x + w, y1: BASE - mean * K, y2: BASE - mean * K }),
          // The algorithmic label starts right of its six tall bars so the skyline never covers it.
          s("text", { class: "ct-gl", x: ci ? x + w / 2 : x + 6 * U + 4, y: BASE - mean * K - 60, "text-anchor": ci ? "middle" : "start" },
            `${sum(gains)} gains · ${pct(sum(gains), G)}%`,
            s("tspan", { class: "sm", x: ci ? x + w / 2 : x + 6 * U + 4, dy: 26 }, `mean ${mean.toFixed(1)} per commit`)));
      });
      // Counterfactual for step 0: every commit paying the overall mean (gains ∝ commits).
      const eqY = BASE - (G / N) * K;
      const equal = s("g", { class: "ct-eq" },
        s("line", { class: "ct-eql", x1: 0, x2: W - 6, y1: eqY, y2: eqY }),
        s("text", { class: "ct-eqt", x: X0, y: eqY - 14 }, `if every commit paid the same: ${(G / N).toFixed(1)} gains each`));
      // Bracket over the six tallest bars (all algorithmic).
      const bx1 = blocks[0].x + 6 * U - (U - BW);
      const bracket = s("g", { class: "ct-brg" },
        s("path", { class: "ct-br", d: `M${blocks[0].x} 34 V26 H${bx1} V34` }),
        s("text", { class: "ct-brt", x: bx1 + 12, y: 34 }, `6 commits → ${TOP6} gains (${pct(TOP6, G)}%)`));
      // Waterline at one paired gain, with per-block counts of commits at or below it.
      const water = s("g", { class: "ct-water" },
        s("line", { class: "ct-wl", x1: 0, x2: W - 6, y1: BASE - K, y2: BASE - K }),
        ...CT_CATS.flatMap((c, ci) => {
          const n = c[4].length, lo = LOW[ci], x = blocks[ci].x + (n - lo) * U + (lo * U) / 2;
          return [s("text", { class: "ct-wt", x, y: BASE - K - 34, "text-anchor": "middle" }, "≤ 1 gain"),
            s("text", { class: "ct-wc", x, y: BASE - K - 10, "text-anchor": "middle" }, `${lo} of ${n}`)];
        }));
      const chart = h("svg", { class: "ct-chart hz-halo", viewBox: `0 0 ${W} ${H}`, role: "img",
        "aria-label": `One square per feature commit (${N}), grouped by kind of change; bars show paired gains per commit (${G} in total), tallest first.` },
        ...extras, ...bars, ...squares, equal, bracket, water);

      const defs = h("div", { class: "ct-defs" }, ...CT_CATS.map((c, ci) => h("p", { class: "ct-def", style: `left: ${blocks[ci].x}px; width: ${Math.max(blocks[ci].w, 300)}px` },
        h("b", { style: `color: ${col(c)}` }, c[1]),
        h("span", { class: "n" }, `${c[4].length} commits · ${pct(c[4].length, N)}%`),
        h("span", { class: "c" }, c[3]))));

      const ev1 = D.evidence({
        kind: "markdown", title: "Paired gains of the largest commits", file: "HOZ3_PROGRESS.md", first: 193,
        lines: ["| PUZ094^5 and 28 more: uncurrying first-order problems | 0 | 29 | 29 |", "| ALG282^5 and 2 more: narrowing witnesses with demodulated overlaps | 0 | 3 | 3 |", "| SEV028^5, SEV010^5, SEV032^5: triggers for Skolem set witnesses | 0 | 3 | 3 |", "| SEV429^1 and 3 more: left inverses of injective functions | 0 | 4 | 4 |", "| SYO883^1 and 5 more: unification witnesses by projection and imitation | 0 | 6 | 6 |", "| SYO535^1 and 27 more: lifting lambdas with existential bodies | 0 | 28 | 28 |"],
        mark: [193, 198],
        note: "Focused rechecks (baseline Z3, patched Z3, suite size): uncurrying gains 29 problems and lambda lifting 28, against 3-6 for the neighbouring changes.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L193-L198",
      });
      const ev2 = D.evidence({
        kind: "markdown", title: "One problem per change", file: "HOZ3_PROGRESS.md", first: 118,
        lines: ["| NUM418 projection witness | 0 | 1 | 1 |", "| SYN991 universal predicate | 0 | 1 | 1 |", "| SEV121 relational equality | 0 | 1 | 1 |", "| SEV048 compound predicate witness | 0 | 1 | 1 |", "| SYO379 defined lambda witness | 0 | 1 | 1 |", "| SEV260 guarded lambda definition | 0 | 1 | 1 |", "| SYO194 nested projection witness | 0 | 1 | 1 |", "| SYO005 Leibniz equality | 0 | 1 | 1 |"],
        mark: [118, 121, 125],
        note: "Many witness and idiom changes were written for one named problem: their focused suite is that problem, 0 → 1.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L118-L125",
      });
      [ev1, ev2].forEach(e => e.classList.add("ct-ev"));

      const pairRows = CT_CATS.flatMap(c => {
        const cs = pct(c[4].length, N), gs = pct(sum(c[4]), G);
        return [
          h("span", { class: "ct-pname", style: `color: ${col(c)}` }, c[1]),
          h("span", { class: "k" }, "commits"), h("span", { class: "bar" }, h("i", { class: "c", style: `width: ${cs * 4}px; border-color: ${col(c)}` }), h("b", {}, `${cs}%`)),
          h("span", { class: "k" }, "gains"), h("span", { class: "bar" }, h("i", { style: `width: ${gs * 4}px; background: ${col(c)}` }), h("b", {}, `${gs}%`)),
        ];
      });

      const panels = [
        h("div", { class: "ct-panel" },
          h("p", { class: "ct-lbl" }, "git log base..geoff · 3 days"),
          h("p", { class: "ct-num" }, String(N), " ", h("small", {}, "feature commits")),
          h("p", { class: "ct-p" }, "One square per commit, in three kinds. ", h("b", {}, "Heuristics are the most: 46"), "."),
          h("p", { class: "ct-fine" }, "104 more commits only record measurements. The kind is a judgement call.")),
        h("div", { class: "ct-panel" },
          h("p", { class: "ct-lbl" }, "share of commits vs paired gains"),
          h("div", { class: "ct-pair" }, ...pairRows),
          h("p", { class: "ct-fine" }, `Width = commits, height = mean gains, area = gains. ${G} paired gains: unsolved → solved when both binaries are rechecked.`)),
        h("div", { class: "ct-panel" },
          h("p", { class: "ct-lbl" }, "one bar per commit, tallest first", ev1),
          h("p", { class: "ct-num", style: "color: var(--cat-alg)" }, String(TOP6), " ", h("small", {}, "gains, 6 commits")),
          h("div", { class: "ct-list" }, ...CT_TOP.flatMap(([n, g]) => [h("b", { style: "color: var(--cat-alg)" }, `+${g}`), h("span", {}, n)])),
          h("p", { class: "ct-fine" }, "All six are algorithmic. The tallest heuristic is +11 (closed λ-witnesses).")),
        h("div", { class: "ct-panel" },
          h("p", { class: "ct-lbl" }, "the long tail", ev2),
          h("p", { class: "ct-num" }, String(sum(LOW)), " ", h("small", {}, `of ${N} commits ≤1 gain`)),
          h("p", { class: "ct-p" }, "Mean gains per commit: heuristics ", h("b", {}, "2.2"), ", matchers ", h("b", {}, "1.9"), ", algorithmic ", h("b", {}, "6.6"), "."),
          h("p", { class: "ct-fine" }, "15 gained 0: refinements, gates, build and soundness fixes (a row's gains go to its first commit).")),
      ];
      const read = h("div", { class: "ct-read", role: "group", "aria-live": "polite", "aria-label": "Change taxonomy readout" }, ...panels);

      const take = h("p", { class: "ct-take" },
        h("b", { style: "color: var(--cat-alg)" }, "Algorithmic"), `: 29% of commits, 56% of paired gains. Heuristics and matchers are a long tail under 3 gains per commit.`);
      const cue = h("p", { class: "ct-cue" }, "");
      const CUES = ["Press → weigh each kind by paired gains", "Press → one bar per commit", "Press → the long tail", "Next → what do the algorithmic changes look like as rules?"];
      const el = h("section", { class: "slide ct s0" },
        h("p", { class: "ct-kicker" }, "Change taxonomy"),
        h("h2", {}, "29% of commits, 56% of gains"),
        h("div", { class: "hz-pane", "aria-hidden": "true", style: "left:110px;top:222px;width:1700px;height:646px" }),
        chart, defs, read, take,
        h("p", { class: "ct-src" }, "Source: git log ca83088..1cab5fb, Z3Prover/z3@geoff (2026-12-16→18), hand-classified in hoz3/refresh/data/change-taxonomy.json · paired gains: HOZ3_PROGRESS.md rechecks · TPTP v10 THF, 5 s"),
        cue);

      const ctl = stepper(3, {
        stillClass: "still",
        describe: [
          "The blocks leave the equal-pay line (3.4 gains per commit): each kind becomes a block: width = commits, height = mean paired gains. Algorithmic 211 gains (56%, 6.6 per commit), heuristic 103 (27%, 2.2), special-purpose matching 66 (17%, 1.9). Side bars pair commit share with gain share: 29/56, 41/27, 30/17.",
          `Peak: blocks split into one bar per commit, tallest first. The six tallest are all algorithmic and carry ${TOP6} gains (${pct(TOP6, G)}%): uncurrying +29, lambda lifting +28, un-Skolemization +26, polymorphic λ-definitions +26, curried-pattern loop guard +23, Skolemizing function variables +19.`,
          `A waterline at 1 gain: ${sum(LOW)} of ${N} commits are at or below it (algorithmic ${LOW[0]}, heuristic ${LOW[1]}, matching ${LOW[2]}). Next: what do the algorithmic changes look like as rules?`,
        ],
        onStep: (step, total, meta) => {
          el.classList.toggle("instant", !!(meta && (meta.instant || meta.direction < 0)) || D.reducedMotion());
          for (let k = 0; k <= total; k++) el.classList.toggle(`s${k}`, k === step);
          panels.forEach((p, i) => p.classList.toggle("on", i === step));
          take.classList.toggle("hid", step < total);
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "taxonomy",
        notes: "What: 112 feature commits in three kinds. Algorithmic: 32 commits, 211 paired gains (29% of commits, 56% of gains); heuristic 46 and 103; special-purpose matching 34 and 66. The six tallest commits are algorithmic and carry 151; 53 commits gained at most one.\nWhy: Changes that rewrite the procedure for every input generalize; witness heuristics and idiom matchers mostly win the one problem they were written for. The kind is a judgement call, and refinements score 0 because gains go to a row's first commit.\nWhen: Three presses: weigh blocks by gains, split into one bar per commit (Peak: six algorithmic towers), then the ≤1 waterline; hand over to the algorithmic rules.",
        el,
        ...ctl,
      };
    },
  });
})();
