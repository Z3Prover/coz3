CracktroDeck.slide({
  id: "title",
  build: ({ h, step, stage, foot }) => {
    const el = h("section", { class: "slide cz" },
      h("p", { class: "eyebrow" }, "CoZ3 / agentic workflows / an interactive field guide"),
      h("div", { class: "hero" },
        h("div", {}, h("h1", {}, "Evidence", h("br"), "before", h("br"), h("em", {}, "autonomy.")),
          h("p", { class: "lede" }, "How benchmark signals become bounded, reviewable work."),
          step(1, h("p", { class: "lede" }, "Not “let the agent loose.”", h("br"), "Give it a question the evidence can answer."))),
        h("div", { class: "orbit", "aria-label": "Conceptual loop: observe, investigate, verify, then review." },
          h("div", { class: "beam", "aria-hidden": "true" }), h("strong", {}, "Z3"), h("span", {}, "OBSERVE → VERIFY"),
          h("div", { class: "satellite a" }, "evidence"), h("div", { class: "satellite b" }, "agent"), h("div", { class: "satellite c" }, "review"))),
      foot("→ / SPACE  build the story", "G  slide map", "C  captions", "N  notes", "Q  less motion", "M  opt-in sound"));
    return { group: "title", notes: "What: A public-safe conceptual tour of CoZ3 agentic maintenance.\nWhy: Autonomy is useful when evidence and review make its work inspectable.\nWhen: Press right to reveal the thesis. All animated process traces are illustrative, not recorded runs.", ...stage(el, 1) };
  },
});
