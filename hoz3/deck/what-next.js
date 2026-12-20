// Target board + gauge callback: three lanes (algorithmic / heuristic / special-purpose) carry last week's measured
// yield per commit; each press places open targets as bars on one common "open problems" axis, then stamps the
// method's limits, and the Peak swings a ghost needle on the title's λ gauge from Z3's 2,450 to the union mark 2,761.
// Pools: .cracktro-work/research/compare.json (union 2761, Vampire-only 311, neither 1734; Vampire exit 4 on 363
// problems of which Z3 proves 4, so 359 sit in "neither"), hoz3/refresh/fast-misses.md (198, ITP 69 + SEU 35 = 104,
// 59 with a Z3-solved sibling). Yields: .cracktro-work/research/taxonomy.json (211/32, 103/46, 66/34; 53 of 112 commits
// at ≤ 1 paired gain); special gains by domain from hoz3/deck/special-patterns.js (SYO+SEV+SEU+NUM = 55 of 66).
(() => {
  const Z3 = 2450, VAMPIRE = 2390, UNION = 2761, SUITE = 4495, NEITHER = 1734;
  const LO = 2000, HI = 2800, A0 = 150, SPAN = 240, CX = 280, CY = 270, R = 200;
  const PX = 2; // board scale: px per open problem (0–400)
  const PIN = "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/";
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const ang = v => A0 + SPAN * (v - LO) / (HI - LO);
  const pt = (deg, r) => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)];
  const arcPath = (a, b, r) => {
    const [x0, y0] = pt(a, r), [x1, y1] = pt(b, r);
    return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  };

  const css = `
    .wn { --wn-surf: var(--surface, var(--slate)); position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.3 var(--sans); }
    .wn-card { position: absolute; background: var(--wn-surf); border-radius: 10px; }
    .wn-head { position: absolute; left: 104px; top: 52px; width: fit-content; padding: 12px 16px; background: var(--wn-surf); border-radius: 10px; }
    .wn-kicker { margin: 0 0 8px; font: 600 24px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--both); }
    .wn h2 { margin: 0; font: 800 58px/1.08 var(--display); color: var(--chalk); }
    .wn h2 b { color: var(--z3); }
    .wn-board { position: absolute; left: 102px; top: 220px; width: 1150px; box-sizing: content-box; padding: 16px 18px; background: var(--wn-surf); border-radius: 10px; }
    .wn-axis { display: grid; grid-template-columns: 330px 820px; height: 44px; }
    .wn-ticks { position: relative; border-bottom: 2px solid color-mix(in srgb, var(--both) 45%, transparent); }
    .wn-ticks span { position: absolute; bottom: 6px; transform: translateX(-50%); font: 500 18px var(--mono); color: var(--both); }
    .wn-ticks em { position: absolute; right: 0; top: -6px; font: italic 400 18px var(--mono); color: var(--both); }
    .wn-axlbl { align-self: end; padding-bottom: 6px; font: 500 18px var(--mono); color: var(--both); }
    .wn-lane { display: grid; grid-template-columns: 330px 820px; border-top: 1px solid color-mix(in srgb, var(--both) 22%, transparent); padding: 14px 0; }
    .wn-lh { border-left: 8px solid var(--c); padding: 0 18px; display: grid; align-content: start; gap: 4px; }
    .wn-lh h3 { margin: 0; font: 700 28px/1.1 var(--sans); color: var(--c); }
    .wn-lh p { margin: 0; font: 500 18px/1.25 var(--mono); color: var(--both); }
    .wn-yield { display: flex; align-items: center; gap: 10px; font: 700 21px var(--mono); color: var(--chalk); }
    .wn-yield i { display: block; height: 12px; background: var(--c); width: calc(var(--y) * 18px); }
    .wn-tg { display: grid; gap: 12px; align-content: start; }
    .wn-t { display: grid; gap: 4px; opacity: 0; transform: translateX(-24px); transition: opacity 0.5s, transform 0.5s; }
    .wn.s1 .wn-t { opacity: 1; transform: none; }
    .wn-bar { position: relative; height: 34px; width: 0; transition: width 0.9s cubic-bezier(.2,.7,.2,1); background: var(--bc); }
    .wn.s1 .wn-bar { width: calc(var(--n) * ${PX}px); }
    .wn-bar.v { --bc: color-mix(in srgb, var(--vampire) 70%, var(--wn-surf)); }
    .wn-bar.x { --bc: repeating-linear-gradient(135deg, color-mix(in srgb, var(--both) 45%, var(--wn-surf)) 0 6px, var(--wn-surf) 6px 12px); outline: 2px solid color-mix(in srgb, var(--both) 60%, transparent); outline-offset: -2px; }
    .wn-bar b { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); font: 800 22px var(--mono); color: var(--chalk); }
    .wn-bar .sub { position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--k) * ${PX}px); background: var(--vampire); }
    .wn-bar.x > b { padding: 0 6px; background: var(--wn-surf); border-radius: 4px; }
    .wn-bar .sub b { color: var(--slate); }
    .wn-bar.nest { --bc: var(--wn-surf); outline: 2px dashed color-mix(in srgb, var(--vampire) 70%, transparent); outline-offset: -2px; }
    .wn-bar.nest .sub.f { background: color-mix(in srgb, var(--vampire) 70%, var(--wn-surf)); }
    .wn-bar.nest > b.end { left: auto; right: 10px; color: var(--both); font-weight: 600; }
    .wn-t .lbl { font: 600 22px/1.25 var(--sans); }
    .wn .cr-evb { margin-left: 14px; vertical-align: middle; background: var(--wn-surf); }
    .wn-t .lbl small { margin-left: 10px; font: 400 19px/1.25 var(--sans); color: var(--both); }
    .wn-t .rule { font-family: var(--sans), "HOZ3 Math", "Noto Sans Math", serif; color: var(--c); font-weight: 700; white-space: nowrap; }
    .wn-t.wn-chip { display: block; background: var(--wn-surf); border: 2px dashed var(--c); padding: 8px 14px; font: 600 22px/1.25 var(--sans); }
    .wn-chip small { display: block; margin: 0; font: 400 19px/1.25 var(--sans); color: var(--both); }
    .wn-stamp { display: inline-block; margin-left: 8px; padding: 0 8px; font: 700 16px/1.6 var(--mono); text-transform: uppercase; letter-spacing: 0.04em;
      color: var(--chalk); background: var(--wn-surf); border: 2px solid var(--chalk); opacity: 0; transform: scale(1.4) rotate(-4deg); transition: opacity 0.35s, transform 0.35s; }
    .wn.s2 .wn-stamp { opacity: 1; transform: rotate(-4deg); }
    .wn-limits { position: absolute; left: 120px; top: 800px; width: 1680px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px;
      opacity: 0; transform: translateY(16px); transition: opacity 0.5s, transform 0.5s; }
    .wn.s2 .wn-limits { opacity: 1; transform: none; }
    .wn-limits p { margin: 0; padding: 10px 14px; border-top: 4px solid var(--both); background: var(--wn-surf); border-radius: 0 0 8px 8px; font: 400 20px/1.3 var(--sans); }
    .wn-limits b { display: block; font: 700 21px/1.25 var(--sans); color: var(--chalk); }
    .wn-dial { position: absolute; left: 1290px; top: 210px; width: 560px; height: 560px; overflow: visible; }
    .wn-track { fill: none; stroke: var(--both); stroke-opacity: 0.18; stroke-width: 26; }
    .wn-fill { fill: none; stroke: var(--z3); stroke-width: 26; }
    .wn-gap { fill: none; stroke: var(--vampire); stroke-width: 26; stroke-dasharray: 8 6; opacity: 0; transition: opacity 0.6s 0.5s; }
    .wn-tick { stroke: var(--both); stroke-opacity: 0.6; stroke-width: 2; }
    .wn-tl { fill: var(--both); font: 500 17px var(--mono); text-anchor: middle; dominant-baseline: middle; }
    .wn-vamp { stroke: var(--vampire); stroke-width: 6; stroke-linecap: round; }
    .wn-vl { fill: var(--vampire); font: 700 18px var(--mono); }
    .wn-uni line { stroke: var(--chalk); stroke-width: 6; stroke-linecap: round; }
    .wn-uni text { fill: var(--chalk); font: 700 19px var(--mono); }
    .wn-uni text.big { font: 800 30px var(--display); }
    .wn-uni, .wn-gl { opacity: 0; transition: opacity 0.5s 0.9s; }
    .wn.s3 .wn-uni, .wn.s3 .wn-gap, .wn.s3 .wn-gl { opacity: 1; }
    .wn-gl { fill: var(--vampire); font: 700 19px var(--mono); text-anchor: middle; }
    .wn-needle { stroke: var(--chalk); stroke-width: 5; stroke-linecap: round; }
    .wn-ghost { stroke: var(--chalk); stroke-width: 4; stroke-dasharray: 10 7; stroke-linecap: round; opacity: 0; }
    .wn-ghostwrap { transform-box: view-box; transform-origin: ${CX}px ${CY}px; transition: transform 1.6s cubic-bezier(.4,0,.2,1); }
    .wn.s3 .wn-ghost { opacity: 0.9; }
    .wn-hub { fill: var(--slate); stroke: var(--z3); stroke-width: 4; }
    .wn-lambda { fill: var(--z3); font: 700 44px var(--display); text-anchor: middle; dominant-baseline: central; }
    .wn-cnt { fill: var(--chalk); font: 800 64px var(--display); text-anchor: middle; }
    .wn-cntl { fill: var(--both); font: 500 18px var(--mono); text-anchor: middle; }
    .wn-beyond { position: absolute; left: 1290px; top: 726px; width: 560px; margin: 0; text-align: center; font: 500 20px/1.3 var(--mono); color: var(--both);
      opacity: 0; transition: opacity 0.5s 1.2s; }
    .wn.s3 .wn-beyond { opacity: 1; }
    .wn-beyond b { color: var(--chalk); }
    .wn-src { position: absolute; left: 104px; bottom: 50px; width: fit-content; padding: 6px 16px; background: var(--wn-surf); border-radius: 8px; margin: 0; font: 400 18px/1.3 var(--mono); color: var(--both); }
    .wn.still *, .wn.still *::before { transition: none !important; }
    @media (prefers-reduced-motion: reduce) { .wn *, .wn *::before { transition: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "what-next",
    scope: true,
    css,
    build: ({ h, s, stepper }) => {
      const evRoad = window.CracktroDeck.evidence({
        kind: "markdown", title: "Roadmap: superposition in the final check", file: "HOZ3_PROGRESS.md", first: 5709,
        lines: ["This would subsume several of the frontend rewrites and could address", "the remaining fast misses that need multi-step equational reasoning.",
          "It is a multi-cycle project. A first milestone is a bounded first-order", "unit-superposition prototype in the final check, measured on the same", "5-second suite. `SEU619^2` gives a concrete test: with the frontend"],
        mark: [5709, 5710],
        note: "The repository's own roadmap: AVATAR-style superposition inside the SMT core, aimed at fast misses that need equational reasoning.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L5709-L5713",
      });
      const evTheory = window.CracktroDeck.evidence({
        kind: "markdown", title: "Vampire rejects HO + theory input", file: "HOZ3_PROGRESS.md", first: 247,
        lines: ["Vampire can reject higher-order inputs that require built-in theory reasoning", "(for example, `ANA046^1.p`). A run that exits without an SZS status is recorded", "as an exit, not a timeout or a solve."],
        mark: [247],
        note: "363 per-problem rows in HOZ3.md read 'Exit 4 (no SZS status)'. Z3 proves 4 of them (DAT002^1, COM155/156/180^1), gives up on 107 and times out on 251.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L247-L249",
      });
      const evFast = window.CracktroDeck.evidence({
        kind: "markdown", title: "Fast misses after 105 runs", file: "HOZ3_PROGRESS.md", first: 111,
        lines: ["| Endofunction commutativity | 2450 | 2390 | 198 | 4495 |"],
        mark: [111],
        note: "Last progress row: 198 problems Vampire proves in under 1 s that Z3 does not solve. By domain: ITP 69, SEU 35, DAT 16, CSR 15, COM 14, SEV 12, other 37.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L111-L111",
      });
      const evSetup = window.CracktroDeck.evidence({
        kind: "markdown", title: "Unequal concurrency", file: "HOZ3.md", first: 12,
        lines: ["- Vampire: **2390/4495 solved**. `/usr/local/bin/vampire --input_syntax tptp --mode portfolio --schedule casc --cores 1 --randomize_seed_for_portfolio_workers off -t 5`; binary SHA-256 `b9bd7e666a2037920edab3ad3d5a8aeb6e290adf7410ef1ea2edafa056a9e3b1`; 6 workers.",
          "- Z3: **2450/4495 solved**. `/root/hoz3-data/z3-endofunction-92be8aed6 -tptp -T:5 tptp.root=/root/hoz3-data/TPTP-v10.0.0`; binary SHA-256 `a8d02813a7285eed22fbebcfe91f8e6394ad3e5517a34fba1d2abd6a437f1352`; 16 workers."],
        mark: [12, 13],
        note: "Worker counts are concurrent problems per batch; times include start-up. Totals are comparable at 5 s, per-problem speed less so.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L12-L13",
      });

      const lane = (cat, name, gains, commits, targets) => h("div", { class: "wn-lane", style: `--c: var(${cat})` },
        h("div", { class: "wn-lh" },
          h("h3", {}, name),
          h("p", {}, `${gains} gains / ${commits} commits`),
          h("p", { class: "wn-yield", style: `--y: ${(gains / commits).toFixed(2)}` }, h("i"), `${(gains / commits).toFixed(1)} / commit`)),
        h("div", { class: "wn-tg" }, ...targets));
      const bar = (n, cls, extra) => h("div", { class: `wn-bar ${cls}`, style: `--n: ${n}`, role: "img", "aria-label": `${n} open problems` }, ...(extra ?? [h("b", {}, fmt(n))]));

      const evYield = window.CracktroDeck.explain({
        title: "Yield: paired gains per commit",
        steps: [
          { text: "112 feature commits classified by what they change; a gain is a problem newly solved on a paired re-run of the commit and its parent (noise about ±10 per full run).", math: ["211 / 32 ~~ 6.6", "103 / 46 ~~ 2.2", "66 / 34 ~~ 1.9"] },
          { text: "Algorithmic, heuristic and special-purpose rows in that order; 53 of the 112 commits gained at most one problem.", math: "32 + 46 + 34 = 112" },
        ],
      });
      const evUnion = window.CracktroDeck.explain({
        title: "Union and off-dial count, final run",
        steps: [
          { text: "Final run on 4,495 TPTP THF problems at 5 s: both solve 2,079, Z3 only 371, Vampire only 311.", math: ["2079 + 371 = 2450", "2450 + 311 = 2761"] },
          { text: "Problems neither prover solves lie beyond the dial's last mark.", math: "4495 - 2761 = 1734" },
        ],
      });
      const board = h("div", { class: "wn-board" },
        h("div", { class: "wn-axis" },
          h("span", { class: "wn-axlbl" }, "change · yield", evYield),
          h("div", { class: "wn-ticks" }, ...[0, 100, 200, 300, 400].map(v => h("span", { style: `left: ${v * PX}px` }, String(v))),
            h("em", {}, "open problems"))),
        lane("--cat-alg", "Algorithmic", 211, 32, [
          h("div", { class: "wn-t" },
            h("span", { class: "lbl" }, "Vampire-only · superposition ", h("span", { class: "rule" }, "l = r, C[s] ⟶ C[r]σ"), evRoad),
            bar(311, "v")),
          h("div", { class: "wn-t" },
            h("span", { class: "lbl" }, "Neither · λ + $int / $real", evTheory, h("span", { class: "wn-stamp" }, "not a Z3 win"),
              h("small", {}, "exit code 4 on 363; Z3 proves 4")),
            bar(359, "x")),
        ]),
        lane("--cat-heur", "Heuristic", 103, 46, [
          h("div", { class: "wn-t" },
            h("span", { class: "lbl" }, "Fast misses · Vampire < 1 s", evFast,
              h("small", {}, "ITP + SEU 104")),
            bar(311, "nest", [h("span", { class: "sub f", style: "--k: 198" }), h("span", { class: "sub", style: "--k: 104" }, h("b", {}, "104")), h("b", { style: `left: ${104 * PX + 10}px` }, "198"), h("b", { class: "end" }, "of 311")])),
        ]),
        lane("--cat-match", "Special-purpose", 66, 34, [
          h("div", { class: "wn-t wn-chip" }, "Fold matchers into general rules",
            h("span", { class: "wn-stamp" }, "overfit risk"),
            h("small", {}, "55 of 66 gains in 4 domains")),
        ]));

      const limits = h("div", { class: "wn-limits", role: "list", "aria-label": "Limits of the method" },
        h("p", { role: "listitem" }, h("b", {}, "3 days · ±10 noise"), "trust paired rechecks"),
        h("p", { role: "listitem" }, h("b", {}, "53 of 112 commits ≤ 1 gain"), "overfit?"),
        h("p", { role: "listitem" }, h("b", {}, "6 vs 16 workers", evSetup), "speed skewed"),
        h("p", { role: "listitem" }, h("b", {}, "Inferred, not traced"), "ITP: Vampire-only 91, Z3-only 81"));

      const ticks = [];
      for (let v = LO; v <= HI; v += 100) {
        const a = ang(v), [x0, y0] = pt(a, R + 18), [x1, y1] = pt(a, R + 32), [lx, ly] = pt(a, R + 56);
        ticks.push(s("line", { class: "wn-tick", x1: x0, y1: y0, x2: x1, y2: y1 }));
        if ((v === 2000 || v === 2200 || v === 2600)) ticks.push(s("text", { class: "wn-tl", x: lx, y: ly }, fmt(v)));
      }
      const notch = (v, r0, r1) => { const [a, b] = pt(ang(v), r0), [c, d] = pt(ang(v), r1); return { x1: a, y1: b, x2: c, y2: d }; };
      const [vlx, vly] = pt(ang(VAMPIRE), R + 34), [ulx, uly] = pt(ang(UNION), R + 34), [glx, gly] = pt(ang((Z3 + UNION) / 2), R - 44);
      const ghostWrap = s("g", { class: "wn-ghostwrap" }, s("line", { class: "wn-ghost", x1: CX, y1: CY, x2: CX + R - 30, y2: CY }));
      const dial = s("svg", { class: "wn-dial", viewBox: "0 0 560 560", role: "img",
        "aria-label": `The title's gauge from 2,000 to 2,800: Z3's needle at ${fmt(Z3)}, Vampire's notch at ${fmt(VAMPIRE)}; the next mark is the union of both provers, ${fmt(UNION)}, 311 Vampire-only problems away.` },
        s("path", { class: "wn-track", d: arcPath(A0, A0 + SPAN, R) }),
        s("path", { class: "wn-fill", d: arcPath(A0, ang(Z3), R) }),
        s("path", { class: "wn-gap", d: arcPath(ang(Z3), ang(UNION), R) }),
        ...ticks,
        s("line", { class: "wn-vamp", ...notch(VAMPIRE, R - 20, R + 26) }),
        s("text", { class: "wn-vl", x: vlx - 30, y: vly - 14, "text-anchor": "middle" }, `Vampire ${fmt(VAMPIRE)}`),
        s("g", { class: "wn-uni" }, s("line", notch(UNION, R - 22, R + 28)),
          s("text", { x: 566, y: uly + 30, "text-anchor": "end", class: "big" }, fmt(UNION)),
          s("text", { x: 566, y: uly + 58, "text-anchor": "end" }, "Z3 ∪ Vampire")),
        s("text", { class: "wn-gl", x: glx, y: gly }, "+311"),
        s("line", { class: "wn-needle", x1: CX, y1: CY, x2: CX + R - 30, y2: CY, transform: `rotate(${ang(Z3).toFixed(2)} ${CX} ${CY})` }),
        ghostWrap,
        s("circle", { class: "wn-hub", cx: CX, cy: CY, r: 38 }),
        s("text", { class: "wn-lambda", x: CX, y: CY + 2 }, "λ"),
        s("text", { class: "wn-cnt", x: CX, y: CY + 120 }, fmt(Z3)),
        s("text", { class: "wn-cntl", x: CX, y: CY + 152 }, `Z3 solved of ${fmt(SUITE)} THF`));
      const beyond = h("p", { class: "wn-beyond" }, "Off the dial: ",
        h("b", {}, fmt(NEITHER)), " neither proves.", evUnion);

      const setGhost = v => { ghostWrap.style.transform = `rotate(${ang(v).toFixed(2)}deg)`; };
      const el = h("section", { class: "slide wn" },
        h("div", { class: "wn-head" },
          h("p", { class: "wn-kicker" }, "What next"),
          h("h2", {}, "Next week: aim general rules at what is still open")),
        h("div", { class: "wn-card", style: "left: 1300px; top: 196px; width: 572px; height: 586px;", "aria-hidden": "true" }),
        board, dial, beyond, limits,
        h("p", { class: "wn-src" }, "TPTP THF · 4,495 · 5 s · Z3Prover/z3@geoff 1cab5fb"));

      const ctl = stepper(3, {
        el,
        stillClass: "still",
        describe: [
          "Open targets appear as bars on one scale: algorithmic lane 311 Vampire-only (superposition roadmap) and 359 λ + arithmetic problems neither solves; heuristic lane 198 fast misses nested inside a dashed 311 outline, 104 of them ITP + SEU; special lane a dashed chip to fold one-problem matchers into general rules.",
          "Limits stamp the board: 3 days with ±10 noise, 53 of 112 commits at ≤ 1 paired gain (overfit risk), 6 vs 16 workers skewing speed, mechanisms inferred not traced (ITP 91 vs 81); theory problems are marked 'not a Z3 win'.",
          "Peak: on the title's gauge a dashed ghost needle swings from Z3's 2,450 past Vampire's 2,390 to the union mark 2,761, +311; 1,734 problems neither prover solves lie off the dial.",
        ],
        onStep: (step) => {
          for (let k = 1; k <= 3; k++) el.classList.toggle(`s${k}`, step >= k);
          setGhost(step >= 3 ? UNION : Z3);
        },
      });

      return {
        group: "limits",
        notes: "What: The finale turns the measurements into next week's targets: 311 Vampire-only (198 of them fast, ITP + SEU 104), 359 λ + arithmetic problems neither solves, and narrow matchers to fold into general rules.\nWhy: Algorithmic changes paid 6.6 paired gains per commit against about 2 for heuristics and special rules; three days, ±10 noise, 6 vs 16 workers and inferred mechanisms limit every claim here.\nWhen: Press three times: targets, then limits, then the gauge's ghost needle swings to the 2,761 union; close by asking which target the next week takes on.",
        el,
        ...ctl,
      };
    },
  });
})();
