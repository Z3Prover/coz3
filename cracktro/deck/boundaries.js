CracktroDeck.slide({
  id: "boundaries",
  build: ({ h, head, foot, step, stage, node, arrow }) => {
    const evidence = CracktroDeck.evidence({
      kind: "yaml", title: "Public agent workflow names a mediated PR output",
      file: ".github/workflows/code-simplifier.md", first: 23,
      lines: ["safe-outputs:", "  report-failure-as-issue: false", "  create-pull-request:", '    title-prefix: "[code-simplifier] "', "    labels: [refactoring, code-quality, automation]", "    reviewers: [copilot]", "    expires: 1d"],
      mark: [23, 25, 28], note: "The public source specifies a PR output and requested reviewer; this is not a claim that review happened or that an output was adopted.",
      href: "https://github.com/Z3Prover/z3/blob/67ab3505fd1c54cd2bdfae9f8aa3c93e6d5a3a11/.github/workflows/code-simplifier.md?plain=1#L23-L29",
    });
    const el = h("section", { class: "slide cz loop" },
      head("The boundary / propose, validate, review", "The agent proposes. Evidence constrains. People decide.", "Put the authority boundary where the consequences become durable."),
      h("div", { class: "body" },
        h("div", { class: "line" }, node("Trigger + gates", "Select · deduplicate · bound"), arrow(),
          step(1, node("Agent", "Investigate in a workspace")), arrow(),
          step(2, node("Mediated output", "A PR, issue or report", "accent")), arrow(),
          step(3, node("Review", "Accept · revise · decline"))),
        step(2, h("div", { class: "two" }, h("p", { class: "statement" }, "A workflow run finishing", h("br"), h("em", {}, "is not a fix landing.")),
          h("div", { class: "panel" }, h("p", { class: "tag" }, "Public example / code simplifier"), h("h3", {}, "An explicit output contract"), h("p", {}, "Inspect the source; then inspect the resulting change."), evidence)))),
      foot("ILLUSTRATIVE authority model · not a security audit or universal guarantee"));
    return { group: "loop", notes: "What: A conceptual end-to-end agentic flow: activation and scope gates, investigation, mediated output, then review. Public Z3 code-simplifier configuration demonstrates a named output contract only.\nWhy: Read/write boundaries and review should be visible rather than implied by an agent label.\nWhen: Make clear that these intended boundaries are not audited guarantees; different workflows have different permissions. Illustrative architecture.", ...stage(el, 3) };
  },
});
