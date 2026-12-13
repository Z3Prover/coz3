CracktroDeck.slide({
  id: "snapshot",
  build: ({ h, head, step, stage, node, arrow, conceptual }) => {
    const el = h("section", { class: "slide cz loop" },
      head("Snapshot regressions / the oracle also needs scrutiny", "A changed answer is a question, not a verdict.", "A baseline records expected behavior. Divergence still requires diagnosis."),
      h("div", { class: "body" },
        h("div", { class: "line" }, node("Baseline", "Recorded expected output"), arrow(), node("Divergence", "Current output differs", "accent"), arrow(), step(1, node("Replay", "Control revision + options"))),
        h("div", { class: "two" },
          step(2, h("div", { class: "panel" }, h("p", { class: "tag" }, "A genuine solver regression"), h("h3", {}, "Propose a source fix"), h("p", {}, "Preserve the reproducer and validate the changed behavior."))),
          step(3, h("div", { class: "panel" }, h("p", { class: "tag" }, "A demonstrated flaky timeout"), h("h3", {}, "Review the oracle"), h("p", {}, "An unreliable expectation may be the wrong thing to preserve.")))),
        step(3, h("p", { class: "mini" }, "Changing a baseline is a reviewed hypothesis—not a way to turn a red check green."))),
      conceptual());
    return { group: "loop", notes: "What: A conceptual snapshot-regression diagnosis fork, including genuine regressions and proven flaky timeout expectations.\nWhy: Automatically trusting or deleting every baseline can both conceal defects.\nWhen: Reveal the second branch only after the replay step. Illustrative, no actual oracle is changed.", ...stage(el, 3) };
  },
});
