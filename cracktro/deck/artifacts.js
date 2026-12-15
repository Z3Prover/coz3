CracktroDeck.slide({
  id: "artifacts",
  css: `
    .cz.ak h2 { font-size:64px; max-width:1680px; }
    .cz.ak .body { grid-template-columns:1000px minmax(0,1fr); gap:60px; align-items:center; }
    .cz.ak .ak-term { border:2px solid color-mix(in srgb, var(--muted) 55%, transparent); border-radius:16px; background:color-mix(in srgb, var(--muted) 8%, transparent); padding:22px 32px 24px; font:500 25px/1.4 var(--mono); }
    .cz.ak .ak-bar { display:flex; justify-content:space-between; font:600 17px/1.3 var(--mono); letter-spacing:.12em; text-transform:uppercase; color:var(--muted); padding-bottom:14px; margin-bottom:16px; border-bottom:1px solid color-mix(in srgb, var(--muted) 40%, transparent); }
    .cz.ak .ak-bar b { color:var(--ac); }
    .cz.ak .ak-cmd { color:var(--ink); }
    .cz.ak .ak-cmd span { color:var(--muted); }
    .cz.ak .ak-fail { margin:4px 0 12px; color:var(--ink); font-weight:700; }
    .cz.ak .ak-slots { list-style:none; margin:0 0 14px; padding:0 0 0 30px; border-left:3px dashed color-mix(in srgb, var(--muted) 55%, transparent); transition:border-color .4s ease; }
    .cz.ak[data-step="4"] .ak-slots, .cz.ak[data-step="5"] .ak-slots, .cz.ak[data-step="6"] .ak-slots { border-left-style:solid; border-left-color:var(--ac); }
    .cz.ak .ak-slot { display:grid; grid-template-columns:270px 1fr; align-items:center; min-height:54px; }
    .cz.ak .ak-q { color:var(--muted); }
    .cz.ak .ak-cell { position:relative; min-height:36px; display:flex; align-items:center; }
    .cz.ak .ak-empty { position:absolute; inset:0; display:flex; align-items:center; color:color-mix(in srgb, var(--muted) 70%, transparent); letter-spacing:.2em; }
    .cz.ak .ak-a { color:var(--ac); font-weight:600; }
    .cz.ak .ak-a.cr-reveal-future { opacity:0; }
    .cz.ak .ak-cell:has(.ak-a:not(.cr-reveal-future)) .ak-empty { opacity:0; }
    .cz.ak .ak-ok { padding-top:14px; border-top:1px solid color-mix(in srgb, var(--muted) 40%, transparent); }
    .cz.ak .ak-ok b { display:block; color:var(--ac); font-weight:700; }
    .cz.ak .ak-side { display:grid; gap:34px; align-content:center; }
    .cz.ak .ak-side .cr-reveal-future, .cz.ak .ak-term .cr-reveal-future { opacity:0; }
    .cz.ak .ak-plot { display:grid; gap:6px; }
    .cz.ak .ak-plot h3 { font:600 17px/1.3 var(--mono); letter-spacing:.12em; text-transform:uppercase; color:var(--muted); margin:0 0 6px; }
    .cz.ak .ak-row { display:grid; grid-template-columns:110px 1fr; align-items:center; height:58px; }
    .cz.ak .ak-row > span { font:600 19px/1 var(--mono); color:var(--muted); }
    .cz.ak .ak-track { position:relative; height:100%; }
    .cz.ak .ak-track::before { content:""; position:absolute; left:0; right:0; top:50%; border-top:1px dashed color-mix(in srgb, var(--muted) 45%, transparent); }
    .cz.ak .ak-seg { position:absolute; top:50%; height:4px; margin-top:-2px; background:color-mix(in srgb, var(--muted) 70%, transparent); }
    .cz.ak .ak-dot { position:absolute; top:50%; width:22px; height:22px; margin:-11px 0 0 -11px; border-radius:50%; border:3px solid var(--muted); background:transparent; }
    .cz.ak .ak-dot.b { background:var(--muted); }
    .cz.ak .ak-row.re .ak-seg { background:var(--ac); }
    .cz.ak .ak-row.re .ak-dot { border-color:var(--ac); }
    .cz.ak .ak-row.re .ak-dot.b { background:var(--ac); }
    .cz.ak .ak-val { position:absolute; top:calc(50% + 16px); transform:translateX(-50%); font:500 17px/1.2 var(--mono); color:var(--ink); white-space:nowrap; }
    .cz.ak .ak-axis { position:relative; height:26px; margin-left:110px; font:400 15px/1 var(--mono); color:var(--muted); }
    .cz.ak .ak-axis span { position:absolute; transform:translateX(-50%); white-space:nowrap; }
    .cz.ak .ak-rel { display:grid; gap:6px; padding-top:16px; border-top:1px solid color-mix(in srgb, var(--muted) 45%, transparent); }
    .cz.ak .ak-rel p { font:400 21px/1.4 var(--sans); color:var(--muted); }
    .cz.ak .ak-rel p b { color:var(--ink); font-weight:600; }
    .cz.ak .ak-rel .ak-census { font:400 16px/1.45 var(--mono); }
    .cz.ak .ak-rel .ak-census code { color:var(--ink); }
    .cz.ak .ak-rel .cr-evb { margin-top:6px; justify-self:start; }
  `,
  build: ({ h, head, foot, link, step, stage }) => {
    const evidence = CracktroDeck.evidence({
      kind: "yaml", title: "Public Z3 reporter produces a discussion",
      file: ".github/workflows/compare-stats-anomaly-reporter.md", first: 30,
      lines: ["safe-outputs:", "  report-failure-as-issue: false", "  create-discussion:", '    title-prefix: "[Compare Stats] "', '    category: "agentic workflows"', "    close-older-discussions: true"],
      mark: [32, 33], note: "This public Z3 configuration names a discussion as its report output; it is not evidence that a defect was fixed.",
      href: "https://github.com/Z3Prover/z3/blob/67ab3505fd1c54cd2bdfae9f8aa3c93e6d5a3a11/.github/workflows/compare-stats-anomaly-reporter.md?plain=1#L30-L35",
    });
    const inv = window.Coz3Inventory || { files: [], revision: "", snapshot: "" };
    const reporter = inv.files.find(f => /compare-stats-anomaly-reporter/.test(f.path));

    // Illustrative kit for observatory's "input 6" (rev A sat 0.45 s, rev B sat 5.6 s); file, hashes, options and replay times are invented.
    const slot = (at, q, a) => h("li", { class: "ak-slot" },
      h("span", { class: "ak-q" }, q),
      h("div", { class: "ak-cell" }, h("span", { class: "ak-empty", "aria-hidden": "true" }, "____"), step(at, h("span", { class: "ak-a" }, a))));
    const filled = h("b", {}, "0 / 4 filled");
    const counts = [0, 1, 2, 3, 4, 4, 4];

    const x = t => `${(Math.log10(t) + 1) / 2 * 100}%`;
    const row = (cls, label, a, b, vals) => h("div", { class: `ak-row ${cls}` }, h("span", {}, label),
      h("div", { class: "ak-track" },
        h("i", { class: "ak-seg", style: `left:calc(${x(a)} + 11px);width:calc(${x(b)} - ${x(a)} - 22px)` }),
        h("i", { class: "ak-dot", style: `left:${x(a)}` }), h("i", { class: "ak-dot b", style: `left:${x(b)}` }),
        vals && h("span", { class: "ak-val", style: `left:${x(a)}` }, `${a} s`),
        vals && h("span", { class: "ak-val", style: `left:${x(b)}` }, `${b} s`)));
    const plot = h("div", { class: "ak-plot", role: "img", "aria-label": "Illustrative replay on a log time axis from 0.1 to 10 seconds. Reported: revision A 0.45 seconds, revision B 5.6 seconds. Replay: revision A 0.44 seconds, revision B 5.5 seconds. The same gap of about 12 times reappears." },
      h("h3", {}, "Same ≈12× gap, replayed"),
      row("", "report", 0.45, 5.6),
      row("re", "replay", 0.44, 5.5, true),
      h("div", { class: "ak-axis", "aria-hidden": "true" }, ...[[0.1, "0.1 s"], [1, "1 s"], [10, "10 s"]].map(([t, l]) => h("span", { style: `left:${x(t)}` }, l))));

    const el = h("section", { class: "slide cz ak" },
      head("Ship a kit, not a label / the hand-off", "A label can't be replayed; a kit reproduces the slowdown."),
      h("div", { class: "body" },
        h("div", { class: "ak-term", role: "group", "aria-label": "Illustrative replay session for input 6" },
          h("div", { class: "ak-bar" }, h("span", {}, "replay kit · input 6"), filled),
          h("div", { class: "ak-cmd" }, h("span", {}, "$ "), "replay “input 6 got slow”"),
          h("div", { class: "ak-fail" }, "✗ nothing to rerun. Missing:"),
          h("ol", { class: "ak-slots" },
            slot(1, "which input?", "input-6.smt2 #3f9c…"),
            slot(2, "which builds?", "A 1d4e07b · B 9a2c51f"),
            slot(3, "which options?", "-T:10 smt.random_seed=0"),
            slot(4, "slow vs what?", "A 0.45 s → B 5.6 s, both sat")),
          step(5, h("div", { class: "ak-ok" }, h("div", { class: "ak-cmd" }, h("span", {}, "$ "), "replay kit/input-6"), h("b", {}, "✓ reproduced: B sat 5.5 s")))),
        h("div", { class: "ak-side" },
          step(5, plot),
          step(6, h("div", { class: "ak-rel" },
            h("p", {}, h("b", {}, "Public Z3: "), "the compare-stats reporter publishes its finding as a discussion."),
            reporter && h("p", { class: "ak-census" }, `Census ${inv.revision.slice(0, 7)} · ${inv.snapshot}: `, h("code", {}, reporter.path.replace(".github/workflows/", "")), " present (configuration, not activity)"),
            evidence)))),
      foot("ILLUSTRATIVE · invented file, hashes and times; no solver was run", link("Compare runs in CoZ3 ↗", "https://z3prover.github.io/coz3/compare_stats.html")));
    return {
      group: "observe",
      notes: "What: The bare label \"input 6 got slow\" from the previous comparison fails to replay: nothing to rerun. The failure names what is missing, and each step fills one slot: the input, both solver builds, the options and seed, and the baseline it is slower than. At the peak the kit replays and the same roughly 12x gap reappears on the same log axis as the comparison.\nWhy: An agent, or a person, can only act on a finding it can reproduce. The kit turns a rumour into a question someone else can check.\nWhen: Pause on the failed replay before filling slots; let the audience name what is missing. Every file name, hash, option value and time is invented; no solver was run. Show evidence opens the public Z3 compare-stats reporter configuration at a pinned revision: it names a discussion as its output, which is not evidence of any fix. The census line shows only that the compiled workflow file exists at revision a15196e (snapshot 2026-12-14), not that it ran.",
      ...stage(el, 6, i => { filled.textContent = `${counts.at(i)} / 4 filled`; }),
    };
  },
});
