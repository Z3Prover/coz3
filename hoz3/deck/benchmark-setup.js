// Measurement loop: one early change ("Lambda witnesses") rides a token round the loop every feature commit
// went through: sweep, diff, paired recheck, verdict guard, record row. Raw said −29; the paired recheck said +11 / −0.
// Facts: Z3Prover/z3@geoff 1cab5fbd HOZ3.md lines 3-9 (bench), HOZ3_PROGRESS.md lines 5-9 + 326-333 (Lambda witnesses) + 3018-3021 (SEU927^5 as BUG),
// .cracktro-work/research/compare.md (192 Z3-only non-Theorem verdicts match headers) and taxonomy.md
// (112 feature / 104 measurement commits; SEU927^5 unsound CounterSatisfiable fixed by 82db3c3d).
(() => {
  const CX = 1250, CY = 560, RX = 400, RY = 290, GAP = 22;
  const ANG = [-90, -18, 54, 126, 198];
  const P = a => [CX + RX * Math.cos(a * Math.PI / 180), CY + RY * Math.sin(a * Math.PI / 180)];
  const css = `
    .bs { position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.35 var(--sans); }
    .bs-kicker { position: absolute; left: 140px; top: 84px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .bs h2 { position: absolute; left: 140px; top: 124px; width: 1640px; margin: 0; font: 700 62px/1.1 var(--display); }

    .bs-bench { position: absolute; left: 140px; top: 250px; width: 520px; padding: 22px 26px; box-sizing: border-box;
      border: 2px solid color-mix(in srgb, var(--both) 30%, var(--surface)); border-radius: 14px; background: var(--surface); }
    .bs-bench h3 { display: flex; align-items: center; justify-content: space-between; margin: 0 0 14px; font: 700 21px/1.2 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--both); }
    .bs-fact { margin: 0 0 14px; font: 500 23px/1.35 var(--sans); }
    .bs-fact b { display: block; font: 700 19px/1.3 var(--mono); color: var(--ui-accent); letter-spacing: 0.03em; }
    .bs-fact.v b { color: var(--vampire); }
    .bs-fact.z b { color: var(--z3); }
    .bs-fact.fine { margin: 6px 0 0; font: 400 19px/1.35 var(--sans); color: var(--both); }

    .bs-ring { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; pointer-events: none; }
    .bs-arc { fill: none; stroke: color-mix(in srgb, var(--both) 35%, transparent); stroke-width: 3; transition: stroke 0.4s; }
    .bs-arc.done { stroke: var(--ui-accent); }
    .bs-tok { fill: var(--ui-accent); stroke: var(--chalk); stroke-width: 3; transition: transform 0.9s cubic-bezier(.5,0,.3,1); }
    .bs-arrow { fill: color-mix(in srgb, var(--both) 55%, transparent); }
    .bs-rec { font: 600 19px var(--mono); fill: var(--both); paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; }
    .bs.s5 .bs-rec { fill: var(--ui-accent); }

    .bs-st { position: absolute; width: 270px; min-height: 96px; box-sizing: border-box; padding: 10px 14px; transform: translate(-50%, -50%);
      background: var(--surface); border: 2px solid color-mix(in srgb, var(--both) 35%, var(--surface)); border-radius: 12px; --o: 0.65; transition: border-color 0.4s; }
    .bs-st > * { opacity: var(--o); transition: opacity 0.4s; }
    .bs-st.seen { --o: 0.85; }
    .bs-st.on { --o: 1; border-color: var(--ui-accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--ui-accent) 18%, transparent); }
    .bs-st h3 { margin: 0 0 4px; font: 700 20px/1.2 var(--mono); color: var(--both); }
    .bs-st.on h3 { color: var(--ui-accent); }
    .bs-st p { margin: 0; font: 400 18px/1.3 var(--sans); color: var(--chalk); }

    .bs-read { position: absolute; left: 1035px; top: 365px; width: 430px; height: 360px; }
    .bs-panel { position: absolute; inset: 0; opacity: 0; transition: opacity 0.4s; visibility: hidden; }
    .bs-panel.on { opacity: 1; visibility: visible; }
    .bs-lbl { display: flex; align-items: center; white-space: nowrap; margin: 0 0 6px; font: 600 18px/1.2 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--both); }
    .bs-num { margin: 0; font: 800 54px/1.05 var(--display); }
    .bs-num.neg { color: var(--chalk); }
    .bs-num.pos { color: var(--ui-accent); }
    .bs-num.calm { color: var(--chalk); font-size: 44px; }
    .bs-bench { transition: opacity 0.4s; }
    /* Recede by ink colour, not card opacity, so the card stays opaque and the ink stays >= 4.5:1. */
    .bs:not(.s0) .bs-bench :is(h3, .bs-fact, .bs-fact b) { color: var(--dim); }
    .bs-nw { white-space: nowrap; }
    .bs-small { margin: 8px 0 0; font: 400 20px/1.35 var(--sans); color: var(--both); }
    .bs-small b { color: var(--chalk); }
    .bs-bars { display: grid; grid-template-columns: 92px 1fr; gap: 8px 10px; align-items: center; margin-top: 10px; font: 600 18px/1 var(--mono); }
    .bs-bars span.k { color: var(--both); }
    .bs-bar { display: flex; align-items: center; gap: 8px; height: 30px; }
    .bs-bars.muted, .bs-bars.muted span.k { color: var(--dim); }
    .bs-bars.muted i { opacity: 0.45; }
    .bs-panel.on .grow i { animation: bs-grow 0.8s 0.35s cubic-bezier(.2,.8,.3,1) both; transform-origin: left center; }
    @keyframes bs-grow { from { transform: scaleX(0); } to { transform: none; } }
    .bs-bar i { display: block; height: 26px; border-radius: 4px; background: var(--ui-accent); }
    .bs-bar i.loss { background: repeating-linear-gradient(135deg, var(--both) 0 5px, transparent 5px 9px); border: 2px solid var(--both); box-sizing: border-box; }
    .bs-bar i.zero { width: 4px !important; background: var(--both); }
    .bs-hr { grid-column: 1 / -1; height: 0; border-top: 2px dashed color-mix(in srgb, var(--both) 40%, transparent); margin: 4px 0; }
    .bs-ledger { display: grid; grid-template-columns: auto 1fr; gap: 4px 16px; align-items: baseline; margin-top: 8px; }
    .bs-ledger b { font: 800 44px/1.05 var(--display); color: var(--ui-accent); text-align: right; }
    .bs-ledger span { font: 400 21px/1.25 var(--sans); }
    .bs-dot { display: inline-block; width: 22px; height: 22px; border-radius: 50%; background: var(--ui-accent); border: 3px solid var(--chalk); box-sizing: border-box; vertical-align: -3px; }
    .bs-ev { margin-left: 10px; vertical-align: middle; }

    .bs-take { position: absolute; left: 140px; top: 904px; width: 1640px; margin: 0; font: 500 27px/1.35 var(--sans); transition: opacity 0.5s; }
    .bs-take.hid { opacity: 0; }
    .bs-take b { color: var(--ui-accent); }
    .bs-src { position: absolute; left: 140px; top: 962px; margin: 0; font: 400 19px/1.2 var(--mono); color: var(--both); opacity: 0.85; }
    .bs-cue { position: absolute; left: 140px; bottom: 34px; margin: 0; font: 500 21px/1.2 var(--mono); color: var(--both); }

    .bs.instant *, .still .bs *, .bs.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .bs * { transition: none !important; animation: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "benchmark-setup",
    scope: true,
    css,
    build: ({ h, s, stepper, uid, url }) => {
      const D = window.CracktroDeck;
      const fact = (cls, key, ...body) => h("p", { class: `bs-fact ${cls}` }, h("b", {}, key), ...body);
      const benchEv = window.CracktroDeck.evidence({
        kind: "markdown", title: "The fixed bench", file: "HOZ3.md", first: 3,
        lines: ["Corpus: `TPTP-v10.0.0`. Selected 4495 filenames containing `^`;", "excluded 784 modal problems, including legacy shallow embeddings.", "Each process gets 5 seconds of wall time and Vampire uses one portfolio worker per", "problem. The worker counts below are concurrent problems per measurement batch.", "Times include process startup.", "Outer timeouts are recorded as 5.000 s; solver-reported timeouts keep their measured time.", "`BUG` and missing statuses do not count as solves."],
        mark: [3, 5, 7, 9],
        note: "Suite, 5 s wall limit including start-up, and the rule that BUG or missing statuses never count as solves.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L3-L9",
      });
      benchEv.classList.add("bs-ev");
      const bench = h("div", { class: "bs-bench", role: "group", "aria-label": "Fixed benchmark settings" },
        h("h3", {}, "Fixed bench", benchEv),
        fact("", "TPTP v10.0.0 · THF", "4,495 problems; 784 modal excluded"),
        fact("", "5 s wall per problem", "start-up included; BUG ≠ solve"),
        fact("v", "Vampire 5.1.2 · casc portfolio", "2,390 solved; measured once (6 concurrent), reused"),
        fact("z", "Z3 sweeps", "16 concurrent (some early: 12, overlapping)"),
        h("p", { class: "bs-fact fine" }, "Unequal concurrency; not CASC conditions."));

      const STATIONS = [
        ["① commit", "one feature change"],
        ["② sweep", "all 4,495 × 5 s → raw total"],
        ["③ diff", "solved set vs previous row"],
        ["④ paired recheck", "old vs new binary on changed problems"],
        ["⑤ verdict guard", "SZS status vs TPTP header"],
      ];
      const st = STATIONS.map(([t, d], i) => {
        const [x, y] = P(ANG[i]);
        return h("div", { class: "bs-st", style: `left:${x.toFixed(0)}px;top:${y.toFixed(0)}px` }, h("h3", {}, t), h("p", {}, d));
      });

      const arcD = (a, b) => {
        const [x0, y0] = P(a + GAP), [x1, y1] = P(b - GAP);
        return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${RX} ${RY} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      };
      const arcs = ANG.map((a, i) => s("path", { class: "bs-arc", d: arcD(a, i === 4 ? 270 : ANG[i + 1]), "marker-end": url("head") }));
      const [rx, ry] = P(234);
      const tok = s("circle", { class: "bs-tok", cx: 0, cy: 0, r: 15 });
      const ring = h("svg", { class: "bs-ring", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
        s("defs", {}, s("marker", { id: uid("head"), viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" },
          s("path", { class: "bs-arrow", d: "M0 0 L10 5 L0 10 z" }))),
        ...arcs,
        s("text", { class: "bs-rec", x: (rx - 150).toFixed(0), y: (ry - 18).toFixed(0), "text-anchor": "middle" }, "record row ⟶"),
        tok);

      const pairedEv = window.CracktroDeck.evidence({
        kind: "markdown", title: "Lambda witnesses: raw vs paired", file: "HOZ3_PROGRESS.md", first: 326,
        lines: ["**Full-corpus comparison.** On the same 4,495 cases, the pre-witness", "reference solved **2,040** and the patched solver solved **2,011** at 5 s.", "Fast Vampire proofs missed by Z3: **448 -> 450**.", "The two twelve-worker Z3 sweeps overlapped on the same host; wall-time changes", "near the cutoff can reflect load. The raw comparison had 24 gains and", "53 losses, with no contradictory verdicts or new `BUG` statuses.", "A separate six-worker paired recheck reproduced 11 gains and", "0 losses. The Vampire results were reused unchanged."],
        mark: [327, 330, 331, 332],
        note: "The raw sweep lost 29 problems under load; the paired recheck of the changed problems found 11 gains and no losses.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L326-L333",
      });
      pairedEv.classList.add("bs-ev");

      const guardEv = window.CracktroDeck.evidence({
        kind: "markdown", title: "SEU927^5 logged as BUG", file: "HOZ3_PROGRESS.md", first: 3018,
        lines: ["**Open soundness issue.** `SEU927^5` is reported as", "`CounterSatisfiable` by both the baseline and this cycle's binary, though", "TPTP rates it a Theorem. `HOZ3.md` lists it as `BUG`. The rejected first attempt happened", "to prove it. The wrong model should be investigated in a future cycle."],
        mark: [3018, 3019, 3020],
        note: "A verdict that contradicts the TPTP status is recorded as BUG, so it never counts as a solve.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L3018-L3021",
      });
      guardEv.classList.add("bs-ev");
      const rowEv = window.CracktroDeck.evidence({
        kind: "markdown", title: "The recorded rows", file: "HOZ3_PROGRESS.md", first: 5,
        lines: ["| Run | Z3 solved | Vampire solved | Fast Vampire proofs missed by Z3 | Suite size |", "| --- | ---: | ---: | ---: | ---: |", "| baseline | 2078 | 2390 | 447 | 4495 |", "| Pre-witness reference | 2040 | 2390 | 448 | 4495 |", "| Lambda witnesses | 2011 | 2390 | 450 | 4495 |"],
        mark: [8, 9],
        note: "Lambda witnesses is recorded as the third row, after the baseline and a reference re-run.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L5-L9",
      });
      rowEv.classList.add("bs-ev");

      const W = n => `width:${(n * 4).toFixed(0)}px`;
      const barRow = (k, g, l) => [
        h("span", { class: "k" }, k),
        h("div", {},
          h("div", { class: "bs-bar" }, h("i", { class: g ? "" : "zero", style: W(g) }), `+${g} gained`),
          h("div", { class: "bs-bar" }, h("i", { class: l ? "loss" : "zero", style: W(l) }), l ? `−${l} lost` : "0 lost")),
      ];
      const panels = [
        h("div", { class: "bs-panel" },
          h("p", { class: "bs-lbl" }, "every change, same loop"),
          h("p", { class: "bs-small" }, "Follow one change: ", h("b", {}, "Lambda witnesses"), "."),
          h("p", { class: "bs-small" }, h("span", { class: "bs-dot" }), " = it, at run 3 of 105")),
        h("div", { class: "bs-panel" },
          h("p", { class: "bs-lbl" }, "② raw sweep · Lambda witnesses"),
          h("p", { class: "bs-num neg" }, "2,040 → 2,011"),
          h("p", { class: "bs-small" }, "raw ", h("b", {}, "−29"), ". Two overlapping 12-worker sweeps shared one host; consecutive rows drift about ", h("b", {}, "±10"), " near the 5 s cutoff.")),
        h("div", { class: "bs-panel" },
          h("p", { class: "bs-lbl" }, "③ diff of solved sets"),
          h("div", { class: "bs-bars" }, ...barRow("raw", 24, 53)),
          h("p", { class: "bs-small" }, "Losses outnumber gains: is the change bad, or the clock?")),
        h("div", { class: "bs-panel" },
          h("p", { class: "bs-lbl" }, "④ paired recheck · 6 concurrent", pairedEv),
          h("p", { class: "bs-num pos" }, "−29 ⟶ +11"),
          h("div", { class: "bs-bars muted" }, ...barRow("raw", 24, 53)),
          h("div", { class: "bs-bars grow" }, ...barRow("paired", 11, 0)),
          h("p", { class: "bs-small" }, "Reproduced: 11/24 gains, 0/53 losses. Likely host load near the cutoff.")),
        h("div", { class: "bs-panel" },
          h("p", { class: "bs-lbl" }, "⑤ verdict guard", guardEv),
          h("p", { class: "bs-num calm" }, "0 contradictions here"),
          h("p", { class: "bs-small" }, "Against the TPTP header means ", h("b", {}, "BUG"), ", never a solve: ", h("b", {}, "SEU927^5"), ", a Theorem answered CounterSatisfiable, stayed BUG until fixed."),
          h("p", { class: "bs-small" }, "Snapshot: 192/192 Z3-only non-Theorem verdicts match.")),
        h("div", { class: "bs-panel" },
          h("p", { class: "bs-lbl" }, "record row · loop closes", rowEv),
          h("p", { class: "bs-small" }, "Row 3 records raw 2,011; paired recheck credits ", h("b", {}, "+11 / −0"), "."),
          h("div", { class: "bs-ledger" },
            h("b", {}, "105"), h("span", {}, "rows: baseline, 4 re-runs, 100 changes"),
            h("b", {}, "112"), h("span", {}, "feature commits (changes span several)"),
            h("b", {}, "104"), h("span", {}, "measurement commits · 3 days"))),
      ];
      const read = h("div", { class: "bs-read", role: "group", "aria-live": "polite", "aria-label": "Loop readout" }, ...panels);

      const take = h("p", { class: "bs-take" },
        "A run total is a ", h("b", {}, "reading"), ", not a result: raw −29 was really ", h("b", {}, "+11 / −0"), ".");
      const cue = h("p", { class: "bs-cue" }, "");
      const CUES = ["Press → send one change round the loop", "Press → diff the solved sets", "Press → recheck old vs new binary", "Press → check every verdict", "Press → record the row", "Next → so what did the curve do?"];
      const el = h("section", { class: "slide bs s0" },
        h("p", { class: "bs-kicker" }, "Benchmark setup"),
        h("h2", {}, "Raw rows drift; paired rechecks decide the gains"),
        bench, h("div", { class: "hz-pane", "aria-hidden": "true", style: "left:1022px;top:350px;width:456px;height:390px" }), ring, ...st, read, take,
        h("p", { class: "bs-src" }, "Source: HOZ3.md, HOZ3_PROGRESS.md · Z3Prover/z3@geoff 1cab5fb (2026-12-19) · counts: research/compare.md, taxonomy.md"),
        cue);

      // Token station and lit stations per step (step 5 = back at commit with the loop closed).
      const AT = [0, 1, 2, 3, 4, 5];
      const ctl = stepper(5, {
        stillClass: "still",
        describe: [
          "Sweep: the Lambda witnesses change runs all 4,495 problems at 5 s; the raw total falls 2,040 → 2,011 (−29), within a noisy, overlapped sweep.",
          "Diff: the solved sets differ by 24 gains and 53 losses, so the raw run looks like a regression.",
          "Peak: the paired recheck reruns old and new binaries on just the changed problems: 11 gains, 0 losses. None of the 53 raw losses reproduced: likely host load near the cutoff.",
          "Verdict guard: Lambda witnesses had no verdict contradicting a TPTP header; such a verdict is logged BUG, never a solve, as SEU927^5 (a Theorem answered CounterSatisfiable) was until fixed.",
          "Record: row 3 keeps the raw 2,011, the paired recheck credits +11 / −0; 105 rows (baseline, 4 re-runs, 100 changes) from 112 feature and 104 measurement commits in three days. Next: what did the curve do?",
        ],
        onStep: (step, total, meta) => {
          el.classList.toggle("instant", !!(meta && (meta.instant || meta.direction < 0)) || D.reducedMotion());
          for (let k = 0; k <= total; k++) el.classList.toggle(`s${k}`, k === step);
          const at = AT[step] % 5;
          st.forEach((n, i) => {
            n.classList.toggle("on", step > 0 && i === at || (step === 0 && i === 0));
            n.classList.toggle("seen", step === 5 || i <= at);
          });
          arcs.forEach((a, i) => a.classList.toggle("done", i < step));
          const [x, y] = P((step === 5 ? 270 : ANG[at]) - GAP);
          tok.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
          panels.forEach((p, i) => p.classList.toggle("on", i === step));
          take.classList.toggle("hid", step < total);
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "progress",
        notes: "What: Every change went round one loop: sweep all 4,495 THF problems at 5 s, diff the solved set, recheck old vs new binary on the changed problems, check each verdict against the TPTP header, then record a progress row.\nWhy: Raw rows drift about ±10; the Lambda witnesses row fell 2,040 → 2,011 under overlapping 12-worker sweeps, yet the paired recheck found 11 gains and 0 losses. Vampire 5.1.2 was measured once (2,390, 6 concurrent) and reused; Z3 sweeps ran 16 concurrent, so this is not CASC.\nWhen: Five presses: sweep, diff, paired recheck (peak), verdict guard with SEU927^5, record row; then ask what the curve did.",
        el,
        ...ctl,
      };
    },
  });
})();
