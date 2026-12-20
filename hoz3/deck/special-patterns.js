// Lock & key: each special-purpose family (S1–S5) is a pattern rewrite φ ≅ P[x̄] ⟹ ψ (if side(x̄)).
// Each press slides one real TPTP formula (the key) under its schema P (the lock); the holes x̄ light up
// with their bindings, the side condition is checked and ψ appears. The right matrix counts every paired
// gain of that family as one dot in its TPTP domain column. Peak: 55 of 66 dots sit in SYO·SEV·SEU·NUM,
// ITP/DAT exports got 4; a Vampire-only row per domain (ITP 91) is the baseline.
// Rules: .cracktro-work/research/taxonomy.md (families S1–S5). Gained problems per commit: paired rechecks in
// .cracktro-work/raw/HOZ3_PROGRESS.md Investigations (Z3Prover/z3@geoff 1cab5fbd), summed per family they
// match taxonomy.json pairedGains (22/14/11/13/6 = 66). Vampire-only ITP 91: .cracktro-work/research/compare.json.
(() => {
  const COLS = [["SYO", 0], ["SEV", 0], ["SEU", 0], ["NUM", 0], ["PUZ", 1], ["SET", 1], ["QUA", 1], ["GRA", 1], ["DAT", 2], ["ITP", 2]];
  // Paired-recheck gains of every commit in the family (TPTP problem names).
  const GAINS = {
    S1: ["SEV121^5", "SYO226^5", "SYO356^5", "SYO361^5", "SYO005^1", "SYO035^1", "SYO236^5", "SYO277^5", "SYO364^5",
      "SYO227^5", "SYO302^5", "DAT288^1", "DAT290^1", "ITP061^1", "NUM636^2", "NUM637^2", "SEV273^5", "NUM817^5",
      "NUM814^5", "NUM816^5", "SEV171^5", "SEV005^5"],
    S2: ["NUM636^3", "NUM827^5", "NUM636^1", "NUM637^1", "PUZ108^5", "PUZ115^5", "SEU872^5", "SEU929^5", "SEU948^5",
      "SEU960^5", "SEU968^5", "SEV132^5", "SEV291^5", "SEV295^5"],
    S3: ["SYO334^5", "SEV429^1", "SEV431^1", "SEU953^5", "GRA148^1", "SET557^1", "SYO208^5", "SYO209^5", "SYO213^5",
      "SYO219^5", "SET741^4"],
    S4: ["SYO218^5", "SEV236^5", "SEU906^5", "SEU844^5", "SYO222^5", "SYO317^5", "SEV603^1", "DAT326^1", "SEV256^5",
      "SEV257^5", "QUA005^1", "QUA006^1", "SYO873^1"],
    S5: ["SEV162^5", "SEV164^5", "SYO300^5", "SEV166^5", "SEU995^5", "SEU918^5"],
  };
  const PIN = "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1";
  // Cells use ⟨…⟩ for a hole of P and for the sub-term of the formula that fills it.
  const FAM = [
    { id: "S1", name: "Leibniz equality", commits: 9,
      P: ["∀P.", "P ⟨s⟩", "⇒", "P ⟨t⟩"], K: ["∀P.", "P ⟨F⟩", "⇒", "P ⟨G⟩"],
      bind: "s := F   t := G", side: "P ∉ FV(s, t)", psiP: "s = t", psiK: "F = G", mode: "replace",
      sound: "equivalence: substitutivity one way, P := λz. z = s the other",
      prob: "SYO005^1", z3: "0.017 s", vamp: "0.013 s", sha: "990f1d5", g: 4,
      ev: { title: "SYO005^1: reduce Leibniz equality", first: 610, mark: [610, 611],
        lines: ["**Change.** Z3 rewrites `forall P. P(s) => P(t)` to `s = t` when neither", "argument depends on `P`. Equality implies the original formula by", "substitutivity; the predicate `z |-> (z = s)` proves the reverse. The", "rewriter shifts references to enclosing variables when removing `P`.", "", "**Focused comparison.** Z3 went from `Timeout` to `Theorem` in **0.017 s**."],
        note: "The Leibniz shape is replaced by plain equality, an equivalence, and the timeout becomes a 0.017 s proof." } },
    { id: "S2", name: "induction with the goal", commits: 5,
      P: ["∀V.", "V ⟨0⟩", "∧ ∀y. V y ⇒", "V (⟨s⟩ y)", "⇒ ∀x. V x", "‖ ⟨F[c]⟩"],
      K: ["∀S.", "⟨n₁⟩ ∈ S", "∧ ∀y. y ∈ S ⇒", "⟨suc⟩ y ∈ S", "⇒ ∀y. y ∈ S", "‖ ⟨suc x = x⟩"],
      bind: "0 := n₁   s := suc   c := x   F[c] := suc c = c", side: "c a goal constant; V : T → o or a comprehension sort",
      psiP: "+ instance  V := λy. ¬F[y]", psiK: "+ S := setof (λy. suc y ≠ y)", mode: "instance",
      sound: "adds an instance of a ∀ that stays; the fact comes from the negated goal",
      prob: "NUM636^1", z3: "0.026 s", vamp: "0.168 s", sha: "80dcf2e", g: 2,
      ev: { title: "NUM636^1: induction with the abstracted goal", first: 4662, mark: [4664],
        lines: ["| Problem | Before | After | Vampire (pinned) |", "| --- | --- | --- | --- |", "| `NUM636^1` | Timeout | Theorem 0.026 s | Theorem 0.168 s |", "| `NUM637^1` | Timeout | Theorem 0.027 s | Theorem 0.160 s |"],
        note: "Landau's satz2 (suc x ≠ x) closes once induction is instantiated with the goal's own property." } },
    { id: "S3", name: "Cantor diagonal", commits: 6,
      P: ["Q F.", "∃X.", "⟨t X⟩", "= F"], K: ["∀F.", "∃X.", "⟨G X⟩", "= F"],
      bind: "t X := G X   (under ¬∃G)   B = o, so d := ¬", side: "t mentions X, not F; B = o or ∀M. f M ≠ M",
      psiP: "+ instance  F := λx. d(t x x)", psiK: "+ F := λx. ¬(G x x)", mode: "instance",
      sound: "adds an instance; the ∀F stays (an ∃F gains a disjunct)",
      prob: "SET557^1", z3: "0.028 s", vamp: "0.700 s", sha: "b978cd9", g: 5,
      ev: { title: "Cycle: Cantor diagonal witnesses", first: 4733, mark: [4735],
        lines: ["| Problem | Before | After | Vampire (pinned) |", "| --- | --- | --- | --- |", "| `SET557^1` | Timeout | Theorem 0.028 s | Theorem 0.700 s |", "| `SYO208^5` | Timeout | Theorem 0.024 s | Theorem 0.822 s |", "| `SYO209^5` | Timeout | Theorem 0.029 s | Theorem 1.210 s |", "| `SYO213^5` | Timeout | Theorem 0.026 s | Theorem 1.145 s |", "| `SYO219^5` | Timeout | Theorem 0.025 s | Theorem 0.141 s |"],
        note: "One diagonal pattern solved five Cantor variants, all of which Vampire already proved." } },
    { id: "S4", name: "set idioms", commits: 9,
      P: ["∃P.", "P ⟨t⟩", "∧ ∀x. P x ⇒", "⟨B⟩ x"], K: ["∃P.", "P ⟨z⟩", "∧ ∀x. P x ⇒", "⟨S⟩ x"],
      bind: "t := z   B := S", side: "t, B free of P", psiP: "B t", psiK: "S z", mode: "replace",
      sound: "equivalence: P := B one way, the subset bound at t the other",
      prob: "SEV236^5", z3: "0.019 s", vamp: "0.167 s", sha: "329ba64", g: 1,
      ev: { title: "SEV236^5: eliminate subset witnesses", first: 1109, mark: [1109, 1110],
        lines: ["**Change.** Z3 rewrites `exists P. P(t) and forall x. (P(x) => B(x))`", "to `B(t)` when neither `t` nor `B` depends on `P`. It abstracts `B`", "over the point binder, applies the resulting lambda, and removes the", "existential binder without capturing other variables.", "", "**Focused comparison.** Z3 now proves `SEV236^5.p` in **0.019 s**."],
        note: "\"z lies in some subset of S\" is rewritten to z ∈ S; the rule gained exactly this one problem." } },
    { id: "S5", name: "Church pairs", commits: 5,
      P: ["∀F.", "F ⟨s₁ … sₙ⟩", "=", "F ⟨t₁ … tₙ⟩"], K: ["∀g.", "g ⟨x y⟩", "=", "g ⟨u v⟩"],
      bind: "s̄ := x y   t̄ := u v   (from λg. g x y = λg. g u v)", side: "argument sorts = result sort, so projections exist",
      psiP: "⋀ᵢ sᵢ = tᵢ", psiK: "x = u ∧ y = v", mode: "replace",
      sound: "equivalence: projections λa b. a and λa b. b, congruence back",
      prob: "SEV166^5", z3: "0.017 s", vamp: "0.420 s", sha: "c417251", g: 1,
      ev: { title: "Cycle: Church-pair congruence", first: 5568, mark: [5570],
        lines: ["| Problem | Before | After | Vampire (pinned) |", "| --- | --- | --- | --- |", "| `SEV166^5` | Timeout | Theorem 0.017 s | Theorem 0.420 s |"],
        note: "The Church-pair shape gained one problem, which Vampire already proved in 0.42 s." } },
  ];

  const css = `
    .sp { position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.35 var(--sans); }
    .sp-kicker { position: absolute; left: 140px; top: 84px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .sp h2 { position: absolute; left: 140px; top: 124px; width: 1640px; margin: 0; font: 700 56px/1.1 var(--display); }
    .sp-rule { position: absolute; left: 140px; top: 214px; width: 1640px; box-sizing: border-box; display: flex; align-items: baseline; gap: 28px;
      padding: 12px 22px; border-radius: 12px; border: 2px solid color-mix(in srgb, var(--cat-match) 45%, var(--surface)); background: var(--surface); }
    .sp-rule b { font: 700 38px/1.2 var(--mono); color: var(--cat-match); white-space: pre; }
    .sp-rule span { font: 400 23px/1.3 var(--sans); color: var(--both); }

    .sp-stage { position: absolute; left: 140px; top: 316px; width: 990px; height: 600px; }
    .sp-panel { position: absolute; inset: 0; opacity: 0; visibility: hidden; transition: opacity 0.45s, visibility 0s 0.45s; }
    .sp-panel.on { opacity: 1; visibility: visible; transition: opacity 0.45s; }
    .sp-fam { margin: 0 0 14px; font: 600 22px/1.2 var(--mono); color: var(--both); }
    .sp-fam i { font-style: normal; font-weight: 800; color: var(--cat-match); margin-right: 12px; font-size: 28px; }
    .sp-fam b { color: var(--chalk); }

    .sp-lock { display: inline-grid; max-width: 990px; box-sizing: border-box; grid-auto-flow: column; grid-template-rows: auto auto; justify-content: start; column-gap: 8px; row-gap: 0;
      padding: 14px 16px; border-radius: 14px; background: color-mix(in srgb, var(--cat-match) 5%, var(--surface)); }
    .sp-lab { font: 600 17px/1.2 var(--mono); color: var(--both); letter-spacing: 0.04em; align-self: center; padding-right: 10px; white-space: nowrap; }
    .sp-c { font: 600 23px/1.2 var(--mono); white-space: pre; padding: 10px 10px; border: 2px solid color-mix(in srgb, var(--both) 35%, var(--surface)); background: var(--surface); }
    .sp-lock.wide .sp-c { font-size: 19px; padding: 10px 6px; }
    .sp-lock.wide { column-gap: 6px; }
    .sp-c.p { border-radius: 10px 10px 0 0; border-bottom-style: dashed; color: var(--chalk); }
    .sp-c.k { border-radius: 0 0 10px 10px; border-top: 0; color: var(--chalk); background: color-mix(in srgb, var(--both) 6%, var(--surface)); }
    .sp-c u { text-decoration: none; padding: 0 4px; border-radius: 6px; border: 2px dashed var(--cat-match); color: var(--cat-match); background: var(--surface); }
    .sp-c.k u { border-style: solid; }
    .sp-c.hole { border-color: color-mix(in srgb, var(--cat-match) 70%, var(--surface)); }
    .sp-panel.on .sp-c.k { animation: sp-key 0.7s 0.2s both cubic-bezier(.2,.8,.2,1); }
    .sp-panel.on .sp-c.k u { animation: sp-glow 0.5s 1.0s both; }
    @keyframes sp-key { from { opacity: 0; transform: translateX(220px); } to { opacity: 1; transform: none; } }
    @keyframes sp-glow { from { background: var(--surface); color: var(--chalk); border-color: var(--surface); } to { background: color-mix(in srgb, var(--cat-match) 20%, var(--surface)); } }
    .sp-c.k u { background: color-mix(in srgb, var(--cat-match) 20%, var(--surface)); color: color-mix(in srgb, var(--cat-match) 75%, var(--chalk)); }

    .sp-rows { margin-top: 16px; display: grid; grid-template-columns: 130px 1fr; row-gap: 10px; column-gap: 14px; align-items: baseline; }
    .sp-rows dt { font: 600 17px/1.2 var(--mono); letter-spacing: 0.04em; color: var(--both); }
    .sp-rows dd { margin: 0; font: 500 23px/1.3 var(--mono); white-space: pre-wrap; }
    .sp-rows dd.ok::after { content: "  ✓"; color: var(--cat-match); font-weight: 800; }
    .sp-psi { font-weight: 700; }
    .sp-psi b { color: var(--cat-match); }
    .sp-psi span { color: var(--both); font-weight: 500; }
    .sp-why { font: 400 21px/1.3 var(--sans) !important; color: var(--both); }
    .sp-panel.on .sp-rows > * { animation: sp-in 0.4s both; }
    .sp-panel.on .sp-rows > :nth-child(-n+2) { animation-delay: 1.2s; }
    .sp-panel.on .sp-rows > :nth-child(n+3):nth-child(-n+4) { animation-delay: 1.6s; }
    .sp-panel.on .sp-rows > :nth-child(n+5):nth-child(-n+6) { animation-delay: 2.0s; }
    .sp-panel.on .sp-rows > :nth-child(n+7) { animation-delay: 2.3s; }
    @keyframes sp-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    .sp-ex { margin: 18px 0 0; display: flex; align-items: center; gap: 14px; font: 500 21px/1.3 var(--mono); color: var(--both); }
    .sp-ex em { font-style: normal; font-weight: 700; color: var(--chalk); }
    .sp-ex .z { color: var(--z3); font-weight: 700; }
    .sp-ex .v { color: var(--vampire); font-weight: 700; }

    .sp-intro p { margin: 0 0 18px; font: 400 26px/1.4 var(--sans); max-width: 940px; }
    .sp-intro b { color: var(--cat-match); font-family: var(--mono); }
    .sp-verdict { display: grid; gap: 14px; }
    .sp-verdict p { margin: 0; padding: 12px 18px; border-radius: 12px; font: 400 23px/1.35 var(--sans); border: 2px solid color-mix(in srgb, var(--both) 30%, var(--surface)); background: var(--surface); }
    .sp-verdict p b { display: inline-block; min-width: 118px; font: 800 22px/1.3 var(--mono); color: var(--chalk); }
    .sp-verdict p.warn { border-color: var(--cat-match); background: color-mix(in srgb, var(--cat-match) 10%, var(--surface)); }
    .sp-verdict p.warn b { color: var(--cat-match); }
    .sp-panel.on .sp-verdict p { animation: sp-in 0.4s both; }
    .sp-panel.on .sp-verdict p:nth-child(2) { animation-delay: 0.35s; }
    .sp-panel.on .sp-verdict p:nth-child(3) { animation-delay: 0.8s; }

    .sp-mx { position: absolute; left: 1170px; top: 316px; width: 620px; }
    .sp-mh { margin: 0 0 4px; font: 600 19px/1.25 var(--mono); letter-spacing: 0.04em; text-transform: uppercase; color: var(--both); }
    .sp-mh b { color: var(--chalk); }
    .sp-mx svg { display: block; width: 620px; height: 560px; overflow: visible; }
    .sp-col { font: 700 16px/1 var(--mono); fill: var(--both); }
    .sp-grp { font: 600 14px/1 var(--mono); fill: var(--both); letter-spacing: 0.03em; }
    .sp-gline { stroke: var(--both); stroke-width: 1.5; opacity: 0.5; }
    .sp-row { transition: opacity 0.45s; }
    .sp-row.off { opacity: 0; }
    .sp-row.dim > :not(text) { opacity: 0.45; }
    .sp-row.dim > text { fill: var(--dim); }
    .sp-rid { font: 800 20px/1 var(--mono); fill: var(--cat-match); }
    .sp-rsub { font: 500 14px/1 var(--mono); fill: var(--both); }
    .sp-rtot { font: 700 18px/1 var(--mono); fill: var(--chalk); }
    .sp-cell { fill: color-mix(in srgb, var(--both) 6%, transparent); }
    .sp-dot { fill: var(--cat-match); }
    .sp-row.cur .sp-dot { animation: sp-pop 0.35s both; }
    @keyframes sp-pop { from { opacity: 0; transform: scale(0.2); } to { opacity: 1; transform: none; } }
    .sp-dot { transform-box: fill-box; transform-origin: center; }
    .sp-tot { font: 700 18px/1 var(--mono); fill: var(--chalk); paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; opacity: 0; transition: opacity 0.45s; }
    .sp-band { fill: none; stroke: var(--cat-match); stroke-width: 3; rx: 10; opacity: 0; transition: opacity 0.45s; }
    .sp-band.ext { stroke: var(--both); stroke-dasharray: 7 6; }
    .sp-ann { font: 600 17px/1 var(--mono); fill: var(--cat-match); opacity: 0; transition: opacity 0.45s; }
    .sp-ann.ext { fill: var(--chalk); }
    .sp-pb { display: block; margin-top: 22px; width: 990px; height: 330px; overflow: visible; }
    .sp-pb .bar { fill: var(--cat-match); transform-box: fill-box; transform-origin: bottom; }
    .sp-pb .bar.v { fill: var(--vampire); }
    .sp-panel.on .sp-pb .bar { animation: sp-grow 0.6s 1.1s both cubic-bezier(.2,.8,.2,1); }
    .sp-panel.on .sp-pb .bar.v { animation-delay: 1.5s; }
    @keyframes sp-grow { from { transform: scaleY(0); } to { transform: none; } }
    .sp-pb .val { font: 700 19px/1 var(--mono); fill: var(--cat-match); }
    .sp-pb .val.v { fill: var(--vampire); }
    .sp-pb .dom { font: 700 18px/1 var(--mono); fill: var(--both); }
    .sp-pb .base { stroke: var(--both); stroke-width: 1.5; }
    .sp-pb .ttl { font: 600 19px/1 var(--mono); fill: var(--both); letter-spacing: 0.03em; }
    .sp-pb .ttl .g { fill: var(--cat-match); font-weight: 800; } .sp-pb .ttl .v { fill: var(--vampire); font-weight: 800; }
    .sp-pb .call { font: 700 20px/1 var(--sans); fill: var(--chalk); }
    .sp-panel.on .sp-pb .val, .sp-panel.on .sp-pb .call { animation: sp-in 0.4s 1.9s both; }
    .sp.s6 .sp-tot, .sp.s6 .sp-band, .sp.s6 .sp-ann { opacity: 1; }
    .sp-mnote b { font-weight: 700; } .sp-mnote .g { color: var(--cat-match); } .sp-mnote .v { color: var(--vampire); }
    .sp-mnote { margin: -100px 0 0; font: 400 17px/1.3 var(--mono); color: var(--both); white-space: nowrap; }

    .sp-src { position: absolute; left: 140px; top: 936px; width: 1640px; margin: 0; font: 400 16px/1.3 var(--mono); white-space: nowrap; color: var(--both); }
    .sp-cue { position: absolute; right: 140px; bottom: 92px; margin: 0; font: 600 19px/1.2 var(--mono); color: var(--ui-accent); }

    .sp.instant *, .still .sp *, .sp.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .sp * { transition: none !important; animation: none !important; } }
  `;

  // "P ⟨s⟩" → ["P ", <u>s</u>]
  const parts = (h, str) => str.split(/[⟨⟩]/).map((t, i) => (i % 2 ? h("u", {}, t) : t)).filter(x => x !== "");

  window.CracktroDeck.slide({
    id: "special-patterns",
    scope: true,
    css,
    build: ({ h, s, stepper }) => {
      const D = window.CracktroDeck;
      const rule = h("div", { class: "sp-rule" },
        h("b", {}, "φ ≅ P[x̄]  ⟹  ψ     if side(x̄)"),
        h("span", {}, "Fires only when the formula matches the shape. ψ is equivalent to φ, or an instance added beside a ∀ that stays."));

      const famPanel = f => {
        const cols = f.P.map((p, i) => {
          const hole = /⟨/.test(p);
          return [h("div", { class: `sp-c p${hole ? " hole" : ""}` }, ...parts(h, p)),
            h("div", { class: `sp-c k${hole ? " hole" : ""}` }, ...parts(h, f.K[i]))];
        });
        return h("div", { class: "sp-panel", role: "group", "aria-label": `${f.id} pattern matched on ${f.prob}` },
          h("p", { class: "sp-fam" }, h("i", {}, f.id), h("b", {}, f.name), ` · ${f.commits} commits · ${GAINS[f.id].length} paired gains`),
          h("div", { class: f.P.length > 5 ? "sp-lock wide" : "sp-lock" },
            h("div", { class: "sp-lab" }, "lock  P"), h("div", { class: "sp-lab" }, `key  ${f.prob}`),
            ...cols.flat()),
          h("dl", { class: "sp-rows" },
            h("dt", {}, "x̄ :="), h("dd", {}, f.bind),
            h("dt", {}, "side"), h("dd", { class: "ok" }, f.side),
            h("dt", {}, f.mode === "replace" ? "⟹ ψ" : "⟹ add"), h("dd", { class: "sp-psi" }, h("span", {}, f.psiP.replace(/^\+ /, ""), "   ↦   "), h("b", {}, f.psiK.replace(/^\+ /, ""))),
            h("dt", {}, "sound"), h("dd", { class: "sp-why" }, f.sound)),
          h("p", { class: "sp-ex" },
            h("em", {}, f.prob), h("span", { class: "z" }, "Z3"), `timeout → ${f.z3}`, "·", h("span", { class: "v" }, "Vampire"), f.vamp,
            "·", `${f.sha} +${f.g}`,
            D.evidence({ kind: "markdown", file: "HOZ3_PROGRESS.md", href: `${PIN}#L${f.ev.first}-L${f.ev.first + f.ev.lines.length - 1}`,
              title: f.ev.title, first: f.ev.first, lines: f.ev.lines, mark: f.ev.mark, note: f.ev.note })));
      };

      const intro = h("div", { class: "sp-panel sp-intro" },
        h("p", {}, "Each family is a ", h("b", {}, "lock"), ": a schema P with holes x̄. A formula is a ", h("b", {}, "key"), " when its shape fills every hole and the side condition holds."),
        h("p", {}, "No match, no rewrite: φ is left exactly as it was."),
        h("p", {}, "Five locks, five real TPTP keys. Each dot on the right is one problem the family gained in paired rechecks."));

      const MIS = ["**Refinement.** The first sweep (commit `c65aecc6d`) ran the", "Skolemization on a copy of every problem and replaced all formulas.", "- It had 3 paired gains (`SET741^4`, `SEU496^1`, `GRA083^1`) and 15", "  paired losses.", "- Many losses went from about 0.03 s to a timeout, including", "  `SEV054^5`, `SEU579^2` and `ANA113^1`. They lost even though no", "  surjection instance was added: building the Skolemized copy shifted", "  AST ids and fresh-name counters, which changed the search.", "- The final version (commit `9f64bf545`) checks for the surjection and", "  injectivity shapes without allocating first, and replaces only the", "  changed formulas. All 15 losses are solved again, and `SEU496^1` is no", "  longer gained."];
      // Peak baseline: gains per domain beside Vampire-only problems there (compare.json vampireOnly.byDomain;
      // domains it does not list have ≤ 5), one scale for both.
      const VONLY = [10, 24, 54, 31, null, null, null, null, 22, 91];
      const pairBars = () => {
        const K = 2.3, BASE = 280, X0 = 30, GW = 94, BW = 34;
        const kids = [s("text", { class: "ttl", x: 0, y: 20 }, "per domain, one scale:  ", s("tspan", { class: "g" }, "■ gained by S1–S5"), "   ", s("tspan", { class: "v" }, "■ Vampire-only"))];
        COLS.forEach(([c], i) => {
          const g = Object.values(GAINS).flat().filter(p => p.startsWith(c)).length, v = VONLY[i], x = X0 + i * GW;
          kids.push(s("rect", { class: "bar", x, y: BASE - g * K, width: BW, height: g * K }),
            s("text", { class: "val", x: x + BW / 2, y: BASE - g * K - 8, "text-anchor": "middle" }, String(g)),
            s("text", { class: "dom", x: x + BW + 2, y: BASE + 28, "text-anchor": "middle" }, c));
          if (v == null) kids.push(s("text", { class: "val v", x: x + BW * 1.5 + 4, y: BASE - 8, "text-anchor": "middle" }, "≤5"));
          else kids.push(s("rect", { class: "bar v", x: x + BW + 4, y: BASE - v * K, width: BW, height: v * K }),
            s("text", { class: "val v", x: x + BW * 1.5 + 4, y: BASE - v * K - 8, "text-anchor": "middle" }, String(v)));
        });
        kids.push(s("line", { class: "base", x1: 0, x2: X0 + 10 * GW, y1: BASE, y2: BASE }),
          s("text", { class: "call", x: X0 + 9 * GW - 14, y: 76, "text-anchor": "end" }, "ITP: Vampire's biggest lead, 1 gain →"));
        return s("svg", { class: "sp-pb", viewBox: "0 0 990 330", role: "img",
          "aria-label": "Paired bars per TPTP domain on one scale: special-rule gains vs Vampire-only problems. SYO 20 vs 10, SEV 16 vs 24, SEU 10 vs 54, NUM 9 vs 31, PUZ, SET, QUA 2 each, GRA 1 (Vampire-only at most 5), DAT 3 vs 22, ITP 1 vs 91." }, ...kids);
      };
      const verdict = h("div", { class: "sp-panel" },
        h("div", { class: "sp-verdict" },
          h("p", {}, h("b", {}, "Sound"), "ψ is equivalent or an added instance, and the five keys went from timeout to 0.017–0.028 s. Misfires cost time, never verdicts: c65aecc lost 15 solves to a scan copy; 9f64bf5 fixed it.",
            D.evidence({ kind: "markdown", file: "HOZ3_PROGRESS.md", href: `${PIN}#L4905-L4916`, title: "Cycle: surjection instances, refinement", first: 4905, lines: MIS, mark: [4907, 4912],
              note: "The only large S-family regression was a time cost from building a copy, fixed without losing soundness." })),
          h("p", { class: "warn" }, h("b", {}, "Overfit"), "19 of 34 commits gained ≤ 1, and gains follow TPTP's textbook shapes, not Vampire's lead. These locks may not open beyond TPTP.")),
        pairBars());

      const panels = [intro, ...FAM.map(famPanel), verdict];

      // Domain matrix: rows S1–S5, one dot per paired gain in the TPTP domain column.
      const LX = 92, CW = 44, GG = 12, TOP = 64, RH = 62, DR = 4.2, DS = 10.5;
      const colX = COLS.map(([, g], i) => LX + i * CW + g * GG);
      const xEnd = colX[COLS.length - 1] + CW;
      const head = COLS.map(([c], i) => s("text", { class: "sp-col", x: colX[i] + CW / 2, y: TOP - 12, "text-anchor": "middle" }, c));
      const grpLab = [["textbook TPTP", 0, 3], ["other TPTP", 4, 7], ["ITP exports", 8, 9]].map(([t, a, b]) => [
        s("line", { class: "sp-gline", x1: colX[a] + 3, x2: colX[b] + CW - 3, y1: TOP - 34, y2: TOP - 34 }),
        s("text", { class: "sp-grp", x: (colX[a] + colX[b] + CW) / 2, y: TOP - 42, "text-anchor": "middle" }, t)]).flat();
      const colTot = COLS.map(() => 0);
      const rows = FAM.map((f, r) => {
        const y0 = TOP + r * RH;
        const kids = [s("text", { class: "sp-rid", x: 0, y: y0 + 30 }, f.id),
          s("text", { class: "sp-rsub", x: 0, y: y0 + 48 }, `${f.commits} commits`)];
        COLS.forEach(([c], ci) => {
          const list = GAINS[f.id].filter(p => p.startsWith(c));
          colTot[ci] += list.length;
          kids.push(s("rect", { class: "sp-cell", x: colX[ci] + 2, y: y0 + 4, width: CW - 4, height: RH - 8, rx: 6 }));
          list.forEach((p, k) => kids.push(s("circle", { class: "sp-dot", cx: colX[ci] + 6 + DR + (k % 3) * DS + 1, cy: y0 + 14 + DR + Math.floor(k / 3) * DS,
            r: DR, style: `animation-delay:${0.25 + k * 0.05}s` }, s("title", {}, `${f.id}: ${p}`))));
        });
        kids.push(s("text", { class: "sp-rtot", x: xEnd + 14, y: y0 + 37 }, `+${GAINS[f.id].length}`));
        return s("g", { class: "sp-row off" }, ...kids);
      });
      const yB = TOP + FAM.length * RH;
      const tots = colTot.map((n, i) => s("text", { class: "sp-tot", x: colX[i] + CW / 2, y: yB + 26, "text-anchor": "middle" }, String(n)));
      const bands = [
        s("rect", { class: "sp-band", x: colX[0] - 2, y: TOP - 4, width: colX[3] + CW - colX[0] + 4, height: yB - TOP + 42, rx: 10 }),
        s("rect", { class: "sp-band ext", x: colX[8] - 2, y: TOP - 4, width: colX[9] + CW - colX[8] + 4, height: yB - TOP + 42, rx: 10 }),
        s("text", { class: "sp-ann", x: colX[0], y: yB + 60 }, "55 of 66 = 83%"),
        s("text", { class: "sp-ann ext", x: colX[9] + CW, y: yB + 60, "text-anchor": "end" }, "4 of 66"),
      ];
      const svg = s("svg", { viewBox: `0 0 620 560`, role: "img",
        "aria-label": "Matrix of special-purpose families S1 to S5 by TPTP domain, one dot per paired gain. Column totals: SYO 20, SEV 16, SEU 10, NUM 9, PUZ 2, SET 2, QUA 2, GRA 1, DAT 3, ITP 1; 55 of 66 in SYO, SEV, SEU and NUM." },
      ...grpLab, ...head, ...rows, ...tots, ...bands);
      const mx = h("div", { class: "sp-mx" },
        h("p", { class: "sp-mh" }, "34 commits · ", h("b", {}, "66 paired gains"), " · dot = problem"),
        svg,
        h("p", { class: "sp-mnote" }, "column = TPTP domain · hover a dot for its problem"));

      const cue = h("p", { class: "sp-cue" }, "");
      const CUES = ["Press → S1: Leibniz equality", "Press → S2: induction with the goal", "Press → S3: Cantor's diagonal", "Press → S4: a set idiom", "Press → S5: Church pairs", "Press → where did the gains land?", "Next → so how does Z3 now compare with Vampire, problem by problem?"];
      const el = h("section", { class: "slide sp s0" },
        h("p", { class: "sp-kicker" }, "Special-purpose matching · S1–S5"),
        h("h2", {}, "Sound, fast shape rules, but 83% of gains sit in four domains"),
        h("div", { class: "hz-pane", "aria-hidden": "true", style: "left:110px;top:296px;width:1700px;height:628px" }),
        rule,
        h("div", { class: "sp-stage" }, ...panels),
        mx,
        h("p", { class: "sp-src" }, "Z3Prover/z3@geoff 1cab5fb · S1–S5 hand-classified · gains = paired rechecks (HOZ3_PROGRESS.md) · TPTP v10 THF, 5 s · Vampire-only: final sweep"),
        cue);

      const ctl = stepper(6, {
        stillClass: "still",
        describe: [
          "S1 Leibniz equality: lock ∀P. P s ⇒ P t, key from SYO005^1 ∀P. P F ⇒ P G; holes s := F, t := G; side P ∉ FV(s,t) holds; ψ: F = G. Z3 timeout → 0.017 s (Vampire 0.013 s), 990f1d5 +4. Row S1 fills: 22 dots, 10 in SYO.",
          "S2 induction: lock ∀V. V 0 ∧ (∀y. V y ⇒ V (s y)) ⇒ ∀x. V x with goal fact F[c]; key from NUM636^1 (Landau satz2), 0 := n₁, s := suc, F[c] := suc c = c; adds S := setof(λy. suc y ≠ y). Timeout → 0.026 s (Vampire 0.168 s). Row S2: 14 dots, 10 from one point-induction commit.",
          "S3 Cantor: lock QF. ∃X. t X = F, key from SET557^1 ∀F. ∃X. G X = F under ¬∃G; adds F := λx. ¬(G x x). Timeout → 0.028 s (Vampire 0.700 s), b978cd9 +5. Row S3: 11 dots.",
          "S4 set idiom: lock ∃P. P t ∧ ∀x. P x ⇒ B x, key from SEV236^5 with t := z, B := S; ψ: S z. Timeout → 0.019 s (Vampire 0.167 s), 329ba64 +1. Row S4: 13 dots.",
          "S5 Church pairs: lock ∀F. F s̄ = F t̄, key ∀g. g x y = g u v from SEV166^5; ψ: x = u ∧ y = v. Timeout → 0.017 s (Vampire 0.420 s), c417251 +1. Row S5: 6 dots.",
          "Peak: column totals appear; SYO·SEV·SEU·NUM are boxed (55 of 66 = 83%), DAT·ITP boxed dashed (4 of 66). Left: sound and fast, but 19 of 34 commits gained ≤ 1 and gains follow TPTP's textbook shapes, not Vampire's lead. Below, large paired bars on one scale set gains beside Vampire-only problems per domain (SYO 20 vs 10, SEV 16 vs 24, SEU 10 vs 54, NUM 9 vs 31, DAT 3 vs 22, ITP 1 vs 91).",
        ],
        onStep: (step, total, meta) => {
          el.classList.toggle("instant", !!(meta && (meta.instant || meta.direction < 0)) || D.reducedMotion());
          for (let k = 0; k <= total; k++) el.classList.toggle(`s${k}`, k === step);
          panels.forEach((p, i) => p.classList.toggle("on", i === step));
          rows.forEach((g, i) => {
            g.classList.toggle("off", step < i + 1);
            g.classList.toggle("cur", step === i + 1);
            g.classList.toggle("dim", step >= 1 && step < total && step > i + 1);
          });
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "taxonomy",
        notes: "What: The 34 special-purpose commits (66 paired gains) are pattern rewrites φ ≅ P[x̄] ⟹ ψ: Leibniz equality, induction with the goal, Cantor's diagonal, set idioms and Church pairs, each shown on a real TPTP key.\nWhy: They are sound (equivalences or added instances) and fast when they fire, but 19 of 34 commits gained ≤ 1 and 55 of 66 gains sit in SYO, SEV, SEU and NUM; ITP, where Vampire leads most, got one. Overfit risk: the shapes may not exist outside TPTP.\nWhen: Six presses: S1 SYO005^1, S2 NUM636^1, S3 SET557^1, S4 SEV236^5, S5 SEV166^5, then the domain matrix totals; hand over to the problem-by-problem comparison with Vampire.",
        el,
        ...ctl,
      };
    },
  });
})();
