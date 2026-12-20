// Transform pipeline: one THF conjecture walks down a sequent-style derivation while the encoding rule
// that fires lights up in the rail; the proof stalls on an empty instance slot until a λ-witness drops in.
// Encoding facts: Z3Prover/z3@geoff 1cab5fbd src/cmd_context/tptp_frontend.cpp ($i ⟶ U, $o ⟶ Bool,
// A>B ⟶ Array(A,B), A*B>C ⟶ Array(A,Array(B,C)), @ ⟶ select, ^ ⟶ lambda, (~) ⟶ λX:Bool. ¬X);
// witness λz. z = c is in the H1 enumerated set (.cracktro-work/research/taxonomy.md H1).
(() => {
  const css = `
    .te { position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.35 var(--sans); }
    .te-kicker { position: absolute; left: 140px; top: 84px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .te h2 { position: absolute; left: 140px; top: 124px; width: 1640px; margin: 0; font: 700 62px/1.1 var(--display); }

    .te-rail { position: absolute; left: 140px; top: 240px; width: 640px; display: grid; gap: 16px; }
    .te-rule { border: 2px solid color-mix(in srgb, var(--both) 30%, var(--surface)); border-radius: 12px; padding: 12px 18px;
      background: var(--surface); --o: 0.65; transition: border-color 0.4s, background 0.4s; }
    .te-rule.on { --o: 1; border-color: var(--ui-accent); background: color-mix(in srgb, var(--ui-accent) 10%, var(--surface)); }
    .te-rule.used { --o: 0.85; }
    .te.s4 .te-rule.used { --o: 0.65; }
    /* Dim the ink, not the card, so the opaque fill keeps the band texture out. */
    .te-rule h3, .te-rule p { opacity: var(--o); transition: opacity 0.4s; }
    .te-rule:not(.seen) p { visibility: hidden; opacity: 0; }
    .te-rule h3 { margin: 0 0 6px; font: 700 21px/1.2 var(--mono); letter-spacing: 0.02em; color: var(--both); }
    .te-rule.on h3 { color: var(--ui-accent); }
    .te-rule p { margin: 0; font: 500 23px/1.45 var(--mono); white-space: pre; }
    .te-rule .to { color: var(--ui-accent); padding: 0 6px; }
    .te-rule .hint { font: 400 20px/1.35 var(--sans); color: var(--both); white-space: normal; }

    .te-proof { position: absolute; left: 850px; top: 240px; width: 930px; }
    .te-row { margin: 0; transition: opacity 0.45s, transform 0.45s; }
    .te-row.hid { opacity: 0; transform: translateY(-12px); }
    .te-lbl { margin: 0 0 4px; font: 600 19px/1.2 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--both); }
    .te-line { margin: 0; font: 500 25px/1.5 var(--mono); white-space: pre; }
    .te-thf { font-size: 23px; }
    .te-app { color: var(--ui-accent); font-weight: 700; }
    .te-bar { position: relative; height: 0; margin: 40px 0 12px; border-top: 3px solid var(--both); }
    .te-bar span { position: absolute; right: 0; top: -30px; font: 600 19px/1 var(--mono); color: var(--ui-accent); }
    .te-slot { display: inline-block; min-width: 230px; padding: 2px 14px; border: 3px dashed var(--both); border-radius: 10px; text-align: center; background: var(--surface); }
    .te-q { color: var(--both); font-weight: 700; }
    .te-wit { display: none; color: var(--cat-heur); font-weight: 700; }
    .te:is(.s3,.s4) .te-slot { border: 3px solid var(--cat-heur); }
    .te:is(.s3,.s4) .te-q { display: none; }
    .te:is(.s3,.s4) .te-wit { display: inline-block; }
    .te.s3 .te-wit { animation: te-drop 0.7s 0.6s cubic-bezier(.2,.9,.3,1.2) both; }
    .te-tag { margin-left: 14px; padding: 2px 10px; border-radius: 8px; font: 700 18px/1 var(--mono); color: var(--cat-heur); border: 2px solid var(--cat-heur); background: var(--surface); visibility: hidden; }
    .te:is(.s3,.s4) .te-tag { visibility: visible; }
    .te-no { display: none; margin-left: 14px; font: 400 19px/1 var(--mono); color: var(--both); }
    .te:is(.s3,.s4) .te-no { display: inline; }
    .te-bad { display: none; margin-right: 14px; color: var(--both); text-decoration: line-through 2px; }
    .te:is(.s3,.s4) .te-bad { display: inline-block; animation: te-fade 0.4s both; }
    .te.s3 .te-late { animation: te-fade 0.5s 1.3s both; }
    .te-wl { color: var(--cat-heur); }
    .te-bot { display: inline-block; margin-top: 14px; font: 800 64px/1 var(--display); color: var(--ui-accent); vertical-align: middle; }
    @keyframes te-fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes te-drop { from { opacity: 0; transform: translateY(-46px) scale(1.25); } to { opacity: 1; transform: none; } }

    .te-take { position: absolute; left: 140px; top: 904px; width: 1640px; margin: 0; font: 500 27px/1.35 var(--sans); transition: opacity 0.5s; }
    .te-take.hid { opacity: 0; }
    .te-take b { color: var(--ui-accent); }
    .te-src { position: absolute; left: 140px; top: 962px; margin: 0; font: 400 19px/1.2 var(--mono); color: var(--both); opacity: 0.85; }
    .te-cue { position: absolute; left: 140px; bottom: 34px; margin: 0; font: 500 21px/1.2 var(--mono); color: var(--both); }

    .te.instant *, .still .te *, .te.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .te * { transition: none !important; animation: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "thf-encoding",
    scope: true,
    css,
    build: ({ h, stepper }) => {
      const to = () => h("span", { class: "to" }, "⟶");
      const rule = (title, lines, hint) => h("div", { class: "te-rule" },
        h("h3", {}, title), ...lines.map(l => h("p", {}, ...l)), ...(hint ? [h("p", { class: "hint" }, hint)] : []));
      const rails = [
        rule("R1 · types ⟶ sorts", [["$i ", to(), " U    $o ", to(), " Bool"], ["σ>τ ", to(), " Array(σ,τ)"], ["σ*ρ>τ ", to(), " Array(σ,Array(ρ,τ))"]]),
        rule("R2 · application ⟶ select", [["f @ a ", to(), " select(f,a)"], ["f @ a @ b ", to(), " select(select(f,a),b)"]]),
        rule("R3 · λ ⟶ array term, β by select", [["^[x:σ]: t ", to(), " λx:σ. t"], ["(~) ", to(), " λX:Bool. ¬X"], ["select(λx.t, s) ", to(), " t[x:=s]"]]),
        rule("R4 · ∀ over functions", [["∀F:σ>τ. φ ", to(), " ∀F:Array(σ,τ). φ"]]),
      ];
      const app = t => h("span", { class: "te-app" }, t);
      const bar = t => h("div", { class: "te-bar" }, h("span", {}, t));
      const row = (...kids) => h("div", { class: "te-row" }, ...kids);
      const line = (...kids) => h("p", { class: "te-line" }, ...kids);

      const r0 = row(h("p", { class: "te-lbl" }, "THF conjecture · Leibniz equality · worked example"),
        h("p", { class: "te-line te-thf" }, "![X:$i,Y:$i]: ((![P:$i>$o]:"),
        h("p", { class: "te-line te-thf" }, "    ((", app("P @ X"), ") => (", app("P @ Y"), "))) => (X = Y))"));
      const r1 = row(bar("negate · Skolemize · R1 R2 R4"),
        line("(1) ∀P:Array(U,Bool). ", app("select(P,c)"), " ⇒ ", app("select(P,d)")),
        line("(2) c ≠ d"));
      const r2 = row(bar("E-matching on select(P,c) · no ground Array(U,Bool) term"),
        line("P := ", h("span", { class: "te-bad", title: "λz. ⊤ gives ⊤ ⇒ ⊤: no conflict" }, "λz. ⊤"), h("span", { class: "te-slot" }, h("span", { class: "te-q" }, "?"), h("span", { class: "te-wit" }, "λz. z = c")),
          h("span", { class: "te-tag" }, "H1 witness"), h("span", { class: "te-no" }, "λz. ⊤: ⊤ ⇒ ⊤, no conflict")));
      const r3 = h("div", { class: "te-row" }, h("div", { class: "te-late" }, bar("instantiate (1) · β by R3"),
        line("select(", h("span", { class: "te-wl" }, "λz. z=c"), ", c) ⇒ select(", h("span", { class: "te-wl" }, "λz. z=c"), ", d)"),
        line("⟶β  c = c ⇒ d = c  ⟶  d = c"),
        line("with (2):  ", h("span", { class: "te-bot" }, "⊥"))));
      const rows = [r1, r2, r3];

      const take = h("p", { class: "te-take" },
        "The proof waited on ", h("b", {}, "one instance"), ". Later changes shrink the encoding (uncurrying, λ-lifting) or propose λ-witnesses.");
      const cue = h("p", { class: "te-cue" }, "");
      const CUES = ["Press → encode the conjecture", "Press → can E-matching find P?", "Press → drop in a λ-witness", "Press → so where is the bottleneck?", "Next → how was each change measured?"];
      const el = h("section", { class: "slide te s0" },
        h("p", { class: "te-kicker" }, "THF encoding"),
        h("h2", {}, "THF reaches Z3 as arrays; the proof waits on a λ"),
        h("div", { class: "hz-pane", "aria-hidden": "true", style: "left:826px;top:220px;width:978px;height:580px" }),
        h("div", { class: "te-rail" }, ...rails),
        h("div", { class: "te-proof", role: "group", "aria-label": "Derivation of a Leibniz-equality conjecture through Z3's THF encoding" }, r0, ...rows),
        take,
        h("p", { class: "te-src" }, "Hand-worked example, not a Z3 proof log · encoding per src/cmd_context/tptp_frontend.cpp, Z3Prover/z3@geoff 1cab5fb · witness families: taxonomy H1"),
        cue);

      const ON = [[], [0, 1, 3], [3], [2], []];
      const ctl = stepper(4, {
        stillClass: "still",
        describe: [
          "R1, R2 and R4 fire: the negated, Skolemized conjecture becomes (1) ∀P:Array(U,Bool). select(P,c) ⇒ select(P,d) and (2) c ≠ d.",
          "E-matching on select(P,c) finds no ground Array(U,Bool) term, so the instance slot P := ? stays empty and (2) alone is satisfiable.",
          "Peak: λz. ⊤ is struck out (⊤ ⇒ ⊤, no conflict) and the H1 witness λz. z = c fills the slot; β-reduction (R3) turns the instance into c = c ⇒ d = c, so d = c contradicts (2): ⊥.",
          "Release: the proof waited on one instance, not on ground reasoning; later changes shrink the encoding (uncurrying, λ-lifting) or propose witnesses (enumerated λs).",
        ],
        onStep: (step, total, meta) => {
          el.classList.toggle("instant", !!(meta && (meta.instant || meta.direction < 0)) || window.CracktroDeck.reducedMotion());
          for (let k = 0; k <= total; k++) el.classList.toggle(`s${k}`, k === step);
          rows.forEach((r, i) => r.classList.toggle("hid", i >= step));
          rails.forEach((r, i) => {
            r.classList.toggle("on", ON[step].includes(i));
            r.classList.toggle("used", !ON[step].includes(i) && ON.slice(1, step).some(a => a.includes(i)));
            r.classList.toggle("seen", ON.slice(1, step + 1).some(a => a.includes(i)));
          });
          take.classList.toggle("hid", step < total);
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "progress",
        notes: "What: Z3's TPTP frontend maps $i to a sort U, $o to Bool, functions to arrays, @ to (nested) select and λ to array-valued lambda terms; one Leibniz-equality conjecture walks through it.\nWhy: After encoding, ground reasoning has nothing to refute: E-matching finds no Array(U,Bool) term for P, and the proof only closes when the witness λz. z = c (an H1 enumerated λ) is instantiated and β-reduced.\nWhen: Four presses: encode, empty slot, witness drops in and yields ⊥, then the bottleneck; then ask how each change to this instance machinery was measured.",
        el,
        ...ctl,
      };
    },
  });
})();
