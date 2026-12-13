CracktroDeck.slide({
  id: "solver",
  build: ({ h, head, foot, link, step, stage, node, arrow }) => {
    const el = h("section", { class: "slide cz" },
      head("Z3 / the product", "A tiny answer can carry enormous stakes.", "Z3 is an SMT solver: it asks whether logical constraints can be satisfied."),
      h("div", { class: "body" },
        h("div", { class: "two" },
          h("div", { class: "terminal" }, h("div", { class: "term-head", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
            h("pre", {}, "(declare-const x Int)\n(assert (> x 10))\n(assert (< x 3))\n(check-sat)")),
          step(1, h("div", { class: "panel" }, h("p", { class: "tag" }, "Illustrative query / answer"), h("p", { class: "big" }, "unsat"), h("p", {}, "No integer can be both greater than ten and less than three.")))),
        step(2, h("div", { class: "line" }, node("Verification", "Is a program property violated?"), arrow(), node("Constraints", "Encode the question"), arrow(), node("Solver result", "A result worth checking", "accent")))),
      foot("ILLUSTRATIVE · no solver was run for this example", link("Z3 documentation ↗", "https://microsoft.github.io/z3guide/")));
    return { group: "observe", notes: "What: A small synthetic SMT query explains sat and unsat without assuming solver expertise.\nWhy: A wrong answer or a new timeout matters to downstream verification tools.\nWhen: Reveal the contradiction, then connect it to software verification. This is illustrative, not measured.", ...stage(el, 2) };
  },
});
