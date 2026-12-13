CracktroDeck.slide({
  id: "quickfix",
  build: ({ h, head, step, stage, node, arrow, conceptual }) => {
    const el = h("section", { class: "slide cz loop" },
      head("Quickfix / a bounded repair", "One reproducer beats a repository-wide mandate.", "A focused candidate can be tested, explained and reviewed."),
      h("div", { class: "body" },
        h("div", { class: "line" },
          node("Select", "One reported query"), arrow(),
          step(1, node("Reproduce", "Fresh build · exact input")), arrow(),
          step(2, node("Patch + test", "Target the root cause", "accent")), arrow(),
          step(3, node("Draft PR", "Or diagnosis-only issue"))),
        step(1, h("p", { class: "mini" }, "Stop if the input is unavailable or the reported failure cannot be confirmed.")),
        step(3, h("p", { class: "statement rule" }, "A good run may end with", h("br"), h("em", {}, "“not enough evidence to fix.”")))),
      conceptual());
    return { group: "loop", notes: "What: An illustrative focused bug-fix contract.\nWhy: Reproduction and an explicit stop condition are stronger than a broad goal to fix the solver.\nWhen: Pause at the no-fix outcome. This depicts intended discipline, not measured fix success or an observed execution.", ...stage(el, 3) };
  },
});
