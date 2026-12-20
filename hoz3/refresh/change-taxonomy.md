---
name: cracktro-refresh-change-taxonomy
description: Recount the per-category commit and paired-gain figures on the cracktro "Change taxonomy" slide (Marimekko → per-commit skyline → ≤1 waterline) and update hoz3/deck/change-taxonomy.js.
---

# Refresh: Change taxonomy

## Workflows mined

| Workflow file | Repo | Role in the slide's flow | Signal mined |
| --- | --- | --- | --- |
| `scripts/hoz3.py` (benchmark harness, not a workflow) | Z3Prover/z3 | writes the HOZ3_PROGRESS.md rows and Investigations paired rechecks | paired gains/losses per change |
| (none: hand classification) | Z3Prover/z3 | `git log` of the `geoff` branch, each feature commit assigned a category by hand | category, family, run label |

No agentic workflow output is counted. The category of a commit is a **judgement call** recorded in
`hoz3/refresh/data/change-taxonomy.json`; the counts are mechanical once that file is fixed.

## 1. Slide

- Marker: `CT_CATS` and `CT_TOP` constants at the top of `hoz3/deck/change-taxonomy.js`; CSS prefix `ct-`.
- `CT_CATS`: `[id, label, CSS token, criterion, gains[]]` per category; `gains[]` is the sorted per-commit paired-gain
  list (helper `categories[].gains`). Block widths, means, shares, ≤1 counts and the 6-commit/151 bracket are derived
  from these lists at runtime. `CT_TOP`: the six tallest commits with short labels.
- Strings: heading "29% of commits, 56% of gains"; equal-pay line "3.4 gains each" (380/112); panel readouts (112,
  46 heuristics, 151 gains / 6 commits, tallest heuristic +11, 53 of 112, 15 zero, means 2.2/1.9/6.6); take-away;
  source line "git log ca83088..1cab5fb, Z3Prover/z3@geoff (2026-12-16→18), hand-classified in
  hoz3/refresh/data/change-taxonomy.json · paired gains: HOZ3_PROGRESS.md rechecks · TPTP v10 THF, 5 s".
- Evidence buttons pin `HOZ3_PROGRESS.md?plain=1` lines 193-198 (uncurry +29, lifting +28) and 118-125 (eight
  single-problem rows) at the snapshot SHA; re-check line numbers after re-pinning.

## 2. Window & snapshot

- Window: every commit in `ca8308819ea41b0c1de33ed14600df2bffef2d99..1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4` on
  `geoff` (216 commits, 2026-12-16 → 18): 112 feature commits (classified) + 104 measurement-only commits.
- Snapshot: Z3Prover/z3 `geoff` at `1cab5fbd` (2026-12-19). Suite TPTP v10.0.0 THF, 4495 problems, 5 s.
- Roll forward: new head via `gh api repos/Z3Prover/z3/commits/geoff --jq .sha`; classify each new feature commit
  into the JSON (§5), rerun §4, update constants and strings.
- Data delivery: snapshot. The branch was a one-week sprint and the classification is manual; live recount would
  silently drop unclassified commits.

## 3. Sources

- `git log ca83088..1cab5fb` of Z3Prover/z3 (subjects, dates, SHAs; authors are not recorded).
- `HOZ3_PROGRESS.md` progress table and Investigations: paired rechecks report, per change, problems gained and lost
  against the previous binary on the same machine. Gains are attributed to the first commit of a run row, so later
  refinements in the same row carry 0.
- Classification: `.cracktro-work/research/taxonomy.json` (private workspace) → published, author-free
  `hoz3/refresh/data/change-taxonomy.json` (in `data/` because story/check reads every `refresh/*.json` as a dossier) (`criteria`, `definitions`, `families`, `commits[]`, `measurementCommits[]`).
- Offline copy: `.cracktro-work/raw/HOZ3_PROGRESS.md` (byte-identical to the pinned SHA).

### Classification rules

| Category | Formal criterion | Test applied to a commit |
| --- | --- | --- |
| Algorithmic | Φ ⟿ T(Φ) for every Φ | changes the encoding, preprocessing or search procedure for all inputs; no shape test |
| General-purpose heuristic | ∀x.ψ ⟿ ∀x.ψ ∧ ψ[w], w ∈ Σ | adds candidate instances/witnesses Σ to a search; sound by construction, guided by generic term shape |
| Special-purpose matching | fires only if φ ≅ idiom | recognises a named formula shape (Leibniz equality, Cantor diagonal, induction, Church pairs, set idioms) |

Tie-breaks (judgement calls, listed in the JSON `justification`): un-Skolemization 666824c5 → algorithmic; Leibniz
94292a98/be1cedce → special; set idioms b6c0d87a/69cf49d4 → special; hypothesis matching e98d1b6a/e5416dd8/2edde5b0
→ special; build/soundness fixes 0b9f5e04/0d8aa317 folded into algorithmic. Moving one 26-gain commit changes a share
by ~7 points, so the headline survives any single reassignment but not a wholesale change of rules.

## 4. Queries

```sh
node hoz3/refresh/change-taxonomy.mjs                  # recount from hoz3/refresh/data/change-taxonomy.json
node hoz3/refresh/change-taxonomy.mjs --verify-git     # also: every commit in base...head is classified or measurement
git log --oneline ca83088..1cab5fb | wc -l             # 216 (in a Z3Prover/z3 clone)
```

Output: `{source, total, categories[{id, commits, pairedGains, commitShare, gainShare, gainsPerCommit, atMostOne,
gains}], top[7], leadingRun, families[]}`.

Baseline (2026-12-19, SHA 1cab5fb):

```json
{"total":{"commits":112,"pairedGains":380,"atMostOne":53,"exactlyOne":38,"zero":15},
 "categories":[
  {"id":"algorithmic","commits":32,"pairedGains":211,"commitShare":29,"gainShare":56,"gainsPerCommit":6.59,"atMostOne":11},
  {"id":"heuristic","commits":46,"pairedGains":103,"commitShare":41,"gainShare":27,"gainsPerCommit":2.24,"atMostOne":23},
  {"id":"special","commits":34,"pairedGains":66,"commitShare":30,"gainShare":17,"gainsPerCommit":1.94,"atMostOne":19}],
 "leadingRun":{"category":"algorithmic","commits":6,"pairedGains":151,"share":40},
 "top7":"29,28,26,26,23,19 (algorithmic), 11 (heuristic)",
 "verifyGit":{"range":216,"classified":112,"measurement":104,"missing":0}}
```

## 5. Update steps

1. Add each new feature commit to `commits[]` (sha, date, subject, category, family, runLabel, pairedGains from the
   Investigations recheck or 0 for a follow-up, justification); add measurement-only commits to `measurementCommits`.
2. Run §4 with `--verify-git`; it must report 0 missing.
3. Copy `categories[].gains` into `CT_CATS`, top six into `CT_TOP`; update readouts, equal-pay figure, take-away,
   heading if shares move, source range, evidence line numbers, notes and the slides.md section.
4. Update this slide's Exception bullet in `content-rules.md` and the host refresh-plan table (`hoz3/README.md`)
   (owner: deck host).
5. Lean: update derived figures below.

## 6. Validation

- `node --check hoz3/deck/change-taxonomy.js`; `verify/slide.mjs change-taxonomy` light and dark; `refresh/evidence.mjs`.
- Sums: commits 32+46+34 = 112; gains 211+103+66 = 380; ≤1 11+23+19 = 53; `--verify-git` missing = 0.
- Cross-check against the progress table: row Δ algorithmic +244, heuristic +35, special +48, unattributed reference
  re-runs +45 → +372 (2078 → 2450). Paired gains differ from row Δ by design (noise ±10 per row, losses separate).

## 7. Pitfalls

- Paired gains, not row deltas: a row's gains go to its first commit; 15 zero-gain commits are follow-ups, gates,
  a build fix and a soundness fix, not failures.
- Paired losses are reported separately (e.g. 326b8a66 +23/−2) and not netted on the slide.
- The category is a judgement call (rules above); state it on the slide and in notes.
- Commit counts depend on commit granularity; one author's split into several commits inflates a category's count.
- Do not name authors; the public JSON carries none.

## Lean

| Claim on slide | Lean theorem | Code (path:line) |
| --- | --- | --- |
| 29% of commits, 56% of gains (32/112, 211/380) | `ct_alg_share` (to add) | `hoz3/deck/change-taxonomy.js` `CT_CATS` |
| heuristics < 3 gains per commit (103/46 = 2.24) | `ct_heur_mean` (to add) | `hoz3/deck/change-taxonomy.js` `CT_CATS` |
| 53 of 112 commits ≤ 1 gain (11+23+19) | `ct_tail` (to add) | `hoz3/deck/change-taxonomy.js` `CT_CATS` |
| 6 commits → 151 gains, 40% | `ct_top_six` (to add) | `hoz3/deck/change-taxonomy.js` `CT_TOP` |

## Story

```json story
{
 "id": "change-taxonomy",
 "workflows": [
  "hoz3-benchmark-harness"
 ],
 "status": "measured",
 "intent": {
  "source": "inferred",
  "provenance": [
   "git log ca83088..1cab5fb of Z3Prover/z3 geoff (216 commits)",
   "HOZ3_PROGRESS.md progress table and Investigations paired rechecks @1cab5fbd",
   "research/taxonomy.md classification → hoz3/refresh/data/change-taxonomy.json",
   "hoz3/refresh/change-taxonomy.mjs output"
  ],
  "problem": "112 feature commits in three days all look alike in a git log; the audience cannot tell which kind of change actually moved Z3 from 2078 to 2450.",
  "outcome": "Researchers see that algorithmic changes are 29% of commits but 56% of paired gains, that six algorithmic commits carry 40% of all gains, and that half the commits gained at most one problem.",
  "mechanism": "Each feature commit is hand-classified by a formal criterion (Φ ⟿ T(Φ) for all Φ / adds witnesses Σ / fires on φ ≅ idiom); paired rechecks in HOZ3_PROGRESS.md give each run's gains against the previous binary, attributed to its first commit.",
  "beneficiaries": "Z3 developers deciding where to invest next; AR researchers judging whether the gains generalize beyond TPTP idioms.",
  "success": [
   "Viewer can state the 29% vs 56% split and name the three criteria",
   "Viewer can say the heuristic and matching tail averages under 3 gains per commit and 53 of 112 commits gained ≤1"
  ],
  "questions": [
   "Which kinds of change moved these numbers?",
   "What do the algorithmic changes look like as rules?"
  ],
  "evolution": [
   {
    "when": "2026-12-20",
    "change": "Built Marimekko → skyline → waterline slide from the stub; added hoz3/refresh/data/change-taxonomy.json (author-free classification) and change-taxonomy.mjs recount with --verify-git (216 = 112 + 104, 0 missing). No discrepancy with the brief's category figures."
   }
  ]
 },
 "evidence": [
  {
   "id": "ev-range",
   "level": "context",
   "claim": "geoff has 216 commits since ca83088: 112 feature commits and 104 measurement-only commits, 2026-12-16 → 18",
   "source": "git log ca83088..1cab5fb; change-taxonomy.mjs --verify-git",
   "value": "112",
   "window": "ca83088..1cab5fb",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-cats",
   "level": "outcome",
   "claim": "Algorithmic 32 commits / 211 paired gains; heuristic 46 / 103; special-purpose matching 34 / 66 (total 380)",
   "source": "Z3Prover/z3@1cab5fbd HOZ3_PROGRESS.md Investigations; hoz3/refresh/change-taxonomy.mjs categories",
   "value": "29% vs 56%",
   "window": "ca83088..1cab5fb",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-top",
   "level": "outcome",
   "claim": "The six largest commits are all algorithmic (+29 uncurry, +28 lambda lifting, +26 un-Skolemize, +26 polymorphic λ-definitions, +23 curried-pattern guard, +19 Skolemize function variables) = 151 gains, 40%; tallest heuristic +11",
   "source": "Z3Prover/z3@1cab5fbd HOZ3_PROGRESS.md:193-198; change-taxonomy.mjs top, leadingRun",
   "value": "151",
   "window": "ca83088..1cab5fb",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-tail",
   "level": "outcome",
   "claim": "53 of 112 commits gained ≤1 problem (38 exactly one, 15 zero); means per commit: algorithmic 6.6, heuristic 2.2, matching 1.9",
   "source": "Z3Prover/z3@1cab5fbd HOZ3_PROGRESS.md:118-125; change-taxonomy.mjs total, categories",
   "value": "53",
   "window": "ca83088..1cab5fb",
   "snapshot": "2026-12-19"
  },
  {
   "id": "ev-rules",
   "level": "mechanism",
   "claim": "Category criteria: algorithmic Φ ⟿ T(Φ) for every Φ; heuristic ∀x.ψ ⟿ ∀x.ψ ∧ ψ[w], w ∈ Σ; special fires only if φ ≅ idiom; borderline calls recorded per commit",
   "source": "hoz3/refresh/data/change-taxonomy.json criteria, commits[].justification; research/taxonomy.md"
  },
  {
   "id": "ev-rowdelta",
   "level": "context",
   "claim": "Raw row deltas: algorithmic +244, heuristic +35, special +48, reference re-runs +45 → +372 (2078 → 2450); paired gains differ by design",
   "source": "Z3Prover/z3@1cab5fbd HOZ3_PROGRESS.md progress table; research/taxonomy.md",
   "value": "+372",
   "window": "105 runs",
   "snapshot": "2026-12-19"
  }
 ],
 "narrative": {
  "patterns": [
   "discovery",
   "irony"
  ],
  "thesis": "Algorithmic changes are 29% of commits but 56% of paired gains; heuristics and matchers are a long tail under 3 gains per commit, and 53 of 112 commits gained at most one problem.",
  "structure": "recognition",
  "techniques": [
   "juxtaposition",
   "specificity",
   "callback"
  ],
  "limits": [
   "Category assignment is a hand judgement; rules and tie-breaks are published in change-taxonomy.json",
   "Paired gains are attributed to a run's first commit; follow-ups show 0",
   "Paired losses are reported separately and not netted",
   "Commit counts depend on commit granularity",
   "±10 run-to-run noise on row deltas"
  ],
  "beats": [
   {
    "assertion": "112 feature commits in three kinds, defined by a formal criterion each; heuristics are the most numerous (46).",
    "visual": "Strip of 112 squares grouped by kind with one-line criteria; faint equal-pay blocks at 3.4 gains each",
    "evidence": [
     "ev-range",
     "ev-rules"
    ]
   },
   {
    "assertion": "Weighed by paired gains, algorithmic is 29% of commits but 56% of gains.",
    "visual": "Blocks grow to mean height (Marimekko: width = commits, area = gains); side panel pairs commit-share and gain-share bars",
    "evidence": [
     "ev-cats"
    ]
   },
   {
    "assertion": "Peak: six algorithmic commits carry 151 gains, 40% of everything.",
    "visual": "Blocks split into one bar per commit, tallest first; bracket over the six; panel lists them",
    "evidence": [
     "ev-top"
    ]
   },
   {
    "assertion": "The other half is a long tail: 53 of 112 commits gained ≤1.",
    "visual": "Waterline at 1 gain; bars above mute, ≤1 squares outlined; per-kind counts; take-away and cue to the rules slide",
    "evidence": [
     "ev-tail",
     "ev-rowdelta"
    ]
   }
  ]
 },
 "concepts": [
  {
   "stars": 5,
   "name": "Aligned paired bars",
   "metaphor": "none",
   "mechanics": "Three rows, commit share and gain share as aligned bars",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 3,
    "surprise": 1,
    "comprehension": 3,
    "originality": 1,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "bar-chart"
    ],
    "composition": "juxtaposed",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 3,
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
   "name": "Marimekko that becomes a skyline",
   "metaphor": "none",
   "mechanics": "Commit squares form block widths, blocks rise to mean gains (area = gains), split into per-commit bars tallest-first, then a waterline at 1 gain exposes the tail",
   "rationale": "Width = commits and area = gains puts both shares on one honest encoding; morphing the block into its bars shows the mean is carried by six commits without a second chart, and avoids the fast-misses unit grid and the progress-curve line chart.",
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
     "custom:marimekko",
     "bar-chart",
     "unit-chart"
    ],
    "composition": "juxtaposed",
    "animation": "morph",
    "scores": {
     "perception": 3,
     "accuracy": 3,
     "memorability": 3,
     "accessibility": 2,
     "originality": 3,
     "performance": 3
    }
   }
  },
  {
   "stars": 9,
   "name": "Treemap of change families",
   "metaphor": "city blocks",
   "mechanics": "Nested treemap kind → family → commit, area = gains, hover per commit",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 3,
    "surprise": 2,
    "comprehension": 1,
    "originality": 2,
    "feasibility": 2
   },
   "visual": {
    "techniques": [
     "treemap"
    ],
    "composition": "nested",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 1,
     "accuracy": 2,
     "memorability": 2,
     "accessibility": 1,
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
   "visualization: one square per commit on a fixed pitch sets each block's width; block height = mean gains, so area = gains",
   "animation: each block morphs into its per-commit bars on the same baseline (morph, not redraw)",
   "revelation: the Peak press brackets the six tallest bars, all algorithmic, as 151 gains",
   "evidence: Show evidence buttons open the pinned paired-recheck rows (+29/+28, and eight single-problem rows)"
  ]
 },
 "layout": "Drillable unit chart by question",
 "interaction": "Stepped by Next (3 presses after the still); Show evidence buttons on the 151 and 53 panels open pinned HOZ3_PROGRESS.md excerpts.",
 "band": {
  "id": "taxonomy",
  "role": "opening: sizes the three kinds before the rules, witnesses and patterns slides"
 },
 "reconsider": [
  "Reopen if geoff is re-pinned and new feature commits are classified.",
  "Reopen if the classification rules change or a top-six commit is reassigned."
 ],
 "visualization": {
  "takeaway": "Algorithmic changes: 29% of commits, 56% of paired gains; the heuristic and matching tail averages under 3 per commit.",
  "audience": "Z3 developers and AR researchers who know E-matching, MBQI and TPTP THF.",
  "data": "change-taxonomy.mjs @1cab5fbd: 112 classified commits with paired gains (380), per-kind sorted lists, top six, ≤1 counts.",
  "intent": [
   "part-to-whole",
   "comparison",
   "distribution"
  ],
  "patterns": [
   "overview-to-detail",
   "contrast"
  ],
  "inventory": "title: λ gauge; thf-encoding: sequent derivation; benchmark-setup: measurement loop with bars; progress-curve: annotated line chart; fast-misses: regrouping unit grid. This slide: Marimekko morphing into a per-commit skyline."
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
   "originality": 3,
   "honesty": 3,
   "coherence": 3
  },
  "tests": {
   "removal": "PASS: without the skyline the 56% reads as uniform across 32 commits",
   "substitution": "PASS: counts, SHAs and rule criteria are specific to this branch",
   "causality": "PASS: claims paired gains per commit only; category is labelled a judgement call",
   "diversity": "PASS: Marimekko/skyline differs from gauge, derivation, loop+bars, line chart and unit grid neighbours",
   "encoding": "PASS: width = commits, area = gains, one bar per commit on one scale; category colour plus text labels"
  }
 }
}
```
