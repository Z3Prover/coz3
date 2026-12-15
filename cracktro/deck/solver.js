CracktroDeck.slide({
  id: "solver",
  css: `
    .cz.sv h2 { font-size:64px; max-width:1680px; }
    .cz.sv .body { grid-template-columns:600px minmax(0,1fr); gap:56px; align-items:start; align-content:center; }
    .cz.sv .sv-left { display:grid; gap:26px; }
    .cz.sv .sv-code { font:400 28px/1.55 var(--mono); padding:26px 22px; border-radius:18px; }
    html[data-scheme="light"] body.light .cz.sv .sv-code { --cr-ansi-12:#0550ae; --cr-ansi-14:#0f5f66; --cr-ansi-11:#7a4100; }
    .cz.sv .sv-ask { font:600 28px/1.35 var(--display); }
    .cz.sv .sv-run { display:grid; grid-template-columns:1fr auto; align-items:center; gap:16px; padding:18px 24px; border:1px solid #53677d; border-radius:14px; }
    .cz.sv .sv-run span { font:400 24px/1.35 var(--sans); color:var(--muted); }
    .cz.sv .sv-run span em { display:block; font:600 18px/1.3 var(--mono); font-style:normal; letter-spacing:.08em; text-transform:uppercase; color:var(--ink); }
    .cz.sv .sv-run b { font:700 36px/1 var(--mono); color:var(--ac); }
    .cz.sv .sv-run.r2 { border-style:dashed; }
    .cz.sv:has(.sv-r2:not(.cr-reveal-future)) .sv-run.r2 { border-color:var(--ac); border-width:3px; }
    .cz.sv .sv-right { display:grid; gap:34px; }
    .cz.sv .sv-matrix { display:grid; grid-template-columns:132px 1fr 1fr 160px; grid-template-rows:auto 1fr 1fr; gap:18px 18px; }
    .cz.sv .sv-colh { font:600 18px/1.3 var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--muted); align-self:end; }
    .cz.sv .sv-rowh { font:600 19px/1.3 var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--muted); align-self:center; }
    .cz.sv .sv-t { padding:24px 24px; border:1px solid #53677d; border-radius:14px; background:#0b1524ec; display:grid; gap:8px; transition:opacity .4s ease, border-color .4s ease; }
    .cz.sv .sv-t b { font:700 38px/1 var(--mono); }
    .cz.sv .sv-t p { font:400 24px/1.35 var(--sans); color:var(--muted); }
    .cz.sv .sv-t.to { border-style:dashed; }
    .cz.sv:has(.sv-r1:not(.cr-reveal-future)) .sv-t.dim { opacity:.5; }
    .cz.sv:has(.sv-r1:not(.cr-reveal-future)) .sv-t.un { border-color:var(--ac); border-width:3px; }
    .cz.sv:has(.sv-r1:not(.cr-reveal-future)) .sv-t.un b { color:var(--ac); }
    .cz.sv:has(.sv-r2:not(.cr-reveal-future)) .sv-t.to { border-color:var(--ac); border-width:3px; }
    .cz.sv:has(.sv-r2:not(.cr-reveal-future)) .sv-t.to b { color:var(--ac); }
    .cz.sv .sv-gate { grid-column:4; grid-row:2 / span 2; display:grid; grid-template-rows:1fr 1fr; gap:14px; border-left:6px solid var(--ac); padding-left:14px; }
    .cz.sv .sv-slot { display:grid; place-content:center; justify-items:center; gap:6px; text-align:center; border-radius:14px; font:600 24px/1.25 var(--sans); color:var(--ink); }
    .cz.sv .sv-slot i { font:800 46px/1 var(--mono); font-style:normal; color:var(--ac); }
    .cz.sv .sv-slot.no { border:3px solid var(--ac); background:#070e1a; }
    .cz.sv .sv-peak { font:650 32px/1.25 var(--display); letter-spacing:-.01em; border-left:5px solid var(--ac); padding:6px 0 6px 24px; }
    .cz.sv .sv-peak span { display:block; font:400 22px/1.4 var(--mono); color:var(--muted); margin-top:14px; letter-spacing:0; }
  `,
  build: ({ h, head, foot, link, step, stage }) => {
    const R = "\x1b[0m", K = "\x1b[94m", T = "\x1b[96m", N = "\x1b[93m";
    const tile = (cls, word, means) => h("div", { class: `sv-t ${cls}` }, h("b", {}, word), h("p", {}, means));
    const query = CracktroDeck.ansi([`(${K}declare-const${R} x ${T}Int${R})`, `(${K}assert${R} (> x ${N}10${R}))`, `(${K}assert${R} (< x ${N}3${R}))`, `(${K}check-sat${R})`].join("\n"), { label: "Illustrative SMT-LIB query" });
    query.classList.add("sv-code");
    const matrix = h("div", { class: "sv-matrix", role: "group", "aria-label": "Four solver answers. Decided: sat and unsat. Not decided: unknown and timeout. The verifier's accept gate passes only unsat and refuses the timeout." },
      h("span", {}), h("span", {}), h("span", {}), h("p", { class: "sv-colh" }, "Accept gate"),
      h("p", { class: "sv-rowh" }, "Decided"),
      tile("dim", "sat", "A value exists"),
      tile("un", "unsat", "No value exists"),
      h("p", { class: "sv-rowh" }, "Not decided"),
      tile("dim", "unknown", "Solver gave up"),
      tile("to", "timeout", "Ran out of time"),
      h("div", { class: "sv-gate" },
        step(1, h("p", { class: "sv-slot" }, h("i", {}, "✓"), "accept")),
        step(2, h("p", { class: "sv-slot no", "aria-label": "timeout is not unsat: refused" }, h("i", {}, "≠"), "refused"))));

    const el = h("section", { class: "slide cz sv" },
      head("Timeout ≠ unsat / Z3, the solver", "A timeout is a missing answer, never an unsat."),
      h("div", { class: "body" },
        h("div", { class: "sv-left" },
          query,
          h("p", { class: "sv-ask" }, "Predict: which of the four answers?"),
          step(1, h("p", { class: "sv-run r1 sv-r1" }, h("span", {}, h("em", {}, "Run 1"), "ample time"), h("b", {}, "unsat"))),
          step(2, h("p", { class: "sv-run r2 sv-r2" }, h("span", {}, h("em", {}, "Run 2"), "same query, tiny limit"), h("b", {}, "timeout")))),
        h("div", { class: "sv-right" },
          matrix,
          step(2, h("p", { class: "sv-peak" }, "Same query, no new fact: read that timeout as unsat and a verifier accepts what nobody proved.",
            step(3, h("span", {}, "So every report keeps all four answers distinct.")))))),
      foot("ILLUSTRATIVE · query and both runs are examples; no solver was run", link("Z3 guide ↗", "https://microsoft.github.io/z3guide/")));
    return { group: "observe", notes: "What: Predict, then reveal twice. Show the illustrative query and the four possible answers; ask the room which comes back. Run 1, with ample time, is unsat (no integer is above 10 and below 3), and the verifier's accept gate passes it. Run 2 is the same query under a tiny time limit: timeout, and the gate refuses it.\nWhy: Nothing about the question changed between the runs, only the time budget. Treating a timeout or unknown as unsat would let a downstream verifier accept a property nobody proved, which is why later slides route errors, unknowns and slowdowns differently.\nWhen: Pause for guesses before step 1. Both runs are illustrative, not executed; whether this tiny query would actually time out depends on the limit. The point is the reading rule, not the example.", ...stage(el, 3) };
  },
});
