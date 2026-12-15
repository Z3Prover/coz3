CracktroDeck.slide({
  id: "performance",
  css: `
    .cz.pf h2 { font-size:60px; max-width:1680px; }
    .cz.pf .body { display:grid; grid-template-rows:minmax(0,1fr) auto; gap:12px; min-height:0; }
    .cz.pf .pf-stage { position:relative; min-height:0; }
    .cz.pf .pf-stage > * { position:absolute; inset:0; }
    .cz.pf svg { width:100%; height:100%; display:block; overflow:visible; }
    .cz.pf svg text { font:500 17px var(--mono); fill:var(--muted); }
    .cz.pf svg .gl { font:650 23px var(--sans); fill:var(--ink); }
    .cz.pf svg .cap { font:600 17px var(--mono); letter-spacing:.1em; fill:var(--muted); }
    .cz.pf svg .n { font:700 30px var(--mono); fill:var(--ink); }
    .cz.pf svg .n.hi, .cz.pf svg .hi { fill:var(--ac); }
    .cz.pf svg .peak { font:680 26px var(--sans); fill:var(--ac); }
    .cz.pf svg .rel { font:650 24px var(--sans); fill:var(--ink); }
    .cz.pf svg .band { fill:color-mix(in srgb, var(--ink) 7%, transparent); stroke:none; }
    .cz.pf svg .gate { stroke:var(--ink); stroke-opacity:.8; stroke-width:4; }
    .cz.pf svg .drop { stroke:var(--muted); stroke-opacity:.6; stroke-width:1.6; stroke-dasharray:4 5; fill:none; }
    .cz.pf svg .c { fill:var(--ink); fill-opacity:.78; }
    .cz.pf svg .c.win { fill:var(--ac); fill-opacity:1; }
    .cz.pf svg .x { fill:none; stroke:var(--muted); stroke-width:2; }
    .cz.pf svg .ring { fill:none; stroke:var(--ac); stroke-width:2.5; }
    .cz.pf svg .brace { fill:none; stroke:var(--ink); stroke-opacity:.7; stroke-width:2; }
    .cz.pf .pf-census { font:400 19px/1.45 var(--mono); color:var(--muted); border-top:1px solid color-mix(in srgb, var(--muted) 45%, transparent); padding-top:10px; }
    .cz.pf .pf-census b { color:var(--ink); font-weight:600; }
  `,
  build: ({ h, s, head, foot, link, step, stage }) => {
    // Illustrative only: candidate counts surviving each gate. No measured speedup exists.
    const counts = [12, 9, 6, 4, 1];
    const gates = [
      ["Build", "compiles?", "don’t build"],
      ["Same answers", "differential run agrees?", "change an answer"],
      ["Re-profile", "hotspot cost moved?", "cost unmoved"],
      ["Wall time", "end-to-end faster?", "not faster overall"],
    ];
    const CX = [120, 470, 820, 1170, 1520], GX = [295, 645, 995, 1345], CY = 245, DY = 25, R = 9;
    const t = (x, y, str, cls = "", anchor = "middle") => s("text", { x, y, class: cls, "text-anchor": anchor }, str);
    const ys = n => Array.from({ length: n }, (_, i) => CY + (i - (n - 1) / 2) * DY);
    const half = n => (n - 1) / 2 * DY + 18;
    const column = (k, win) => s("g", {},
      ...ys(counts[k]).map(y => s("circle", { class: win ? "c win" : "c", cx: CX[k], cy: y, r: win ? 14 : R })),
      t(CX[k], 420, String(counts[k]), win ? "n hi" : "n"));
    const band = k => s("path", { class: "band", d: `M${CX[k]} ${CY - half(counts[k])}L${CX[k + 1]} ${CY - half(counts[k + 1])}L${CX[k + 1]} ${CY + half(counts[k + 1])}L${CX[k]} ${CY + half(counts[k])}Z` });
    const gate = k => {
      const lost = counts[k] - counts[k + 1], gx = GX[k];
      const rings = Array.from({ length: lost }, (_, i) => {
        const x = gx + (i - (lost - 1) / 2) * 26, y = 470;
        return s("path", { class: "x", d: `M${x - 8} ${y - 8}L${x + 8} ${y + 8}M${x + 8} ${y - 8}L${x - 8} ${y + 8}` });
      });
      return s("g", {},
        t(gx, 30, gates[k][0].toUpperCase(), "cap"),
        t(gx, 58, gates[k][1], ""),
        s("line", { class: "gate", x1: gx, y1: 80, x2: gx, y2: 395 }),
        s("line", { class: "drop", x1: gx, y1: 400, x2: gx, y2: 452 }),
        ...rings,
        t(gx, 506, `${lost} ${gates[k][2]}`, ""));
    };
    const svg = (label, ...kids) => s("svg", { viewBox: "0 0 1680 600", preserveAspectRatio: "xMidYMid meet", ...(label ? { role: "img", "aria-label": label } : { "aria-hidden": "true" }) }, ...kids);
    const layer = (n, label, ...kids) => step(n, h("div", {}, svg(label, ...kids)));

    const inv = window.Coz3Inventory || { files: [], revision: "", snapshot: "" };
    const perfFiles = inv.files.filter(f => /deep|perf|profil/i.test(f.path));
    const named = perfFiles.length ? perfFiles.map(f => f.path.replace(".github/workflows/", "")).join(", ") : "none";

    const el = h("section", { class: "slide cz loop pf" },
      head("Every gate, or no claim / DeepScan → Deepperf", "A hotspot becomes a speedup claim only after every gate passes."),
      h("div", { class: "body" },
        h("div", { class: "pf-stage" },
          h("div", {}, svg("Illustrative: a profiled hotspot yields twelve candidate changes", column(0, false),
            t(CX[0], 30, "HOTSPOT", "cap"), t(CX[0], 58, "candidate changes", ""), t(CX[0], 470, "ILLUSTRATIVE", "cap hi"), t(CX[0], 494, "COUNTS", "cap hi"))),
          ...[0, 1, 2].map(k => layer(k + 1, `Illustrative gate ${gates[k][0]}: ${counts[k + 1]} of ${counts[k]} candidates continue`, band(k), gate(k), column(k + 1, false))),
          layer(4, "Illustrative wall-time gate: three candidates that passed re-profiling are not faster end to end; one survivor remains",
            band(3), gate(3), column(4, true), s("circle", { class: "ring", cx: CX[4], cy: CY, r: 26 }),
            t(GX[3] - 16, 130, "cheaper hotspot,", "peak", "end"), t(GX[3] - 16, 162, "same wall time", "peak", "end"),
            t(CX[4], 300, "may claim", "peak"), t(CX[4], 330, "a speedup", "peak")),
          layer(5, "Eleven rejected attempts are still reportable results",
            s("path", { class: "brace", d: `M${GX[0] - 70} 530L${GX[0] - 70} 545L${GX[3] + 70} 545L${GX[3] + 70} 530` }),
            t((GX[0] + GX[3]) / 2, 584, `${counts[0] - counts[4]} rejected attempts: each is still a reportable result`, "rel"))),
        step(5, h("p", { class: "pf-census" },
          `Public Z3 census · ${inv.revision.slice(0, 7)} · ${inv.snapshot} · ${inv.files.length} workflow files · named DeepScan, Deepperf or profiling: `,
          h("b", {}, named), " — these gates are a contract, not a configured public pipeline."))),
      foot("ILLUSTRATIVE · candidate counts are schematic; no speedup is measured", link("Census snapshot ↗", "./data/public-inventory.json")));
    return { group: "loop", notes: "What: An illustrative sieve. A profiled hotspot (DeepScan) yields twelve candidate changes (Deepperf); each gate (build, differential answers, re-profile, end-to-end wall time) drops some, and only the one that passes all four may carry a speedup claim.\nWhy: Every gate catches a different failure. The peak is the wall-time gate: a change can make the hotspot cheaper and leave the run no faster. Rejected attempts are still reportable results, not silent failures.\nWhen: Pause at the wall-time gate before the release. Counts are schematic; no speedup was measured. The public census at the pinned revision has no workflow file named DeepScan, Deepperf or profiling, so present the gates as a contract, not as a running pipeline. compare-stats-anomaly-reporter.lock.yml reports benchmark anomalies; it is a signal source, not a gate.", ...stage(el, 5) };
  },
});
