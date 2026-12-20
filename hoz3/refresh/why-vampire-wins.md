---
name: cracktro-refresh-why-vampire-wins
description: Recompute the measured data on the cracktro "Why Vampire wins" slide (speed scatter, 311 wall, 363 exit 4) and update hoz3/deck/why-vampire-wins.js.
---

# Refresh: Why Vampire wins

## Workflows mined

| Workflow file | Repo | Role in the slide's flow | Signal mined |
| --- | --- | --- | --- |
| `scripts/hoz3.py` (benchmark harness, not a workflow) | Z3Prover/z3 | produces HOZ3.md / HOZ3_PROGRESS.md | per-problem SZS status and time for Z3 and Vampire |

No agentic workflow output is counted.

## 1. Slide

- Marker: `WVW` constants and `WVW_POINTS` (encoded dots) at the top of `hoz3/deck/why-vampire-wins.js`; CSS prefix `wv-`.
- Constants: shared 2079 / Vampire faster 1448 / Z3 faster 621 / ties 10; corner 1353 (1213/130); beyond 726 (235/491);
  Vampire-only 311 (198 under 1 s, 104 ITP+SEU); Z3-only 371; ITP 81/91; exit 4 363 (Z3 solves 4).
- `WVW_POINTS = {shared, vampireOnly, z3Only}`: base-36 milliseconds, 3 chars per time (shared = Vampire then Z3).
- Evidence buttons pin `HOZ3.md?plain=1` lines 12-13, 67-69 and `HOZ3_PROGRESS.md?plain=1` lines 261-266 at the snapshot SHA.

## 2. Window & snapshot

- Window: the per-problem table written with the last sweep.
- Snapshot: Z3Prover/z3 branch `geoff` at `1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4` (2026-12-19); Z3 `92be8aed6`, Vampire 5.1.2.
- Roll forward: `gh api repos/Z3Prover/z3/commits/geoff --jq '.sha'`, pass `--sha <sha>`, rerun §4, update constants, points, evidence lines and the baseline here.
- Data delivery: snapshot. A published benchmark log that changes only with new sweeps.

## 3. Sources

- `HOZ3.md` per-problem table `| Problem | Expected | Z3 | Z3 time | Vampire | Vampire time |` (Vampire exit 4 parsed from status text).
- `HOZ3_PROGRESS.md` ALG281^5 investigation (lines 253-272) for the ladder; bounded-overlap discussion around 1516-1530.
- Offline copies: `.cracktro-work/raw/HOZ3.md`, `.cracktro-work/raw/HOZ3_PROGRESS.md`.

## 4. Queries

```sh
node hoz3/refresh/why-vampire-wins.mjs                                       # fetch at pinned SHA
node hoz3/refresh/why-vampire-wins.mjs --file .cracktro-work/raw/HOZ3.md     # offline
node hoz3/refresh/why-vampire-wins.mjs --file .cracktro-work/raw/HOZ3.md --points   # WVW_POINTS literal
```

Baseline (2026-12-19, SHA 1cab5fb):

```json
{"shared":{"n":2079,"vampireFaster":1448,"z3Faster":621,"ties":10,"medianTime":{"vampire":0.029,"z3":0.052},"minTime":{"vampire":0.011,"z3":0.021},"startupCorner":{"under":0.1,"n":1353,"vampireFaster":1213,"z3Faster":130,"ties":10},"beyondCorner":{"n":726,"vampireFaster":235,"z3Faster":491,"ties":0}},"vampireOnly":{"count":311,"z3Result":{"Timeout":310,"GaveUp":1},"byDomain":{"ITP":91,"SEU":54,"NUM":31,"SEV":24,"DAT":22,"COM":17,"CSR":16,"SWX":13,"ALG":12,"SYO":10,"SWW":6,"ANA":5,"PRO":4,"GRA":2,"LCL":1,"MSC":1,"NUN":1,"SYN":1},"under1s":198,"under1sItpSeu":104,"medianVampire":0.525},"z3Only":{"count":371,"itp":81},"itp":{"z3Only":81,"vampireOnly":91},"vampireExit4":{"count":363,"z3":{"Timeout":251,"GaveUp":107,"Theorem":4,"Exit 103 (no SZS status)":1}}}
```

## 5. Update steps

1. Run §4; copy counts into `WVW`; replace the `WVW_POINTS` literal with `--points` output.
2. Re-check evidence `first`/`lines` literals and the ALG examples (if ALG271-273^5 become Z3 solves, pick a new still-missed ladder case).
3. Update speaker notes, slides.md Summary/Captions/Steps/Reading table.
4. Update the host refresh-plan table (`hoz3/README.md`) (owner: deck host).

## 6. Validation

- `node --check hoz3/deck/why-vampire-wins.js`; `verify/slide.mjs why-vampire-wins` light and dark; `refresh/evidence.mjs`.
- Sums: `vampireFaster + z3Faster + ties == shared.n`; corner + beyond == shared.n; `sum(byDomain) == vampireOnly.count`.
- Cross-check: shared/Z3-only/Vampire-only match `research/compare.json`; `under1s` matches fast-misses.mjs (198).

## 7. Pitfalls

- Vampire ran 6 concurrent, Z3 16, and times include process start-up: timing comparisons are skewed both ways; the 1448/621
  split is mostly the < 0.1 s start-up corner (1213 of 1448). Beyond 0.1 s Z3 is faster 491 vs 235. Flagged: the brief presents
  1448/621 as a speed win; the slide qualifies it.
- Vampire measured once and reused; ±10 run-to-run noise on Z3.
- Mechanism (saturation derives the term instantiation must guess) is from investigated cases (ALG270-289 family), not traces of all 311.
- ALG281^5 is now solved by Z3 (bounded overlaps, 0.153 s); the ladder uses it because its derivation is documented. ALG271-273^5 still time out.
- Exit-4 363: Z3 solves only 4; a win for neither. The one Z3 GaveUp among the 311 is drawn on the wall.
- `compare.json` vampireStrengths reuses the fast-miss total (198) as a class count; not a classification.
- Plan heading "Vampire wins by saturating" changed to the measured "Vampire's real lead: 311 proofs behind Z3's 5 s wall".

## Lean

| Claim on slide | Lean theorem | Code (path:line) |
| --- | --- | --- |
| 1448 + 621 + 10 = 2079 | `wv_shared_sum` (to add) | `hoz3/deck/why-vampire-wins.js` `WVW` |
| 1213 of 1448 in start-up corner | `wv_corner` (to add) | `hoz3/deck/why-vampire-wins.js` `WVW` |
| 104 ITP or SEU (69 + 35) | `wv_itp_seu` (to add) | `hoz3/deck/why-vampire-wins.js` `WVW` |

## Story

```json story
{
 "id": "why-vampire-wins",
 "workflows": [
  "hoz3-benchmark-harness"
 ],
 "status": "measured",
 "intent": {
  "source": "prompt",
  "provenance": [
   "User request: 'Explain what z3 can solve that vampire cannot solve' (versus band, mirror slide)",
   "HOZ3.md per-problem table @1cab5fbd (Z3 92be8aed6, Vampire 5.1.2)",
   "HOZ3_PROGRESS.md ALG281^5 investigation @1cab5fbd",
   "hoz3/refresh/why-vampire-wins.mjs output",
   "research/compare.md|json Vampire-only, shared, vampireStrengths"
  ],
  "problem": "After Z3 passes Vampire on count and why-z3-wins shows Z3's unique solves, the audience needs the honest mirror: where Vampire still wins and why.",
  "outcome": "Researchers see that Vampire's speed lead on shared solves is mostly start-up, that its real lead is 311 proofs Z3 never finds (198 under 1 s), and that investigated cases need a term only a superposition rewrite chain derives.",
  "mechanism": "Saturation closes Γ under superposition and demodulation until ⊥ ∈ Γ*, deriving universal lemmas; Z3's E-matching/MBQI instantiates ∀x.φ ⊢ φ[t/x] only with terms already in the E-graph, so a needed t like j(j(c)) is unreachable.",
  "beneficiaries": "Z3 developers choosing next week's engine work; AR researchers comparing saturation and instantiation.",
  "success": [
   "Viewer can say the 1448/621 speed split is mostly a start-up corner (1213 under 0.1 s for both)",
   "Viewer can name the real gap: 311 Vampire-only, 198 sub-second, 104 ITP/SEU",
   "Viewer can state the instantiation vs saturation mechanism with the j(j(c)) example"
  ],
  "questions": [
   "And where does Vampire still win?",
   "What should next week's work target?"
  ],
  "evolution": [
   {
    "when": "2026-12-20",
    "change": "Built log-log speed scatter + proof-depth ladder from the stub; added hoz3/refresh/why-vampire-wins.mjs. Found Vampire's 1448 faster shared solves are 1213 start-up-corner wins; beyond 0.1 s Z3 is faster 491 vs 235. Heading changed from plan 'Vampire wins by saturating' to 'Vampire's real lead: 311 proofs behind Z3's 5 s wall'."
   }
  ]
 },
 "evidence": [
  {
   "id": "ev-shared",
   "level": "outcome",
   "claim": "On 2079 shared solves Vampire is faster 1448 times, Z3 621, ties 10",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md via why-vampire-wins.mjs shared; research/compare.json",
   "value": "1448 vs 621",
   "window": "snapshot table at Z3 92be8aed6",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-corner",
   "level": "context",
   "claim": "1213 of Vampire's 1448 faster shared solves have both provers under 0.1 s; beyond 0.1 s Z3 is faster 491 vs 235",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md via why-vampire-wins.mjs shared.startupCorner/beyondCorner",
   "value": "1213 of 1448",
   "window": "snapshot table at Z3 92be8aed6",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-setup",
   "level": "context",
   "claim": "Vampire ran 6 concurrent, Z3 16; times include start-up",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md:5-7,12-13"
  },
  {
   "id": "ev-wall",
   "level": "outcome",
   "claim": "311 Vampire-only (309 Theorem); Z3 Timeout 310, GaveUp 1; e.g. ALG271-273^5 Vampire < 0.05 s, Z3 timeout",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md:67-69; why-vampire-wins.mjs vampireOnly",
   "value": "311",
   "window": "snapshot table at Z3 92be8aed6",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-fast",
   "level": "outcome",
   "claim": "198 of the 311 take Vampire under 1 s; 104 of those ITP or SEU",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md via why-vampire-wins.mjs vampireOnly.under1s; matches fast-misses 198",
   "value": "198",
   "window": "snapshot table at Z3 92be8aed6",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-itp",
   "level": "context",
   "claim": "ITP roughly even: 81 Z3-only vs 91 Vampire-only",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md via why-vampire-wins.mjs itp; research/compare.json",
   "value": "81 vs 91",
   "window": "snapshot table at Z3 92be8aed6",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-ladder",
   "level": "mechanism",
   "claim": "ALG281^5: Vampire derives j(x)·(x·y)≈y, j(j(x))·y≈x·y, x·j(x)≈e then ⊥; Z3 now solves it via bounded overlaps",
   "source": "Z3Prover/z3@1cab5fbd HOZ3_PROGRESS.md:261-272; HOZ3.md:77"
  },
  {
   "id": "ev-exit4",
   "level": "context",
   "claim": "Vampire exits 4 on 363 HO+theory problems; Z3 solves 4 of them (Timeout 251, GaveUp 107)",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md via why-vampire-wins.mjs vampireExit4",
   "value": "363 / 4",
   "window": "snapshot table at Z3 92be8aed6",
   "snapshot": "2026-12-19"
  }
 ],
 "narrative": {
  "patterns": [
   "discovery",
   "trade-off",
   "unfinished"
  ],
  "thesis": "Vampire's speed lead is mostly start-up; its real lead is 311 proofs Z3 never finds in 5 s, where investigated cases need a term only a rewrite chain derives.",
  "structure": "reversal",
  "techniques": [
   "juxtaposition",
   "specificity",
   "callback"
  ],
  "limits": [
   "Vampire measured once at 6 concurrent, Z3 at 16; times include start-up",
   "Mechanism inferred from investigated cases (ALG270-289 family), not traces of all 311",
   "ALG281^5 is now solved by Z3; ALG271-273^5 still time out",
   "Exit-4 363 is a win for neither",
   "±10 run-to-run noise on Z3 counts"
  ],
  "beats": [
   {
    "assertion": "Vampire is faster on 1448 of 2079 shared solves, Z3 on 621.",
    "visual": "Log-log scatter, orange dots above the diagonal, blue below",
    "evidence": [
     "ev-shared"
    ]
   },
   {
    "assertion": "But 1213 of those wins sit in the start-up corner; beyond 0.1 s Z3 is faster 491 vs 235.",
    "visual": "Corner outlined; readout with concurrency caveat",
    "evidence": [
     "ev-corner",
     "ev-setup"
    ]
   },
   {
    "assertion": "Peak: the real lead is 311 Vampire-only proofs on Z3's 5 s wall, 198 under 1 s, 104 ITP/SEU; ITP is a wash 81/91.",
    "visual": "311 dots drop into the wall band; 1 s marker",
    "evidence": [
     "ev-wall",
     "ev-fast",
     "ev-itp"
    ]
   },
   {
    "assertion": "Saturation derives the lemma chain; instantiation would need t = j(j(c)) that no ground fact holds.",
    "visual": "Proof-depth ladder replaces plot; ∀x̄.φ ⊢ φ[t̄/x̄] panel",
    "evidence": [
     "ev-ladder"
    ]
   },
   {
    "assertion": "363 exit-4 problems are a win for neither; next week targets the wall.",
    "visual": "Release panel with 363 big number and cue to what-next",
    "evidence": [
     "ev-exit4"
    ]
   }
  ]
 },
 "concepts": [
  {
   "stars": 5,
   "name": "Big-number split table",
   "metaphor": "none",
   "mechanics": "311 / 1448 vs 621 / 198 big numbers with a domain table",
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
   "name": "Diverging bars per time bucket",
   "metaphor": "none",
   "mechanics": "Per log time bucket, bars for Vampire-faster left and Z3-faster right, plus a wall bar",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 3,
    "surprise": 2,
    "comprehension": 3,
    "originality": 1,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "bar-chart"
    ],
    "composition": "single",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 3,
     "accuracy": 3,
     "memorability": 2,
     "accessibility": 3,
     "originality": 1,
     "performance": 3
    }
   }
  },
  {
   "stars": 9,
   "selected": true,
   "name": "Log-log speed scatter with timeout walls, then a proof-depth ladder",
   "metaphor": "stopwatch vs wall",
   "mechanics": "Every shared solve as a dot (Vampire time × Z3 time); outline the start-up corner; drop the 311 onto Z3's wall; swap the plot for the ALG281^5 rewrite ladder",
   "rationale": "Beats the diverging bars because one encoding shows both the start-up corner and the wall without binning, and the mechanic (scatter) differs from unique-solves' mosaic, fast-misses' unit squares and progress-curve's line; the ladder turns the mechanism into a formal derivation.",
   "scores": {
    "intent": 3,
    "mapping": 3,
    "evidence": 3,
    "surprise": 3,
    "comprehension": 2,
    "originality": 3,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "scatter-plot",
     "big-number"
    ],
    "composition": "superposed",
    "animation": "staged-transition",
    "scores": {
     "perception": 3,
     "accuracy": 3,
     "memorability": 3,
     "accessibility": 2,
     "originality": 3,
     "performance": 2
    }
   }
  },
  {
   "stars": 11,
   "name": "Animated saturation vs E-matching race",
   "metaphor": "two search engines racing over a term graph",
   "mechanics": "Simulated clause set growing vs E-graph waiting for a trigger term",
   "scores": {
    "intent": 2,
    "mapping": 3,
    "evidence": 1,
    "surprise": 3,
    "comprehension": 1,
    "originality": 3,
    "feasibility": 1
   },
   "visual": {
    "techniques": [
     "network-graph"
    ],
    "composition": "single",
    "animation": "playhead",
    "scores": {
     "perception": 2,
     "accuracy": 1,
     "memorability": 3,
     "accessibility": 1,
     "originality": 3,
     "performance": 1
    }
   }
  }
 ],
 "metaphor": {
  "world": "stopwatch vs wall",
  "mapping": [
   {"source": "stopwatch", "target": "time comparison on the 2079 shared solves"},
   {"source": "false start", "target": "start-up corner: both under 0.1 s, where most of Vampire's speed wins sit"},
   {"source": "wall", "target": "Z3's 5 s timeout, where the 311 Vampire-only proofs land"},
   {"source": "ladder over the wall", "target": "superposition rewrite chain that derives the term instantiation would need"}
  ],
  "mechanics": [
   "visualization: log-log scatter, one dot per problem, diagonal = equal time",
   "revelation: start-up corner outlined; the 311 drop into the wall band at the Peak",
   "animation: plot fades and a 4-rung derivation ladder rises",
   "evidence: Show evidence buttons open pinned HOZ3.md rows and the ALG281^5 investigation"
  ]
 },
 "layout": "custom: log-log speed scatter with timeout walls that hands over to a derivation ladder",
 "interaction": "Stepped by Next (4 presses); Show evidence buttons on the setup, wall and ladder readouts.",
 "band": {
  "id": "versus",
  "role": "release: last versus slide; mirrors why-z3-wins and hands off to what-next"
 },
 "reconsider": [
  "Reopen if HOZ3.md is re-pinned or Vampire re-measured at equal concurrency.",
  "Reopen if ALG271-273^5 become Z3 solves (ladder example would need a new still-missed case)."
 ],
 "visualization": {
  "takeaway": "Vampire's stopwatch lead is start-up; its real lead is 311 proofs behind Z3's wall.",
  "audience": "Z3 developers and AR researchers who know superposition, E-matching and TPTP.",
  "data": "why-vampire-wins.mjs @1cab5fbd: 2079 shared times, 311 Vampire-only, 371 Z3-only, 363 exit 4.",
  "intent": [
   "comparison",
   "distribution"
  ],
  "patterns": [
   "reveal",
   "contrast"
  ],
  "inventory": "unique-solves: contingency mosaic; why-z3-wins: parallel producer; fast-misses: unit squares; progress-curve: line. This slide: log-log scatter + derivation ladder."
 },
 "review": {
  "stage": "plan",
  "reviewer": "self",
  "scores": {
   "intent": 3,
   "mechanism": 3,
   "grounding": 3,
   "significance": 3,
   "metaphor": 2,
   "delight": 2,
   "visual": 3,
   "originality": 3,
   "honesty": 3,
   "coherence": 3
  },
  "tests": {
   "removal": "PASS: without the corner split the 1448/621 overstates Vampire's speed",
   "substitution": "PASS: counts, j(j(c)) and ALG names are specific to this snapshot",
   "causality": "PASS: speed claims carry the 6 vs 16 concurrency caveat; mechanism labelled as investigated case",
   "diversity": "PASS: scatter differs from mosaic, unit squares, line and gauge neighbours",
   "encoding": "PASS: position = time on shared log axes; colour = faster prover with text labels; wall band = timeout"
  }
 }
}
```
