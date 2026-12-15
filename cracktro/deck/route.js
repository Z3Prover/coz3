CracktroDeck.slide({
  id: "route",
  css: `
    .cz.rt h2 { font-size:58px; max-width:1700px; }
    .cz.rt .body { display:grid; min-height:0; margin-top:8px; }
    .cz.rt svg { width:100%; height:100%; display:block; overflow:visible; }
    .cz.rt svg text { font:400 22px var(--sans); fill:var(--muted); }
    .cz.rt svg .in { font:650 28px var(--sans); fill:var(--ink); }
    .cz.rt svg .box { fill:none; stroke:var(--ink); stroke-width:3; }
    .cz.rt svg .hub { fill:var(--ink); }
    .cz.rt svg .hubt { font:700 18px var(--mono); letter-spacing:.14em; fill:var(--ink); }
    .cz.rt svg .wire { fill:none; stroke:var(--ink); stroke-opacity:.7; stroke-width:4; }
    .cz.rt svg .rt-ah { fill:var(--ink); }
    .cz.rt svg .rt-ahac { fill:var(--ac); }
    .cz.rt svg .sig { font:700 30px var(--mono); fill:var(--ink); }
    .cz.rt svg .agent { font:650 26px var(--sans); fill:var(--ink); }
    .cz.rt svg .ask { font:italic 500 22px var(--sans); fill:var(--muted); }
    .cz.rt svg .track { stroke:var(--muted); stroke-opacity:.45; stroke-width:2; stroke-dasharray:3 7; }
    .cz.rt svg .xl { font:500 23px var(--sans); fill:var(--ink); transition:fill .4s ease, font-weight .4s ease; }
    .cz.rt svg .dot { fill:var(--ink); transition:opacity .4s ease; }
    .cz.rt svg .mk { opacity:0; transition:opacity .4s ease; }
    .cz.rt svg .mk.patch { fill:var(--ac); stroke:var(--ac); stroke-width:2; }
    .cz.rt svg .mk.write { fill:none; stroke:var(--muted); stroke-width:3; }
    .cz.rt svg .ask2 { font:600 26px var(--sans); fill:var(--ink); }
    .cz.rt svg .ans { font:760 44px var(--display); letter-spacing:-.02em; fill:var(--ac); }
    .cz.rt svg .key { font:500 20px var(--mono); fill:var(--muted); }
    .cz.rt svg .back { fill:none; stroke:var(--ac); stroke-width:3.5; stroke-dasharray:8 6; }
    .cz.rt svg .rel { font:650 26px var(--sans); fill:var(--ink); }
    .cz.rt svg .cr-reveal-future { opacity:0; }
    .cz.rt .cr-reveal-item.cr-reveal-current { outline:none; transform:none; }
    .cz.rt:has(.rt-peak:not(.cr-reveal-future)) svg .dot { opacity:0; }
    .cz.rt:has(.rt-peak:not(.cr-reveal-future)) svg .mk { opacity:1; }
    .cz.rt:has(.rt-peak:not(.cr-reveal-future)) svg .rt-q { opacity:0; }
    .cz.rt:has(.rt-peak:not(.cr-reveal-future)) svg .xl.w { fill:var(--muted); }
    .cz.rt:has(.rt-peak:not(.cr-reveal-future)) svg .xl.p { font-weight:700; }
  `,
  build: ({ h, s, foot, link, step, stage }) => {
    const inv = window.Coz3Inventory || { files: [], revision: "", snapshot: "" };
    const named = inv.files.filter(f => /quickfix|deep-?unknown|deep-?scan|deep-?perf/i.test(f.path)).map(f => f.path.split("/").pop());
    const census = named.length
      ? `Public Z3 census (${inv.revision.slice(0, 7)} · ${inv.snapshot}) names ${named.join(", ")}`
      : `No such agent workflow among ${inv.files.length} public Z3 files (${inv.revision.slice(0, 7)} · ${inv.snapshot})`;

    const t = (x, y, str, cls = "", anchor = "start") => s("text", { x, y, class: cls, "text-anchor": anchor }, str);
    const ah = (id, cls) => s("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" }, s("path", { class: cls, d: "M0 0L10 5L0 10z" }));
    // Hub fan-out. Every exit starts as a neutral dot; at the peak each becomes a patch square or a write-up ring (shape, not colour, carries the claim).
    const HX = 370, HY = 240, LX = 500, XS = [930, 1180, 1430];
    const lanes = [
      { y: 90, sig: "error", agent: "Quickfix", ask: "Reproducible?", exits: [["patch", 1], ["not reproduced"], ["harness fault"]] },
      { y: 240, sig: "slow", agent: "Deepperf", ask: "Where's the time?", exits: [["gated speedup", 1], ["rejected"]] },
      { y: 390, sig: "unknown", agent: "Deepunknown", ask: "Limit expected?", exits: [["bug → Quickfix"], ["seed-dependent"], ["limit explained"]] },
    ];
    const exit = (x, y, [label, patch]) => s("g", {},
      s("circle", { class: "dot", cx: x, cy: y, r: 7 }),
      patch ? s("rect", { class: "mk patch", x: x - 12, y: y - 12, width: 24, height: 24, rx: 3 }) : s("circle", { class: "mk write", cx: x, cy: y, r: 11 }),
      t(x + 24, y + 8, label, `xl ${patch ? "p" : "w"}`));
    const lane = L => s("g", {},
      s("path", { class: "wire", d: `M${HX + 32} ${HY}C${HX + 80} ${HY} ${LX - 80} ${L.y} ${LX - 14} ${L.y}`, "marker-end": "url(#rt-ah)" }),
      t(LX, L.y - 6, L.sig, "sig"),
      t(LX + L.sig.length * 19 + 16, L.y - 6, L.agent, "agent"),
      t(LX, L.y + 28, L.ask, "ask"),
      s("line", { class: "track", x1: XS[0] - 36, y1: L.y, x2: XS[0] - 16, y2: L.y }),
      ...L.exits.slice(1).map((_, i) => s("line", { class: "track", x1: XS[i] + 190, y1: L.y, x2: XS[i + 1] - 16, y2: L.y })),
      ...L.exits.map((E, i) => exit(XS[i], L.y, E)));
    const svg = s("svg", { viewBox: "0 40 1720 455", preserveAspectRatio: "xMidYMid meet", role: "img",
      "aria-label": "Illustrative router. One solver signal enters a hub and is routed by kind into three lanes with eight exits in total. Error goes to Quickfix: reproducible? Exits: patch, not reproduced, harness fault. Slow goes to Deepperf: where is the time? Exits: gated speedup, or rejected. Unknown goes to Deepunknown: is the limit expected? Exits: bug handed to Quickfix, seed-dependent, limit explained. Asked how many exits end in a patch, the answer is two of eight, drawn as squares; the other six are write-ups drawn as rings. Unknown has no patch exit: a confirmed bug goes back to Quickfix." },
      s("defs", {}, ah("rt-ah", "rt-ah"), ah("rt-ahac", "rt-ahac")),
      s("rect", { class: "box", x: 40, y: HY - 44, width: 250, height: 88, rx: 14 }),
      t(165, HY + 10, "one solver signal", "in", "middle"),
      s("path", { class: "wire", d: `M290 ${HY}L${HX - 44} ${HY}`, "marker-end": "url(#rt-ah)" }),
      s("circle", { class: "hub", cx: HX, cy: HY, r: 32 }),
      t(HX, HY - 50, "ROUTE", "hubt", "middle"),
      step(1, s("g", {}, ...lanes.map(lane), t(XS[0] - 36, 476, "How many of these 8 exits end in a patch?", "ask2 rt-q"))),
      step(2, s("g", { class: "rt-peak" },
        t(XS[0] - 36, 480, "2 of 8.", "ans"),
        s("rect", { class: "mk patch", x: XS[0] + 140, y: 458, width: 20, height: 20, rx: 3, style: "opacity:1" }), t(XS[0] + 170, 476, "patch", "key"),
        s("circle", { class: "mk write", cx: XS[0] + 270, cy: 468, r: 10, style: "opacity:1" }), t(XS[0] + 292, 476, "write-up", "key"))),
      step(3, s("g", {},
        s("path", { class: "back", d: `M${XS[0] - 14} 376C${XS[0] - 70} 290 ${XS[0] - 70} 190 ${XS[0] - 18} 108`, "marker-end": "url(#rt-ahac)" }),
        t(40, 350, "Unknown never patches:", "rel"),
        t(40, 384, "its bug goes back to Quickfix.", "rel"))));

    const el = h("section", { class: "slide cz loop rt" },
      h("header", {}, h("p", { class: "eyebrow" }, h("span", { class: "kicker" }, "Few exits end in a patch")), h("h2", {}, "Route before you fix: of eight exits, only two end in a patch.")),
      h("div", { class: "body" }, svg),
      foot("ILLUSTRATIVE routing", census, link("Census ↗", "./data/public-inventory.json")));
    return { group: "loop", notes: "What: A router. One solver signal enters the hub and fans out by kind: error to Quickfix, slow to Deepperf (DeepScan finds the candidate first), unknown to Deepunknown. Each lane ends in its allowed exits, eight in all, drawn first as neutral dots.\nWhy: Ask the room how many exits end in a patch before revealing: two of eight (squares), a reproduced bug's patch with a test and a speedup only after every gate passes. The other six end in a write-up (rings). Unknown has no patch exit at all: not decided is not wrong, some logical fragments have no complete decision procedure, and a confirmed bug is handed back to Quickfix.\nWhen: Pause on the hub, reveal the lanes and pose the question, reveal 2 of 8, then the hand-back arc. The next two slides zoom into the error and slow lanes. Everything is illustrative: no run, fix rate or outcome is shown. The public Z3Prover/z3 workflow census at a15196e (2026-12-14) contains no workflow file named Quickfix, Deepunknown, DeepScan or Deepperf; these are CoZ3 bench workflows described conceptually.", ...stage(el, 3) };
  },
});