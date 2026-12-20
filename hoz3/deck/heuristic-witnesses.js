// Witness funnel: every general-purpose heuristic (H1–H4) is one schematic rule ∀x̄.φ ⊢ φ[σ] with its own
// candidate generator Σ_H. Each press runs one family's generator on a real TPTP problem: a missed candidate
// only burns search time, the hit closes the proof. The right strip is the long tail of all 46 heuristic
// commits (paired gains per commit). Peak: the cost ledger — heuristic regressions were lost or slower
// solves, never a wrong verdict; the one wrong verdict on record (SEU927^5, present since the baseline)
// came from an engine model shortcut (A5).
// Data: .cracktro-work/research/taxonomy.json (families H1–H4, per-commit pairedGains; Z3Prover/z3@geoff 1cab5fbd).
// Examples verified against .cracktro-work/raw/HOZ3_PROGRESS.md investigations: SEV084^5, SYO309^5, SEU715^2,
// SYO383^5 (incl. rejected first try), SEU927^5; witness-set refinement 2af78a0 → da86de2.
(() => {
  // [short sha, paired gains], sorted by gains within family (taxonomy.json commits[].pairedGains).
  const COMMITS = {
    H1: [["353b277", 11], ["cbbe0e3", 8], ["c4bddda", 5], ["ef224cd", 5], ["6a06f1c", 4], ["e9d5744", 3], ["abd9ecf", 3], ["84c254f", 3], ["4de55a2", 3], ["2da04f1", 2], ["0edddd7", 2], ["225b143", 2], ["7e8fe61", 2], ["91ef483", 2], ["45529f8", 2], ["2dc970e", 1], ["70eafe6", 1], ["12bdbce", 1], ["e424e6a", 1], ["0da594a", 1], ["3474412", 1], ["1807fcd", 1], ["34c7fb1", 0], ["33bb7ec", 0]],
    H2: [["619c101", 8], ["2bc78e8", 3], ["e98d1b6", 1], ["e5416dd", 1], ["162524e", 1], ["2848a31", 1], ["2edde5b", 1], ["d29cec6", 1], ["db3fce2", 1], ["f75823f", 1]],
    H3: [["e7f5beb", 4], ["8943ade", 2], ["e0f5e59", 2], ["dfb6fb2", 2], ["f0da341", 1], ["ce0ca45", 1], ["f691f88", 1], ["2af78a0", 1], ["da86de2", 0]],
    H4: [["c7baa0d", 3], ["707ce34", 2], ["8824c10", 1]],
  };
  const FAM = [
    { id: "H1", name: "enumerate closed λs", ex: "cbbe0e3",
      sigma: ["Σ₁ ::= λx̄.⊤ | λx̄.⊥ | λx̄.xᵢ | λx̄.c | λf x. fⁿx", "      | λx y. x = y | λz. z = c | truth tables | …"],
      prob: "SEV084^5", goal: "∃R. refl R ∧ trans R ∧ ¬R (λx.⊤) (λx.⊥)",
      miss: ["λP Q. ⊤", "body ↓ ⊥", "keep searching"],
      hit: ["λP Q. P = Q", "body ↓ ⊤", "closes"],
      foot: "Z3 timeout → 0.016 s · Vampire 0.046 s · commit cbbe0e3: +8 paired" },
    { id: "H2", name: "match goal vs hypotheses", ex: "619c101",
      sigma: ["Σ₂ ::= { λȳ.t | ∀ȳ.ψ ∈ Γ, φ[F := λȳ.t] =β ψ }", "      ≤ 64 hypotheses, operation budget"],
      prob: "SYO309^5", goal: "∃A. ∀x. A x ⇔ ¬A (S x)",
      miss: ["λx. x", "ill-sorted", "skipped"],
      hit: ["λx. ∃u. R x (Q u)", "=β hypothesis", "closes"],
      foot: "Z3 timeout → 0.023 s · Vampire 0.10 s · commit 619c101: +8 paired" },
    { id: "H3", name: "instances at the Skolemized goal", ex: "e7f5beb",
      sigma: ["Σ₃ ::= ground terms of the Skolemized ¬goal", "X_sk ≠ Y_sk, ∀x y. C[x,y] ∨ x = y ⟶ add C[X_sk,Y_sk]"],
      prob: "SEU715^2", goal: "X, Y ⊆ A, same members in A ⇒ X = Y",
      miss: ["MBQI model value", "new Skolems", "never hits X,Y"],
      hit: ["x, y := X_sk, Y_sk", "C[X_sk,Y_sk]", "closes"],
      foot: "Z3 timeout → ≈0.02 s · Vampire 0.02 s · commit e7f5beb: +4 paired" },
    { id: "H4", name: "forward-chaining triggers", ex: "c7baa0d",
      sigma: ["Σ₄ ::= matches of trigger {P x y} for", "      ∀x y. P x y ⇒ P (f x) y, P demanded"],
      prob: "SYO383^5", goal: "P a a, Q1 a b c, …  ⊢  Q2 a b c",
      miss: ["{P (f x) y} only", "no P (f a) _ term", "never fires"],
      hit: ["{P x y} at P a a", "P (f a) a, …", "closes"],
      foot: "Z3 timeout → 0.026 s · Vampire 0.07 s · commit c7baa0d: +3 paired" },
  ];

  const css = `
    .hw { position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.35 var(--sans); }
    .hw-kicker { position: absolute; left: 140px; top: 84px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .hw h2 { position: absolute; left: 140px; top: 124px; width: 1640px; margin: 0; font: 700 56px/1.1 var(--display); }

    .hw-rule { position: absolute; left: 140px; top: 214px; width: 1640px; box-sizing: border-box; display: flex; align-items: baseline; gap: 28px;
      padding: 12px 22px; border-radius: 12px; border: 2px solid color-mix(in srgb, var(--cat-heur) 45%, var(--surface)); background: var(--surface); transition: background 0.5s, border-color 0.5s; }
    .hw-rule b { font: 700 40px/1.2 var(--mono); color: var(--cat-heur); white-space: pre; }
    .hw-rule span { font: 400 23px/1.3 var(--sans); color: var(--both); }
    .hw.s5 .hw-rule { border-color: var(--cat-heur); background: color-mix(in srgb, var(--cat-heur) 14%, var(--surface)); }

    .hw-tabs { position: absolute; left: 140px; top: 318px; width: 960px; display: flex; gap: 10px; }
    .hw-tab { flex: 1; padding: 8px 10px; border-radius: 10px; border: 2px solid color-mix(in srgb, var(--both) 30%, var(--surface));
      font: 600 17px/1.2 var(--mono); color: var(--dim); background: var(--surface); transition: color 0.4s, border-color 0.4s, background 0.4s; }
    .hw-tab i { display: block; font: 800 24px/1.1 var(--mono); font-style: normal; }
    .hw-tab.on { color: var(--chalk); border-color: var(--cat-heur); background: color-mix(in srgb, var(--cat-heur) 12%, var(--surface)); }
    .hw-tab.on i { color: var(--cat-heur); }
    .hw-tab.seen { color: var(--both); }

    .hw-stage { position: absolute; left: 140px; top: 416px; width: 960px; height: 470px; }
    .hw-panel { position: absolute; inset: 0; opacity: 0; visibility: hidden; transition: opacity 0.45s, visibility 0s 0.45s; }
    .hw-panel.on { opacity: 1; visibility: visible; transition: opacity 0.45s; }
    .hw-sig { margin: 0; padding: 10px 16px; border-left: 4px solid var(--cat-heur); background: color-mix(in srgb, var(--cat-heur) 7%, var(--surface));
      font: 500 22px/1.45 var(--mono); white-space: pre; }
    .hw-prob { margin: 16px 0 0; font: 500 22px/1.3 var(--mono); white-space: pre; color: var(--chalk); }
    .hw-prob em { font-style: normal; font-weight: 700; color: var(--cat-heur); margin-right: 14px; }
    .hw-grid { display: grid; grid-template-columns: 290px 42px 280px 42px 270px; align-items: center; row-gap: 12px; margin-top: 18px; }
    .hw-h { font: 600 18px/1.2 var(--mono); letter-spacing: 0.04em; color: var(--both); }
    .hw-c { padding: 9px 12px; border-radius: 10px; font: 600 22px/1.3 var(--mono); white-space: nowrap; border: 2px solid transparent; background: var(--surface); }
    .hw-a { text-align: center; font: 600 22px/1 var(--mono); color: var(--both); }
    .hw-miss { color: var(--both); border-color: color-mix(in srgb, var(--both) 40%, transparent); border-style: dashed; }
    .hw-hit { color: var(--chalk); border-color: var(--cat-heur); background: color-mix(in srgb, var(--cat-heur) 10%, var(--surface)); }
    .hw-hit.end { color: var(--cat-heur); font-weight: 800; }
    .hw-foot { margin: 18px 0 0; font: 400 20px/1.3 var(--mono); color: var(--both); }
    .hw-panel.on .r1 { animation: hw-in 0.4s 0.15s both; }
    .hw-panel.on .r2 { animation: hw-in 0.45s 1.1s both; }
    .hw-panel.on .r2.end { animation: hw-in 0.45s 1.1s both, hw-pop 0.5s 1.55s both; }
    @keyframes hw-in { from { opacity: 0; transform: translateX(-24px); } to { opacity: 1; transform: none; } }
    @keyframes hw-pop { 50% { transform: scale(1.08); } }

    .hw-led { margin: 0; display: grid; gap: 12px; }
    .hw-led p { margin: 0; padding: 10px 16px; border-radius: 10px; font: 400 21px/1.35 var(--sans);
      border: 2px solid color-mix(in srgb, var(--both) 30%, var(--surface)); background: var(--surface); }
    .hw-led p b { font: 700 20px/1.3 var(--mono); color: var(--cat-heur); margin-right: 10px; }
    .hw-led p.sound { border-color: var(--z3); }
    .hw-led p.sound b { color: var(--z3); }
    .hw-led h3 { margin: 0; font: 600 19px/1.2 var(--mono); letter-spacing: 0.04em; color: var(--both); }
    .hw-panel.on .hw-led p { animation: hw-in 0.4s both; }
    .hw-panel.on .hw-led p:nth-of-type(2) { animation-delay: 0.35s; }
    .hw-panel.on .hw-led p:nth-of-type(3) { animation-delay: 0.7s; }
    .hw-panel.on .hw-led p:nth-of-type(4) { animation-delay: 1.2s; }

    .hw-intro p { margin: 0 0 16px; font: 400 25px/1.4 var(--sans); }
    .hw-intro b { color: var(--cat-heur); font-family: var(--mono); }

    .hw-strip { position: absolute; left: 1170px; top: 318px; width: 610px; height: 570px; }
    .hw-strip svg { display: block; width: 610px; height: 452px; overflow: visible; }
    .hw-sh { margin: 0 0 6px; font: 600 19px/1.25 var(--mono); letter-spacing: 0.04em; text-transform: uppercase; color: var(--both); }
    .hw-sh b { color: var(--chalk); }
    .hw-bar { fill: var(--cat-heur); transition: opacity 0.4s; }
    .hw-zero { fill: none; stroke: var(--cat-heur); stroke-width: 2; transition: opacity 0.4s; }
    .hw-g.dim .hw-bar, .hw-g.dim .hw-zero { opacity: 0.25; }
    .hw-g.dim .hw-glab, .hw-g.dim .hw-gsub { fill: var(--dim); }
    .hw-ex { fill: none; stroke: var(--chalk); stroke-width: 2.5; opacity: 0; transition: opacity 0.4s; }
    .hw-ex.on { opacity: 1; }
    .hw-ax { stroke: var(--both); stroke-width: 1.5; opacity: 0.6; }
    .hw-one { stroke: var(--both); stroke-width: 1.5; stroke-dasharray: 5 5; }
    .hw-t { font: 500 16px/1 var(--mono); fill: var(--both); }
    .hw-glab { font: 700 18px/1 var(--mono); fill: var(--chalk); transition: opacity 0.4s; }
    .hw-gsub { font: 500 15px/1 var(--mono); fill: var(--both); transition: opacity 0.4s; }
    .hw-exl { font: 600 16px/1 var(--mono); fill: var(--chalk); paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; opacity: 0; transition: opacity 0.4s; }
    .hw-exl.on { opacity: 1; }
    .hw-note { margin: 2px 0 0; font: 400 20px/1.35 var(--sans); color: var(--both); }
    .hw-note b { color: var(--chalk); }

    .hw-take { position: absolute; left: 140px; top: 902px; width: 1640px; margin: 0; font: 500 27px/1.35 var(--sans); transition: opacity 0.5s; }
    .hw-take.hid { opacity: 0; }
    .hw-take b { color: var(--cat-heur); }
    .hw-src { position: absolute; left: 140px; top: 964px; width: 1640px; margin: 0; font: 400 18px/1.25 var(--mono); color: var(--both); opacity: 0.85; }
    .hw-cue { position: absolute; left: 140px; bottom: 30px; margin: 0; font: 500 21px/1.2 var(--mono); color: var(--both); }

    .hw.instant *, .still .hw *, .hw.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .hw * { transition: none !important; animation: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "heuristic-witnesses",
    scope: true,
    css,
    build: ({ h, s, stepper }) => {
      const D = window.CracktroDeck;
      const rule = h("div", { class: "hw-rule" },
        h("b", {}, "∀x̄. φ  ⊢  φ[σ]     σ ∈ Σ", h("sub", {}, "H")),
        h("span", {}, "Every instance is a consequence. A heuristic only picks which σ to try."));

      const tabs = FAM.map(f => h("div", { class: "hw-tab" }, h("i", {}, f.id), f.name));

      const cell = (cls, t) => h("div", { class: `hw-c ${cls}` }, t);
      const arrow = cls => h("div", { class: `hw-a ${cls}` }, "⟶");
      const famPanel = f => h("div", { class: "hw-panel", role: "group", "aria-label": `${f.id} generator on ${f.prob}` },
        h("p", { class: "hw-sig" }, f.sigma.join("\n")),
        h("p", { class: "hw-prob" }, h("em", {}, f.prob), f.goal),
        h("div", { class: "hw-grid" },
          h("div", { class: "hw-h" }, "σ ∈ Σ"), h("div"), h("div", { class: "hw-h" }, "φ[σ]"), h("div"), h("div", { class: "hw-h" }, "result"),
          cell("hw-miss r1", f.miss[0]), arrow("r1"), cell("hw-miss r1", f.miss[1]), arrow("r1"), cell("hw-miss r1 end", `✗ ${f.miss[2]}`),
          cell("hw-hit r2", f.hit[0]), arrow("r2"), cell("hw-hit r2", f.hit[1]), arrow("r2"), cell("hw-hit r2 end", `✓ ⊥ ${f.hit[2]}`)),
        h("p", { class: "hw-foot" }, f.foot));

      const intro = h("div", { class: "hw-panel hw-intro" },
        h("p", {}, "Each family is one generator ", h("b", {}, "Σ", h("sub", {}, "H")), " of candidates σ for E-matching and MBQI."),
        h("p", {}, "A miss leaves the quantifier in place; a hit is still only an instance."));

      const ledger = h("div", { class: "hw-panel" },
        h("div", { class: "hw-led" },
          h("h3", {}, "What a wrong σ cost"),
          h("p", {}, h("b", {}, "H1 cbbe0e3"), "2 problems gave up or timed out; restricted, verdicts restored.", window.CracktroDeck.evidence({ kind: "markdown", file: "HOZ3_PROGRESS.md", href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L764-L769", title: "SEV084^5: regression and fix", first: 764,
            lines: ["**Regression and fix.** The first sweep found eight reproducible gains", "and two losses. `SYO340^5.p` gave up and `SYO341^5.p` timed out, despite", "the old and new SMT-LIB dumps being identical. Both problems quantify", "relations on individuals. Restricting the candidate to relations on", "functions or predicates restored both `CounterSatisfiable` verdicts in", "**0.028 s** and retained all eight gains in isolation."],
            mark: [765, 768], note: "The equality witness cost two solves, never a wrong verdict; restricting it restored both." })),
          h("p", {}, h("b", {}, "H3 2af78a0"), "4 paired losses; refined in da86de2."),
          h("p", {}, h("b", {}, "H4 first try"), "13 paired losses, slower or lost CounterSatisfiable; rejected.", window.CracktroDeck.evidence({ kind: "markdown", file: "HOZ3_PROGRESS.md", href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L2974-L2982", title: "SYO383^5: first attempt, rejected", first: 2974,
            lines: ["**First attempt, rejected.** In pattern inference, under", "`pi.hypothesis_patterns`, I added the single covering hypothesis of any", "one-hypothesis clause as an extra trigger.", "- It gained `SYO383^5`, `SYO385^5` and five others.", "- It also caused 13 paired losses:", "  - variable-headed hypotheses such as `S x` matched every application;", "  - Skolem predicates from the negated conjecture", "    (`SYO294^5`, `SYO316^5`, `PUZ105^5`) lost fast `CounterSatisfiable`", "    verdicts, because the chain kept the model from saturating;"],
            mark: [2978, 2981], note: "A too-eager trigger cost time and lost fast verdicts; it was rejected." })),
          h("p", { class: "sound" }, h("b", {}, "A5 82db3c3"), "the one wrong verdict, SEU927^5 (since baseline), came from an MBQI model; H4 8824c10 later proved it.", window.CracktroDeck.evidence({ kind: "markdown", file: "HOZ3_PROGRESS.md", href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L3018-L3021", title: "SEU927^5: open soundness issue", first: 3018,
            lines: ["**Open soundness issue.** `SEU927^5` is reported as", "`CounterSatisfiable` by both the baseline and this cycle's binary, though", "TPTP rates it a Theorem. `HOZ3.md` lists it as `BUG`. The rejected first attempt happened", "to prove it. The wrong model should be investigated in a future cycle."],
            mark: [3018, 3019], note: "The wrong verdict predates the branch and came from a model, not a witness heuristic." }))));

      const panels = [intro, ...FAM.map(famPanel), ledger];

      // Long-tail strip: one bar per heuristic commit, height = paired gains; hollow = 0-gain refinement.
      const W = 610, H0 = 360, TOP = 24, MAXG = 12, BW = 9, GAP = 2, GGAP = 20;
      const y = g => TOP + H0 - (g / MAXG) * H0;
      let x = 34;
      const exMarks = [], exLabels = [];
      const groups = FAM.map(f => {
        const list = COMMITS[f.id];
        const x0 = x;
        const kids = [];
        list.forEach(([sha, g]) => {
          if (g > 0) kids.push(s("rect", { class: "hw-bar", x, y: y(g), width: BW, height: y(0) - y(g) },
            s("title", {}, `${f.id} ${sha}: +${g} paired`)));
          else kids.push(s("rect", { class: "hw-zero", x: x + 1, y: y(0) - 9, width: BW - 2, height: 8 },
            s("title", {}, `${f.id} ${sha}: 0 paired (refinement)`)));
          if (sha === f.ex) {
            exMarks.push(s("rect", { class: "hw-ex", x: x - 3, y: y(g) - 3, width: BW + 6, height: y(0) - y(g) + 6, rx: 2 }));
            exLabels.push(s("text", { class: "hw-exl", x: x + BW / 2, y: y(g) - 12, "text-anchor": x > W - 120 ? "end" : "middle" }, f.prob));
          }
          x += BW + GAP;
        });
        const sum = list.reduce((a, [, g]) => a + g, 0);
        const mid = (x0 + x - GAP) / 2;
        kids.push(s("text", { class: "hw-glab", x: mid, y: TOP + H0 + 28, "text-anchor": "middle" }, f.id));
        kids.push(s("text", { class: "hw-gsub", x: mid, y: TOP + H0 + 50, "text-anchor": "middle" }, `${list.length}·${sum}`));
        x += GGAP;
        return s("g", { class: "hw-g" }, ...kids);
      });
      const xEnd = x - GGAP + 4;
      const axis = [
        s("line", { class: "hw-ax", x1: 26, x2: xEnd, y1: y(0), y2: y(0) }),
        ...[0, 1, 5, 10].map(g => s("text", { class: "hw-t", x: 18, y: y(g) + 5, "text-anchor": "end" }, String(g))),
        s("line", { class: "hw-one", x1: 26, x2: xEnd, y1: y(1), y2: y(1) }),
      ];
      const svg = s("svg", { viewBox: `0 0 ${W} 452`, role: "img",
        "aria-label": "Bar strip of the 46 heuristic commits grouped H1 to H4; bar height is paired gains per commit (max 11); 23 commits are at or below 1 gain." },
      ...axis, ...groups, ...exMarks, ...exLabels);
      const strip = h("div", { class: "hw-strip" },
        h("p", { class: "hw-sh" }, "46 commits · ", h("b", {}, "103 paired gains"), " · bar = commit"),
        svg,
        h("p", { class: "hw-note" }, h("b", {}, "23 of 46"), " at ≤ 1 gain (dashed) · hollow = 0-gain refinement · labels commits·gains · 2.2 per commit vs 6.6 algorithmic"));

      const take = h("p", { class: "hw-take" },
        "Heuristics change ", h("b", {}, "which"), " instances are tried, never what an instance means: a bad σ costs seconds, not soundness.");
      const cue = h("p", { class: "hw-cue" }, "");
      const CUES = ["Press → H1: enumerate closed λs", "Press → H2: read σ off a hypothesis", "Press → H3: instantiate at the Skolemized goal", "Press → H4: fire rules forward", "Press → what did a wrong σ cost?", "Next → what if σ is read off a recognised formula shape?"];
      const el = h("section", { class: "slide hw s0" },
        h("p", { class: "hw-kicker" }, "General-purpose heuristics · H1–H4"),
        h("h2", {}, "Heuristics only pick σ: a bad guess costs time, not truth"),
        rule,
        h("div", { class: "hz-pane", "aria-hidden": "true", style: "left:110px;top:302px;width:1700px;height:588px" }),
        h("div", { class: "hw-tabs" }, ...tabs),
        h("div", { class: "hw-stage" }, ...panels),
        strip, take,
        h("p", { class: "hw-src" }, "Taxonomy of Z3Prover/z3@geoff 1cab5fb, paired rechecks, TPTP v10 THF, 5 s · examples: HOZ3_PROGRESS.md · goals paraphrased, ✗ rows example misses"),
        cue);

      const ctl = stepper(5, {
        stillClass: "still",
        describe: [
          "H1: Σ₁ enumerates closed λs. On SEV084^5 (∃R. refl R ∧ trans R ∧ ¬R (λx.⊤) (λx.⊥)) the constant λP Q. ⊤ leaves the body ⊥, λP Q. P = Q normalizes it to ⊤ and closes; Z3 timeout → 0.016 s (Vampire 0.046 s), commit cbbe0e3 +8. The H1 bars (24 commits, 64 gains) stay lit.",
          "H2: Σ₂ reads λȳ.t off a hypothesis when the goal body β-matches it (≤ 64 hypotheses, operation budget). On SYO309^5, λx. x is ill-sorted; λx. ∃u. R x (Q u) makes the goal β-equal to the hypothesis; Z3 timeout → 0.023 s, commit 619c101 +8. H2: 10 commits, 19 gains.",
          "H3: Σ₃ is the ground terms of the Skolemized negated goal. On SEU715^2, MBQI's model values only make new Skolems; instantiating extensionality at X_sk, Y_sk closes; timeout → ≈0.02 s, commit e7f5beb +4. H3: 9 commits, 14 gains.",
          "H4: forward trigger {P x y} for the chain rule ∀x y. P x y ⇒ P (f x) y. On SYO383^5 the backward trigger {P (f x) y} never fires; the forward one derives P (f a) a and closes; timeout → 0.026 s, commit c7baa0d +3. H4: 3 commits, 6 gains.",
          "Peak: the cost ledger. Each heuristic regression was a lost or slower solve (H1 cbbe0e3 first sweep, H3 2af78a0 4 losses refined in da86de2, H4 first try 13 losses, rejected); the one wrong verdict on record, SEU927^5, predates the branch, came from trusting an MBQI model (fixed by A5 82db3c3) and was later proved by an H4 trigger. Next: σ read off a recognised shape.",
        ],
        onStep: (step, total, meta) => {
          el.classList.toggle("instant", !!(meta && (meta.instant || meta.direction < 0)) || D.reducedMotion());
          for (let k = 0; k <= total; k++) el.classList.toggle(`s${k}`, k === step);
          panels.forEach((p, i) => p.classList.toggle("on", i === step));
          tabs.forEach((t, i) => {
            t.classList.toggle("on", step === i + 1 || step === total);
            t.classList.toggle("seen", step > i + 1);
          });
          groups.forEach((g, i) => g.classList.toggle("dim", step >= 1 && step <= 4 && step !== i + 1));
          exMarks.forEach((m, i) => m.classList.toggle("on", step === i + 1));
          exLabels.forEach((m, i) => m.classList.toggle("on", step === i + 1));
          take.classList.toggle("hid", step < total);
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "taxonomy",
        notes: "What: The 46 heuristic commits (103 paired gains, 23 of them at ≤ 1 gain) are four candidate generators for one rule, ∀x̄.φ ⊢ φ[σ]: enumerated closed λs, λs read off hypotheses, Skolemized-goal terms and forward triggers.\nWhy: An instance is a consequence, so a heuristic only changes which σ Z3 tries. Wrong guesses showed up as lost or slower solves (cbbe0e3, 2af78a0, the rejected trigger try), never wrong verdicts; the one wrong verdict on record predates the branch and came from an MBQI model shortcut (A5 fix).\nWhen: Five presses: H1 on SEV084^5, H2 on SYO309^5, H3 on SEU715^2, H4 on SYO383^5, then the cost ledger; hand over to σ read off a recognised formula shape.",
        el,
        ...ctl,
      };
    },
  });
})();
