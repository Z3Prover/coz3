// Title: a demo opening. Illustrative signal particles run observe → investigate → verify and stop at a review gate.
CracktroDeck.slide({
  id: "title",
  css: `
    .cz.tt { padding:84px 120px 96px; grid-template-rows:auto 1fr auto; gap:0; --tt-bg:#07111d; }
    body.light .cz.tt { --tt-bg:#ffffff; }
    .cz.tt .eyebrow { margin-bottom:26px; }
    .cz.tt h1 { font:800 132px/1 var(--display); letter-spacing:-.045em; }
    .cz.tt h1 .line { display:block; }
    .cz.tt h1 .tt-l2 { font-size:76px; line-height:1.12; letter-spacing:-.03em; margin-top:8px; }
    .cz.tt h1 .tt-l2 .ch { color:var(--ac); }
    .active.cz.tt h1 .ch { animation:settle .7s cubic-bezier(.2,.9,.2,1) both calc(var(--i) * 18ms + .1s); }
    .cz.tt .tt-kick { margin-top:26px; }
    .cz.tt .tt-run { align-self:center; display:grid; gap:14px; }
    .cz.tt svg { display:block; width:1680px; height:300px; overflow:visible; }
    .cz.tt svg .rail { stroke:var(--muted); stroke-opacity:.45; stroke-width:3; fill:none; }
    .cz.tt svg .rail.after { stroke-dasharray:4 12; }
    .cz.tt svg .run { stroke:var(--ac); stroke-width:4; fill:none; stroke-linecap:round; opacity:0; transition:opacity .5s ease; }
    .cz.tt svg .run.on { opacity:.7; }
    .cz.tt svg .stn { fill:color-mix(in srgb, var(--ac) 8%, transparent); stroke:var(--muted); stroke-width:2; transition:fill .4s ease, stroke .4s ease; }
    .cz.tt svg .on .stn { fill:var(--ac); stroke:var(--ac); }
    .cz.tt svg .num { font:700 22px var(--mono); fill:var(--muted); }
    .cz.tt svg .on .num { fill:var(--tt-bg); }
    .cz.tt svg .lbl { font:600 20px var(--mono); letter-spacing:.12em; fill:var(--muted); transition:fill .4s ease; }
    .cz.tt svg .on .lbl { fill:var(--ink); }
    .cz.tt svg .sub { font:400 18px var(--mono); fill:var(--muted); }
    .cz.tt svg .src { font:500 17px var(--mono); letter-spacing:.12em; fill:var(--muted); }
    .cz.tt svg .gate { fill:none; stroke:var(--muted); stroke-width:3; transition:stroke .4s ease, fill .4s ease; }
    .cz.tt svg .on .gate { stroke:var(--ac); stroke-width:5; fill:color-mix(in srgb, var(--ac) 22%, transparent); }
    .cz.tt svg .who { fill:none; stroke:var(--muted); stroke-width:3; }
    .cz.tt svg .p { fill:var(--muted); }
    .cz.tt svg .p.work, .cz.tt svg .p.prop { fill:var(--ac); }
    .cz.tt svg .p.none { fill:none; stroke:var(--ac); stroke-width:3; }
    .cz.tt .tt-cap { display:flex; flex-wrap:wrap; gap:8px 28px; align-items:baseline; font:400 21px/1.45 var(--mono); color:var(--muted); }
    .cz.tt .tt-cap b { color:var(--ac); font-weight:600; letter-spacing:.08em; }
    .cz.tt .tt-peak { font:600 30px/1.3 var(--display); color:var(--ink); }
    .cz.tt .tt-peak span { color:var(--muted); font:400 21px/1.45 var(--mono); margin-left:14px; }
    .cz.tt .tt-peak svg.tt-g { display:inline-block; width:22px; height:22px; vertical-align:-3px; overflow:visible; }
    .cz.tt .tt-ctx { font:400 19px/1.45 var(--mono); color:var(--muted); }
    .cz.tt .tt-ctx b { color:var(--ink); font-weight:600; }
    .cz.tt .foot { margin-top:18px; }
    .cz.tt .cr-reveal-item.cr-reveal-future { opacity:0; }
    .cz.tt .cr-reveal-item.cr-reveal-current { outline:none; transform:none; }
    @media(prefers-reduced-motion:reduce) { .cz.tt h1 .ch { animation:none !important; } }
    html.motion-off .cz.tt h1 .ch { animation:none !important; }
  `,
  build: ({ h, s, letters, resetIndex, step, stage, foot, link }) => {
    const data = window.Coz3Inventory;
    const agents = data.files.filter(f => f.category === "compiled-agent").length;
    const RAIL = 150, OBS = 190, INV = 540, VER = 890, GATE = 1250, WHO = 1570;
    // The finale's loop, unrolled: same stations, same order.
    const stations = [
      [OBS, "OBSERVE", "input · revision · options"],
      [INV, "INVESTIGATE", "an agent takes one question"],
      [VER, "VERIFY", "replay + gates"],
    ];
    const lit = [0, 2, 3, 3];
    const stnEls = stations.map(([x, name, sub], k) => s("g", {},
      s("circle", { class: "stn", cx: x, cy: RAIL, r: 26 }),
      s("text", { class: "num", x, y: RAIL + 8, "text-anchor": "middle" }, String(k + 1)),
      s("text", { class: "lbl", x, y: RAIL - 50, "text-anchor": "middle" }, name),
      s("text", { class: "sub", x, y: RAIL + 62, "text-anchor": "middle" }, sub)));
    const gateEl = s("g", {},
      s("rect", { class: "gate", x: GATE - 9, y: RAIL - 86, width: 18, height: 172, rx: 9 }),
      s("text", { class: "lbl", x: GATE, y: RAIL - 106, "text-anchor": "middle" }, "4 · REVIEW"));
    const runs = [[OBS, INV], [INV, VER], [VER, GATE - 40]].map(([a, b]) => s("path", { class: "run", d: `M${a + 30} ${RAIL}H${b - 30}` }));
    const N = 12, kind = i => (i % 3 === 2 ? "none" : "prop");
    const shapes = { sig: "M-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0", work: "M-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0", prop: "M0-14L14 0L0 14L-14 0Z", none: "M-11 0a11 11 0 1 0 22 0a11 11 0 1 0-22 0" };
    const parts = Array.from({ length: N }, () => s("path", { class: "p", d: shapes.sig, opacity: 0 }));
    const svg = s("svg", { viewBox: "0 0 1680 300", role: "img", "aria-label": "Illustrative signal flow, not a recorded run: benchmark signals enter at observe, an agent investigates, verification sorts each run into a proposal with evidence (diamond) or not enough evidence to fix (hollow circle), and every run stops and queues at the review gate; past the gate, people decide." },
      s("text", { class: "src", x: 0, y: RAIL - 50 }, "SIGNALS"),
      s("path", { class: "rail", d: `M0 ${RAIL}H${GATE - 10}` }),
      s("path", { class: "rail after", d: `M${GATE + 30} ${RAIL}H${WHO - 50}` }),
      ...runs, ...stnEls, gateEl,
      s("g", {},
        s("circle", { class: "who", cx: WHO, cy: RAIL - 22, r: 16 }),
        s("path", { class: "who", d: `M${WHO - 30} ${RAIL + 30}a30 26 0 0 1 60 0` }),
        s("text", { class: "lbl", x: WHO, y: RAIL - 70, "text-anchor": "middle" }, "PEOPLE"),
        s("text", { class: "sub", x: WHO, y: RAIL + 62, "text-anchor": "middle" }, "decide what merges")),
      ...parts);

    const place = (p, x, y, shape, o) => {
      if (p._d !== shape) p.setAttribute("d", shapes[shape]), p.setAttribute("class", `p ${shape}`), (p._d = shape);
      p.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      p.setAttribute("opacity", o.toFixed(2));
    };
    const shapeAt = (x, i) => (x >= VER ? kind(i) : x >= INV ? "work" : "sig");
    // Steps 0-1: a looping stream absorbed at the furthest lit station.
    const V = 0.5;
    let P = 3600;
    const stream = (e, target, still) => parts.forEach((p, i) => {
      if (still) {
        const gap = (target - 50) / (N - 1), keep = Math.ceil(46 / gap), x = 20 + gap * i;
        return place(p, x, RAIL, shapeAt(x, i), i % keep === 0 ? 1 : 0);
      }
      const t0 = (i * P) / N;
      if (e < t0) return place(p, -10, RAIL, "sig", 0);
      const x = -10 + V * ((e - t0) % P);
      place(p, Math.min(x, target), RAIL, shapeAt(Math.min(x, target - 1), i), x <= target ? 1 : Math.max(0, 1 - (x - target) / 40));
    });
    // Step 2+: one finite burst; every run stops in a queue slot before the gate.
    const slot = i => [GATE - 32 - Math.floor(i / 4) * 34, RAIL + ((i % 4) - 1.5) * 34];
    const ease = u => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2);
    const burst = e => parts.forEach((p, i) => {
      const [sx, sy] = slot(i), x = -10 + 0.6 * (e - i * 220);
      if (x < -10) return place(p, -10, RAIL, "sig", 0);
      const u = Math.min(1, Math.max(0, (x - (sx - 60)) / 60));
      place(p, x < sx - 60 ? x : sx - 60 + 60 * u, RAIL + (sy - RAIL) * ease(u), shapeAt(Math.min(x, sx), i), 1);
    });

    const glyph = (d, cls) => s("svg", { class: "tt-g", viewBox: "-16 -16 32 32", "aria-hidden": "true" }, s("path", { class: `p ${cls}`, d }));
    let cur = 0, start = 0, peakStart = 0;
    const draw = t => {
      const still = CracktroDeck.reducedMotion() || t == null;
      if (cur >= 2) return burst(still ? Infinity : t - peakStart);
      P = cur === 0 ? 1600 : 3600;
      const e = Math.min(t - start, CracktroDeck.animationLoops() * P - 1);
      stream(still ? 0 : e, cur === 0 ? OBS : VER, still);
    };
    const onStep = i => {
      const prev = cur, now = CracktroDeck.now();
      cur = i;
      start = now;
      if (i >= 2 && prev < 2) peakStart = i === 2 ? now : -1e9;
      stnEls.forEach((g, k) => g.classList.toggle("on", k <= lit[i]));
      gateEl.classList.toggle("on", lit[i] >= 3);
      runs.forEach((r, k) => r.classList.toggle("on", k < lit[i]));
      draw(CracktroDeck.reducedMotion() ? null : now);
    };

    resetIndex();
    const el = h("section", { class: "slide cz tt" },
      h("header", {},
        h("p", { class: "eyebrow" }, "CoZ3 / agentic workflows / an interactive field guide"),
        h("h1", {}, letters("Evidence before autonomy:", "l-grad"), letters("every agent run stops at review", "tt-l2")),
        h("p", { class: "kicker tt-kick" }, "Agents propose · people decide")),
      h("div", { class: "tt-run" },
        svg,
        h("p", { class: "tt-cap" }, h("b", {}, "ILLUSTRATIVE"), "signal flow, not a recorded run"),
        step(2, h("p", { class: "tt-peak" }, "Nothing passes the gate on its own.",
          h("span", {}, glyph(shapes.prop, "prop"), " proposal with evidence · ", glyph(shapes.none, "none"), " “not enough evidence to fix”"))),
        step(3, h("p", { class: "tt-ctx" }, "Real, readable agents: ", h("b", {}, `${agents} of ${data.files.length}`),
          ` workflow files in ${data.repository} are compiled agent workflows · MEASURED file count @ ${data.revision.slice(0, 7)}, ${data.snapshot} · files, not runs · `,
          link("browse ↗", data.source)))),
      foot("→ / SPACE  build the story", "G  slide map", "C  captions", "N  notes", "Q  less motion", "M  opt-in sound"));
    el.style.setProperty("--lg", "var(--ac)");
    const base = stage(el, 3, onStep);
    return {
      group: "title",
      notes: `What: The talk's thesis as a demo opening. Signals enter at observe, an agent investigates one question, verification sorts each run into a proposal with evidence or "not enough evidence to fix", and every run stops at the review gate. People decide what merges.\nWhy: Autonomy is useful when evidence and review make the agent's work inspectable; the finale redraws this same loop as a task card.\nWhen: Step 1 lights investigate and verify; step 2 is the peak, the gate holds every run; step 3 adds measured context. The particle flow is ILLUSTRATIVE, not a recorded run. The census line is MEASURED: ${agents} of ${data.files.length} direct-child workflow files in public ${data.repository} at ${data.revision} (snapshot ${data.snapshot}) are compiled agent .lock.yml files; presence is not enablement, success or adoption.`,
      ...base,
      tick(t) { draw(CracktroDeck.reducedMotion() ? null : t); },
      still() { base.still(); draw(null); },
    };
  },
});
