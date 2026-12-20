// Fast misses: one square per problem Vampire proves in < 1 s that Z3 does not solve. The baseline's 447 squares
// shrink to 198 after 105 runs; the 198 regroup by TPTP domain; the Peak marks the 59 that have another TPTP version
// of the same problem that Z3 solves; the remaining 139 point at engine gaps (investigated cases only).
// Data: node hoz3/refresh/fast-misses.mjs --progress-file .cracktro-work/raw/HOZ3_PROGRESS.md --results-file .cracktro-work/raw/HOZ3.md
// (Z3Prover/z3@geoff 1cab5fbd). Refresh plan: hoz3/refresh/fast-misses.md.
(() => {
  const FM_BASE = 447, FM_FINAL = 198, FM_RUNS = 105;
  // [TPTP domain block, fast misses, of which with a Z3-solved sibling version]; "other" pools 11 smaller domains.
  const FM_GROUPS = [["ITP", 69, 34], ["SEU", 35, 18], ["DAT", 16, 0], ["CSR", 15, 5], ["COM", 14, 0], ["SEV", 12, 0], ["other", 37, 2]];
  const FM_SIB = FM_GROUPS.reduce((n, g) => n + g[2], 0);
  const FM_SHARED = { both: "2,079", vampireFaster: "1,448", z3Faster: "621" };
  const COLS = 30, PITCH = 30, CELL = 24, X0 = 160, GAP = 16;

  const css = `
    .fm { position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.35 var(--sans); }
    .fm-kicker { position: absolute; left: 140px; top: 84px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .fm h2 { position: absolute; left: 140px; top: 124px; width: 1640px; margin: 0; font: 700 62px/1.1 var(--display); }

    .fm-grid { position: absolute; left: 140px; top: 250px; width: 1100px; height: 470px; overflow: visible; }
    .fm-c { fill: var(--vampire); stroke: var(--vampire); stroke-width: 0; transition: transform 0.9s cubic-bezier(.5,0,.3,1), opacity 0.5s, fill 0.5s, stroke-width 0.4s; }
    .fm-c.closed { fill: transparent; stroke: var(--z3); stroke-width: 2.5; opacity: 0.75; }
    .fm-c.gone { opacity: 0; }
    .fm-c.sib.hl { fill: var(--z3); stroke: var(--vampire); stroke-width: 3; }
    .fm-c.mute { opacity: 0.28; }
    .fm-lab { font: 700 21px var(--mono); fill: var(--chalk); opacity: 0; transition: opacity 0.4s; }
    .fm-lab tspan { font-weight: 400; fill: var(--both); }
    .fm-cnt { font: 700 20px var(--mono); opacity: 0; transition: opacity 0.4s; }
    .fm-cnt.z { fill: var(--z3); }
    .fm-cnt.v { fill: var(--vampire); }
    .fm.s2 .fm-lab, .fm.s3 .fm-lab, .fm.s4 .fm-lab { opacity: 1; }
    .fm.s3 .fm-cnt.z, .fm.s4 .fm-cnt.v { opacity: 1; }

    .fm-key { position: absolute; left: 300px; top: 742px; display: flex; gap: 34px; margin: 0; font: 400 20px/1.2 var(--sans); color: var(--both); }
    .fm-key span { display: inline-flex; align-items: center; gap: 10px; transition: opacity 0.4s; }
    .fm-key i { display: inline-block; width: 20px; height: 20px; box-sizing: border-box; border-radius: 3px; }
    .fm-key .kv i { background: var(--vampire); }
    .fm-key .kc i { border: 2.5px solid var(--z3); }
    .fm-key .ks i { background: var(--z3); border: 3px solid var(--vampire); }
    .fm-key .kc, .fm-key .ks { opacity: 0; }
    .fm.s1 .fm-key .kc { opacity: 1; }
    .fm.s2 .fm-key .kc, .fm.s3 .fm-key .kc, .fm.s4 .fm-key .kc { display: none; }
    .fm.s3 .fm-key .ks { opacity: 1; }
    .fm.s4 .fm-key .ks { opacity: 1; color: var(--dim); }
    .fm.s4 .fm-key .ks i { opacity: 0.5; }

    .fm-read { position: absolute; left: 1290px; top: 250px; width: 490px; height: 600px; }
    .fm-panel { position: absolute; inset: 0; opacity: 0; visibility: hidden; transition: opacity 0.45s; }
    .fm-panel.on { opacity: 1; visibility: visible; }
    .fm-lbl { display: flex; align-items: center; min-height: 34px; margin: 0 0 14px; font: 600 18px/1.25 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--both); }
    .fm-ev { margin-left: 10px; vertical-align: middle; }
    .fm-num { margin: 0 0 10px; font: 800 76px/1 var(--display); color: var(--vampire); white-space: nowrap; }
    .fm-num.z { color: var(--z3); }
    .fm-num small { font-size: 34px; font-weight: 600; color: var(--both); }
    .fm-p { margin: 0 0 12px; font: 400 23px/1.35 var(--sans); }
    .fm-p b { font-weight: 700; white-space: nowrap; }
    .fm-p .v { color: var(--vampire); }
    .fm-p .z { color: var(--z3); }
    .fm-pair { display: grid; grid-template-columns: auto auto; gap: 6px 14px; margin: 6px 0 14px; font: 500 20px/1.25 var(--mono); }
    .fm-pair .v { color: var(--vampire); }
    .fm-pair .z { color: var(--z3); }
    .fm-list { display: grid; grid-template-columns: auto 1fr; gap: 6px 14px; margin: 4px 0 14px; font: 400 21px/1.3 var(--sans); }
    .fm-list b { font: 600 19px/1.4 var(--mono); color: var(--vampire); white-space: nowrap; }
    .fm-fine { margin: 0; font: 400 19px/1.35 var(--sans); color: var(--both); }

    .fm-take { position: absolute; left: 140px; top: 880px; width: 1640px; margin: 0; font: 500 27px/1.35 var(--sans); transition: opacity 0.5s; }
    .fm-take.hid { opacity: 0; }
    .fm-take b { color: var(--vampire); }
    .fm-src { position: absolute; left: 140px; top: 962px; margin: 0; font: 400 19px/1.2 var(--mono); color: var(--both); opacity: 0.85; }
    .fm-cue { position: absolute; left: 140px; bottom: 34px; margin: 0; font: 500 21px/1.2 var(--mono); color: var(--both); }

    .fm.instant *, .still .fm *, .fm.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .fm * { transition: none !important; animation: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "fast-misses",
    scope: true,
    css,
    build: ({ h, s, stepper }) => {
      const D = window.CracktroDeck;

      // Cell order: per domain block, sibling-solved first; then the 249 closed since the baseline (counts, not identities).
      const cells = [];
      FM_GROUPS.forEach(([g, n, k], gi) => { for (let j = 0; j < n; j++) cells.push({ gi, j, sib: j < k }); });
      while (cells.length < FM_BASE) cells.push({ closed: true });
      const waffle = i => [X0 + (i % COLS) * PITCH, Math.floor(i / COLS) * PITCH];
      const blockTop = [];
      FM_GROUPS.reduce((y, [, n], gi) => { blockTop[gi] = y; return y + Math.ceil(n / COLS) * PITCH + GAP; }, 0);
      const block = c => [X0 + (c.j % COLS) * PITCH, blockTop[c.gi] + Math.floor(c.j / COLS) * PITCH];
      const lastRowEnd = gi => {
        const n = FM_GROUPS[gi][1];
        return [X0 + (((n - 1) % COLS) + 1) * PITCH + 10, blockTop[gi] + Math.floor((n - 1) / COLS) * PITCH + 19];
      };

      const rects = cells.map((c, i) => s("rect", { class: `fm-c${c.closed ? " closed" : ""}${c.sib ? " sib" : ""}`, width: CELL, height: CELL, rx: 3 }));
      const place = (r, [x, y], delay) => {
        r.style.transform = `translate(${x}px, ${y}px)`;
        r.style.transitionDelay = `${delay}ms`;
      };
      const labels = FM_GROUPS.map(([g, n], gi) => s("text", { class: "fm-lab", x: X0 - 18, y: blockTop[gi] + 19, "text-anchor": "end" }, `${g} `, s("tspan", {}, String(n))));
      const cntZ = FM_GROUPS.map(([, n, k], gi) => {
        const [x, y] = lastRowEnd(gi);
        return s("text", { class: "fm-cnt z", x, y }, `${k} ⇄ Z3`);
      });
      const cntV = FM_GROUPS.map(([, n, k], gi) => {
        const [x, y] = lastRowEnd(gi);
        return s("text", { class: "fm-cnt v", x, y }, `${n - k} left`);
      });
      const grid = h("svg", { class: "fm-grid", viewBox: "0 0 1100 470", role: "img",
        "aria-label": `Unit grid: one square per problem Vampire proves in under 1 s that Z3 does not solve; ${FM_BASE} at baseline, ${FM_FINAL} after ${FM_RUNS} runs` },
        ...rects, ...labels, ...cntZ, ...cntV);

      const key = h("p", { class: "fm-key", "aria-hidden": "true" },
        h("span", { class: "kv" }, h("i"), "1 problem: Vampire < 1 s, Z3 misses"),
        h("span", { class: "kc" }, h("i"), "closed: Z3 now solves (net)"),
        h("span", { class: "ks" }, h("i"), "⇄ Z3: still missed, but Z3 solves another version"));

      const ev0 = window.CracktroDeck.evidence({
        kind: "markdown", title: "Fast misses at baseline", file: "HOZ3_PROGRESS.md", first: 5,
        lines: ["| Run | Z3 solved | Vampire solved | Fast Vampire proofs missed by Z3 | Suite size |", "| --- | ---: | ---: | ---: | ---: |", "| baseline | 2078 | 2390 | 447 | 4495 |"],
        mark: [7],
        note: "Baseline row: 447 problems Vampire proves (Theorem/Unsatisfiable/ContradictoryAxioms) in under 1 s that Z3 does not solve.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L5-L7",
      });
      const ev1 = window.CracktroDeck.evidence({
        kind: "markdown", title: "Fast misses after 105 runs", file: "HOZ3_PROGRESS.md", first: 109,
        lines: ["| Commutativity (initial, regression) | 2451 | 2390 | 202 | 4495 |", "| Commutativity (refined) | 2451 | 2390 | 202 | 4495 |", "| Endofunction commutativity | 2450 | 2390 | 198 | 4495 |"],
        mark: [111],
        note: "Last of the 105 progress rows: Z3 2,450 vs Vampire 2,390, with 198 fast Vampire proofs still missed.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L109-L111",
      });
      const ev3 = window.CracktroDeck.evidence({
        kind: "markdown", title: "ITP003: two versions, two winners", file: "HOZ3.md", first: 973,
        lines: ["| `Problems/ITP/ITP003^1.p` | 0.456 s / Theorem | 5.000 s / Timeout |", "| `Problems/ITP/ITP003^2.p` | 4.977 s / Timeout | 5.000 s / Timeout |", "| `Problems/ITP/ITP003^3.p` | 4.960 s / Timeout | 0.205 s / Theorem |"],
        mark: [973, 975],
        note: "Columns: Vampire, then Z3. Vampire proves version ^1 in 0.456 s where Z3 times out; Z3 proves version ^3 in 0.205 s where Vampire times out.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L973-L975",
      });
      const ev4 = window.CracktroDeck.evidence({
        kind: "markdown", title: "Roadmap: what the rest needs", file: "HOZ3_PROGRESS.md", first: 5709,
        lines: ["This would subsume several of the frontend rewrites and could address", "the remaining fast misses that need multi-step equational reasoning."],
        mark: [5710],
        note: "The roadmap's AVATAR-style superposition in Z3's final check targets the remaining fast misses that need multi-step equational reasoning.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L5709-L5710",
      });
      const evA = window.CracktroDeck.evidence({
        kind: "markdown", title: "ALG271^5: Vampire 0.039 s, Z3 timeout", file: "HOZ3.md", first: 67,
        lines: ["| `Problems/ALG/ALG271^5.p` | 0.039 s / Theorem | 5.000 s / Timeout |"],
        mark: [67],
        note: "Columns: Vampire, then Z3. An investigated fast miss that needs multi-step equational reasoning.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L67",
      });
      const evS = window.CracktroDeck.evidence({
        kind: "markdown", title: "SYO852^1: Vampire 0.067 s, Z3 timeout", file: "HOZ3.md", first: 4460,
        lines: ["| `Problems/SYO/SYO852^1.p` | 0.067 s / Theorem | 5.000 s / Timeout |"],
        mark: [4460],
        note: "Columns: Vampire, then Z3. An investigated fast miss that needs higher-order unification.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L4460",
      });
      [ev0, ev1, ev3, ev4, evA, evS].forEach(e => e.classList.add("fm-ev"));

      const panels = [
        h("div", { class: "fm-panel" },
          h("p", { class: "fm-lbl" }, "baseline · run 1 of 105", ev0),
          h("p", { class: "fm-num" }, String(FM_BASE)),
          h("p", { class: "fm-p" }, "problems ", h("b", { class: "v" }, "Vampire proves in under 1 s"), " that ", h("b", { class: "z" }, "Z3 does not solve"), "."),
          h("p", { class: "fm-fine" }, "One square, one problem. Z3 then trailed Vampire 2,078 to 2,390.")),
        h("div", { class: "fm-panel" },
          h("p", { class: "fm-lbl" }, "after 105 runs", ev1),
          h("p", { class: "fm-num" }, "198 ", h("small", {}, "left · −249")),
          h("p", { class: "fm-p" }, "Vampire's sweep is reused, so only Z3 moved: it now solves 249 more of them (net)."),
          h("p", { class: "fm-p" }, "No close calls: on the 198 Z3 ", h("b", {}, "times out 197×"), ", gives up once; Vampire's median is ", h("b", { class: "v" }, "0.37 s"), "."),
          h("p", { class: "fm-fine" }, "Meanwhile Z3 leads on count, 2,450 to 2,390.")),
        h("div", { class: "fm-panel" },
          h("p", { class: "fm-lbl" }, "the 198 by TPTP domain"),
          h("p", { class: "fm-num" }, "104 ", h("small", {}, "of 198")),
          h("p", { class: "fm-p" }, "are ", h("b", {}, "ITP"), " exports (69) or ", h("b", {}, "SEU"), " set theory (35)."),
          h("p", { class: "fm-p" }, "Equational algebra is a sliver: ", h("b", {}, "ALG 6"), " of 198 (in other)."),
          h("p", { class: "fm-fine" }, "Domain says where a problem comes from, not why Z3 misses it.")),
        h("div", { class: "fm-panel" },
          h("p", { class: "fm-lbl" }, "same problem, another version", ev3),
          h("p", { class: "fm-num z" }, String(FM_SIB), " ", h("small", {}, "of 198")),
          h("p", { class: "fm-p" }, "have another ", h("b", {}, "^n"), " version of the same TPTP problem that ", h("b", { class: "z" }, "Z3 solves"), "."),
          h("div", { class: "fm-pair" },
            h("span", { class: "v" }, "ITP003^1"), h("span", {}, "Vampire 0.456 s · Z3 timeout"),
            h("span", { class: "z" }, "ITP003^3"), h("span", {}, "Z3 0.205 s · Vampire timeout")),
          h("p", { class: "fm-p" }, "That suggests a formulation effect, not a missing proof method."),
          h("p", { class: "fm-fine" }, "ITP 34, SEU 18, CSR 5, other (NUM) 2. Versions may differ in axioms.")),
        h("div", { class: "fm-panel" },
          h("p", { class: "fm-lbl" }, "the other 139", ev4),
          h("p", { class: "fm-num" }, String(FM_FINAL - FM_SIB), " ", h("small", {}, "no Z3-solved version")),
          h("p", { class: "fm-p" }, "Investigated cases point at engine gaps:"),
          h("div", { class: "fm-list" },
            h("b", {}, "ALG271^5", evA), h("span", {}, "multi-step equations · Vampire 0.039 s"),
            h("b", {}, "SYO852^1", evS), h("span", {}, "HO unification · Vampire 0.067 s"))),
      ];
      const read = h("div", { class: "fm-read", role: "group", "aria-live": "polite", "aria-label": "Fast-miss readout" }, ...panels);

      const take = h("p", { class: "fm-take" },
        "Passing Vampire on count is not dominance: ", h("b", {}, "198"), " sub-second Vampire proofs remain, and Z3 already proves another version of ", h("b", {}, "59"), ".");
      const cue = h("p", { class: "fm-cue" }, "");
      const CUES = ["Press → 105 runs later", "Press → sort the 198 by domain", "Press → find another version Z3 solves", "Press → the other 139", "Next → which kinds of change moved these numbers?"];
      const el = h("section", { class: "slide fm s0" },
        h("p", { class: "fm-kicker" }, "Fast Vampire proofs missed"),
        h("h2", {}, "Z3 closed 249 fast misses; 198 still time out"),
        h("div", { class: "hz-pane", "aria-hidden": "true", style: "left:110px;top:226px;width:1700px;height:580px" }),
        grid, key, read, take,
        h("p", { class: "fm-src" }, "Source: HOZ3_PROGRESS.md fast-miss column (105 runs) + HOZ3.md per-problem table · Z3Prover/z3@geoff 1cab5fb (2026-12-19) · TPTP v10.0.0 THF, 5 s"),
        cue);

      const ctl = stepper(4, {
        stillClass: "still",
        describe: [
          "105 runs later 249 squares turn hollow blue: Z3 now solves them (net); 198 orange squares remain. Z3 times out on 197 of them and gives up on 1, while Vampire's median is 0.37 s.",
          "The 198 squares regroup by TPTP domain: ITP 69, SEU 35, DAT 16, CSR 15, COM 14, SEV 12, other 37. ITP and SEU are 104 of 198; equational ALG is only 6.",
          "Peak: 59 squares turn blue: another version of the same TPTP problem is solved by Z3 (ITP 34, SEU 18, CSR 5, NUM 2), e.g. ITP003^1 Vampire 0.456 s vs ITP003^3 Z3 0.205 s.",
          "The other 139 stay orange, with per-domain counts; investigated cases ALG271^5 (equations, Vampire 0.039 s) and SYO852^1 (HO unification, Vampire 0.067 s) point at engine gaps. Next: which kinds of change moved these numbers?",
        ],
        onStep: (step, total, meta) => {
          el.classList.toggle("instant", !!(meta && (meta.instant || meta.direction < 0)) || D.reducedMotion());
          for (let k = 0; k <= total; k++) el.classList.toggle(`s${k}`, k === step);
          cells.forEach((c, i) => {
            const r = rects[i];
            if (c.closed) {
              place(r, waffle(i), 0);
              r.classList.toggle("closed", step >= 1);
              r.classList.toggle("gone", step >= 2);
            } else {
              place(r, step >= 2 ? block(c) : waffle(i), step === 2 ? Math.min(i * 3, 500) : 0);
              r.classList.toggle("hl", step >= 3);
              r.classList.toggle("mute", step === 4 && c.sib);
            }
          });
          panels.forEach((p, i) => p.classList.toggle("on", i === step));
          take.classList.toggle("hid", step < total);
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "progress",
        notes: "What: One square per problem Vampire proves in under 1 s that Z3 does not solve: 447 at baseline, 198 after 105 runs; Z3 times out on 197 of them. 104 are ITP or SEU; 59 have another TPTP version Z3 solves (ITP003^1 vs ^3).\nWhy: Z3 leads on count (2,450 vs 2,390) but not on speed: Vampire is faster on 1,448 of 2,079 shared solves. Vampire was measured once and reused; sibling versions may differ in axioms, and the 139 mechanisms are from investigated cases only.\nWhen: Four presses: shrink 447 → 198, regroup by domain, Peak the 59 with a version Z3 proves, then the other 139; hand over to which kinds of change moved these numbers.",
        el,
        ...ctl,
      };
    },
  });
})();
