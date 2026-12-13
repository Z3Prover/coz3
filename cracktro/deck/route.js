CracktroDeck.slide({
  id: "route",
  build: ({ h, head, step, stage, conceptual }) => {
    const cases = [
      ["Error", "Quickfix", "Reproduce the failure. Diagnose a solver bug—or stop if it is the harness."],
      ["Unknown", "Deepunknown", "Distinguish a feature limitation, a bug and seed-dependent instability."],
      ["Slow", "DeepScan → Deepperf", "Profile a near-limit result. Treat the hotspot as a hypothesis, not a diagnosis."],
    ];
    const title = h("h3", {}, cases[0][1]), description = h("p", {}, cases[0][2]);
    const buttons = cases.map(([label, , ], i) => h("button", { class: "choose", type: "button", "aria-pressed": i === 0 ? "true" : "false" }, label));
    const set = i => { buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); title.textContent = cases[i][1]; description.textContent = cases[i][2]; };
    buttons.forEach((b, i) => b.addEventListener("click", () => set(i)));
    const el = h("section", { class: "slide cz loop" },
      head("Route / match the question to the work", "“Unknown” is not just another crash.", "Pick a signal. The investigation contract changes with it."),
      h("div", { class: "body" },
        h("div", { class: "decision" },
          h("div", {}, h("p", { class: "tag" }, "Interactive signal router"), h("p", { class: "statement", style: { margin: "22px 0 28px" } }, "Same solver.", h("br"), "Different questions."), h("div", { class: "route-buttons", role: "group", "aria-label": "Select an illustrative benchmark signal" }, ...buttons)),
          h("div", { class: "result", "aria-live": "polite", "aria-atomic": "true" }, title, description)),
        step(1, h("p", { class: "rule" }, "A complete decision procedure is not available for every logical fragment.")),
        step(2, h("p", { class: "statement" }, "Choose the task.", h("em", {}, " Do not prejudge the answer.")))),
      conceptual());
    return { group: "loop", notes: "What: Interactive conceptual routing among Quickfix, Deepunknown and the DeepScan performance path.\nWhy: Unknown can be expected, rather than a defect.\nWhen: Use the three buttons or tab and enter. The example is illustrative; it does not dispatch anything. Right-arrow steps also visit every route.", ...stage(el, 2, n => set(n)) };
  },
});
