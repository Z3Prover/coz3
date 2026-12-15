CracktroDeck.slide({
  id: "quickfix",
  css: `
    .cz.qf h2 { font-size:60px; max-width:1700px; }
    .cz.qf .body { align-content:start; }
    .cz.qf .qf-grid { display:grid; grid-template-columns:270px 1.55fr 1fr; column-gap:44px; align-items:stretch; margin-top:8px; }
    .cz.qf .qf-cap { font:600 18px var(--mono); letter-spacing:.1em; color:var(--muted); text-transform:uppercase; margin:0; }
    .cz.qf .qf-in { align-self:center; padding:22px 24px; border:2px solid var(--ink); border-radius:14px;
      background:color-mix(in srgb, var(--ink) 6%, transparent); }
    .cz.qf .qf-in b { display:block; font:650 30px var(--sans); color:var(--ink); margin:10px 0 6px; }
    .cz.qf .qf-in small { font:500 19px var(--mono); color:var(--muted); line-height:1.4; display:block; }
    .cz.qf .qf-col { display:grid; grid-template-rows:auto 1fr; row-gap:16px; min-width:0; }
    .cz.qf .qf-hd { display:flex; align-items:flex-end; justify-content:space-between; gap:16px; height:164px; box-sizing:border-box;
      border-bottom:2px solid color-mix(in srgb, var(--muted) 45%, transparent); padding-bottom:10px; }
    .cz.qf .qf-hd h3 { margin:6px 0 0; font:650 32px var(--sans); color:var(--ink); }
    .cz.qf .qf-n { font:800 140px/1 var(--sans); color:var(--ink); font-variant-numeric:tabular-nums; white-space:nowrap; }
    .cz.qf .qf-n small { font:650 20px var(--mono); letter-spacing:.08em; margin-left:10px; color:var(--muted); }
    .cz.qf .qf-n.qf-hot { color:var(--ac); }
    .cz.qf .qf-tiles { display:grid; grid-template-columns:repeat(4, 1fr); grid-auto-rows:118px; gap:14px; }
    .cz.qf .qf-t { display:flex; flex-direction:column; justify-content:center; align-items:center; gap:4px; text-align:center;
      border-radius:12px; border:2px solid color-mix(in srgb, var(--ink) 55%, transparent);
      background:color-mix(in srgb, var(--ink) 6%, transparent); font:600 25px/1.15 var(--sans); color:var(--ink); padding:0 8px; }
    .cz.qf .qf-t i { font:700 22px var(--mono); font-style:normal; color:var(--muted); }
    .cz.qf .qf-one { display:flex; flex-direction:column; justify-content:center; align-items:center; gap:10px; text-align:center;
      height:250px; border-radius:14px; border:4px solid var(--ac); background:color-mix(in srgb, var(--ac) 14%, transparent); padding:0 20px; }
    .cz.qf .qf-one b { font:700 40px var(--sans); color:var(--ink); }
    .cz.qf .qf-one small { font:500 21px var(--mono); color:var(--muted); }
    .cz.qf:has(.qf-n:not(.cr-reveal-future)) .qf-t.qf-key { border-color:var(--ac); box-shadow:inset 0 0 0 2px var(--ac); background:color-mix(in srgb, var(--ac) 14%, transparent); }
    .cz.qf:has(.qf-n:not(.cr-reveal-future)) .qf-t.qf-key i { color:var(--ac); }
    .cz.qf .qf-rel { margin:34px 0 0 314px; padding-left:18px; border-left:4px solid var(--ac); font:500 26px var(--sans); color:var(--ink); }
    .cz.qf .qf-rel b { color:var(--ac); }
  `,
  build: ({ h, head, foot, step, stage }) => {
    const checks = ["Soundness", "Equivalence", "Hidden hang", "Other answers", "Run time", "Which edit?", "Bug ever real?"];
    const tile = (text, key) => h("div", { class: key ? "qf-t qf-key" : "qf-t", role: "listitem" }, h("i", { "aria-hidden": "true" }, "?"), text);

    const mandate = h("div", { class: "qf-col", role: "group", "aria-label": "Mandate: a three-file diff leaves the reviewer seven questions" },
      h("div", { class: "qf-hd" },
        h("div", {}, h("p", { class: "qf-cap" }, "Mandate · “fix the solver”"), h("h3", {}, "3-file diff")),
        step(3, h("span", { class: "qf-n" }, "7", h("small", {}, "CHECKS")))),
      step(1, h("div", { class: "qf-tiles", role: "list" }, ...checks.map((c, i) => tile(c, i === checks.length - 1)))));

    const contract = h("div", { class: "qf-col", role: "group", "aria-label": "Contract: reproduce first, may stop; one replay claim to check" },
      h("div", { class: "qf-hd" },
        h("div", {}, h("p", { class: "qf-cap" }, "Contract · reproduce first, may stop"), h("h3", {}, "Replay claim")),
        step(3, h("span", { class: "qf-n qf-hot" }, "1", h("small", {}, "CHECK")))),
      step(2, h("div", { class: "qf-one" }, h("b", {}, "Bug ever real?"), h("small", {}, "replay at revision + options"))));

    const el = h("section", { class: "slide cz loop qf" },
      head("Seven checks → one replay", "A fixer allowed to stop turns seven reviewer questions into one replay", "Same reported error, two instructions."),
      h("div", { class: "body" },
        h("div", { class: "qf-grid" },
          h("div", { class: "qf-in" }, h("p", { class: "qf-cap" }, "Same input"), h("b", {}, "Reported error"), h("small", {}, "query · revision · options")),
          mandate, contract),
        step(4, h("p", { class: "qf-rel" }, h("b", {}, "Stopping isn’t giving up: "), "if it reproduces → patch + test → draft PR."))),
      foot("ILLUSTRATIVE · one tile = one reviewer check; counts are conceptual, not measured"));
    return { group: "loop", notes: "What: One reported error, two instructions. A broad 'fix the solver' mandate returns a three-file diff, and each edit becomes a reviewer question: soundness, equivalence, a hidden hang behind a raised timeout, other answers, run time, which edit fixed it, and whether the bug was ever real. The quickfix contract replays the input at the stated revision and options first and may stop, so the reviewer checks one claim, which answers the same last question directly. Tile counts are ILLUSTRATIVE, not measured.\nWhy: A reproducer makes the task falsifiable; a legal stop turns missing evidence into one checkable claim instead of a speculative diff. Stopping is not giving up: when the bug reproduces, the contract continues to patch plus test and a draft PR.\nWhen: Pause on 7 versus 1 (the peak) and point at the highlighted shared question. No run, fix rate, review time or merge outcome is measured.", ...stage(el, 4) };
  },
});