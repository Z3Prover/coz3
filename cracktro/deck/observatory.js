CracktroDeck.slide({
  id: "observatory",
  build: ({ h, head, step, stage, panel, conceptual }) => {
    const el = h("section", { class: "slide cz" },
      head("CoZ3 / the testing observatory", "Turn solver behavior into something inspectable.", "The testing repository runs experiments; CoZ3 makes their evidence browsable."),
      h("div", { class: "body" },
        h("div", { class: "grid" },
          panel("Capture", "Benchmark inputs", "A query, solver revision and options define the experiment."),
          step(1, panel("Compare", "Run artifacts", "Answers, errors and timings expose behavior—not just a green check.")),
          step(2, panel("Explore", "CoZ3 reports", "Compare runs, inspect anomalies and follow the workflow map."))),
        step(3, h("p", { class: "statement rule" }, "The report is not the fix.", h("br"), h("em", {}, "It is the start of a better question.")))),
      conceptual());
    return { group: "observe", notes: "What: The conceptual relationship between bench experiments and the public CoZ3 report interface.\nWhy: Agents need inspectable artifacts, not an instruction to improve everything.\nWhen: Distinguish measurement from diagnosis. The visual is illustrative and does not report throughput.", ...stage(el, 3) };
  },
});
