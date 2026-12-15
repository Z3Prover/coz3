CracktroDeck.slide({
  id: "next-step",
  css: `
    .cz.ns { padding:70px 120px 110px; gap:18px; }
    .cz.ns h2 { font-size:56px; max-width:1700px; }
    .cz.ns .body { grid-template-columns:minmax(0,1fr) 640px; align-items:center; align-content:stretch; gap:40px; }
    .cz.ns .ns-card { display:grid; gap:12px; align-content:center; }
    .cz.ns .ns-tag { font:500 19px/1.4 var(--mono); color:var(--muted); letter-spacing:.1em; text-transform:uppercase; }
    .cz.ns .ns-tag b { color:var(--ac); font-weight:600; }
    .cz.ns .ns-row { display:grid; grid-template-columns:52px 1fr; gap:4px 20px; align-items:baseline; padding:9px 18px; border-left:4px solid color-mix(in srgb, var(--muted) 40%, transparent); }
    .cz.ns .ns-row i { grid-row:span 2; align-self:center; display:grid; place-content:center; width:46px; height:46px; border-radius:50%; border:2px solid var(--ac); color:var(--ac); font:700 22px/1 var(--mono); font-style:normal; }
    .cz.ns .ns-row b { font:650 32px/1.2 var(--display); letter-spacing:-.015em; }
    .cz.ns .ns-row span { font:400 22px/1.4 var(--mono); color:var(--muted); }
    .cz.ns .ns-row.peak { border-left-color:var(--ac); background:color-mix(in srgb, var(--ac) 12%, transparent); border-radius:0 12px 12px 0; }
    .cz.ns .ns-row.peak b { color:var(--ac); }
    .cz.ns .ns-ring { width:640px; height:540px; }
    .cz.ns svg { width:100%; height:100%; display:block; overflow:visible; }
    .cz.ns svg .rim { fill:none; stroke:var(--muted); stroke-opacity:.45; stroke-width:1.5; }
    .cz.ns svg .rim.in { stroke-dasharray:6 8; }
    .cz.ns svg .arc { fill:none; stroke:var(--ac); stroke-width:6; stroke-linecap:round; }
    .cz.ns svg .stn { fill:#0b1524; stroke:var(--muted); stroke-width:2; }
    .cz.ns svg .stn.on { fill:var(--ac); stroke:var(--ac); }
    .cz.ns svg .num { font:700 22px var(--mono); fill:var(--muted); }
    .cz.ns svg .stn.on:not(.cr-reveal-future) + .num { fill:#07111d; }
    .cz.ns svg .lbl { font:600 19px var(--mono); letter-spacing:.12em; fill:var(--ink); }
    .cz.ns svg .core { font:750 96px var(--display); letter-spacing:-.06em; fill:var(--ac); }
    .cz.ns svg .sub { font:500 17px var(--mono); letter-spacing:.12em; fill:var(--muted); }
    .cz.ns svg .beam { fill:none; stroke:var(--ac); stroke-width:10; stroke-linecap:round; stroke-opacity:.55; transform-box:view-box; transform-origin:320px 270px; animation:cz-orbit 9s linear infinite; }
    .cz.ns .ns-close { grid-column:1 / -1; display:flex; flex-wrap:wrap; align-items:baseline; gap:12px 30px; font-size:24px; }
    .cz.ns .ns-close .ns-ctx { flex-basis:100%; font:400 19px/1.45 var(--mono); color:var(--muted); }
    .cz.ns .ns-close .ns-ctx b { color:var(--ink); font-weight:600; }
    .cz.ns svg .cr-reveal-current { outline:none; transform:none; }
    @media(prefers-reduced-motion:reduce) { .cz.ns svg .beam { animation:none; } }
    html.motion-off .cz.ns svg .beam { animation:none; }
  `,
  build: ({ h, s, head, foot, link, step, stage }) => {
    const data = window.Coz3Inventory;
    const agents = data.files.filter(f => f.category === "compiled-agent").length;
    // The title's loop (observe → investigate → verify → review), redrawn as four task-card fields.
    const fields = [
      ["observe", "Reproducible input", "one .smt2 file · Z3 revision · options"],
      ["investigate", "Explicit baseline", "today’s answer and time on that revision"],
      ["verify", "Stop condition", "replay agrees and gates pass, or budget spent"],
      ["review", "Evidence a reviewer can use", "a proposal, or “not enough evidence to fix”"],
    ];
    const C = [320, 270], R = 200;
    const pt = k => { const a = -Math.PI / 2 + k * Math.PI / 2; return [C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)]; };
    const arc = k => { const [x0, y0] = pt(k), [x1, y1] = pt(k + 1); return `M${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}`; };
    const lblAt = [[320, 42, "middle"], [548, 276, "start"], [320, 516, "middle"], [92, 276, "end"]];
    const station = k => {
      const [x, y] = pt(k), [lx, ly, anchor] = lblAt[k];
      return s("g", {},
        s("circle", { class: "stn", cx: x, cy: y, r: 24 }),
        step(k + 1, s("circle", { class: "stn on", cx: x, cy: y, r: 24 })),
        s("text", { class: "num", x, y: y + 8, "text-anchor": "middle" }, String(k + 1)),
        s("text", { class: "lbl", x: lx, y: ly, "text-anchor": anchor }, fields[k][0].toUpperCase()));
    };
    const ring = s("svg", { viewBox: "0 0 640 540", role: "img", "aria-label": "Illustrative loop recalled from the title slide: observe, investigate, verify, review. Each station lights as its task-card field is added; at review the loop closes back to observe." },
      s("circle", { class: "rim", cx: C[0], cy: C[1], r: R }),
      s("circle", { class: "rim in", cx: C[0], cy: C[1], r: R - 50 }),
      step(2, s("path", { class: "arc", d: arc(0) })),
      step(3, s("path", { class: "arc", d: arc(1) })),
      step(4, s("path", { class: "arc", d: arc(2) })),
      step(4, s("path", { class: "arc", d: arc(3) })),
      step(5, s("path", { class: "beam", d: `M${pt(0)[0]} ${pt(0)[1]}A${R} ${R} 0 0 1 ${C[0] + R * Math.cos(-Math.PI / 4)} ${C[1] + R * Math.sin(-Math.PI / 4)}` })),
      ...fields.map((_, k) => station(k)),
      s("text", { class: "core", x: C[0], y: C[1] + 22, "text-anchor": "middle" }, "Z3"),
      s("text", { class: "sub", x: C[0], y: C[1] + 66, "text-anchor": "middle" }, "OBSERVE → REVIEW"));
    const row = k => step(k + 1, h("div", { class: `ns-row${k === 3 ? " peak" : ""}` },
      h("i", {}, String(k + 1)), h("b", {}, fields[k][1]), h("span", {}, fields[k][2])));
    const el = h("section", { class: "slide cz ns" },
      head("One task, reviewable evidence / your next experiment", "Start small: one falsifiable task that ends in reviewable evidence."),
      h("div", { class: "body" },
        h("div", { class: "ns-card" },
          h("p", { class: "ns-tag" }, h("b", {}, "Illustrative"), " · task card for one agent run"),
          ...fields.map((_, k) => row(k))),
        h("div", { class: "ns-ring" }, ring),
        step(5, h("div", { class: "ns-close" },
          link("Open CoZ3 ↗", "https://z3prover.github.io/coz3/"),
          link("Explore the workflow map ↗", "https://z3prover.github.io/coz3/workflows_graph.html"),
          link(`Read the ${agents} public agent workflows ↗`, data.source),
          h("p", { class: "ns-ctx" }, "Examples to borrow: ", h("b", {}, `${agents} of ${data.files.length}`), ` ${data.repository} workflow files are compiled agents · MEASURED census @ ${data.revision.slice(0, 7)}, ${data.snapshot} · files, not runs`)))),
      foot("G  revisit the map", "N  speaker notes", "C  conversation captions", "Made with Cracktro v0.4.4", link("Sources + refresh instructions ↗", "./README.md")));
    return { group: "finale", notes: `What: The title's loop returns as a task card. Each station adds one field: reproducible input (observe), explicit baseline (investigate), stop condition (verify), evidence a reviewer can use (review). The loop closes at review even when the outcome is "not enough evidence to fix."\nWhy: A falsifiable task can fail visibly, so an agent's work stays inspectable; the finale ties together the replay kit, routing, gates and the authority line from earlier slides.\nWhen: Steps 1-4 build the card and light the ring; step 5 adds links and measured context. The card and loop are ILLUSTRATIVE. The census line is MEASURED: ${agents} of ${data.files.length} direct-child workflow files in public ${data.repository} at ${data.revision} (snapshot ${data.snapshot}) are compiled agent .lock.yml files; presence is not enablement, success or adoption.`, ...stage(el, 5) };
  },
});
