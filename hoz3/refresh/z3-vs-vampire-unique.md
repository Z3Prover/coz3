---
name: cracktro-refresh-z3-vs-vampire-unique
description: Recompute the measured data on the cracktro "Z3 vs Vampire unique" slide and update deck.js.
---

# Refresh: Z3 vs Vampire unique

## Workflows mined

| Workflow file | Repo | Role in the slide's flow | Signal mined |
| --- | --- | --- | --- |
| `scripts/hoz3.py` (benchmark harness, not a workflow) | Z3Prover/z3 | produces HOZ3.md / HOZ3_PROGRESS.md | per-problem SZS status and time |

No agentic workflow output is counted. `scripts/hoz3.py` exists on `geoff` at the pinned SHA.

## 1. Slide

- Marker: slide `unique-solves` in `hoz3/deck/unique-solves.js` (header comment names this plan).
- CSS prefix `uq-`; constants `UNIQ_TOTALS` (suite, z3, vampire, both, z3Only, vampireOnly, neither, union),
  `UNIQ_Z3_STATUS`, `UNIQ_V_STATUS` (z3Only/vampireOnly.byStatus), `UNIQ_MODELS_ALL` (statusAll CSA + Sat per prover).
  Domains, exits and examples are left to `why-z3-wins` / `why-vampire-wins`.
- Caption: "TPTP v10.0.0 THF, 4,495 problems, 5 s; Z3 92be8aed6 vs Vampire 5.1.2 casc; snapshot 2026-12-19".

## 2. Window & snapshot

- Window: one sweep, the per-problem table in `HOZ3.md` (Z3 revision `92be8aed6`, Vampire v5.1.2 measured once).
- Snapshot: Z3Prover/z3 `geoff` at `1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4` (2026-12-19T04:46:06Z).
- Roll forward: `gh api repos/Z3Prover/z3/commits/geoff --jq .sha`, set `SHA` in the helper, rerun §4, check that
  the `Z3 checkout revision` in the output header changed, then update numbers, caption and this baseline.
- Data delivery: snapshot. Set differences need the full 4,495-row table at one revision; reviewed counts and
  examples carry the argument, and a live view could mix revisions.

## 3. Sources

- `HOZ3.md` rows `` | `Problems/<DOM>/<name>.p` | <t> s / <status> | <t> s / <status> | `` (Vampire, then Z3) and the
  header lines `- Vampire: **N/4495 solved** …; 6 workers.` / `- Z3: … 16 workers.`
- Solved = SZS Theorem, Unsatisfiable, ContradictoryAxioms, Satisfiable, CounterSatisfiable (`SOLVED` in
  `scripts/hoz3.py`). `Exit <n> (no SZS status)`, `Timeout`, `GaveUp` are not solves.
- Offline copy: `.cracktro-work/raw/HOZ3.md` (byte-identical to the pinned SHA).

## 4. Queries

```sh
node hoz3/refresh/z3-vs-vampire-unique.mjs                     # pretty JSON from the pinned SHA
node hoz3/refresh/z3-vs-vampire-unique.mjs --file .cracktro-work/raw/HOZ3.md --summary   # offline, compact
```

Output keys: `source, header, totals, statusAll, z3Only{byStatus, vampireResult, byDomain(top 12), under05s},
vampireOnly{byStatus, z3Result, byDomain, under1sProved}, shared{both, z3Faster, vampireFaster, statusDisagree},
vampireExits{count, byCode, z3SolvesThem, byDomain, examples, examplesZ3Solves}, z3Exits, examples{…6 each}`.

Baseline (2026-12-19, SHA 1cab5fb, Z3 92be8aed6):

```json
{"header":{"z3Revision":"92be8aed6","vampire":{"reported":2390,"workers":6},"z3":{"reported":2450,"workers":16}},
 "totals":{"suite":4495,"z3":2450,"vampire":2390,"both":2079,"z3Only":371,"vampireOnly":311,"neither":1734,"union":2761},
 "statusAll":{"z3":{"Theorem":2242,"Timeout":1918,"GaveUp":126,"CounterSatisfiable":121,"Unsatisfiable":81,
   "Satisfiable":6,"Exit 103 (no SZS status)":1},
  "vampire":{"Theorem":2357,"Timeout":1742,"Exit 4 (no SZS status)":363,"ContradictoryAxioms":16,"Unsatisfiable":13,
   "CounterSatisfiable":3,"Satisfiable":1}},
 "z3Only":{"byStatus":{"Theorem":179,"CounterSatisfiable":118,"Unsatisfiable":69,"Satisfiable":5},
  "vampireResult":{"Timeout":367,"Exit 4":4},
  "byDomain":{"SEV":94,"ITP":81,"GRA":68,"SYO":39,"SEU":33,"NUM":11,"DAT":10,"PUZ":10,"COM":7,"ALG":4,"CSR":4,"SYN":4},
  "under05s":234},
 "vampireOnly":{"byStatus":{"Theorem":309,"ContradictoryAxioms":1,"Unsatisfiable":1},"z3Result":{"Timeout":310,"GaveUp":1},
  "byDomain":{"ITP":91,"SEU":54,"NUM":31,"SEV":24,"DAT":22,"COM":17,"CSR":16,"SWX":13,"ALG":12,"SYO":10,"SWW":6,"ANA":5},
  "under1sProved":198},
 "shared":{"both":2079,"z3Faster":621,"vampireFaster":1448,"statusDisagree":"15 × Vampire ContradictoryAxioms / Z3 Theorem (ITP029…ITP191 ^1/^2, SYO505^1)"},
 "vampireExits":{"count":363,"byCode":{"Exit 4 (no SZS status)":363},"z3SolvesThem":4,
  "byDomain":{"DAT":93,"GEO":84,"RAL":70,"ANA":22,"SEV":22,"NUN":21,"LIN":15,"COM":8,"SYP":8,"CAT":5,"MSC":5,"ITP":3},
  "examples":["ANA046^1","ANA047^1","ANA048^1","ANA049^1","ANA050^1","ANA051^1"],
  "examplesZ3Solves":["COM155^1","COM156^1","COM180^1","DAT002^1"]},
 "z3Exits":{"count":1,"examples":["SYN000^2"]},
 "examples":{"graUnsatisfiableZ3Only":["GRA081^1","GRA082^1","GRA083^1","GRA086^1","GRA087^1","GRA088^1"],
  "sevCounterSatisfiableZ3Only":["SEV029^5","SEV180^5","SEV251^5","SEV304^5","SEV322^5","SEV323^5"],
  "itpTheoremZ3Only":["ITP003^3","ITP008^3","ITP010^4","ITP010^5","ITP010^7","ITP026^2"],
  "counterSatisfiableZ3Only":["ALG248^2","CSR141^3","CSR142^3","CSR143^3","CSR144^3","LCL743^5"],
  "vampireExit4":["ANA046^1","ANA047^1","ANA048^1","ANA049^1","ANA050^1","ANA051^1"],
  "vampireOnlyTheorem":["ALG253^1","ALG253^2","ALG258^2","ALG264^1","ALG264^3","ALG268^4"],
  "vampireOnlyFastProofs":["ALG271^5","ALG272^5","ALG273^5","ALG274^5","ALG278^5","ALG294^5"]}}
```

(`statusDisagree` is abridged above; the helper prints all 15 names.)

## 5. Update steps

1. Run §4; copy totals, status/domain counts, exits and examples into the `UNIQ_*` constants.
2. Check `vampireOnly.under1sProved` equals the progress table's final "Fast Vampire proofs missed" (198); if not,
   the two files are from different sweeps — stop and repin.
3. Update caption (SHA, Z3 revision, snapshot date) and speaker notes; reasons per class come from
   `.cracktro-work/research/compare.md` (label inferred mechanisms "likely").
4. Update this slide's Exception bullet in `content-rules.md` and the host refresh-plan table (`hoz3/README.md`).
5. Lean: update baselines for derived figures (set identities below).

## 6. Validation

- `node --check hoz3/deck/unique-solves.js`; `verify/slide.mjs unique-solves`; content rules.
- `lean z3-vs-vampire-unique.lean` and the intent/math review.
- Helper reproduces: online and `--file` outputs byte-identical (`cmp`); `totals.z3`/`vampire` equal `header.*.reported`.

## 7. Pitfalls

- Z3-only is 371, not 367: four Z3 solves (COM155^1, COM156^1, COM180^1, DAT002^1) are Vampire `Exit 4`, not
  timeouts. Excluding them gives 367 "beat Vampire on time" vs 371 "solved and Vampire did not".
- `Exit 4` (363 rows) is Vampire's unhandled-exception exit; its v5.1.2 THF parser raises
  "Vampire higher-order is currently not compatible with theory reasoning" on `$int`/`$real`/`$rat`/`$`-names.
  Z3 solves only 4 of the 363 (107 GaveUp, 251 Timeout); don't present exits as a big Z3 win.
- ContradictoryAxioms (Vampire) vs Theorem (Z3) on 15 shared rows is consistent, not a disagreement.
- Timing comparisons mix 6-worker Vampire and 16-worker Z3 batches; times include process start-up.
- Domain = 3-letter TPTP prefix; versions `^1…^7` of one problem count separately.

## Lean

| Claim on slide | Lean theorem | Code (path:line) |
| --- | --- | --- |
| both + z3Only = 2450 and both + vampireOnly = 2390 | `uniq_partition` (to add) | `hoz3/deck/unique-solves.js` `UNIQ_TOTALS` |
| union 2761 = 4495 − 1734 neither | `uniq_union` (to add) | `hoz3/deck/unique-solves.js` `UNIQ_TOTALS` |
| net lead 60 = 371 − 311 | `uniq_net` (to add) | `hoz3/deck/unique-solves.js` `UNIQ_TOTALS` |
| models 123 = CSA 118 + Sat 5; proofs 248 = 371 − 123 | `uniq_models` (to add) | `hoz3/deck/unique-solves.js` `UNIQ_Z3_STATUS` |

## Story

```json story
{
 "id": "unique-solves",
 "workflows": [
  "hoz3-benchmark-harness"
 ],
 "status": "measured",
 "intent": {
  "source": "inferred",
  "provenance": [
   "HOZ3.md header lines 11-13 and per-problem table @1cab5fbd (Z3 92be8aed6, Vampire 5.1.2)",
   "hoz3/refresh/z3-vs-vampire-unique.mjs --file .cracktro-work/raw/HOZ3.md output (totals, statusAll, z3Only, vampireOnly)",
   "research/compare.md Headline, Z3-only by status, Caveats"
  ],
  "problem": "After the progress band shows Z3 passing Vampire on count, a bare total hides whether Z3 now subsumes Vampire or the two solve different problems.",
  "outcome": "Researchers see the provers are complementary (371 vs 311 exclusive, union 2761) and that a third of Z3's exclusive wins are models rather than proofs.",
  "mechanism": "Set intersection of the 4495 per-problem rows: solved = SZS Theorem, Unsatisfiable, ContradictoryAxioms, Satisfiable, CounterSatisfiable (scripts/hoz3.py SOLVED); exclusive rows then grouped by the solver's SZS status.",
  "beneficiaries": "Z3 developers deciding where Z3 is already distinctive; AR researchers comparing SMT and superposition on THF.",
  "success": [
   "Viewer can state both 2079, Z3-only 371, Vampire-only 311, neither 1734, union 2761",
   "Viewer can say Vampire's exclusive wins are all proofs while 123 of Z3's are counter-models or models"
  ],
  "questions": [
   "So how does Z3 now compare with Vampire problem by problem?",
   "What lets Z3 win the 371?"
  ],
  "evolution": [
   {
    "when": "2026-12-20",
    "change": "Built exact-area mosaic + aligned status bars from the stub. Verified every number against compare.md and the helper; no differences. Softened 'a refutational prover cannot certify' to 'rarely yields one' because Vampire reports CSA/Sat 4 times in the whole suite."
   }
  ]
 },
 "evidence": [
  {
   "id": "ev-header",
   "level": "outcome",
   "claim": "Vampire 2390/4495 solved (6 workers), Z3 2450/4495 solved (16 workers) at Z3 revision 92be8aed6",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md:11-13",
   "value": "2450 vs 2390",
   "window": "one sweep per solver",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-cells",
   "level": "outcome",
   "claim": "Both 2079, Z3-only 371, Vampire-only 311, neither 1734, union 2761 (+311 over Z3, +371 over Vampire)",
   "source": "HOZ3.md per-problem table via z3-vs-vampire-unique.mjs totals; research/compare.md Headline",
   "value": "371 / 311",
   "window": "4495 THF problems, 5 s",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-other",
   "level": "context",
   "claim": "On Z3-only rows Vampire times out 367 times and exits 4 (rejected input) 4 times; on Vampire-only rows Z3 times out 310 times and gives up once",
   "source": "z3-vs-vampire-unique.mjs z3Only.vampireResult, vampireOnly.z3Result; HOZ3.md:29 (ALG253^1)",
   "value": "367 / 310 timeouts",
   "window": "snapshot table",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-status",
   "level": "outcome",
   "claim": "Z3-only by status: Theorem 179, CounterSatisfiable 118, Unsatisfiable 69, Satisfiable 5 (123 models); Vampire-only: Theorem 309, ContradictoryAxioms 1, Unsatisfiable 1 (0 models)",
   "source": "z3-vs-vampire-unique.mjs z3Only.byStatus, vampireOnly.byStatus; research/compare.md Z3-only/Vampire-only; HOZ3.md:3460 (SEV029^5)",
   "value": "123 of 371",
   "window": "snapshot table",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-models-all",
   "level": "context",
   "claim": "Whole suite: Vampire reports CounterSatisfiable 3 + Satisfiable 1 = 4; Z3 121 + 6 = 127; all 192 non-Theorem Z3-only verdicts match the TPTP header status",
   "source": "z3-vs-vampire-unique.mjs statusAll; research/compare.md Z3-only",
   "value": "4 vs 127",
   "window": "snapshot table",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-noise",
   "level": "context",
   "claim": "Run noise about ±10 problems; Vampire measured once with 6 concurrent problems, Z3 with 16; 5 s includes start-up",
   "source": "research/compare.md Caveats; HOZ3.md:3-9"
  }
 ],
 "narrative": {
  "patterns": [
   "discovery",
   "irony"
  ],
  "thesis": "Z3 and Vampire are complementary on 4495 THF problems: 371 Z3-only vs 311 Vampire-only (union 2761), and 123 of Z3's 371 are models, which Vampire's 311 never are.",
  "structure": "recognition",
  "techniques": [
   "juxtaposition",
   "specificity",
   "callback"
  ],
  "limits": [
   "One sweep per solver at one Z3 revision (92be8aed6); Vampire measured once and reused",
   "Unequal concurrency (Vampire 6, Z3 16) and 5 s wall including start-up; not CASC conditions",
   "Run noise about ±10, so the +60 lead is real but small next to 2079 shared",
   "'Rarely yields models' is about this Vampire 5.1.2 casc configuration on THF, not superposition in general",
   "Mechanisms behind the 371 are for the next slide; this slide only counts"
  ],
  "beats": [
   {
    "assertion": "Split by Vampire: it solves 2390 of 4495.",
    "visual": "Mosaic square split into two exact-width columns",
    "evidence": [
     "ev-header"
    ]
   },
   {
    "assertion": "Split each column by Z3: both 2079, Z3-only 371, Vampire-only 311, neither 1734.",
    "visual": "Four exact-area cells, Z3-only blue, Vampire-only orange",
    "evidence": [
     "ev-cells"
    ]
   },
   {
    "assertion": "Run together they solve 2761, +311 over Z3 and +371 over Vampire.",
    "visual": "Outline wraps the three solved cells",
    "evidence": [
     "ev-cells"
    ]
   },
   {
    "assertion": "On one scale Z3 leads by 60, beyond noise; each side's misses are timeouts for the other.",
    "visual": "Exclusive cells slide out into aligned bars with a +60 bracket; dashed ghosts remain",
    "evidence": [
     "ev-other",
     "ev-noise"
    ]
   },
   {
    "assertion": "Peak: Vampire's 311 are all proofs; 123 of Z3's 371 are counter-models or models.",
    "visual": "Bars split by SZS status; dashed hollow model block with proofs/models brackets",
    "evidence": [
     "ev-status",
     "ev-models-all"
    ]
   }
  ]
 },
 "concepts": [
  {
   "stars": 5,
   "name": "Contingency table with big numbers",
   "metaphor": "none",
   "mechanics": "2×2 table both/Z3-only/Vampire-only/neither, then a status table under Z3-only",
   "scores": {
    "intent": 2,
    "mapping": 1,
    "evidence": 3,
    "surprise": 1,
    "comprehension": 3,
    "originality": 1,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "table",
     "big-number"
    ],
    "composition": "juxtaposed",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 2,
     "accuracy": 3,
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
   "name": "Exact-area mosaic that peels into status bars",
   "metaphor": "none",
   "mechanics": "Square of 4495 split by Vampire then by Z3 into four exact-area cells; outline the union; the two exclusive cells slide out into aligned bars on one scale; the bars split by SZS status into proofs and models",
   "rationale": "Beats the barcode because the mosaic makes the whole 2×2 readable at once with exact areas, and peeling the two thin cells into aligned bars fixes the mosaic's weakness (comparing 371 vs 311 by area) with length; no unit squares (fast-misses) and no time axis (progress-curve).",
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
     "custom:mosaic-plot",
     "stacked-bar",
     "big-number"
    ],
    "composition": "sequential",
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
   "name": "4495-problem barcode that pulls apart",
   "metaphor": "none",
   "mechanics": "One 0.3 px stripe per problem in TPTP order coloured by outcome, sorted into four regions that drift apart; the Z3-only region re-sorts by SZS status",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 3,
    "surprise": 3,
    "comprehension": 2,
    "originality": 3,
    "feasibility": 2
   },
   "visual": {
    "techniques": [
     "strip-plot",
     "stacked-bar"
    ],
    "composition": "single",
    "animation": "morph",
    "scores": {
     "perception": 2,
     "accuracy": 3,
     "memorability": 3,
     "accessibility": 1,
     "originality": 3,
     "performance": 2
    }
   }
  }
 ],
 "metaphor": {
  "world": "none",
  "mapping": [],
  "mechanics": [
   "visualization: exact-area mosaic, column width ∝ Vampire solved/failed, row height ∝ Z3 within column",
   "animation: the exclusive cells' own rectangles move into aligned bars, leaving dashed ghosts in the mosaic",
   "revelation: the Peak press splits the bars by SZS status; models drawn hollow and dashed vs solid proofs",
   "evidence: Show evidence buttons open the pinned HOZ3.md header, a Vampire-only row and the SEV029^5 counter-model row"
  ]
 },
 "layout": "Measured chart that animates into evidence",
 "interaction": "Stepped by Next (4 presses); Show evidence buttons on the first, fourth and fifth readouts open pinned HOZ3.md excerpts.",
 "band": {
  "id": "versus",
  "role": "establisher: opens the versus band with the head-to-head counts before why-z3-wins / why-vampire-wins explain them"
 },
 "reconsider": [
  "Reopen if HOZ3.md is re-pinned at a new Z3 revision and any cell or status count changes.",
  "Reopen if Vampire is re-measured or run with a model-finding mode for THF."
 ],
 "visualization": {
  "takeaway": "Complementary, not nested: 371 vs 311 exclusive solves, and a third of Z3's are models, not proofs.",
  "audience": "Z3 developers and AR researchers who know SZS statuses and refutational provers.",
  "data": "z3-vs-vampire-unique.mjs @1cab5fbd: totals (4495/2079/371/311/1734/2761), z3Only.byStatus, vampireOnly.byStatus, statusAll.",
  "intent": [
   "part-to-whole",
   "comparison"
  ],
  "patterns": [
   "overview-to-detail",
   "contrast"
  ],
  "inventory": "title radial gauge; thf-encoding derivation; benchmark-setup loop + bars; progress-curve line; fast-misses unit grid; change-taxonomy blocks/bars; algorithmic-rules rule cards; heuristic-witnesses witness generator; special-patterns pattern matching. This slide: exact-area mosaic peeling into aligned stacked bars."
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
   "removal": "PASS: without the status split the 371 vs 311 reads as a small count lead, losing the different-kind finding",
   "substitution": "PASS: 2079/371/311/1734 and the 179/118/69/5 split are specific to this snapshot",
   "causality": "PASS: counts only; mechanisms are deferred to why-z3-wins and labelled likely there; 'rarely' qualified by the 4 vs 127 whole-suite count",
   "diversity": "PASS: mosaic + aligned bars differ from the gauge, derivation, line, unit grid, blocks and card neighbours",
   "encoding": "PASS: cell area exact (small gaps only); bars share one scale and baseline; Z3 blue / Vampire orange plus direct labels; models hollow dashed vs solid proofs"
  }
 }
}
```
