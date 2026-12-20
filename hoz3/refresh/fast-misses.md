---
name: cracktro-refresh-fast-misses
description: Recompute the measured data on the cracktro "Fast misses" slide (447 → 198 unit grid) and update hoz3/deck/fast-misses.js.
---

# Refresh: Fast misses

## Workflows mined

| Workflow file | Repo | Role in the slide's flow | Signal mined |
| --- | --- | --- | --- |
| `scripts/hoz3.py` (benchmark harness, not a workflow) | Z3Prover/z3 | produces HOZ3.md / HOZ3_PROGRESS.md | fast-miss column; per-problem SZS status and time |

No agentic workflow output is counted. The series is shared with `progress-vs-vampire.md` (progress-curve); this plan
adds the per-problem breakdown of the remaining fast misses.

## 1. Slide

- Marker: `// Fast misses (fast-misses)` constants at the top of `hoz3/deck/fast-misses.js`; CSS prefix `fm-`.
- Constants: `FM_BASE` (447), `FM_FINAL` (198), `FM_RUNS` (105), `FM_GROUPS` (`[domain, remaining, withSolvedSibling]`
  rows for ITP, SEU, DAT, CSR, COM, SEV, other), `FM_SHARED` (both 2,079 / Vampire faster 1,448 / Z3 faster 621).
- Strings: heading "Z3 closed 249 fast misses; 198 still time out"; readouts (197 timeouts, 1 gave up, median 0.37 s);
  ITP003^1 / ITP003^3 pair; source line "HOZ3_PROGRESS.md fast-miss column (105 runs) + HOZ3.md per-problem table ·
  Z3Prover/z3@geoff 1cab5fb (2026-12-19) · TPTP v10.0.0 THF, 5 s".
- Evidence buttons pin `HOZ3_PROGRESS.md?plain=1` lines 5-7, 109-111, 5709-5710 and `HOZ3.md?plain=1` lines 973-975
  at the snapshot SHA; re-check line numbers after re-pinning.

## 2. Window & snapshot

- Window: all 105 progress rows (baseline 2026-12-16 → "Endofunction commutativity") and the per-problem table
  written with the last sweep.
- Snapshot: Z3Prover/z3 branch `geoff` at `1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4` (2026-12-19);
  per-problem table at Z3 revision `92be8aed6`.
- Roll forward: `gh api repos/Z3Prover/z3/commits/geoff --jq '.sha'`, pass `--sha <sha>` (or edit `SHA` in the
  helper), rerun §4, update constants, strings, evidence line numbers and the baseline here.
- Data delivery: snapshot. A published benchmark log that changes only with new sweeps.

## 3. Sources

- `HOZ3_PROGRESS.md` progress table, column "Fast Vampire proofs missed by Z3" (parsed with `parseProgress` from
  `progress-vs-vampire.mjs`). Fast miss = Vampire Theorem/Unsatisfiable/ContradictoryAxioms in < 1 s while Z3 does not
  solve (`fast_misses()` in `scripts/hoz3.py`).
- `HOZ3.md` per-problem table `| Problem | Expected | Z3 | Z3 time | Vampire | Vampire time |`: recomputes the 198,
  their domains (first three letters of the TPTP name), Z3 result, Vampire times, and siblings (same domain+number,
  another `^n` version) that Z3 solves; also the shared-solve speed split.
- Offline copies: `.cracktro-work/raw/HOZ3_PROGRESS.md`, `.cracktro-work/raw/HOZ3.md` (byte-identical to the pinned SHA).

## 4. Queries

```sh
node hoz3/refresh/fast-misses.mjs                                   # fetches both files at the pinned SHA
node hoz3/refresh/fast-misses.mjs --progress-file .cracktro-work/raw/HOZ3_PROGRESS.md --results-file .cracktro-work/raw/HOZ3.md   # offline
node hoz3/refresh/progress-vs-vampire.mjs --file .cracktro-work/raw/HOZ3_PROGRESS.md   # full 105-row series (deltaMissedFast)
```

Output: `{source, series:{runs, baseline, final, delta}, remaining:{count, groups, byDomain, z3Result, vampireTime,
withSolvedSibling:{count, byGroup, examples}}, shared:{both, vampireFaster, z3Faster}}`.

Baseline (2026-12-19, SHA 1cab5fb):

```json
{"series":{"runs":105,"baseline":447,"final":198,"delta":-249},
 "remaining":{"count":198,
  "groups":{"ITP":69,"SEU":35,"DAT":16,"CSR":15,"COM":14,"SEV":12,"other":37},
  "byDomain":{"ITP":69,"SEU":35,"DAT":16,"CSR":15,"COM":14,"SEV":12,"SYO":8,"ALG":6,"SWX":6,"ANA":4,"NUM":3,"PRO":3,"SWW":3,"GRA":1,"MSC":1,"NUN":1,"SYN":1},
  "z3Result":{"Timeout":197,"GaveUp":1},
  "vampireTime":{"median":0.373,"under01":48,"under05":150},
  "withSolvedSibling":{"count":59,"byGroup":{"ITP":34,"SEU":18,"DAT":0,"CSR":5,"COM":0,"SEV":0,"other":2}}},
 "shared":{"both":2079,"vampireFaster":1448,"z3Faster":621}}
```

## 5. Update steps

1. Run §4; copy `series` into `FM_BASE`/`FM_FINAL`/`FM_RUNS`, `groups` + `withSolvedSibling.byGroup` into `FM_GROUPS`,
   `shared` into `FM_SHARED`; update readout strings (timeouts, median) and the example pair.
2. If the top-six domains change, update `GROUPS` in the helper and the block labels.
3. Update source line, evidence `first`/`lines` literals, speaker notes, and the slides.md Steps/Reading table.
4. Update this slide's Exception bullet in `content-rules.md` and the host refresh-plan table (`hoz3/README.md`) (owner: deck host).
5. Lean: update derived figures below.

## 6. Validation

- `node --check hoz3/deck/fast-misses.js`; `verify/slide.mjs fast-misses` light and dark; `refresh/evidence.mjs`.
- Helper reproduces: online and offline outputs must be byte-identical (`cmp`).
- Grid sums: `sum(groups) == count`, `sum(withSolvedSibling.byGroup) == withSolvedSibling.count`, closed = baseline − final.

## 7. Pitfalls

- Closed squares are a net count (−249); the baseline per-problem list is not published, so individual closed problems
  are not identified and some may have been lost and regained.
- Vampire was measured once (6 concurrent, `--cores 1`) and reused, so the count moves only with Z3 (16 concurrent);
  ±10 run-to-run noise applies to the series.
- "Another version solved by Z3" matches on domain + problem number only; `^n` versions can differ in axioms and
  encoding, so it suggests, not proves, a formulation effect.
- The brief's "mostly equational/unification-heavy" hypothesis is not supported per problem: ALG 6, SYO 8 vs ITP+SEU 104.
  `compare.json` Vampire strengths reuse the fast-miss total (198) as the class count; do not present it as a classification.
- Mechanisms for the 139 come from investigated cases (ALG271^5, ALG281^5, SYO852^1), not traces of every problem.

## Lean

| Claim on slide | Lean theorem | Code (path:line) |
| --- | --- | --- |
| 249 closed (447 − 198) | `fm_closed` (to add) | `hoz3/deck/fast-misses.js` `FM_BASE`, `FM_FINAL` |
| 139 without a Z3-solved version (198 − 59) | `fm_engine_gap` (to add) | `hoz3/deck/fast-misses.js` `FM_GROUPS` |
| 104 ITP or SEU (69 + 35) | `fm_itp_seu` (to add) | `hoz3/deck/fast-misses.js` `FM_GROUPS` |

## Story

```json story
{
 "id": "fast-misses",
 "workflows": [
  "hoz3-benchmark-harness"
 ],
 "status": "measured",
 "intent": {
  "source": "inferred",
  "provenance": [
   "HOZ3_PROGRESS.md progress table column 'Fast Vampire proofs missed by Z3' @1cab5fbd",
   "HOZ3.md per-problem table @1cab5fbd (Z3 92be8aed6)",
   "hoz3/refresh/fast-misses.mjs output",
   "research/compare.md Vampire-only and Vampire strengths"
  ],
  "problem": "After Z3 passes Vampire on solve count, the total hides the problems Vampire finds easy and Z3 still cannot do at all.",
  "outcome": "Researchers see that 249 of 447 fast misses closed, that the 198 left are hard timeouts concentrated in ITP and SEU, and that 59 have another TPTP version Z3 already proves.",
  "mechanism": "scripts/hoz3.py fast_misses() counts problems Vampire proves (Theorem/Unsatisfiable/ContradictoryAxioms) in < 1 s that Z3 does not solve; Vampire's sweep is reused, so the count moves only with Z3.",
  "beneficiaries": "Z3 developers choosing the next engine or frontend work; AR researchers comparing the provers.",
  "success": [
   "Viewer can say the gap halved but 198 remain and none are near the 5 s cutoff",
   "Viewer can name the two kinds of remaining miss: formulation-sensitive (59) and no Z3-solved version (139)"
  ],
  "questions": [
   "Is solving count the whole story?",
   "Which kinds of change moved these numbers?"
  ],
  "evolution": [
   {
    "when": "2026-12-20",
    "change": "Built unit-grid slide from the stub; added hoz3/refresh/fast-misses.mjs and plan. Found the 198 are mostly ITP/SEU (ALG 6), not mostly equational as the brief suggested; added the sibling-version split (59/139)."
   },
   {
    "when": "2026-12-20",
    "change": "Reviewer fixes (rank 84.8): ALG-only wording, evidence buttons on the ALG271^5 and SYO852^1 rows, legend explains ⇄ and mutes at the release, speed split moved to notes/Reading."
   }
  ]
 },
 "evidence": [
  {
   "id": "ev-base",
   "level": "outcome",
   "claim": "Baseline fast misses: 447",
   "source": "Z3Prover/z3@1cab5fbd HOZ3_PROGRESS.md:5-7",
   "value": "447",
   "window": "run 1 of 105",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-final",
   "level": "outcome",
   "claim": "Fast misses after 105 runs: 198 (net −249); Z3 2450 vs Vampire 2390",
   "source": "Z3Prover/z3@1cab5fbd HOZ3_PROGRESS.md:111; hoz3/refresh/fast-misses.mjs series",
   "value": "198",
   "window": "run 105 of 105",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-hard",
   "level": "outcome",
   "claim": "On the 198 Z3 times out 197 times and gives up once; Vampire median 0.37 s",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md per-problem table via fast-misses.mjs remaining.z3Result, vampireTime",
   "value": "197 timeouts",
   "window": "snapshot table at Z3 92be8aed6",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-domain",
   "level": "context",
   "claim": "The 198 by TPTP domain: ITP 69, SEU 35, DAT 16, CSR 15, COM 14, SEV 12, other 37 (SYO 8, ALG 6, ...)",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md via fast-misses.mjs remaining.groups/byDomain",
   "value": "104 ITP+SEU",
   "window": "snapshot table",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-sibling",
   "level": "outcome",
   "claim": "59 of the 198 have another ^n version of the same TPTP problem number that Z3 solves (ITP 34, SEU 18, CSR 5, NUM 2), e.g. ITP003^1 Vampire 0.456 s / Z3 timeout vs ITP003^3 Z3 0.205 s / Vampire timeout",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md:973-975; fast-misses.mjs remaining.withSolvedSibling",
   "value": "59",
   "window": "snapshot table",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-gaps",
   "level": "mechanism",
   "claim": "Investigated remaining misses need multi-step equational reasoning (ALG271^5 0.039 s; ALG281^5 investigation) or HO unification (SYO852^1 0.067 s); roadmap proposes superposition in final check",
   "source": "Z3Prover/z3@1cab5fbd HOZ3_PROGRESS.md:253-258,5709-5710; HOZ3.md:67,4460; research/compare.md Vampire strengths"
  },
  {
   "id": "ev-shared",
   "level": "context",
   "claim": "On 2079 shared solves Vampire is faster 1448 times, Z3 621",
   "source": "HOZ3.md via fast-misses.mjs shared; research/compare.json totals.shared",
   "value": "1448 vs 621",
   "window": "snapshot table",
   "snapshot": "2026-12-19"
  }
 ],
 "narrative": {
  "patterns": [
   "discovery",
   "unfinished"
  ],
  "thesis": "Z3 closed 249 of 447 fast Vampire proofs, but 198 still time out; 104 are ITP or SEU and 59 have another TPTP version Z3 already proves.",
  "structure": "recognition",
  "techniques": [
   "specificity",
   "juxtaposition",
   "callback"
  ],
  "limits": [
   "Vampire measured once (6 concurrent) and reused; Z3 sweeps 16 concurrent",
   "Closed squares are a net count; the baseline per-problem list is not published",
   "Sibling = same TPTP problem number, another ^n version; versions may differ in axioms or encoding",
   "Mechanisms for the 139 come from investigated cases only, not traces of all 139"
  ],
  "beats": [
   {
    "assertion": "At baseline Vampire proved 447 problems in under 1 s that Z3 did not solve.",
    "visual": "447-square unit grid, orange",
    "evidence": [
     "ev-base"
    ]
   },
   {
    "assertion": "105 runs later 249 closed and 198 remain, all hard timeouts for Z3.",
    "visual": "249 squares turn hollow blue; readout 198 left, 197 timeouts, median 0.37 s",
    "evidence": [
     "ev-final",
     "ev-hard"
    ]
   },
   {
    "assertion": "The 198 are mostly ITP exports and SEU set theory; equational ALG is only 6.",
    "visual": "Squares regroup into labelled domain blocks",
    "evidence": [
     "ev-domain"
    ]
   },
   {
    "assertion": "Peak: 59 have another version of the same TPTP problem that Z3 proves.",
    "visual": "59 squares fill blue inside an orange outline; ITP003^1 vs ^3 pair",
    "evidence": [
     "ev-sibling"
    ]
   },
   {
    "assertion": "The other 139 point at engine gaps (investigated cases ALG271^5, SYO852^1).",
    "visual": "Sibling squares mute, per-block 'left' counts; take-away and cue to the taxonomy band; shared-solve speed split in notes and Reading",
    "evidence": [
     "ev-gaps",
     "ev-shared"
    ]
   }
  ]
 },
 "concepts": [
  {
   "stars": 5,
   "name": "Before/after big numbers",
   "metaphor": "none",
   "mechanics": "Two big numbers 447 → 198 with a domain table beneath",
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
     "big-number",
     "table"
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
   "name": "Shrinking unit grid that regroups",
   "metaphor": "none",
   "mechanics": "One square per fast miss: 447 lit, 249 hollow out, the 198 slide into domain blocks, the 59 with a Z3-solved sibling fill blue, then the other 139 stand out",
   "rationale": "Beats the speed strip because countable units carry both the halving and the part-to-whole split (59/139) without a time axis, so it does not repeat progress-curve's line chart; each press re-sorts the same squares rather than adding a new chart.",
   "scores": {
    "intent": 3,
    "mapping": 3,
    "evidence": 3,
    "surprise": 3,
    "comprehension": 3,
    "originality": 2,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "unit-chart",
     "big-number"
    ],
    "composition": "juxtaposed",
    "animation": "staged-transition",
    "scores": {
     "perception": 3,
     "accuracy": 3,
     "memorability": 3,
     "accessibility": 2,
     "originality": 2,
     "performance": 3
    }
   }
  },
  {
   "stars": 9,
   "name": "Speed strip of the 198",
   "metaphor": "stopwatch lane",
   "mechanics": "Each remaining miss as a dot at Vampire's time (0–1 s) facing a wall of Z3 timeouts at 5 s; shared solves as a faint beeswarm behind",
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
     "strip-plot",
     "beeswarm"
    ],
    "composition": "superposed",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 2,
     "accuracy": 3,
     "memorability": 2,
     "accessibility": 2,
     "originality": 2,
     "performance": 2
    }
   }
  }
 ],
 "metaphor": {
  "world": "none",
  "mapping": [],
  "mechanics": [
   "visualization: one square per fast miss on a fixed pitch, so 447 vs 198 is read by area and count",
   "animation: the same squares hollow out and slide into domain blocks rather than being redrawn",
   "revelation: the Peak press fills the 59 sibling-solved squares blue inside an orange outline",
   "evidence: Show evidence buttons open the pinned progress rows and the ITP003^1/^3 pair"
  ]
 },
 "layout": "Dense canvas grid",
 "interaction": "Stepped by Next (4 presses); Show evidence buttons on the baseline, final-row, ITP003 pair and roadmap readouts open pinned HOZ3_PROGRESS.md / HOZ3.md excerpts.",
 "band": {
  "id": "progress",
  "role": "release: closes the progress band by qualifying the crossing before the taxonomy band"
 },
 "reconsider": [
  "Reopen if HOZ3.md or HOZ3_PROGRESS.md is re-pinned and the fast-miss count, domain split or sibling count changes.",
  "Reopen if Vampire is re-measured (the count would then move for both provers)."
 ],
 "visualization": {
  "takeaway": "Count overtaken, gap not closed: 198 sub-second Vampire proofs still time out in Z3, 59 with a version Z3 proves.",
  "audience": "Z3 developers and AR researchers who know TPTP domains and SZS statuses.",
  "data": "fast-misses.mjs @1cab5fbd: series 447 → 198 over 105 runs; per-problem 198 split by domain and by Z3-solved sibling; shared 1448 vs 621.",
  "intent": [
   "part-to-whole",
   "comparison"
  ],
  "patterns": [
   "reveal",
   "transformation"
  ],
  "inventory": "title: radial gauge; thf-encoding: sequent derivation; benchmark-setup: measurement loop with bars; progress-curve: annotated line chart. This slide uses a unit grid that regroups (no time axis)."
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
   "removal": "PASS: without the sibling split the 198 read as one undifferentiated gap",
   "substitution": "PASS: counts, domains and ITP003^1/^3 are specific to this snapshot",
   "causality": "PASS: claims only Z3 now solves 249 more (net, Vampire reused); mechanisms for the 139 are labelled investigated cases",
   "diversity": "PASS: unit chart differs from gauge, derivation, loop+bars and line chart neighbours",
   "encoding": "PASS: one square per problem on one pitch; closed hollow blue, missed orange, sibling blue fill with orange outline plus text legend"
  }
 }
}
```
