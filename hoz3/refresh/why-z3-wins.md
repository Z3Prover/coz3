---
name: cracktro-refresh-why-z3-wins
description: Recompute the reason classes of the Z3-only problems on the cracktro "Why Z3 wins" slide and update its deck module.
---

# Refresh: why Z3 wins

## Workflows mined

| Workflow file | Repo | Role in the slide's flow | Signal mined |
| --- | --- | --- | --- |
| `scripts/hoz3.py` (benchmark harness, not a workflow) | Z3Prover/z3 | produces HOZ3.md | per-problem SZS status and time |

No agentic workflow output is counted.

## 1. Slide

- Marker: slide `why-z3-wins` in `hoz3/deck/why-z3-wins.js` (header comment names this plan).
- CSS prefix `wz-`; constants `WZ_CLASSES` (class key, count), `WZ` (z3Only, whole-suite model verdicts, Vampire
  Exit 4 count and Z3 outcomes on them, ITP Vampire-only, GRA suite), `WZ_RACE` (SEV180^5 times).
- Caption: "HOZ3.md per-problem table · Z3Prover/z3@geoff 1cab5fb (2026-12-19) · Z3 92be8aed6 vs Vampire 5.1.2 casc".
- Not measured: the SEV180^5 one-element counter-model (hand-checked against the TPTP v10.0.1 problem text) and the
  K6 colouring for GRA081^1 (an illustration of R(3,3) = 6, not a solver trace).

## 2. Window & snapshot

- Window: one sweep, the per-problem table in `HOZ3.md` (Z3 revision `92be8aed6`, Vampire v5.1.2 measured once).
- Snapshot: Z3Prover/z3 `geoff` at `1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4` (2026-12-19T04:46:06Z).
- Data delivery: snapshot. The classes need the full table at one revision plus reviewed mechanisms
  (research/compare.md); a live view would change counts without re-checking the reasons.

## 3. Sources

- `HOZ3.md` rows `` | `Problems/<DOM>/<name>.p` | <t> s / <status> | <t> s / <status> | `` (Vampire, then Z3).
- Solved = SZS Theorem, Unsatisfiable, ContradictoryAxioms, Satisfiable, CounterSatisfiable (`SOLVED` in `scripts/hoz3.py`).
- Classes (first match wins, order of research/compare.md "Why (by class)"): models = Z3 CounterSatisfiable or
  Satisfiable; GRA = domain GRA and Unsatisfiable; set theory = SEU/SEV/SYO Theorem; ITP = domain ITP; theory =
  Vampire `Exit …`; rest = everything else.
- Mechanisms and confidence: `.cracktro-work/research/compare.md` (inferred for GRA, set theory and ITP).
- Offline copy: `.cracktro-work/raw/HOZ3.md` (byte-identical to the pinned SHA).

## 4. Queries

```sh
node hoz3/refresh/why-z3-wins.mjs                                  # from the pinned SHA
node hoz3/refresh/why-z3-wins.mjs --file .cracktro-work/raw/HOZ3.md # offline
```

Baseline (2026-12-19, SHA 1cab5fb, Z3 92be8aed6): z3Only 371; classes models 123 (CSA 118, Sat 5), graRamsey 68,
setTheory 68 (SEU 32, SEV 30, SYO 6), itp 81, theoryVampireExit 4 (COM155^1, COM156^1, COM180^1, DAT002^1), rest 27
(DAT 9, NUM 6, COM 4, ALG 2, LCL 2, CAT 1, MSC 1, PUZ 1, SYO 1); wholeSuiteModels z3 127 / vampire 4; graSuite 188 /
Vampire 2; itpBothWays 81 / 91; vampireExit 363 (Z3: Timeout 251, GaveUp 107, Theorem 4, Exit 103 1).
Examples: SEV180^5 L3598 (V 4.91 s Timeout, Z3 0.059 s CSA), GRA081^1 L825, SEU579^1 L2783, SEV021^5 L3450
(Z3 0.061 s), ITP003^1 L973 / ITP003^3 L975, DAT002^1 L335, SYN990^1 L4034.

## 5. Update steps

1. Run §4; copy counts into `WZ_CLASSES`, `WZ`, `WZ_RACE`; keep the `EDGE` sum (models + GRA + set theory) derived.
2. If a quoted row moved, re-pin the Show evidence excerpts (`node <skill>/refresh/evidence.mjs repin`).
3. If SEV180^5 stops being Z3-only, pick another short CSA problem from `examples.models` and re-derive the hand model.
4. Update caption, notes and the `## Story` block; keep inferred mechanisms labelled "likely" / medium.

## 6. Validation

- `node --check hoz3/deck/why-z3-wins.js`; `verify/slide.mjs why-z3-wins`; `refresh/evidence.mjs`.
- Class counts sum to `z3Only`; `itpBothWays.vampireOnly` matches z3-vs-vampire-unique.mjs `vampireOnly.byDomain.ITP`.

## 7. Pitfalls

- compare.json lists SEV021^5 at 0.040 s; HOZ3.md at this SHA says 0.061 s. The slide uses 0.061 s.
- Theory reasoning is not a Z3 win: Vampire's 363 Exit 4 rows are rejected input, and Z3 solves only 4 of them.
  COM155/156/180^1 have no identified arithmetic; "4 of 363 rejected inputs" is the accurate wording.
- ITP is roughly even (81 vs 91); do not count it as a Z3 strength.
- The counter-model shown for SEV180^5 is one valid model, not Z3's printed model.

## Story

```json story
{
 "id": "why-z3-wins",
 "workflows": [
  "hoz3-benchmark-harness"
 ],
 "status": "measured",
 "intent": {
  "source": "inferred",
  "provenance": [
   "HOZ3.md per-problem table @1cab5fbd (Z3 92be8aed6, Vampire 5.1.2)",
   "hoz3/refresh/why-z3-wins.mjs --file .cracktro-work/raw/HOZ3.md (classes, examples, wholeSuiteModels, itpBothWays, vampireExit)",
   "research/compare.md Why (by class), Caveats; TPTP v10.0.1 SEV180^5 and GRA081^1 problem text"
  ],
  "problem": "After unique-solves shows 371 Z3-only problems, the audience asks what they have in common, and the tempting answer (theory reasoning) is wrong.",
  "outcome": "Researchers can name the two mechanisms behind 259 of the 371 (model finding; ground instances plus case splitting) and know where Z3 does not win.",
  "mechanism": "Partition the Z3-only rows by SZS status and domain into the compare.md classes; illustrate the model-vs-refutation difference on one real Z3-only problem with a hand-checked counter-model.",
  "beneficiaries": "Z3 developers choosing what to protect and what to build next; AR researchers comparing SMT with superposition on THF.",
  "success": [
   "Viewer can say 123 Z3-only answers are models (CSA/Sat) and why refutation cannot report them",
   "Viewer can say GRA 68 and set theory 68 are first-order-in-substance or one instance away",
   "Viewer knows ITP is a wash (81 vs 91) and theory input is no win (Z3 solves 4 of Vampire's 363 rejects)"
  ],
  "questions": [
   "What lets Z3 win the 371?",
   "And where does Vampire still win?"
  ],
  "evolution": [
   {
    "when": "2026-12-20",
    "change": "Built a two-machine race on SEV180^5 plus a reason flow of the 371 from the stub. Added why-z3-wins.mjs (class partition). Verified counts against compare.md: all match; flagged SEV021^5 time 0.040 s (compare.json) vs 0.061 s (HOZ3.md). Theory reasoning shown as no win (4 of 363).",
    "by": "producer"
   }
  ]
 },
 "evidence": [
  {
   "id": "ev-race",
   "level": "outcome",
   "claim": "SEV180^5: Vampire Timeout 4.910 s, Z3 CounterSatisfiable 0.059 s; TPTP status CounterSatisfiable",
   "source": "Z3Prover/z3@1cab5fbd HOZ3.md:3598; TPTP v10.0.1 SEV180^5 header",
   "value": "0.059 s vs timeout",
   "window": "one sweep, 5 s",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-classes",
   "level": "outcome",
   "claim": "Z3-only 371 = models 123 + GRA 68 + set theory 68 + ITP 81 + rest 27 + Vampire-exit 4",
   "source": "why-z3-wins.mjs classes; research/compare.md Why (by class)",
   "value": "259 of 371 explained",
   "window": "4495 THF problems, 5 s",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-models",
   "level": "outcome",
   "claim": "Whole suite: Z3 reports CounterSatisfiable/Satisfiable 127 times, Vampire 4; Z3-only CSA 118 + Sat 5 all match TPTP statuses",
   "source": "why-z3-wins.mjs wholeSuiteModels; HOZ3.md:4034 (SYN990^1); research/compare.md Z3-only",
   "value": "127 vs 4",
   "window": "snapshot table",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-gra",
   "level": "context",
   "claim": "GRA: 68 Z3-only Unsatisfiable (0.17–1.9 s); Vampire solves 2 of 188 GRA; mechanism inferred (medium)",
   "source": "HOZ3.md:825 (GRA081^1); why-z3-wins.mjs graSuite; research/compare.md class 2",
   "value": "68",
   "window": "snapshot table",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-sets",
   "level": "context",
   "claim": "Set theory: 68 Z3-only Theorems (SEU 32, SEV 30, SYO 6); SEU579^1 0.078 s, SEV021^5 0.061 s; mechanism medium confidence",
   "source": "HOZ3.md:2783, HOZ3.md:3450; research/compare.md class 3 (curried-pattern and lambda-lifting investigations)",
   "value": "68",
   "window": "snapshot table",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-limits",
   "level": "context",
   "claim": "ITP Z3-only 81 vs Vampire-only 91; Vampire exits 4 on 363 (HO + theories, DH0), Z3 on them: Theorem 4, GaveUp 107, Timeout 251, Exit 103 1",
   "source": "HOZ3.md:973 (ITP003^1), HOZ3.md:335 (DAT002^1); why-z3-wins.mjs itpBothWays, vampireExit; research/compare.md classes 4–5"
  }
 ],
 "narrative": {
  "patterns": [
   "trade-off",
   "discovery"
  ],
  "thesis": "Z3 wins where the answer is a model (123: MBQI finds M ⊨ Γ ∪ {¬φ}) or where ground instances plus case splits decide (GRA 68, sets 68); ITP is even and theory input is no win (4 of 363).",
  "structure": "recognition",
  "techniques": [
   "specificity",
   "juxtaposition",
   "callback"
  ],
  "limits": [
   "One sweep per solver at one Z3 revision; Vampire measured once with 6 concurrent problems vs Z3 16; 5 s includes start-up",
   "GRA, set-theory and ITP mechanisms are inferred from problem shapes, not traces",
   "The SEV180^5 counter-model is hand-checked, not Z3's printed model; the K6 colouring is an illustration",
   "Class order is a choice: a problem in two classes is counted once, in the first"
  ],
  "beats": [
   {
    "assertion": "On one false conjecture, refutation can only run out the clock; model finding answers in 0.059 s.",
    "visual": "Two machines race on SEV180^5: Vampire's clock runs to a 4.91 s timeout, Z3's one-element model fills in",
    "evidence": [
     "ev-race"
    ]
   },
   {
    "assertion": "Peak: 123 of the 371 are such models; Z3 reports models 127 times, Vampire 4.",
    "visual": "Reason flow from the 371 with the models branch lit; refute vs model rule box",
    "evidence": [
     "ev-classes",
     "ev-models"
    ]
   },
   {
    "assertion": "68 GRA refutations need six ground terms and a 2¹⁵ case split, DPLL(T)'s home ground.",
    "visual": "GRA branch lit; K6 on c … F⁵c with a monochromatic triangle",
    "evidence": [
     "ev-gra"
    ]
   },
   {
    "assertion": "68 set-theory theorems are first-order in substance or one λ-instance away.",
    "visual": "Set-theory branch lit; definition-matching and λ-witness rules",
    "evidence": [
     "ev-sets"
    ]
   },
   {
    "assertion": "259 is Z3's edge; ITP is a wash and theory input is not a win (4 of 363).",
    "visual": "Brackets 259 vs 112; ITP 81 vs 91 bars; 363 dashed bar with a 4 sliver",
    "evidence": [
     "ev-limits"
    ]
   }
  ]
 },
 "concepts": [
  {
   "stars": 5,
   "name": "Treemap of the 371 by reason",
   "metaphor": "none",
   "mechanics": "Squarified treemap of the six classes; click a tile for mechanism and example",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 3,
    "surprise": 1,
    "comprehension": 2,
    "originality": 1,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "treemap"
    ],
    "composition": "single",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 2,
     "accuracy": 2,
     "memorability": 1,
     "accessibility": 2,
     "originality": 1,
     "performance": 3
    }
   }
  },
  {
   "stars": 7,
   "selected": true,
   "name": "Proof-vs-model race, then the reason flow",
   "metaphor": "two machines on one problem",
   "mechanics": "Vampire and Z3 boxes race on SEV180^5 against a shared 5 s clock; then the 371 flow into six reason branches, one lit per press, with formal mechanism readouts; last press brackets Z3's edge vs no claim",
   "rationale": "Beats the treemap because the race makes the core difference (a model is an answer refutation cannot give) concrete on a real problem before any count, and the flow keeps the 371 whole while lighting one mechanism at a time; differs from the mosaic (unique-solves), unit grid (fast-misses) and Marimekko (change-taxonomy).",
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
     "custom:race",
     "sankey",
     "bar-chart"
    ],
    "composition": "sequential",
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
   "name": "Live MBQI loop on three problems",
   "metaphor": "model workshop",
   "mechanics": "Animate MBQI rounds (candidate model, violated instance, refinement) for SEV180^5, GRA081^1 and SEU579^1 side by side",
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
     "custom:state-machine"
    ],
    "composition": "panels",
    "animation": "custom:simulation",
    "scores": {
     "perception": 2,
     "accuracy": 1,
     "memorability": 3,
     "accessibility": 1,
     "originality": 3,
     "performance": 2
    }
   }
  }
 ],
 "metaphor": {
  "world": "two machines on one problem",
  "mapping": [
   {"source": "Vampire box", "target": "refutational saturation, goal Γ ∪ {¬φ} ⊢ ⊥"},
   {"source": "Z3 box", "target": "MBQI model construction, goal M ⊨ Γ ∪ {¬φ}"},
   {"source": "shared 5 s clock", "target": "the benchmark wall-clock limit and measured times"},
   {"source": "stamps", "target": "SZS verdicts (Timeout, CounterSatisfiable)"}
  ],
  "mechanics": [
   "animation: clocks fill at measured speed, Z3's model cells appear, stamps land",
   "visualization: reason flow of the 371 with ribbon width ∝ count",
   "revelation: one branch lit per press with formal rule readouts; final brackets",
   "evidence: Show evidence buttons open the pinned HOZ3.md rows"
  ]
 },
 "layout": "Side-by-side race / strike-out",
 "interaction": "Race plays on entry; stepped by Next (4 presses); Show evidence buttons on each readout open pinned HOZ3.md rows.",
 "band": {
  "id": "versus",
  "role": "peak: explains the 371 counted by unique-solves before why-vampire-wins explains the 311"
 },
 "reconsider": [
  "Reopen if HOZ3.md is re-pinned and any class count changes.",
  "Reopen if Z3 starts solving a meaningful share of Vampire's 363 rejected theory problems (then theory becomes a win).",
  "Reopen if traces confirm or refute the GRA / set-theory mechanisms."
 ],
 "visualization": {
  "takeaway": "Z3's 371 are models (123) and instance-driven refutations (136); ITP is even and theory input is no win.",
  "audience": "Z3 developers and AR researchers fluent in MBQI, E-matching, superposition and SZS statuses.",
  "data": "why-z3-wins.mjs @1cab5fbd: classes, wholeSuiteModels, graSuite, itpBothWays, vampireExit; SEV180^5 row times.",
  "intent": [
   "part-to-whole",
   "flow"
  ],
  "patterns": [
   "contrast",
   "overview-to-detail"
  ],
  "inventory": "title gauge; thf-encoding derivation; benchmark-setup loop + bars; progress-curve line; fast-misses unit grid; change-taxonomy ruler/Marimekko; algorithmic-rules rule cards; heuristic-witnesses witness funnel; special-patterns pattern mat; unique-solves mosaic + bars; this slide race + flow."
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
   "originality": 2,
   "honesty": 3,
   "coherence": 3
  },
  "tests": {
   "removal": "PASS: without the race the 123 is a bare count; without the flow the race is an anecdote",
   "substitution": "PASS: SEV180^5 times, class counts and 127 vs 4 are specific to this snapshot",
   "causality": "PASS: model-finding mechanism is high confidence; GRA/sets marked likely/medium; theory explicitly not a win",
   "diversity": "PASS: race + flow differ from the mosaic, unit grid, Marimekko, rule cards and witness funnel neighbours",
   "encoding": "PASS: ribbon and node heights ∝ counts on one scale; shared 0–5 s axis for both clocks; blue/orange plus direct labels"
  }
 }
}
```
