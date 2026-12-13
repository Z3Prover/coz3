CracktroDeck.slide({
  id: "performance",
  build: ({ h, head, step, stage, conceptual }) => {
    const gate = (n, title, sub) => step(n, h("div", { class: "gate" }, h("i", {}, "◇"), h("b", {}, title), h("span", {}, sub)));
    const el = h("section", { class: "slide cz loop" },
      head("DeepScan → Deepperf / hypothesis meets verifier", "A hotspot is a place to investigate—not a speedup.", "Separate the optimization proposal from the evidence that would justify it."),
      h("div", { class: "body two" },
        h("div", {}, h("div", { class: "tag" }, "Illustrative optimization funnel"),
          h("div", { class: "ladder", style: { marginTop: "24px" } },
            h("div", { class: "rung" }, h("b", {}, "Profile"), h("span", {}, "Find expensive behavior")),
            step(1, h("div", { class: "rung" }, h("b", {}, "Hypothesize"), h("span", {}, "Explain the avoidable work"))),
            step(2, h("div", { class: "rung" }, h("b", {}, "Change"), h("span", {}, "Make a focused source patch"))))),
        h("div", { class: "panel" },
          h("p", { class: "tag" }, "Candidate evidence gates"),
          gate(1, "Build", "Does it compile?"), gate(2, "Differential check", "Does behavior agree?"),
          gate(3, "Re-profile + wall time", "Did the intended cost move?"),
          step(3, h("p", { class: "rule", style: { marginTop: "25px" } }, "No passing gate → no performance claim.")))),
      conceptual());
    return { group: "loop", notes: "What: A conceptual DeepScan and Deepperf proposal-validation loop with build, differential behavior, profiling and wall-time evidence.\nWhy: A local change can reduce one cost while harming correctness or overall runtime.\nWhen: Each reveal adds a reason the hypothesis may fail. Illustrative; no speedup is measured here.", ...stage(el, 3) };
  },
});
