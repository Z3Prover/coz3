CracktroDeck.slide({
  id: "formal",
  build: ({ h, head, foot, step, stage, panel }) => {
    const evidence = CracktroDeck.evidence({
      kind: "yaml", title: "Public F* integration keeps failing queries",
      file: ".github/workflows/fstar-master-build.yml", first: 28,
      lines: ["      fstar_otherflags:", '        description: "Extra FStar OTHERFLAGS"', "        required: false", '        default: "--log_failing_queries --proof_recovery"', "      fstar_run_tests:", '        description: "Run the FStar test suite (make test) after the build"'],
      mark: [31, 33], note: "The public integration workflow exposes query logging and an optional test-suite input. This is configuration, not evidence that a proof succeeded.",
      href: "https://github.com/Z3Prover/z3/blob/67ab3505fd1c54cd2bdfae9f8aa3c93e6d5a3a11/.github/workflows/fstar-master-build.yml?plain=1#L28-L33",
    });
    const el = h("section", { class: "slide cz loop" },
      head("Go deeper / traces, specifications, integration", "When the answer is opaque, improve the explanation.", "Tests, proof-path traces and downstream builds provide different kinds of evidence."),
      h("div", { class: "body" },
        h("div", { class: "grid" },
          panel("DeepStab / trace mapping", "Why did paths diverge?", "Compare behavior under controlled changes; connect traces back to source."),
          step(1, panel("DeepStar / spec + test", "What did the code promise?", "Infer source-backed expectations; generate tests and investigate deviations.")),
          step(2, h("div", { class: "panel" }, h("p", { class: "tag" }, "F* / downstream integration"), h("h3", {}, "Does a real client build?"), h("p", {}, "A theorem-proving tool exercises the solver through a different lens."), evidence))),
        step(3, h("p", { class: "statement rule" }, "A generated test is not a proof.", h("br"), h("em", {}, "A passing build is not completeness.")))),
      foot("ILLUSTRATIVE architecture · public F* configuration excerpt", "Historical NFV experiments are not part of this active bench tour."));
    return { group: "loop", notes: "What: A conceptual comparison of trace diagnosis, specification-guided testing and downstream F* integration. Only the F* source excerpt is a pinned public implementation example.\nWhy: Different evidence types answer different questions; avoid calling generated expectations formal proofs.\nWhen: Open the F* evidence panel. The historical NFV experiment is retired in bench and is not presented as active. Diagrams are illustrative.", ...stage(el, 3) };
  },
});
