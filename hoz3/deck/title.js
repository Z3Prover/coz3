// Hero: a λ-pivoted gauge replays Z3's 105 measured THF totals and sweeps past Vampire's fixed 2,390 notch.
(() => {
  // HOZ3_PROGRESS.md at Z3Prover/z3@geoff 1cab5fbd (hoz3/refresh/progress-vs-vampire.md §4): Z3 solved per run.
  const RUNS = [2078, 2040, 2011, 2088, 2085, 2088, 2090, 2093, 2092, 2091, 2102, 2103, 2103, 2108, 2110, 2110, 2114,
    2119, 2127, 2112, 2131, 2132, 2132, 2141, 2140, 2153, 2152, 2149, 2153, 2154, 2151, 2148, 2142, 2164, 2162, 2154,
    2182, 2189, 2199, 2200, 2194, 2242, 2239, 2241, 2243, 2235, 2241, 2249, 2251, 2253, 2255, 2256, 2253, 2257, 2265,
    2263, 2264, 2267, 2258, 2271, 2272, 2275, 2279, 2278, 2277, 2281, 2285, 2286, 2283, 2286, 2292, 2295, 2291, 2295,
    2302, 2306, 2312, 2311, 2316, 2316, 2311, 2318, 2323, 2355, 2350, 2356, 2355, 2372, 2398, 2401, 2400, 2412, 2416,
    2411, 2441, 2454, 2453, 2441, 2451, 2440, 2447, 2447, 2451, 2451, 2450];
  const VAMPIRE = 2390, SUITE = 4495, CROSS = 88, PEAK = 95, LAST = RUNS.length - 1;
  const STOPS = [0, CROSS, LAST];
  const NAMES = { 0: "baseline", [CROSS]: "Lambda lifting", 95: "Point induction (peak)", 104: "Endofunction commutativity" };
  const LO = 2000, HI = 2500, A0 = 150, SPAN = 240, CX = 400, CY = 400, R = 300, SWEEP_MS = 5200;
  const ang = v => A0 + SPAN * (v - LO) / (HI - LO);
  const pt = (deg, r) => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)];
  // measurements.js is not loaded by index.html; fall back to a plain thousands separator.
  const fmt = n => window.CracktroMeasurements ? window.CracktroMeasurements.format({ value: n, digits: 0 })
    : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const arcPath = (a, b, r) => {
    const [x0, y0] = pt(a, r), [x1, y1] = pt(b, r);
    return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  };
  const ARC_LEN = Math.PI * R * SPAN / 180;

  const css = `
    .ti { position: absolute; inset: 0; color: var(--chalk); font: 400 36px/1.35 var(--sans); }
    .ti-text { position: absolute; left: 140px; top: 170px; width: 900px; display: grid; gap: 30px; }
    .ti-kicker { margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--both); }
    .ti h1 { margin: 0; display: grid; gap: 4px; font: 800 220px/0.95 var(--display); --lg: var(--z3); }
    .ti h1 .ti-sub { font: 700 88px/1.05 var(--display); color: var(--chalk); }
    .ti-tag { margin: 0; max-width: 860px; color: var(--both); }
    .ti-tag b { color: var(--chalk); font-weight: 700; transition: color 0.4s; }
    .ti-tag.won b { color: var(--z3); }
    .ti-cue { margin: 18px 0 0; font: 500 24px/1.2 var(--mono); color: var(--both); }
    .ti-src { position: absolute; left: 140px; bottom: 120px; margin: 0; width: 1640px; font: 400 20px/1.3 var(--mono); color: var(--both); opacity: 0.85; }
    .ti-dial { position: absolute; right: 90px; top: 130px; width: 800px; height: 800px; overflow: visible; }
    .ti-track { fill: none; stroke: var(--both); stroke-opacity: 0.18; stroke-width: 34; }
    .ti-fill { fill: none; stroke: var(--z3); stroke-width: 34; stroke-linecap: butt; }
    .ti-tick { stroke: var(--both); stroke-opacity: 0.55; stroke-width: 2; }
    .ti-tick.major { stroke-width: 3; stroke-opacity: 0.8; }
    .ti-ticklbl { fill: var(--both); font: 500 20px var(--mono); text-anchor: middle; dominant-baseline: middle; }
    .ti-vamp { stroke: var(--vampire); stroke-width: 7; stroke-linecap: round; }
    .ti-vamplbl { fill: var(--vampire); font: 700 24px var(--sans); text-anchor: end; paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; }
    .ti-leader { fill: none; stroke: var(--vampire); stroke-width: 2; stroke-opacity: 0.7; }
    .ti-noise { fill: none; stroke: var(--vampire); stroke-width: 10; stroke-opacity: 0.7; }
    .ti-cross { opacity: 0; }
    .ti-dial.ahead .ti-cross:not(.ti-peak), .ti-dial.peaked .ti-peak { opacity: 1; }
    .ti-cross line { stroke: var(--z3); stroke-width: 4; }
    .ti-cross text { fill: var(--z3); font: 600 18px var(--mono); text-anchor: end; dominant-baseline: middle; paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; }
    .ti-noiselbl { fill: var(--vampire); font: 600 18px var(--mono); text-anchor: middle; dominant-baseline: middle; paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; }
    .ti-vampsub { fill: var(--vampire); font: 500 19px var(--mono); text-anchor: end; }
    .ti-needle { stroke: var(--chalk); stroke-width: 5; stroke-linecap: round; }
    .ti-needlewrap { transition: none; }
    .ti-hub { fill: var(--slate); stroke: var(--z3); stroke-width: 4; }
    .ti-lambda { fill: var(--z3); font: 700 58px var(--display); text-anchor: middle; dominant-baseline: central; }
    .ti-count { fill: var(--chalk); font: 800 104px var(--display); text-anchor: middle; }
    .ti-countlbl { fill: var(--both); font: 500 22px var(--mono); text-anchor: middle; }
    .ti-run { fill: var(--both); font: 600 22px var(--mono); text-anchor: middle; }
    .ti-lead { fill: var(--both); font: 800 34px var(--sans); text-anchor: middle; }
    .ti-dial.clear .ti-lead { fill: var(--z3); }
    .ti-dial.ahead .ti-vamp { stroke-width: 9; }
  `;

  window.CracktroDeck.slide({
    id: "title",
    scope: true,
    css,
    build: ({ h, s, letters, stepper, TITLE }) => {
      const needle = s("g", { class: "ti-needlewrap" },
        s("line", { class: "ti-needle", x1: CX, y1: CY, x2: CX + R - 46, y2: CY }));
      const fill = s("path", { class: "ti-fill", d: arcPath(A0, A0 + SPAN, R), "stroke-dasharray": `${ARC_LEN} ${ARC_LEN}` });
      const count = s("text", { class: "ti-count", x: CX, y: CY + 190 }, fmt(RUNS[0]));
      const run = s("text", { class: "ti-run", x: CX, y: CY + 278 }, "");
      const lead = s("text", { class: "ti-lead", x: CX, y: CY + 326 }, "");
      const ca = ang(RUNS[CROSS]), [cx0, cy0] = pt(ca, R - 17), [cx1, cy1] = pt(ca, R - 40), [clx, cly] = pt(ca, R - 62);
      const cross = s("g", { class: "ti-cross" },
        s("line", { x1: cx0, y1: cy0, x2: cx1, y2: cy1 }),
        s("text", { x: clx - 8, y: cly - 20 }, `crossed · run ${CROSS + 1} · within ±10`));
      const pa = ang(RUNS[PEAK]), [px0, py0] = pt(pa, R - 17), [px1, py1] = pt(pa, R - 40), [plx, ply] = pt(pa, R - 62);
      const peak = s("g", { class: "ti-cross ti-peak" },
        s("line", { x1: px0, y1: py0, x2: px1, y2: py1 }),
        s("text", { x: plx, y: ply + 24 }, `peak ${fmt(RUNS[PEAK])} · run ${PEAK + 1}`));
      const ticks = [];
      for (let v = LO; v <= HI; v += 25) {
        const major = v % 100 === 0, a = ang(v);
        const [x0, y0] = pt(a, R + 22), [x1, y1] = pt(a, R + (major ? 40 : 32));
        ticks.push(s("line", { class: `ti-tick${major ? " major" : ""}`, x1: x0, y1: y0, x2: x1, y2: y1 }));
        if (major) { const [lx, ly] = pt(a, R + 68); ticks.push(s("text", { class: "ti-ticklbl", x: lx, y: ly }, fmt(v))); }
      }
      const va = ang(VAMPIRE), [vx0, vy0] = pt(va, R - 30), [vx1, vy1] = pt(va, R + 46);
      const dial = h("svg", { class: "ti-dial", viewBox: "0 0 800 800", role: "img",
        "aria-label": `Gauge from 2,000 to 2,500 solved THF problems: Z3's needle replays 105 measured runs from 2,078 to 2,450, passing Vampire 5.1.2's fixed 2,390 at Lambda lifting.` },
        s("path", { class: "ti-track", d: arcPath(A0, A0 + SPAN, R) }),
        fill, ...ticks,
        s("line", { class: "ti-vamp", x1: vx0, y1: vy0, x2: vx1, y2: vy1 }),
        s("path", { class: "ti-noise", d: arcPath(ang(VAMPIRE - 10), ang(VAMPIRE + 10), R - 26) }),
        s("text", { class: "ti-noiselbl", x: pt(ang(VAMPIRE - 20), R - 50)[0], y: pt(ang(VAMPIRE - 20), R - 50)[1] }, "±10"),
        s("path", { class: "ti-leader", d: `M${vx1.toFixed(1)} ${vy1.toFixed(1)} L790 156` }),
        s("text", { class: "ti-vamplbl", x: 790, y: 120 }, "Vampire 5.1.2"),
        s("text", { class: "ti-vampsub", x: 790, y: 146 }, `${fmt(VAMPIRE)} · fixed`),
        cross, peak,
        needle,
        s("circle", { class: "ti-hub", cx: CX, cy: CY, r: 52 }),
        s("text", { class: "ti-lambda", x: CX, y: CY + 2 }, "λ"),
        count,
        s("text", { class: "ti-countlbl", x: CX, y: CY + 240 }, `Z3 solved of ${fmt(SUITE)} THF`),
        run, lead);

      let tag = null;
      const show = (pos) => {
        const i = Math.max(0, Math.min(RUNS.length - 1, Math.floor(pos)));
        const f = Math.min(1, pos - i), v = i < RUNS.length - 1 ? RUNS[i] + (RUNS[i + 1] - RUNS[i]) * f : RUNS[i];
        let hw = 0; for (let k = 0; k <= i; k++) hw = Math.max(hw, RUNS[k]);
        hw = Math.max(hw, v);
        needle.setAttribute("transform", `rotate(${ang(v).toFixed(2)} ${CX} ${CY})`);
        fill.setAttribute("stroke-dashoffset", (ARC_LEN * (1 - (hw - LO) / (HI - LO))).toFixed(1));
        count.textContent = fmt(RUNS[i]);
        run.textContent = `run ${i + 1}/${RUNS.length}` + (NAMES[i] ? ` · ${NAMES[i]}` : "");
        const ahead = RUNS[i] > VAMPIRE;
        dial.classList.toggle("ahead", ahead);
        dial.classList.toggle("peaked", i >= PEAK);
        dial.classList.toggle("clear", RUNS[i] - VAMPIRE > 10);
        if (tag) tag.classList.toggle("won", i === RUNS.length - 1);
        const gap = RUNS[i] - VAMPIRE;
        lead.textContent = `${gap > 0 ? "+" : gap < 0 ? "−" : "±"}${fmt(Math.abs(gap))} vs Vampire`;
      };

      const cue = h("p", { class: "ti-cue" }, "");
      const CUES = ["Press → to replay the measured runs", "Press → is the lead beyond noise?", "Next → how does THF reach a first-order solver?"];
      let t0 = null, pos = 0, from = 0, to = 0;
      const ctl = stepper(2, {
        stillClass: "still",
        describe: [
          "The needle replays runs 1 to 89, dipping to 2,011, and first crosses Vampire's 2,390 at Lambda lifting with 2,398, inside the ±10 noise band.",
          "Runs 90 to 105 carry Z3 to a 2,454 peak and a final 2,450: 60 ahead, well beyond the noise.",
        ],
        onStep: (step, total, meta) => {
          cue.textContent = CUES[step];
          to = STOPS[step];
          if (step === 0 || meta.instant || meta.direction < 0 || window.CracktroDeck.reducedMotion()) { t0 = null; pos = to; show(pos); return; }
          from = STOPS[step - 1]; pos = from; show(pos); t0 = window.CracktroDeck.now();
        },
      });

      const el = h("section", { class: "slide ti" },
        h("div", { class: "ti-text" },
          h("p", { class: "ti-kicker" }, "Z3Prover · geoff branch presents"),
          h("h1", { "aria-label": TITLE }, letters("HOZ3", "l-grad"),
            h("span", { class: "ti-sub" }, "Higher-order Z3")),
          (tag = h("p", { class: "ti-tag" }, "In three days Z3 climbed from 2,078 to 2,450 TPTP THF solves and ",
            h("b", {}, "passed Vampire's 2,390"), " on the same 4,495 problems.")),
          cue),
        dial,
        h("p", { class: "ti-src" }, "TPTP v10.0.0 THF · 4,495 problems · 5 s · 105 measured Z3 runs, 16 workers, ±10 run-to-run noise · Vampire 5.1.2 measured once, 6 workers · gauge axis from 2,000 · HOZ3_PROGRESS.md at Z3Prover/z3@geoff 1cab5fb"));

      return {
        group: "title",
        notes: "What: HOZ3 is three days of higher-order work on Z3's TPTP frontend: the gauge replays 105 measured runs, 2,078 to 2,450 of 4,495 THF problems.\nWhy: The needle passes Vampire 5.1.2's fixed 2,390 at Lambda lifting (2,398, inside ±10 noise; paired rechecks confirm it at Cantor diagonal witnesses, 2,395) and ends +60.\nWhen: First press runs to the crossing (inside noise), second press to +60; then ask how a higher-order problem even reaches a first-order SMT solver.",
        el,
        ...ctl,
        tick() {
          if (t0 === null) return;
          const p = Math.min(1, (window.CracktroDeck.now() - t0) / (SWEEP_MS * (to - from) / LAST));
          const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          pos = from + e * (to - from); show(pos);
          if (p >= 1) t0 = null;
        },
        still() { ctl.still(); t0 = null; pos = LAST; show(pos); },
      };
    },
  });
})();
