CracktroDeck.slide({
  id: "next-step",
  build: ({ h, foot, link, step, stage }) => {
    const el = h("section", { class: "slide cz" },
      h("p", { class: "eyebrow" }, "Your next experiment / small enough to trust"),
      h("div", { class: "body closing" },
        h("h2", {}, "Give the agent", h("br"), h("em", {}, "a falsifiable task.")),
        h("p", { class: "lede" }, "One input. A reproducible baseline. A clear stop condition."),
        step(1, h("p", { class: "statement" }, "Require evidence—not just a patch.")),
        step(2, h("div", { class: "links" }, link("Open CoZ3 ↗", "https://z3prover.github.io/coz3/"), link("Explore the workflow map ↗", "https://z3prover.github.io/coz3/workflows_graph.html"), link("Read public Z3 workflows ↗", "https://github.com/Z3Prover/z3/tree/master/.github/workflows")))),
      foot("G  revisit the map", "N  speaker notes", "C  conversation captions", "Made with Cracktro v0.4.1", link("Sources + refresh instructions ↗", "./README.md")));
    return { group: "finale", notes: "What: End with a practical experiment: one reproducible input and evidence-backed acceptance criteria.\nWhy: Small, falsifiable work keeps autonomy inspectable and leaves a useful artifact even when no fix is found.\nWhen: Invite readers into the public CoZ3 reports or Z3 source. Recall the opening: evidence before autonomy.", ...stage(el, 2) };
  },
});
