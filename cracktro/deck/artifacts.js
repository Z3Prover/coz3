CracktroDeck.slide({
  id: "artifacts",
  build: ({ h, head, foot, link, step, stage, node, arrow }) => {
    const evidence = CracktroDeck.evidence({
      kind: "yaml", title: "Public Z3 reporter produces a discussion",
      file: ".github/workflows/compare-stats-anomaly-reporter.md", first: 30,
      lines: ["safe-outputs:", "  report-failure-as-issue: false", "  create-discussion:", '    title-prefix: "[Compare Stats] "', '    category: "agentic workflows"', "    close-older-discussions: true"],
      mark: [32, 33], note: "This public Z3 configuration names a discussion as its report output; it is not evidence that a defect was fixed.",
      href: "https://github.com/Z3Prover/z3/blob/67ab3505fd1c54cd2bdfae9f8aa3c93e6d5a3a11/.github/workflows/compare-stats-anomaly-reporter.md?plain=1#L30-L35",
    });
    const el = h("section", { class: "slide cz" },
      head("The hand-off / evidence, not vibes", "A useful agent task arrives with a replay kit.", "A finding should stay attached to the experiment that produced it."),
      h("div", { class: "body" },
        h("div", { class: "line" }, node("Observe", "Answer · error · time"), arrow(), step(1, node("Package", "Input · revision · options", "accent")), arrow(), step(2, node("Investigate", "Reproduce before editing"))),
        step(3, h("div", { class: "two" }, h("p", { class: "statement" }, "Reports preserve the", h("br"), h("em", {}, "chain of custody.")),
          h("div", { class: "panel" }, h("p", { class: "tag" }, "Public implementation example / Z3"), h("h3", {}, "Benchmark analysis → discussion"), h("p", {}, "A durable output lets a reviewer inspect the diagnosis."), evidence)))),
      foot("ILLUSTRATIVE flow · pinned public-source example", link("Compare runs ↗", "https://z3prover.github.io/coz3/compare_stats.html")));
    return { group: "observe", notes: "What: A conceptual replay kit and one actual public Z3 reporter configuration.\nWhy: A discussion is an inspectable hand-off, not proof of correctness or impact.\nWhen: Open Show evidence. Do not equate public reporter output with CoZ3 miner internals. Flow is illustrative.", ...stage(el, 3) };
  },
});
