// Rule deck + rewrite machine: five algorithmic families (A1–A5) are face-down cards in slots sorted by paired gains.
// Each press deals one card face-up as an inference rule and feeds its TPTP example into the machine, which rewrites
// the term tree (nodes slide, the redex fades, the contractum appears). A2 (uncurrying) is shown in two presses; A3 is the peak, fired last.
// All bars share one scale (K px per paired gain); tally rows draw each commit inside its family total.
// Rules and family gains: .cracktro-work/research/taxonomy.md (families A1–A5, five most impactful changes).
// Examples and timings: Z3Prover/z3@geoff 1cab5fbd HOZ3_PROGRESS.md, Investigations PUZ094^5, SYO535^1, SYO527^1, SEU927^5.
(() => {
  // One scale for every bar on the slide (card family totals and tally commits): px per paired gain.
  const K = 3.2;
  // Paired gains by category (taxonomy.md): the part-of-whole bar at release.
  const SHARE = [["alg", 211, "algorithmic"], ["heur", 103, "heuristic"], ["match", 66, "special"]];
  const FAMG = { A1: 18, A2: 49, A3: 39, A4: 69, A5: 36, H1: 64 };
  // [id, family, paired gains, example, collapsed one-liner, premise, conclusion, side condition]
  const CARDS = [
    ["A4", "λ-lifting & λ-definitions", 69, "SYO535^1",
      "λx̄. ∃ȳ. B  ⟶  f ū  + triggered def",
      "φ[ λx̄. ∃ȳ. B ]", "φ[ f ū ]      ∀ū x̄. f ū x̄ ⇔ ∃ȳ. B",
      "ū = free variables of the λ; the ∃ uses x̄; f fresh, triggered on f ū x̄"],
    ["A2", "Uncurry first-order problems", 49, "PUZ094^5",
      "c @ a₁ @ … @ aₙ ⟶ f_c(a₁, …, aₙ)",
      "φ[ c @ a₁ @ … @ aₙ ]", "φ[ f_c(a₁, …, aₙ) ]",
      "c only ever fully applied, whole problem first-order; model c ↦ λx̄. f_c(x̄)"],
    ["A3", "Un-Skolemize function variables", 39, "SYO527^1",
      "∃F. ∀x̄. B[x̄, F x̄] ⟶ ∀x̄. ∃y. B[x̄, y]",
      "∃F. ∀x̄. B[x̄, F x̄]", "∀x̄. ∃y. B[x̄, y]",
      "F applied only to exactly x̄; sound under choice (tptp.choice, TPTP's default)"],
    ["A5", "Quantifier engine & soundness", 36, "SEU927^5",
      "λ ∈ args(g): sat ⟶ unknown   ·   loop guard",
      "MBQI: M ⊨ Γ      λ ∈ args(g)", "unknown   (not sat)",
      "g uninterpreted or a select index · same family: loop guard, clause splitting"],
    ["A1", "Bounded overlap & HO unification", 18, "",
      "l = r,  C[s]  ⟶  C[r]σ,  σ = mgu(l, s)",
      "∀x̄. l = r      ∀ȳ. C[s]", "∀z̄. C[r]σ",
      "σ = mgu(l, s), s ∉ Var, size-bounded; + projection, imitation"],
  ];

  // Term trees: [key, label, before [x,y] | null, after [x,y] | null]; edges by key, before and after.
  const SCENES = {
    A2: {
      prob: "PUZ094^5", what: "steamroller",
      nodes: [["s1", "select", [390, 45], null], ["s2", "select", [250, 145], null], ["eats", "eats", [160, 245], null],
        ["A", "A", [340, 245], [300, 175]], ["P", "P", [530, 145], [480, 175]], ["f", "f_eats", null, [390, 65]]],
      eb: [["s1", "s2"], ["s1", "P"], ["s2", "eats"], ["s2", "A"]], ea: [["f", "A"], ["f", "P"]],
      hl: { keys: ["s2", "eats", "A"], text: "E-matching pattern: a partial application" },
      before: "eats @ A @ P   ↦   select(select(eats, A), P)",
      after: "f_eats(A, P)        model: eats ↦ λx y. f_eats(x, y)",
      was: "Timeout", now: "Theorem 0.036 s", vamp: "Vampire 0.021 s",
      gain: "+29 paired · 24 of them GRA problems Vampire misses",
    },
    A4: {
      prob: "SYO535^1", what: "nested choice operators",
      nodes: [["eps", "eps", [390, 30], [170, 60]], ["lam", "λX", [390, 115], null], ["ex", "∃Y", [390, 200], [540, 200]],
        ["rxy", "R X Y", [390, 285], [540, 285]], ["fR", "f R", null, [170, 170]], ["def", "∀R X. f R X ⇔", null, [540, 110]]],
      eb: [["eps", "lam"], ["lam", "ex"], ["ex", "rxy"]], ea: [["eps", "fR"], ["def", "ex"], ["ex", "rxy"]],
      hl: { keys: ["lam", "ex", "rxy"], text: "λ with an ∃-body: an atom inside the SMT core" },
      before: "epsa R := eps (λX. ∃Y. R X Y)",
      after: "eps (f R)    + triggered definition of f",
      was: "Timeout", now: "Theorem 0.023 s", vamp: "Vampire 0.148 s",
      gain: "+28 paired · 8 of them problems Vampire misses",
    },
    A3: {
      prob: "SYO527^1", what: "Skolem choice", peak: [610, 115, "≡ axiom ✓"],
      nodes: [["exF", "∃F", [390, 30], null], ["all", "∀x", [390, 115], [390, 30]], ["exy", "∃y", null, [390, 115]],
        ["r", "r", [390, 200], [390, 200]], ["x", "x", [300, 285], [300, 285]], ["Fx", "F x", [480, 285], null], ["y", "y", null, [480, 285]]],
      eb: [["exF", "all"], ["all", "r"], ["r", "x"], ["r", "Fx"]], ea: [["all", "exy"], ["exy", "r"], ["r", "x"], ["r", "y"]],
      hl: { keys: ["exF", "Fx"], text: "F only applied to exactly x" },
      before: "axiom ∀x. ∃y. r x y    goal ∃F. ∀x. r x (F x)",
      after: "goal ∀x. ∃y. r x y  = the axiom: closed",
      was: "Timeout", now: "Theorem ≈0.03 s", vamp: "Vampire 0.01 s",
      gain: "+26 paired · switched off by tptp.choice=false",
    },
    A5: {
      prob: "SEU927^5", what: "P(id) and closure ⇒ P(f ∘ f)",
      nodes: [["P", "P", [210, 60], [210, 60]], ["lam", "λu. u", [210, 170], [210, 170]], ["m", "M: λu. u ↦ const", [210, 285], null],
        ["sat", "sat ⇒ CounterSatisfiable", [560, 115], null], ["unk", "unknown", null, [560, 115]], ["thm", "later: Theorem", null, [560, 230]]],
      eb: [["P", "lam"], ["lam", "m"]], ea: [["P", "lam"], ["unk", "thm"]],
      hl: { keys: ["lam", "m"], text: "λ as an argument: the array model fixes it only where selected" },
      before: "P(λu. u) ∧ ∀j. P j ⇒ P(f ∘ j)   ⊢   P(f ∘ f)",
      after: "λ is an argument: do not trust the MBQI model",
      was: "CounterSatisfiable ✗", now: "unknown", vamp: "Vampire 0.016 s",
      gain: "−1 solve (SYO328^5) for a false answer gone · family +36",
    },
  };
  // Top five commits by paired gains (taxonomy.md "Five most impactful changes").
  const TOP = [["Uncurrying", "A2", 29, 0], ["λ-lifting ∃-bodies", "A4", 28, 0], ["Un-Skolemize choice", "A3", 26, 0],
    ["Polymorphic λ-defs", "A4", 26, 0], ["Pattern loop guard", "A5", 23, 2], ["heuristic: λ witnesses", "H1", 11, 0, "base"]];

  const css = `
    .ar { position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.35 var(--sans); }
    .ar-kicker { position: absolute; left: 140px; top: 84px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .ar h2 { position: absolute; left: 140px; top: 124px; width: 1640px; margin: 0; font: 700 60px/1.1 var(--display); }

    .ar-deck { position: absolute; left: 140px; top: 236px; width: 800px; display: flex; flex-direction: column; gap: 12px; }
    .ar-legend { position: absolute; left: 130px; top: 202px; margin: 0; padding: 4px 10px; border-radius: 6px; background: var(--surface); font: 500 19px/1 var(--mono); color: var(--both); }
    .ar-card { position: relative; border: 2px dashed color-mix(in srgb, var(--both) 35%, var(--surface)); border-left-width: 8px; border-radius: 12px; padding: 10px 18px 10px 16px; background: var(--surface); }
    .ar-head { display: grid; grid-template-columns: 52px 1fr 290px; align-items: center; column-gap: 10px; }
    .ar-id { font: 800 26px/1 var(--mono); color: var(--both); }
    .ar-name { font: 700 23px/1.2 var(--sans); color: var(--both); white-space: nowrap; }
    .ar-g { display: flex; align-items: center; gap: 10px; font: 700 22px/1 var(--mono); color: var(--cat-alg); visibility: hidden; }
    .ar-g i { display: block; height: 18px; border-radius: 4px; background: var(--cat-alg); transition: opacity 0.5s; }
    .ar-row.base { color: var(--both); }
    .ar-row.base .fam, .ar-row.base .bar { color: var(--cat-heur, var(--both)); }
    .ar-row.base .bar i { background: var(--cat-heur, var(--both)); }
    .ar-one, .ar-full { display: none; }
    .ar-one { margin: 6px 0 0 62px; font: 500 20px/1.3 var(--mono); white-space: nowrap; color: var(--chalk); opacity: 0.85; }
    .ar-card.up { border-style: solid; border-color: color-mix(in srgb, var(--cat-alg) 45%, var(--surface)); border-left-color: var(--cat-alg); }
    .ar-card.up .ar-id, .ar-card.up .ar-name { color: var(--chalk); }
    .ar-card.up .ar-g { visibility: visible; }
    .ar-card.up:not(.open) .ar-one { display: block; }
    .ar-card.open { background: color-mix(in srgb, var(--cat-alg) 12%, var(--surface)); border-color: var(--cat-alg); }
    .ar-card.open .ar-id { color: var(--cat-alg); }
    .ar-card.open .ar-full { display: block; }
    .ar-card.deal { animation: ar-deal 0.55s cubic-bezier(.2,.9,.3,1.1) both; }
    .ar-frac { margin: 12px 0 6px 62px; display: inline-grid; justify-items: center; font: 500 25px/1.35 var(--mono); white-space: pre; }
    .ar-frac hr { width: 100%; margin: 6px 0; border: 0; border-top: 3px solid var(--chalk); }
    .ar-side { margin: 4px 0 0 62px; font: 400 19px/1.35 var(--sans); color: var(--both); }
    .ar-ex { margin: 4px 0 0 62px; font: 600 19px/1.2 var(--mono); color: var(--ui-accent); }

    .ar-mach { position: absolute; left: 990px; top: 206px; width: 790px; height: 660px; border: 2px solid color-mix(in srgb, var(--both) 35%, transparent); border-radius: 16px; background: var(--surface); }
    .ar-mt { position: absolute; left: 22px; top: 14px; right: 22px; margin: 0; display: flex; gap: 14px; white-space: nowrap; font: 600 19px/1.2 var(--mono); color: var(--both); letter-spacing: 0.01em; }
    .ar-mt b { color: var(--chalk); }
    .ar-mt .fire { margin-left: auto; color: var(--ui-accent); }
    .ar-sc { display: none; position: absolute; inset: 52px 0 0 0; }
    .ar-sc.cur { display: block; }
    .ar-tree { position: absolute; left: 5px; top: 16px; width: 780px; height: 340px; overflow: visible; }
    .ar-n rect { fill: var(--surface); stroke: var(--both); stroke-width: 2; }
    .ar-n text { fill: var(--chalk); font: 500 24px var(--mono); }
    .ar-n.new rect { stroke: var(--cat-alg); stroke-width: 3; }
    .ar-n.new text { fill: var(--chalk); font-weight: 700; }
    .ar-n { transform: translate(var(--x1), var(--y1)); }
    .ar-n.old, .ar-eo, .ar-hl { opacity: 0; }
    .ar-sc.pre .ar-n { transform: translate(var(--x0), var(--y0)); }
    .ar-sc.pre .ar-n.old, .ar-sc.pre .ar-eo, .ar-sc.pre .ar-hl { opacity: 1; }
    .ar-sc.pre .ar-n.new, .ar-sc.pre .ar-en, .ar-sc.pre .ar-post { opacity: 0; }
    .ar-e { stroke: var(--both); stroke-width: 2.5; }
    .ar-en { stroke: var(--cat-alg); stroke-width: 3; }
    .ar-hl rect { fill: color-mix(in srgb, var(--ui-accent) 10%, var(--surface)); stroke: var(--ui-accent); stroke-width: 3; stroke-dasharray: 9 6; }
    .ar-hl text { fill: var(--ui-accent); font: 600 19px var(--sans); }
    .ar-sc.play .ar-n.both { animation: ar-mv 0.8s 1.1s cubic-bezier(.5,0,.3,1) both; }
    .ar-sc.play .ar-n.old, .ar-sc.play .ar-eo { animation: ar-out 0.45s 1s both; }
    .ar-sc.play .ar-hl { animation: ar-out 0.4s 0.9s both; }
    .ar-sc.play .ar-n.new, .ar-sc.play .ar-en { animation: ar-in 0.5s 1.9s both; }
    .ar-sc.play .ar-post { animation: ar-in 0.5s 2.3s both; }
    .ar-peak text { fill: var(--ui-accent); font: 800 30px var(--display); }
    .ar-peak rect { fill: none; stroke: var(--ui-accent); stroke-width: 4; }
    .ar-sc.play .ar-peak { animation: ar-pop 0.7s 2.6s cubic-bezier(.3,1.6,.5,1) both; transform-box: fill-box; transform-origin: center; }
    .ar-sc.peak .ar-f.a { color: var(--ui-accent); font-weight: 700; }
    .ar-f { position: absolute; left: 24px; right: 24px; margin: 0; font: 500 21px/1.3 var(--mono); white-space: pre; overflow: hidden; text-overflow: ellipsis; }
    .ar-f.b { top: 378px; color: var(--both); }
    .ar-f.a { top: 412px; color: var(--chalk); }
    .ar-f.a::before { content: "⟶ "; color: var(--cat-alg); font-weight: 700; }
    .ar-v { position: absolute; left: 24px; right: 24px; top: 458px; display: flex; gap: 12px; align-items: center; flex-wrap: nowrap; font: 600 20px/1.2 var(--mono); }
    .ar-v span { padding: 6px 12px; border-radius: 8px; border: 2px solid var(--both); color: var(--both); }
    .ar-v .was { text-decoration: line-through 2px; }
    .ar-sc.pre .ar-v .was { text-decoration: none; color: var(--chalk); }
    .ar-v .now { border-color: var(--z3); color: var(--z3); }
    .ar-v .vamp { border-color: var(--vampire); color: var(--vampire); }
    .ar-gain { position: absolute; left: 24px; right: 24px; top: 530px; margin: 0; font: 500 21px/1.3 var(--sans); color: var(--chalk); }
    .ar-gain .ar-evb { margin-left: 10px; vertical-align: middle; }
    .ar .ar-evb { opacity: 0.9; color: var(--chalk); border: 1px solid var(--both); }

    .ar-top { position: absolute; left: 24px; right: 24px; top: 24px; }
    .ar-top h3 { display: flex; align-items: center; gap: 10px; margin: 0 0 30px; font: 600 24px/1.2 var(--sans); color: var(--chalk); }
    .ar-row { display: grid; grid-template-columns: 330px 50px 1fr; align-items: center; column-gap: 12px; margin: 0 0 26px; font: 500 24px/1.2 var(--sans); }
    .ar-row .fam { font: 700 20px/1 var(--mono); color: var(--cat-alg); }
    .ar-row .bar { display: flex; align-items: center; gap: 10px; font: 700 21px/1 var(--mono); color: var(--cat-alg); }
    .ar-row .trk { display: block; height: 28px; border: 2px solid color-mix(in srgb, var(--cat-alg) 55%, transparent); border-radius: 5px; box-sizing: border-box; }
    .ar-row .bar i { display: block; height: 24px; border-radius: 3px; background: var(--cat-alg); }
    .ar-row .bar sub { font: 500 18px/1 var(--mono); color: var(--both); vertical-align: baseline; }
    .ar-row.base .trk { border-color: color-mix(in srgb, var(--cat-heur, var(--both)) 55%, transparent); }
    .ar-row .bar em { display: block; height: 28px; width: 28px; border-radius: 4px; background: repeating-linear-gradient(45deg, var(--both) 0 4px, transparent 4px 8px); }
    .ar-row .bar small { font: 500 19px/1 var(--mono); color: var(--both); }
    .ar-share { margin: 34px 0 0; }
    .ar-share h3 { margin: 0 0 14px; }
    .ar-share .seg { display: flex; height: 52px; gap: 3px; }
    .ar-share .seg span { display: flex; align-items: center; padding: 0 8px; border-radius: 5px; white-space: nowrap; overflow: hidden; font: 700 18px/1 var(--mono); }
    .ar-share .alg { background: var(--cat-alg); color: var(--ui-bg); }
    .ar-share .heur { background: color-mix(in srgb, var(--cat-heur) 30%, transparent); color: var(--chalk); }
    .ar-share .match { background: color-mix(in srgb, var(--cat-match) 30%, transparent); color: var(--chalk); }
    .ar-top .ar-row, .ar-top .ar-share { animation: ar-in 0.45s both; }
    .ar-top .ar-row:nth-of-type(2) { animation-delay: 0.15s; } .ar-top .ar-row:nth-of-type(3) { animation-delay: 0.3s; }
    .ar-top .ar-row:nth-of-type(4) { animation-delay: 0.45s; } .ar-top .ar-row:nth-of-type(5) { animation-delay: 0.6s; }
    .ar-top .ar-share { animation-delay: 1.1s; }

    .ar-take { position: absolute; left: 140px; top: 890px; width: 1640px; margin: 0; font: 500 27px/1.35 var(--sans); transition: opacity 0.5s; }
    .ar-take.hid { opacity: 0; }
    .ar-take b { color: var(--ui-accent); }
    .ar-src { position: absolute; left: 140px; top: 962px; width: 1640px; margin: 0; font: 400 18px/1.3 var(--mono); color: var(--both); opacity: 0.85; }
    .ar-cue { position: absolute; left: 140px; bottom: 30px; margin: 0; font: 500 21px/1.2 var(--mono); color: var(--both); }

    @keyframes ar-mv { from { transform: translate(var(--x0), var(--y0)); } to { transform: translate(var(--x1), var(--y1)); } }
    @keyframes ar-pop { from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: none; } }
    @keyframes ar-out { from { opacity: 1; } to { opacity: 0; } }
    @keyframes ar-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes ar-deal { from { opacity: 0; transform: translateX(-60px) rotate(-4deg); } to { opacity: 1; transform: none; } }
    .ar.instant *, .still .ar *, .ar.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .ar * { transition: none !important; animation: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "algorithmic-rules",
    scope: true,
    css,
    build: ({ h, s, stepper }) => {
      const D = window.CracktroDeck;
      const evA2 = window.CracktroDeck.evidence({
        kind: "markdown", title: "Uncurrying sweep", file: "HOZ3_PROGRESS.md", first: 4090,
        lines: ["**Sweep.** Commit `ffd6513f2` solved **2,355** against 2,323. All 38","changed verdicts were rechecked with both binaries at the same 5-second","limit. The 29 confirmed gains:","","| Problem | Before | After | Vampire (pinned) |","| --- | --- | --- | --- |","| `PUZ031^5` | Timeout | Theorem 0.036 s | Theorem 0.023 s |","| `PUZ094^5` | Timeout | Theorem 0.036 s | Theorem 0.021 s |"],
        mark: [4090,4092,4097],
        note: "All changed verdicts were rechecked with both binaries; 29 gains were confirmed, including PUZ094^5 from timeout to 0.036 s.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L4090-L4097",
      });
      const evA4 = window.CracktroDeck.evidence({
        kind: "markdown", title: "Lambda-lifting sweep", file: "HOZ3_PROGRESS.md", first: 4532,
        lines: ["**Sweep.** Commit `27765efe9` solved **2,398** against 2,372 for the","previous binary. All 36 changed verdicts were rechecked with both","binaries at the same 5-second limit. The 28 confirmed gains:"],
        mark: [4532,4534],
        note: "36 changed verdicts rechecked with both binaries; 28 gains confirmed.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L4532-L4534",
      });
      const evA3 = window.CracktroDeck.evidence({
        kind: "markdown", title: "Un-Skolemization rule", file: "HOZ3_PROGRESS.md", first: 1234,
        lines: ["**Change.** Z3 rewrites `exists F. forall xs. B(xs, F(xs))` to","`forall xs. exists y. B(xs, y)` when `F` occurs only fully applied to","exactly the point variables `xs` (each once, in any order). The","universal dual is handled the same way. This is the converse of","Skolemization and is valid only under the axiom of choice. TPTP's"],
        mark: [1234,1235,1238],
        note: "The rule, its side condition, and why it needs the axiom of choice.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L1234-L1238",
      });
      const evA5 = window.CracktroDeck.evidence({
        kind: "markdown", title: "Soundness fix", file: "HOZ3_PROGRESS.md", first: 3108,
        lines: ["**Change** (`smt_context.cpp`, `smt_internalizer.cpp`). A new","`context::has_lambda_argument()` detects relevant λ-enodes whose class is","used as a `select` index or as a non-β argument of a non-array, non-basic","function.","- When MBQI reports `SAT`, or the problem is quantifier-free, and such a","  λ exists, the sat claim is replaced by `unknown` (reason","  `incomplete lambdas`)."],
        mark: [3109,3112,3113],
        note: "When a λ is used as an argument, an MBQI sat claim becomes unknown.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L3108-L3114",
      });
      const evTop = window.CracktroDeck.evidence({
        kind: "markdown", title: "Progress table: the two largest jumps", file: "HOZ3_PROGRESS.md", first: 89,
        lines: ["| Singleton witnesses | 2323 | 2390 | 249 | 4495 |","| First-order uncurrying | 2355 | 2390 | 244 | 4495 |","| Narrowing witnesses | 2350 | 2390 | 246 | 4495 |","| Skolem set-witness trigger fallback | 2356 | 2390 | 244 | 4495 |","| Injective inverses | 2355 | 2390 | 241 | 4495 |","| Unification witnesses | 2372 | 2390 | 233 | 4495 |","| Lambda lifting | 2398 | 2390 | 220 | 4495 |"],
        mark: [90,95],
        note: "Columns: Z3 solved, Vampire solved, Vampire-only, total. Uncurrying jumps 2323 to 2355; lambda lifting 2372 to 2398, the first measured run above Vampire's 2390. Paired gains per commit (+29, +28, …) are from both binaries rechecked on each changed verdict.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L89-L95",
      });
      const EV = { A2: evA2, A4: evA4, A3: evA3, A5: evA5 };
      const cards = {};
      const deck = h("div", { class: "ar-deck", role: "list", "aria-label": "Five algorithmic rule families, sorted by paired gains" },
        ...CARDS.map(([id, name, g, ex, one, pre, con, side]) => {
          const c = h("div", { class: "ar-card", role: "listitem" },
            h("div", { class: "ar-head" }, h("span", { class: "ar-id" }, id), h("span", { class: "ar-name" }, name),
              h("span", { class: "ar-g" }, h("i", { style: `width:${Math.round(g * K)}px` }), `+${g}`)),
            h("p", { class: "ar-one" }, one),
            h("div", { class: "ar-full" },
              h("div", { class: "ar-frac", role: "img", "aria-label": `${pre} over a bar, concluding ${con}` }, h("span", {}, pre), h("hr"), h("span", {}, con)),
              h("p", { class: "ar-side" }, side),
              ...(ex ? [h("p", { class: "ar-ex" }, `e.g. ${ex}`)] : [])));
          cards[id] = c;
          return c;
        }));

      const W = t => Math.max(52, Math.round([...t].length * 14.6 + 28));
      const scene = (key) => {
        const sc = SCENES[key];
        const pos = {};
        sc.nodes.forEach(([k, t, b, a]) => { pos[k] = { t, b, a }; });
        const line = (e, cls, side) => {
          const p = pos[e[0]][side], q = pos[e[1]][side];
          return s("line", { class: `ar-e ${cls}`, x1: p[0], y1: p[1] + 23, x2: q[0], y2: q[1] - 23 });
        };
        const nodes = sc.nodes.map(([k, t, b, a]) => {
          const cls = b && a ? "both" : b ? "old" : "new";
          const p0 = b || a, p1 = a || b, w = W(t);
          return s("g", { class: `ar-n ${cls}`, style: `--x0:${p0[0]}px;--y0:${p0[1]}px;--x1:${p1[0]}px;--y1:${p1[1]}px` },
            s("rect", { x: -w / 2, y: -23, width: w, height: 46, rx: 10 }),
            s("text", { x: 0, y: 8, "text-anchor": "middle" }, t));
        });
        const hk = sc.hl.keys.map(k => pos[k]);
        const x0 = Math.min(...hk.map(p => p.b[0] - W(p.t) / 2)) - 14, x1 = Math.max(...hk.map(p => p.b[0] + W(p.t) / 2)) + 14;
        const y0 = Math.min(...hk.map(p => p.b[1])) - 37, y1 = Math.max(...hk.map(p => p.b[1])) + 37;
        const lx = Math.min(Math.max(x0, 12), 770 - [...sc.hl.text].length * 10);
        const hl = s("g", { class: "ar-hl" }, s("rect", { x: x0, y: y0, width: x1 - x0, height: y1 - y0, rx: 14 }),
          s("text", { x: lx, y: y1 + 24 }, sc.hl.text));
        const tree = s("svg", { class: "ar-tree", viewBox: "0 0 780 340", role: "img",
          "aria-label": `${sc.prob}: ${sc.before} rewrites to ${sc.after}` },
          hl, ...sc.eb.map(e => line(e, "ar-eo", "b")), ...sc.ea.map(e => line(e, "ar-en", "a")), ...nodes,
          ...(sc.peak ? [s("g", { class: "ar-peak ar-post" }, s("rect", { x: sc.peak[0] - 95, y: sc.peak[1] - 30, width: 190, height: 56, rx: 12 }),
            s("text", { x: sc.peak[0], y: sc.peak[1] + 10, "text-anchor": "middle" }, sc.peak[2]))] : []));
        const ev = EV[key];
        ev.classList.add("ar-evb");
        return h("div", { class: `ar-sc${sc.peak ? " peak" : ""}` }, tree,
          h("p", { class: "ar-f b" }, sc.before),
          h("p", { class: "ar-f a ar-post" }, sc.after),
          h("div", { class: "ar-v" }, h("span", { class: "was" }, `Z3 ${sc.was}`),
            h("span", { class: "now ar-post" }, `⟶ ${sc.now}`), h("span", { class: "vamp" }, sc.vamp)),
          h("p", { class: "ar-gain ar-post" }, sc.gain, ev));
      };
      const scA2 = scene("A2"), scA4 = scene("A4"), scA3 = scene("A3"), scA5 = scene("A5");
      const topRows = TOP.map(([name, fam, g, l, base]) => h("div", { class: `ar-row${base ? " base" : ""}` }, h("span", {}, name), h("span", { class: "fam" }, fam),
        h("span", { class: "bar" }, h("span", { class: "trk", style: `width:${Math.round(FAMG[fam] * K)}px` }, h("i", { style: `width:${Math.round(g * K) - 4}px` })), `+${g}`, ...(l ? [h("em", { title: `${l} paired losses` }), h("small", {}, `−${l}`)] : []))));
      const scTop = h("div", { class: "ar-sc" }, h("div", { class: "ar-top" },
        h("h3", {}, "Top commits within family totals", evTop), ...topRows,
        h("div", { class: "ar-share" }, h("h3", {}, "380 paired gains"),
          h("div", { class: "seg", role: "img", "aria-label": "Of 380 paired gains: algorithmic 211, heuristic 103, special-purpose 66" },
            ...SHARE.map(([c, n, t]) => h("span", { class: c, style: `flex:${n} 1 0` }, `${n} ${t}`))))));
      const scenes = [scA2, scA2, scA4, scA5, scA3, scTop];
      const PROB = [["PUZ094^5", "the steamroller", "input"], ["PUZ094^5", "the steamroller", "fire A2"], ["SYO535^1", "nested choice", "fire A4"],
        ["SEU927^5", "theorem called false", "fire A5"], ["SYO527^1", "Skolem choice", "fire A3"], ["tally", "top five", "all A"]];
      const mt = h("p", { class: "ar-mt" });
      const mach = h("div", { class: "ar-mach", role: "group", "aria-label": "Rewrite machine applying the current rule to its TPTP example" },
        mt, scA2, scA4, scA3, scA5, scTop);

      const take = h("p", { class: "ar-take" },
        "Sound rules, ", h("b", {}, "not guesses"), ". And the 46 heuristics?");
      const cue = h("p", { class: "ar-cue" }, "");
      const CUES = ["Press → fire A2 on the steamroller", "Press → deal A4: lift a λ", "Press → deal A5: a soundness rule", "Press → deal A3: un-Skolemize", "Press → deal A1 and tally the top five", "Next → heuristic witnesses"];
      const el = h("section", { class: "slide ar s0" },
        h("p", { class: "ar-kicker" }, "Algorithmic rules"),
        h("h2", {}, "Five sound rule families carry 211 of 380 gains"),
        h("p", { class: "ar-legend" }, "one scale: paired gains"),
        deck, mach, take,
        h("p", { class: "ar-src" }, "Paired: both binaries rechecked, 4,495 THF, 5 s · Vampire 5.1.2 · trees hand-drawn · z3@geoff 1cab5fb"),
        cue);

      // Per step: dealt cards, the open card, scene index.
      const DEALT = [["A2"], ["A2"], ["A2", "A4"], ["A2", "A4", "A5"], ["A2", "A4", "A5", "A3"], ["A2", "A4", "A3", "A5", "A1"]];
      const OPEN = ["A2", "A2", "A4", "A5", "A3", null];
      const ctl = stepper(5, {
        stillClass: "still",
        describe: [
          "Rule A2 fires on PUZ094^5: the curried tree select(select(eats, A), P) collapses into f_eats(A, P); Z3 goes from timeout to Theorem in 0.036 s (Vampire 0.021 s), +29 paired gains.",
          "A4 is dealt: in SYO535^1 the λ with an ∃-body slides out into a triggered definition of a fresh f, leaving eps (f R); timeout to 0.023 s, +28 paired.",
          "A5 is dealt: on SEU927^5 the MBQI model gave λu. u a constant-array value and Z3 answered CounterSatisfiable on a theorem; with a λ as an argument, sat now becomes unknown.",
          "Peak: A3 is dealt: in SYO527^1 the conjecture ∃F. ∀x. r x (F x) becomes ∀x. ∃y. r x y, which is the axiom itself; timeout to about 0.03 s, +26 paired, valid under choice.",
          "Release: A1 is dealt and the machine tallies the top five commits: uncurrying +29, λ-lifting +28, un-Skolemization +26, polymorphic λ-definitions +26, loop guard +23/−2; all algorithmic, each drawn inside its family total on the same scale as the cards; the best heuristic commit, λ witnesses, adds +11.",
        ],
        onStep: (step, total, meta) => {
          const instant = !!(meta && (meta.instant || meta.direction < 0)) || D.reducedMotion();
          el.classList.toggle("instant", instant);
          for (let k = 0; k <= total; k++) el.classList.toggle(`s${k}`, k === step);
          CARDS.forEach(([id]) => {
            const c = cards[id], up = DEALT[step].includes(id);
            c.classList.toggle("deal", up && !instant && !DEALT[Math.max(0, step - 1)].includes(id) && step > 0);
            c.classList.toggle("up", up);
            c.classList.toggle("open", OPEN[step] === id);
          });
          const cur = scenes[step];
          [scA2, scA4, scA3, scA5, scTop].forEach(sc => { sc.classList.toggle("cur", sc === cur); sc.classList.remove("pre", "play"); });
          if (step === 0) cur.classList.add("pre");
          else if (step < total) cur.classList.add("play");
          const [p, w, f] = PROB[step];
          mt.replaceChildren("rewrite machine · ", h("b", {}, p), ` · ${w}`, h("span", { class: "fire" }, f));
          take.classList.toggle("hid", step < total);
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "taxonomy",
        notes: "What: Five algorithmic rule families, dealt as inference rules four fired on real TPTP problems: uncurrying (PUZ094^5), λ-lifting (SYO535^1), a soundness rule (SEU927^5) and, as the peak, un-Skolemization (SYO527^1); bounded overlap is dealt with the tally.\nWhy: 32 algorithmic commits carry 211 of 380 paired gains and all five largest changes, because each rule is a sound rewrite that removes encoding overhead or a false answer instead of guessing one instance.\nWhen: Five presses, one rule each, ending on the top-five tally, each commit drawn inside its family bar on one shared scale; then ask what the 46 smaller heuristic commits added.",
        el,
        ...ctl,
      };
    },
  });
})();
