---
name: cracktro-refresh-progress-vs-vampire
description: Recompute the measured data on the cracktro "Progress vs Vampire" slide and update deck.js.
---

# Refresh: Progress vs Vampire

## Workflows mined

| Workflow file | Repo | Role in the slide's flow | Signal mined |
| --- | --- | --- | --- |
| `scripts/hoz3.py` (benchmark harness, not a workflow) | Z3Prover/z3 | produces HOZ3.md / HOZ3_PROGRESS.md | per-problem SZS status and time |

No agentic workflow output is counted. `scripts/hoz3.py` exists on `geoff` at the pinned SHA (checked with
`curl -sfL https://raw.githubusercontent.com/Z3Prover/z3/<sha>/scripts/hoz3.py`).

## 1. Slide

- Marker: `// Progress vs Vampire (progress-curve)` constants at the top of `hoz3/deck/progress-curve.js`; CSS prefix `pvv-`.
- Constants: `PVV_SHA` (`1cab5fbd`), `PVV_VAMPIRE` (2390), `PVV_SERIES` (`[label, z3]` pairs, all 105 table rows in order),
  `PVV_CAT` (one taxonomy category letter per row: a/h/s, `r` for reference re-runs, `-` baseline),
  `PVV_ADJUSTED` (`[rowIndex, pairedAdjustedTotal]` from Investigations), `PVV_NOISE` (10).
  `PVV_BASE`, `PVV_FINAL`, `PVV_PEAK`, `PVV_CROSS` (first raw row > Vampire) and `PVV_ADJ_CROSS` (first adjusted > Vampire) are computed indices.
- Strings: source line "HOZ3_PROGRESS.md progress table + paired-adjusted totals from Investigations · Z3Prover/z3@geoff 1cab5fb (2026-12-19) · TPTP v10.0.0 THF, 4,495 problems, 5 s".
- Evidence buttons pin `HOZ3_PROGRESS.md?plain=1` line ranges at the snapshot sha; re-check them after re-pinning.

## 2. Window & snapshot

- Window: all progress rows in `HOZ3_PROGRESS.md` (baseline 2026-12-16 → "Endofunction commutativity").
- Snapshot: Z3Prover/z3 branch `geoff` at `1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4`
  (committed 2026-12-19T04:46:06Z); per-problem table at Z3 revision `92be8aed6`.
- Roll forward: `gh api repos/Z3Prover/z3/commits/geoff --jq '.sha + " " + .commit.committer.date'`, set `SHA`
  in the helper, rerun §4, update caption, notes and baseline here.
- Data delivery: snapshot. The numbers come from a published benchmark log that changes only with new sweeps; a live
  fetch would add nothing and could show a half-written table.

## 3. Sources

- `HOZ3_PROGRESS.md` progress table `| Run | Z3 solved | Vampire solved | Fast Vampire proofs missed by Z3 | Suite size |`
  (written by `scripts/hoz3.py --progress <label>`). "Fast miss" = Vampire Theorem/Unsatisfiable/ContradictoryAxioms
  in < 1 s while Z3 did not solve (`fast_misses()` in `hoz3.py`).
- Investigations sections (`###` / `## Cycle:`): "paired-adjusted total" after six-worker rechecks of changed verdicts.
- Offline copy: `.cracktro-work/raw/HOZ3_PROGRESS.md` (byte-identical to the pinned SHA).

## 4. Queries

```sh
node hoz3/refresh/progress-vs-vampire.mjs                 # pretty JSON, fetches the pinned SHA (curl, then gh api)
node hoz3/refresh/progress-vs-vampire.mjs --file .cracktro-work/raw/HOZ3_PROGRESS.md   # offline
node hoz3/refresh/progress-vs-vampire.mjs --summary | grep -v '^  "series"'           # baseline below
```

Output: `{source, totalRuns, suite, baseline, final, peak, firstCross, runsAheadOfVampire, vampireConstant, series,
adjusted:{note, latest, firstAtOrAboveVampire, firstAboveVampire, series:[{section, adjusted}]}, deltaZ3,
deltaMissedFast}`.

Baseline (2026-12-19, SHA 1cab5fb):

```json
{"totalRuns":105,"suite":4495,
 "baseline":{"label":"baseline","z3":2078,"vampire":2390,"missedFast":447},
 "final":{"label":"Endofunction commutativity","z3":2450,"vampire":2390,"missedFast":198},
 "peak":{"label":"Point induction","z3":2454,"vampire":2390,"missedFast":202},
 "firstCross":{"label":"Lambda lifting","index":88,"z3":2398,"vampire":2390},
 "runsAheadOfVampire":17,"vampireConstant":true,"deltaZ3":372,"deltaMissedFast":-249,
 "adjusted":{"latest":{"section":"Cycle: commuting endofunctions (SEU918^5)","adjusted":2441},
  "firstAtOrAboveVampire":{"section":"NUM636^1: induction with the abstracted goal","adjusted":2390},
  "firstAboveVampire":{"section":"Cycle: Cantor diagonal witnesses (SET557^1, SYO219^5)","adjusted":2395}}}
```

Z3 series (105): `2078 2040 2011 2088 2085 2088 2090 2093 2092 2091 2102 2103 2103 2108 2110 2110 2114 2119 2127
2112 2131 2132 2132 2141 2140 2153 2152 2149 2153 2154 2151 2148 2142 2164 2162 2154 2182 2189 2199 2200 2194 2242
2239 2241 2243 2235 2241 2249 2251 2253 2255 2256 2253 2257 2265 2263 2264 2267 2258 2271 2272 2275 2279 2278 2277
2281 2285 2286 2283 2286 2292 2295 2291 2295 2302 2306 2312 2311 2316 2316 2311 2318 2323 2355 2350 2356 2355 2372
2398 2401 2400 2412 2416 2411 2441 2454 2453 2441 2451 2440 2447 2447 2451 2451 2450`.

Fast misses (105): `447 448 450 435 432 434 434 433 432 430 421 420 419 414 411 409 408 405 396 399 392 391 391 388
387 378 377 377 376 375 375 376 375 354 355 356 343 342 333 333 334 317 317 317 315 313 314 309 308 305 304 303 303
300 299 297 297 294 295 294 291 291 286 284 286 282 281 280 280 278 272 269 270 268 265 260 258 257 254 255 254 250
249 244 246 244 241 233 220 217 217 211 209 210 205 202 203 205 202 205 203 203 202 202 198`.

Paired-adjusted (26, from SEV009^5 on): `2307 2308 2312 2313 2314 2315 2344 2347 2350 2354 2360 2388 2390 2395 2398
2399 2404 2423 2433 2434 2436 2437 2438 2439 2440 2441`.

## 5. Update steps

1. Run §4; copy `series` into `PVV_SERIES` and the base/final/peak/cross/adjusted constants.
2. Update the caption (SHA, snapshot date, suite size, 5 s limit) and the slide's window label.
3. Speaker notes: say measured vs paired-adjusted (2,450 vs 2,441); Vampire 2,390 is one reused measurement.
4. Update this slide's Exception bullet in `content-rules.md` and the host refresh-plan table (`hoz3/README.md`).
5. Lean: update baselines in the companion file for derived figures (Δ +372, fast misses −249, +60 vs Vampire).

## 6. Validation

- `node --check hoz3/deck.js`; preview screenshot of the slide; content rules.
- `lean progress-vs-vampire.lean` and the intent/math review (deltas and "ahead by" are differences of table cells).
- Helper reproduces: online and `--file` outputs must be byte-identical (`cmp`).

## 7. Pitfalls

- The table records measured 16-worker sweeps with ±10 problem run-to-run noise (2–3 s boundary problems).
  Measured first cross is "Lambda lifting" (2,398), but its paired-adjusted total was 2,388 (< 2,390). Adjusted ties
  at NUM636^1 "Goal induction" and passes at "Cantor diagonal witnesses" (2,395). Say "about run 88" or show both.
- Peak 2,454 ("Point induction") is a measurement; later runs dip (2,441–2,451) partly from noise.
- Vampire is measured once (6 workers, `--cores 1`) and reused; Z3 sweeps use 16 workers — CPU contention differs.
- Some rows (e.g. "Witness sets (initial, regressions)", "Commutativity (initial, regression)") record rejected
  intermediate builds; keep them in the series (they are on the published chart) but don't call them releases.
- Adjusted totals only appear from SEV009^5 on; earlier sections report gains/losses, not totals.

## Lean

| Claim on slide | Lean theorem | Code (path:line) |
| --- | --- | --- |
| Z3 +372 solved (2078 → 2450) | `pvv_delta_z3` (to add) | `hoz3/deck.js` `PVV_*` (slide not built) |
| Fast misses −249 (447 → 198) | `pvv_delta_missed` (to add) | `hoz3/deck.js` `PVV_*` |
| Z3 ahead of Vampire by 60 (2450 − 2390) | `pvv_lead` (to add) | `hoz3/deck.js` `PVV_*` |

## Story

```json story
{
 "id": "progress-curve",
 "workflows": [
  "hoz3-benchmark-harness"
 ],
 "status": "measured",
 "intent": {
  "source": "inferred",
  "provenance": [
   "HOZ3_PROGRESS.md progress table + Investigations @1cab5fbd",
   "hoz3/refresh/progress-vs-vampire.mjs output",
   "research/taxonomy.json (row categories)"
  ],
  "problem": "A single before/after (2,078 → 2,450) hides how Z3 got past Vampire and when the pass became real rather than run-to-run noise.",
  "outcome": "Researchers see the whole 105-row series: steps rather than a ramp, the largest steps algorithmic, a raw cross inside noise and a later paired-adjusted pass.",
  "mechanism": "scripts/hoz3.py --progress appends one row per measured change or re-run (16-concurrent 5 s sweep of 4,495 THF problems); Investigations report paired-adjusted totals after six-worker rechecks of changed verdicts.",
  "beneficiaries": "Z3 developers and AR researchers judging which kinds of change moved the solve count.",
  "success": [
   "Viewer can name the row where Z3 really passed Vampire and why the earlier raw cross does not count",
   "Viewer can say which category of change contributed most of the rise"
  ],
  "questions": [
   "When did Z3 actually cross Vampire?",
   "Was the climb smooth or stepwise?",
   "Which changes made the big steps?"
  ],
  "evolution": [
   {
    "when": "2026-12-20",
    "change": "Built the 105-row progress curve with category-coded jumps and the raw-vs-paired crossing zoom from the stub"
   }
  ]
 },
 "evidence": [
  {
   "id": "ev-series",
   "level": "outcome",
   "claim": "105 progress rows; Z3 2,078 at baseline, 2,450 at the last row (Endofunction commutativity), peak 2,454 at Point induction; Vampire 2,390 in every row",
   "source": "Z3Prover/z3@1cab5fbd HOZ3_PROGRESS.md:5-111; hoz3/refresh/progress-vs-vampire.mjs",
   "value": "2078 → 2450 (peak 2454)",
   "window": "baseline 2026-12-16 → Endofunction commutativity 2026-12-18",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-vampire",
   "level": "context",
   "claim": "Vampire 5.1.2 casc portfolio measured once (6 concurrent) and reused; Z3 sweeps ran 16 concurrent",
   "source": "research/compare.md:6,98",
   "value": "2390",
   "window": "single Vampire sweep",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-jumps",
   "level": "activity",
   "claim": "Largest single-row rises among change rows: Preserve polymorphic lambda definitions +48, First-order uncurrying +32, Skolemized function variables +30, Curried pattern loop guard +28, Lambda lifting +26 (all algorithmic); Point induction +13 (special-purpose) reaches the peak",
   "source": "HOZ3_PROGRESS.md:43,48,90,95,101,102; research/taxonomy.json commits[].runLabel/category",
   "value": "+48/+32/+30/+28/+26/+13",
   "window": "consecutive raw rows",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-cross",
   "level": "outcome",
   "claim": "First measured row above 2,390 is Lambda lifting (2,398, row 89); its paired-adjusted total is 2,388; Goal induction ties at 2,390; Cantor diagonal witnesses (table row Diagonal witnesses, row 91) is the first adjusted total above, 2,395",
   "source": "HOZ3_PROGRESS.md:95-97,4571-4574,4670,4747-4749",
   "value": "raw 2398 @ row 89; adjusted 2395 @ row 91",
   "window": "rows 87-91",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-noise",
   "level": "context",
   "claim": "Raw rows fluctuate about ±10 between sweeps near the 5 s cutoff (2-3 s boundary problems); early rows used overlapping 12-worker sweeps (Lambda witnesses raw 2,011)",
   "source": "hoz3/refresh/progress-vs-vampire.md §7; HOZ3_PROGRESS.md:326-333 (overlapping twelve-worker sweeps)"
  },
  {
   "id": "ev-cats",
   "level": "outcome",
   "claim": "Sum of raw row deltas by taxonomy category: algorithmic +244 (27 rows), special-purpose +48 (29), heuristic +35 (44), reference re-runs +45 (4); total +372. Paired gains by category: 211 / 66 / 103",
   "source": "research/taxonomy.json categories[].netRowDelta, pairedGains; computed in deck/progress-curve.js from PVV_SERIES and PVV_CAT",
   "value": "+244 of +372",
   "window": "rows 2-105",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-final",
   "level": "outcome",
   "claim": "Final measured 2,450 (+60 vs Vampire); latest paired-adjusted total 2,441 (+51) at commuting endofunctions",
   "source": "HOZ3_PROGRESS.md:111,5670",
   "value": "+60 raw / +51 adjusted",
   "window": "last row",
   "snapshot": "2026-12-19"
  }
 ],
 "narrative": {
  "patterns": [
   "breakthrough",
   "discovery"
  ],
  "thesis": "Over 105 rows Z3 climbed 2,078→2,450 (peak 2,454) in mostly algorithmic jumps; raw totals first beat Vampire's 2,390 at Lambda lifting, but paired totals only at Cantor diagonal witnesses (2,395).",
  "structure": "recognition",
  "techniques": [
   "specificity",
   "juxtaposition",
   "foreshadowing"
  ],
  "limits": [
   "Row deltas are raw sweeps with about ±10 noise; category sums use raw deltas (paired gains shown in notes and evidence)",
   "Vampire measured once at 6 concurrent vs Z3 at 16: not CASC conditions",
   "Paired-adjusted totals exist only from SEV009^5 (row 76) on",
   "Some late rows record rejected intermediate builds (Witness sets initial, Commutativity initial); they stay in the series"
  ],
  "beats": [
   {
    "assertion": "Z3 starts 312 behind a flat Vampire line that was measured once.",
    "visual": "Axes, dashed orange Vampire 2,390, baseline dot 2,078 and −312 bracket",
    "evidence": [
     "ev-series",
     "ev-vampire"
    ]
   },
   {
    "assertion": "After an early load dip, two algorithmic steps (loop guard +28, polymorphic λ-definitions +48) take Z3 to 2,242.",
    "visual": "Line draws rows 1-42; coloured risers with category chips",
    "evidence": [
     "ev-jumps",
     "ev-noise"
    ]
   },
   {
    "assertion": "Uncurrying (+32) and lambda lifting (+26) push the raw total to 2,398, 8 over Vampire: within noise.",
    "visual": "Line draws to row 89; raw-cross diamond on the Vampire line; table excerpt",
    "evidence": [
     "ev-jumps",
     "ev-cross"
    ]
   },
   {
    "assertion": "Peak: paired-adjusted totals read 2,388 → 2,390 → 2,395, so the real pass is Cantor diagonal witnesses.",
    "visual": "Zoom inset rows 87-91 with ±10 band, raw dots and hollow paired dots; adjusted cross diamond; Investigations excerpts",
    "evidence": [
     "ev-cross",
     "ev-noise"
    ]
   },
   {
    "assertion": "Skolemized function variables and point induction reach 2,454; final 2,450, and algorithmic rows gave +244 of +372.",
    "visual": "Line draws to the end; peak chip; category-sum bars",
    "evidence": [
     "ev-final",
     "ev-cats"
    ]
   }
  ]
 },
 "concepts": [
  {
   "stars": 5,
   "name": "Before/after big numbers",
   "metaphor": "none",
   "mechanics": "Three big numbers (2,078 → 2,450 vs 2,390) with a sparkline",
   "scores": {
    "intent": 2,
    "mapping": 1,
    "evidence": 2,
    "surprise": 1,
    "comprehension": 3,
    "originality": 1,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "big-number",
     "sparkline"
    ],
    "composition": "single",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 2,
     "accuracy": 2,
     "memorability": 1,
     "accessibility": 3,
     "originality": 1,
     "performance": 3
    }
   }
  },
  {
   "stars": 7,
   "selected": true,
   "name": "Annotated climb with a crossing zoom",
   "metaphor": "none",
   "mechanics": "The 105-row line draws in four stretches; category-coded risers mark the biggest jumps; the Peak zooms on rows 87-91 where raw and paired-adjusted totals cross Vampire at different rows",
   "rationale": "Beats the waterfall runner-up because time stays in order and the cross is read against one shared Vampire line; the zoom makes the raw-vs-paired difference (2,398 vs 2,388) legible at 2.5 px/problem. Differs from the title gauge (single needle) and benchmark-setup loop (one change) by showing every row.",
   "scores": {
    "intent": 3,
    "mapping": 3,
    "evidence": 3,
    "surprise": 2,
    "comprehension": 3,
    "originality": 2,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "line-chart",
     "interval-plot",
     "bar-chart",
     "big-number"
    ],
    "composition": "nested",
    "animation": "staged-transition",
    "scores": {
     "perception": 3,
     "accuracy": 3,
     "memorability": 2,
     "accessibility": 2,
     "originality": 2,
     "performance": 3
    }
   }
  },
  {
   "stars": 9,
   "name": "Category waterfall",
   "metaphor": "none",
   "mechanics": "Every row delta as a waterfall bar coloured by category; Vampire as a horizontal finish line",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 3,
    "surprise": 2,
    "comprehension": 2,
    "originality": 2,
    "feasibility": 2
   },
   "visual": {
    "techniques": [
     "waterfall"
    ],
    "composition": "single",
    "animation": "playhead",
    "scores": {
     "perception": 2,
     "accuracy": 2,
     "memorability": 2,
     "accessibility": 2,
     "originality": 2,
     "performance": 2
    }
   }
  },
  {
   "stars": 11,
   "name": "Photo-finish race",
   "metaphor": "photo-finish",
   "mechanics": "Z3 runner climbs a stair track; a photo-finish camera at 2,390 shows raw and paired frames",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 1,
    "surprise": 3,
    "comprehension": 2,
    "originality": 3,
    "feasibility": 1
   },
   "visual": {
    "techniques": [
     "illustration",
     "line-chart"
    ],
    "composition": "superposed",
    "animation": "playhead",
    "scores": {
     "perception": 2,
     "accuracy": 2,
     "memorability": 3,
     "accessibility": 1,
     "originality": 3,
     "performance": 1
    }
   }
  }
 ],
 "metaphor": {
  "world": "none",
  "mapping": [],
  "mechanics": [
   "visualization: one shared y-scale for all 105 rows and the flat Vampire line; jump risers coloured by taxonomy category with text chips",
   "revelation: the line draws in four stretches, each ending at a named change",
   "transition: the Peak swaps in a zoom inset over rows 87-91 with a ±10 band and hollow paired-adjusted dots"
  ]
 },
 "layout": "Measured chart that animates into evidence",
 "interaction": "Stepped by Next (4 presses); Show evidence buttons on the cross readout, the zoom inset and the final readout open pinned HOZ3_PROGRESS.md excerpts.",
 "band": {
  "id": "progress",
  "role": "Peak of the progress band: the full measured series after the measurement method"
 },
 "reconsider": [
  "Reopen if HOZ3_PROGRESS.md is re-pinned, rows are added, or the taxonomy re-categorizes a jump row."
 ],
 "visualization": {
  "takeaway": "Z3's rise came in steps, the biggest algorithmic; the raw cross at Lambda lifting was noise-level and the paired-adjusted pass came two rows later.",
  "audience": "Z3 developers and AR researchers who know TPTP THF, SZS statuses and paired benchmarking.",
  "data": "105 rows of HOZ3_PROGRESS.md @1cab5fbd (Z3 solved, Vampire constant 2390), 26 paired-adjusted totals from Investigations, row categories from research/taxonomy.json.",
  "intent": [
   "temporal",
   "comparison",
   "uncertainty"
  ],
  "patterns": [
   "journey",
   "reveal"
  ],
  "inventory": "title: radial λ gauge replaying 2,078→2,450; thf-encoding: derivation ladder; benchmark-setup: measurement loop + aligned bars; fast-misses: next. This slide is the only full time series."
 },
 "review": {
  "stage": "plan",
  "reviewer": "self",
  "scores": {
   "intent": 3,
   "mechanism": 2,
   "grounding": 3,
   "significance": 3,
   "metaphor": 2,
   "delight": 2,
   "visual": 3,
   "originality": 2,
   "honesty": 3,
   "coherence": 3
  },
  "tests": {
   "removal": "PASS: without the zoom the raw cross at row 89 reads as the pass; without the risers the category claim in the heading is unsupported",
   "substitution": "PASS: row labels, values and the 2,388/2,390/2,395 sequence are specific to this branch",
   "causality": "PASS: claims raw row deltas and paired-adjusted totals as measured per change, not interactions between changes; noise caveat shown",
   "diversity": "PASS: line chart + zoom inset differs from the gauge, derivation ladder and measurement loop neighbours",
   "encoding": "PASS: one linear y-scale (0.85 px/problem) for all rows and Vampire; zoom at 2.9 px/problem with ±10 band; category sums as aligned bars on one scale; colour always paired with text labels"
  }
 }
}
```
