# Cracktro slide list

Canonical slide list for the HOZ3 deck: update these sections together with `deck.js` and `deck/<id>.js`. The runtime
generates band headers from `bands`; they are listed here too. Each slide needs a unique stable Id, Summary, Keywords
and at least two caption turns (Host, then Builder). Captions are drafts until each slide's producer finishes it.

### HOZ3 · Higher-order Z3 {#title}

#### Summary

Three days of higher-order work on Z3's TPTP frontend (geoff branch) took Z3 from 2,078 to 2,450 of 4,495 TPTP THF problems, past Vampire 5.1.2's fixed 2,390; a λ-pivoted gauge replays all 105 measured runs.

#### Keywords

HOZ3, higher-order Z3, geoff branch, TPTP THF, Vampire 5.1.2, progress gauge, lambda, title

#### Captions

- Three days on one branch: how far can frontend work move an SMT solver on higher-order problems?
- Watch the needle replay every measured run: early regressions, a slow climb, then Lambda lifting nudges it past Vampire's notch by eight.
- Eight is inside the ten-problem noise of a five-second cutoff. Is that a lead or a coin flip?
- Coin flip, at first; paired rechecks confirm it a few changes later, and the last sixteen runs open a sixty-problem gap.
- So how does a higher-order problem even reach a first-order SMT solver?

#### Steps

- The needle replays runs 1 to 89, dipping to 2,011, and first crosses Vampire's 2,390 at Lambda lifting with 2,398, inside the ±10 noise band.
- Runs 90 to 105 carry Z3 to a 2,454 peak and a final 2,450: 60 ahead, well beyond the noise.

#### Reading

[{"type": "text", "text": "A gauge scaled from 2,000 to 2,500 solved problems (of 4,495 TPTP v10 THF problems, 5 s limit) carries a fixed notch at Vampire 5.1.2's 2,390, with a ±10 band for run-to-run noise. Z3's λ-pivoted needle replays 105 measured runs and passes the notch at Lambda lifting, ending 60 ahead. The first pass is within ±10 run noise; paired rechecks confirm the lead at Cantor diagonal witnesses (2,395)."}, {"type": "table", "caption": "Z3 THF solves vs Vampire 5.1.2 (HOZ3_PROGRESS.md, Z3Prover/z3@geoff 1cab5fb)", "columns": ["Run", "Z3 solved", "vs Vampire 2,390"], "rows": [["1 · baseline", 2078, -312], ["3 · lowest (early regression)", 2011, -379], ["89 · Lambda lifting (first measured cross)", 2398, 8], ["96 · Point induction (peak)", 2454, 64], ["105 · Endofunction commutativity (latest)", 2450, 60]]}]

#### Visualization

slide-type: title
analytical-intent: temporal
narrative-pattern: reveal
techniques: custom:radial-gauge, big-number
composition: single
animation: playhead

#### Rank

total: 80.3
scores: thesis 3, arc 2, focus 2, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 95d7e07b5e28
rubric: 1
ranked: 2026-12-20
why: Strong hero. The tagline states the finding, and the gauge steps are establisher −312, crossing inside ±10 noise, then a +60 peak and the outgoing question. Scores fall short of 3 because the tagline gives away the ending at step 0, the accent hue is already spent on the arc fill and crossing label, the gauge angle exaggerates the gain on an axis that starts at 2,000, and the same series reappears as a line chart in progress-curve.
fix: Use a split-arc radial-gauge playhead: runs 1–89 in a muted fill, runs 90–105 in the accent hue, plus a 'paired lead · 2,395' tick. Keep HOZ3 as the heading and make the tagline: "Three days of frontend work took Z3 from 312 behind Vampire to 60 ahead on THF."

### Higher-order in a week {#higher-order-in-a-week}

#### Summary

Band header (Higher-order in a week): how THF problems reach Z3, how the benchmark measures progress, and whether the crossing of Vampire's line is real.

#### Keywords

progress, THF encoding, benchmark, Vampire, band

#### Captions

- Is the crossing real, or is it noise near a five-second cutoff?
- We start with the encoding, fix the measurement, then read the curve against Vampire's flat line.

### THF reaches Z3 as arrays; the proof waits on a λ {#thf-encoding}

#### Summary

Z3's TPTP frontend turns THF types into sorts, functions into arrays, application into nested select and λ into array-valued lambda terms; a Leibniz-equality example shows ground reasoning stalling until a λ-witness is instantiated and β-reduced.

#### Keywords

THF encoding, TPTP frontend, lambda, select, arrays, curried application, beta reduction, E-matching, MBQI, λ-witness, Leibniz equality

#### Captions

- So how does a higher-order problem even reach a first-order SMT solver?
- Through four rewrite rules: base types become sorts, functions become curried arrays, application becomes select, and a λ stays a lambda that select can β-reduce.
- If everything is arrays, why can't the solver just prove Leibniz equality outright?
- Because after Skolemizing, nothing names a predicate to match. E-matching sees an empty slot for P, and the ground facts alone are consistent.
- So the whole proof hinges on what goes into that slot?
- Yes: λz. ⊤ gives ⊤ ⇒ ⊤, no conflict; λz. z = c β-reduces to d = c and refutes c ≠ d. Later changes shrink the encoding or guess such witnesses, so how was each one measured?

#### Steps

- R1, R2 and R4 fire: the negated, Skolemized conjecture becomes (1) ∀P:Array(U,Bool). select(P,c) ⇒ select(P,d) and (2) c ≠ d.
- E-matching on select(P,c) finds no ground Array(U,Bool) term, so the instance slot P := ? stays empty and (2) alone is satisfiable.
- Peak: λz. ⊤ is struck out (⊤ ⇒ ⊤, no conflict) and the H1 witness λz. z = c fills the slot; β-reduction (R3) turns the instance into c = c ⇒ d = c, so d = c contradicts (2): ⊥.
- Release: the proof waited on one instance, not on ground reasoning; later changes shrink the encoding (uncurrying, λ-lifting) or propose witnesses (enumerated λs).

#### Reading

[{"type": "text", "text": "A rule rail lists Z3's THF encoding as rewrite rules; beside it one Leibniz-equality conjecture descends a sequent-style derivation. Encoding gives (1) ∀P:Array(U,Bool). select(P,c) ⇒ select(P,d) and (2) c ≠ d. E-matching has no ground Array(U,Bool) term to match, so the instance slot for P stays empty until the H1 witness λz. z = c is instantiated; β-reduction yields d = c, contradicting (2). The example is a hand-worked illustration, not a Z3 proof log."}, {"type": "table", "caption": "Z3 TPTP frontend encoding (Z3Prover/z3@geoff 1cab5fb, tptp_frontend.cpp)", "columns": ["Rule", "THF", "Z3"], "rows": [["R1 types", "$i, $o, σ>τ, σ*ρ>τ", "U, Bool, Array(σ,τ), Array(σ,Array(ρ,τ))"], ["R2 application", "f @ a @ b", "select(select(f,a),b)"], ["R3 λ and β", "^[x:σ]: t; (~)", "λx:σ. t; λX:Bool. ¬X; select(λx.t,s) ⟶ t[x:=s]"], ["R4 function quantifiers", "∀F:σ>τ. φ", "∀F:Array(σ,τ). φ, instances chosen by E-matching, MBQI or witness heuristics"]]}]

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: flow-diagram, code-listing
composition: juxtaposed
animation: progressive-reveal

#### Rank

total: 89.4
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 2, memorability 2
fingerprint: 8b8f8cfe6ef1
rubric: 1
ranked: 2026-12-20
why: thesis: Action title states both findings and stays true at every step; the Peak shows it on one formula. arc: Conjecture → encode → empty slot → Peak (failed guess, witness, β, ⊥) → Release and handoff; one idea per press in proof order. focus: One message and accent, but ~200 words at the end; expanded rail competed with the derivation and the struck candidate lacked a reason. encoding: Sequent bars, lit rule rail, dashed instance slot and witness drop map truthfully; motion carries the Peak. evidence: Conceptual; on-stage footer marks the hand-worked example and cites tptp_frontend.cpp at 1cab5fb plus taxonomy H1. voice: Q&A captions add perspective and hand off with low overlap but skipped the struck λz. ⊤. memorability: Empty slot filled by a λ collapsing to ⊥ stands out in the band, but Leibniz via primitive substitution is textbook and the failed guess is faint.
fix: thesis: Keep; tie the encoding-shrink clause of the release to R2. arc: Optionally stagger step-3 sub-beats further. focus: Collapse/dim rule bodies at the Release and show a one-line reason for the struck candidate (applied after review: dim 0.45 and '⊤ ⇒ ⊤, no conflict' note). encoding: Keep; ensure ⊥ renders in a weighted glyph. evidence: Optionally note 'E-matching only; MBQI not shown'. voice: Caption 6 names λz. ⊤ giving no conflict (applied after review). memorability: Evaluate λz. ⊤ visibly in the slot before swapping in λz. z = c.

### Raw rows drift; paired rechecks decide the gains {#benchmark-setup}

#### Summary

Every change went round one measurement loop on 4,495 TPTP v10.0.0 THF problems at 5 s: sweep, diff, paired recheck of old vs new binary, verdict check against TPTP headers, record row. One early raw drop of 29 was really 11 gains and no losses.

#### Keywords

benchmark, measurement loop, TPTP v10.0.0, THF, 5 seconds, Vampire 5.1.2 portfolio, paired recheck, noise, verdict check, SEU927^5, concurrency, show evidence

#### Captions

- Consecutive rows drift by about ten, so how did anyone know a change helped?
- Every change went round one loop: sweep all 4,495 problems at five seconds, diff the solved sets, then rerun old and new binaries on just the changed problems.
- And when the raw sweep says a change lost twenty-nine?
- That was the lambda-witness row: net minus 29, with 53 losses, probably host load, yet the paired recheck found 11 gains and none lost. That recheck is when a gain becomes real.
- Could a fast wrong answer sneak in as a solve?
- A verdict that contradicts the TPTP header is logged as a bug: SEU927^5, a theorem called CounterSatisfiable, sat there until fixed. With 105 rows recorded this way, what did the curve do?

#### Steps

- Sweep: the Lambda witnesses change runs all 4,495 problems at 5 s; the raw total falls 2,040 → 2,011 (−29), within a noisy, overlapped sweep.
- Diff: the solved sets differ by 24 gains and 53 losses, so the raw run looks like a regression.
- Peak: the paired recheck reruns old and new binaries on just the changed problems: 11 gains, 0 losses. None of the 53 raw losses reproduced: likely host load near the cutoff.
- Verdict guard: Lambda witnesses had no verdict contradicting a TPTP header; such a verdict is logged BUG, never a solve, as SEU927^5 (a Theorem answered CounterSatisfiable) was until fixed.
- Record: row 3 keeps the raw 2,011, the paired recheck credits +11 / −0; 105 rows (baseline, 4 re-runs, 100 changes) from 112 feature and 104 measurement commits in three days. Next: what did the curve do?

#### Reading

[{"type": "text", "text": "A loop of five stations (commit, sweep, diff, paired recheck, verdict guard) closes with a record row. The fixed bench beside it: TPTP v10.0.0, 4,495 THF problems (784 modal excluded), 5 s wall including start-up; Vampire 5.1.2 casc portfolio measured once at 6 concurrent problems (2,390) and reused; Z3 sweeps at 16 concurrent. One change, Lambda witnesses, goes round: its raw sweep fell 2,040 → 2,011, but the paired recheck of old vs new binary found 11 gains and 0 losses."}, {"type": "table", "caption": "Lambda witnesses, raw vs paired (HOZ3_PROGRESS.md lines 326-333, Z3Prover/z3@geoff 1cab5fb)", "columns": ["Comparison", "Gained", "Lost"], "rows": [["Raw sweep diff (overlapping 12-worker sweeps)", "24", "53"], ["Paired recheck (6 concurrent, changed problems)", "11", "0"]]}, {"type": "text", "text": "Verdict guard: Lambda witnesses produced no verdict contradicting a TPTP header; a contradicting verdict is logged BUG and never counts, as happened to SEU927^5 (a Theorem answered CounterSatisfiable) until its unsound model was fixed. At the snapshot all 192 Z3-only non-Theorem verdicts match. Ledger: 105 rows (baseline, 4 reference re-runs, 100 change rows), 112 feature commits, 104 measurement commits in three days."}]

#### Visualization

slide-type: data
analytical-intent: flow, comparison
narrative-pattern: reveal
techniques: flow-diagram, bar-chart, big-number
composition: nested
animation: staged-transition

#### Rank

total: 84.8
scores: thesis 3, arc 2, focus 2, encoding 3, evidence 2, voice 3, memorability 3
fingerprint: 870599a4d313
rubric: 1
ranked: 2026-12-20

### Algorithmic jumps carried Z3 past Vampire's flat 2,390 {#progress-curve}

#### Summary

All 105 measured rows: Z3 climbs 2,078 → 2,450 (peak 2,454) against Vampire's constant 2,390 in steps whose largest risers are algorithmic. The first raw row above Vampire, Lambda lifting (2,398), was 2,388 after paired rechecks; the real pass is Cantor diagonal witnesses (2,395).

#### Keywords

progress vs Vampire, HOZ3 progress, measured, time series, lambda lifting, first-order uncurrying, polymorphic lambda definitions, Skolemized function variables, point induction, Cantor diagonal witnesses, paired adjusted, noise band, show evidence

#### Captions

- When did Z3 actually cross Vampire's line?
- Z3 started 312 behind. After an early load dip, two algorithmic steps, a curried-pattern loop guard and kept polymorphic lambda definitions, lift it to 2,242.
- Uncurrying and lambda lifting push the raw total to 2,398, eight over Vampire. Is that the crossing?
- Not yet: inside the ten-problem noise band, and paired rechecks put lambda lifting at 2,388. Goal induction ties; Cantor diagonal witnesses is the first real pass, 2,395.
- Skolemized function variables and point induction reach the 2,454 peak; the week ends at 2,450, and algorithmic rows supplied 244 of the 372-problem rise.
- Crossing a total is not dominance: how many problems Vampire proves in under a second does Z3 still miss?

#### Steps

- Rows 1–42 draw: an early load dip, then the curried-pattern loop guard (+28) and polymorphic λ-definitions (+48), both algorithmic, lift Z3 to 2,242.
- Rows to 89 draw: first-order uncurrying (+32) and lambda lifting (+26) take the raw total to 2,398, 8 above Vampire, inside ±10 noise.
- Peak: zoom on rows 87–91 with a ±10 band and paired-adjusted dots: 2,388 at Lambda lifting, 2,390 at Goal induction, 2,395 at Cantor diagonal witnesses, the first real pass.
- The rest draws: Skolemized function variables (+30) and point induction (+13) reach the 2,454 peak; final 2,450. Algorithmic rows gave +244 of the +372 rise.

#### Reading

[{"type": "text", "text": "Line chart of all 105 rows of HOZ3_PROGRESS.md (Z3Prover/z3@geoff 1cab5fb): Z3 solved on 4,495 TPTP v10.0.0 THF problems at 5 s, against Vampire 5.1.2's constant 2,390 (measured once, 6 concurrent; Z3 16 concurrent). Z3 starts at 2,078, 312 behind; an early dip to 2,011 came from overlapping twelve-worker sweeps and the reference re-runs restore the level."}, {"type": "table", "caption": "Largest annotated single-row rises (raw row deltas; category from the deck's commit taxonomy)", "columns": ["Row", "Change", "Δ solved", "Total", "Category"], "rows": [["37", "Curried pattern loop guard", "+28", "2,182", "algorithmic"], ["42", "Preserve polymorphic lambda definitions", "+48", "2,242", "algorithmic"], ["84", "First-order uncurrying", "+32", "2,355", "algorithmic"], ["89", "Lambda lifting", "+26", "2,398", "algorithmic"], ["95", "Skolemized function variables", "+30", "2,441", "algorithmic"], ["96", "Point induction (peak)", "+13", "2,454", "special-purpose"]]}, {"type": "table", "caption": "Crossing Vampire's 2,390: raw vs paired-adjusted totals (HOZ3_PROGRESS.md table lines 95-97; Investigations lines 4573, 4670, 4748)", "columns": ["Row", "Change", "Raw", "Paired-adjusted"], "rows": [["89", "Lambda lifting", "2,398", "2,388"], ["90", "Goal induction", "2,401", "2,390"], ["91", "Cantor diagonal witnesses (table: Diagonal witnesses)", "2,400", "2,395"]]}, {"type": "table", "caption": "Where the +372 came from: sum of raw row deltas by category", "columns": ["Category", "Δ solved", "Rows"], "rows": [["algorithmic", "+244", "27"], ["special-purpose", "+48", "29"], ["heuristic", "+35", "44"], ["reference re-runs", "+45", "4"]]}, {"type": "text", "text": "Final row Endofunction commutativity: 2,450 measured (+60 over Vampire), latest paired-adjusted total 2,441 (+51). Raw rows wobble about ±10 between sweeps."}]

#### Visualization

slide-type: data
analytical-intent: temporal, comparison, uncertainty
narrative-pattern: journey, reveal
techniques: line-chart, interval-plot, bar-chart, big-number
composition: nested
animation: staged-transition

#### Rank

total: 89.4
scores: thesis 2, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: f22155a5f348
rubric: 1
ranked: 2026-12-20
why: Strong annotated time series with a real twist at the Peak (raw 2,398 cross is noise; paired 2,395 at Cantor is the first real pass), but the title states only the jump story, not the Peak's insight, and step 03 leaks post-cross paired dots and band through row 105.
fix: Annotated time-series with reveal zoom: clip paired dots/band to rows ≤93 at the Peak and retitle 'Z3 passed Vampire's 2,390 only at Cantor witnesses, once paired rechecks discounted the noisy first cross'.

### Z3 closed 249 fast misses; 198 still time out {#fast-misses}

#### Summary

Problems Vampire proves in under 1 s but Z3 misses fell from 447 to 198 over 105 runs. Z3 times out on 197 of the 198; 104 are ITP or SEU, and 59 have another TPTP version Z3 already proves.

#### Keywords

fast misses, sub-second Vampire proofs, unit chart, TPTP domains, ITP, SEU, ITP003^1, ITP003^3, problem versions, ALG271^5, SYO852^1, shared solves, show evidence

#### Captions

- Z3 now solves more than Vampire. Is solving count the whole story?
- Not quite. At baseline Vampire proved 447 problems in under a second that Z3 missed; 105 runs later 198 remain, and Z3 times out on 197.
- Which problems are those?
- Mostly ITP exports and SEU set theory, 104 of the 198. Equational algebra is only six, so the gap is not mainly equations.
- Is any of that just encoding?
- Possibly: 59 have another version Z3 proves, like ITP003^3 in 0.2 s against ITP003^1. The other 139 point at engine gaps. Which kinds of change moved these numbers?

#### Steps

- Shrink: 249 squares turn hollow blue (Z3 now solves them, net); 198 orange squares remain. Z3 times out on 197 and gives up on 1; Vampire's median is 0.37 s.
- Regroup: the 198 slide into TPTP domain blocks: ITP 69, SEU 35, DAT 16, CSR 15, COM 14, SEV 12, other 37. ITP and SEU are 104; ALG is only 6.
- Peak: 59 squares fill blue: another version of the same TPTP problem is solved by Z3 (ITP 34, SEU 18, CSR 5, NUM 2), e.g. ITP003^1 Vampire 0.456 s vs ITP003^3 Z3 0.205 s.
- Engine gaps: the other 139 stay orange; investigated cases ALG271^5 (equations, Vampire 0.039 s) and SYO852^1 (HO unification, Vampire 0.067 s). Next: which kinds of change moved these numbers?

#### Reading

[{"type": "text", "text": "A fast miss is a problem Vampire 5.1.2 proves (Theorem, Unsatisfiable or ContradictoryAxioms) in under 1 s that Z3 does not solve within 5 s. Vampire was measured once and reused, so the count moves only with Z3: 447 at baseline, 198 after 105 runs (net -249). On the 198, Z3 times out 197 times and gives up once; Vampire's median time is 0.37 s."}, {"type": "table", "caption": "The 198 remaining fast misses by TPTP domain (HOZ3.md per-problem table, Z3Prover/z3@geoff 1cab5fb)", "columns": ["Domain", "Remaining", "Another version solved by Z3", "No Z3-solved version"], "rows": [["ITP", "69", "34", "35"], ["SEU", "35", "18", "17"], ["DAT", "16", "0", "16"], ["CSR", "15", "5", "10"], ["COM", "14", "0", "14"], ["SEV", "12", "0", "12"], ["Other (SYO 8, ALG 6, ...)", "37", "2", "35"], ["Total", "198", "59", "139"]]}, {"type": "text", "text": "Example: ITP003^1 is proved by Vampire in 0.456 s while Z3 times out; ITP003^3 is proved by Z3 in 0.205 s while Vampire times out. Versions can differ in axioms, so a solved sibling suggests, but does not prove, a formulation effect. Investigated cases among the other 139 need multi-step equational reasoning (ALG271^5) or higher-order unification (SYO852^1). On the 2,079 problems both solve, Vampire is faster 1,448 times and Z3 621 times."}]

#### Visualization

slide-type: data
analytical-intent: part-to-whole, comparison
narrative-pattern: reveal
techniques: unit-chart, big-number
composition: juxtaposed
animation: staged-transition

#### Rank

total: 89.4
scores: thesis 2, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: 16bb48c3d508
rubric: 1
ranked: 2026-12-20
why: Unit chart (one square = one problem) persists through shrink 447→198, domain regroup and 59 sibling-solved fill: clean Establisher→build→Peak→Release; measured, sourced, pinned, limits stated. Heading states a finding but not the Peak; side panels ~150 words; orange/blue compete in steps 03–04.
fix: Reveal-to-split action title carrying the Peak: 'Z3 passed Vampire, yet 198 fast misses remain: 59 look like formulation, 139 like engine gaps'; trim side panels to one big number + one line.

### Three kinds of change {#three-kinds-of-change}

#### Summary

Band header (Three kinds of change): the week's feature commits sorted into algorithmic engine changes, general-purpose instantiation heuristics and special-purpose formula matchers.

#### Keywords

taxonomy, algorithmic, heuristic, special-purpose matching, rewrite rules, band

#### Captions

- Which of these changes would help on problems nobody looked at?
- We sort them three ways and state each one as a rewrite rule rather than as code.

### 29% of commits, 56% of gains {#change-taxonomy}

#### Summary

The 112 feature commits on the geoff branch fall into three kinds. Algorithmic changes rewrite the procedure for every input, heuristics add candidate witnesses, and special-purpose matchers fire on a recognised idiom. Algorithmic changes are 32 commits (29%) but 211 of 380 paired gains (56%); heuristics give 103 from 46 commits and matchers 66 from 34. Six algorithmic commits carry 151 gains, and 53 commits gained at most one.

#### Keywords

change taxonomy, algorithmic, general-purpose heuristic, special-purpose matching, paired gains, Marimekko, skyline, long tail, uncurrying, lambda lifting, un-Skolemization, judgement call, show evidence

#### Captions

- Which kinds of change actually moved these numbers?
- We sorted the 112 feature commits three ways: algorithmic changes rewrite the procedure for every input, heuristics add candidate witnesses, matchers fire on a recognised idiom.
- And which kind paid off?
- Weighted by paired rechecks, algorithmic is 29% of commits but 56% of gains. Six of them, uncurrying and lambda lifting among them, carry 151 of 380.
- So the rest is a long tail?
- Yes: 53 commits gained one problem or none, and heuristics average about two. The labels are a judgement call. What do those algorithmic changes look like as rules?

#### Steps

- Weigh: each kind becomes a block, width = commits, height = mean paired gains. Algorithmic 211 (56%, 6.6 per commit), heuristic 103 (27%, 2.2), matching 66 (17%, 1.9); side bars pair commit share with gain share.
- Peak: blocks split into one bar per commit, tallest first. The six tallest are all algorithmic: 151 gains (40%), from uncurrying +29 to Skolemizing function variables +19.
- Long tail: a waterline at 1 gain; 53 of 112 commits sit at or below it (algorithmic 11, heuristic 23, matching 19). Next: what do the algorithmic changes look like as rules?

#### Reading

[{"type": "text", "text": "Chart of the 112 feature commits on Z3Prover/z3@geoff (git log ca83088..1cab5fb), one square per commit, grouped into three hand-classified kinds; the kind is a judgement call. A paired gain is a problem that goes from unsolved to solved when a commit and its parent are rechecked with both binaries (TPTP v10 THF, 5 s): 380 in total, so if every commit paid the same each would give 3.4. Each kind then becomes a block: width = commits, height = mean paired gains, area = gains."}, {"type": "table", "caption": "Commits and paired gains by kind of change (hoz3/refresh/data/change-taxonomy.json; HOZ3_PROGRESS.md rechecks)", "columns": ["Kind", "Commits", "Share of commits", "Paired gains", "Share of gains", "Mean per commit", "Commits at ≤ 1 gain"], "rows": [["Algorithmic", "32", "29%", "211", "56%", "6.6", "11"], ["General-purpose heuristic", "46", "41%", "103", "27%", "2.2", "23"], ["Special-purpose matching", "34", "30%", "66", "17%", "1.9", "19"], ["Total", "112", "100%", "380", "100%", "3.4", "53"]]}, {"type": "table", "caption": "The six tallest bars when blocks split into one bar per commit (all algorithmic)", "columns": ["Commit", "Paired gains"], "rows": [["Uncurry first-order problems", "+29"], ["Lift λs with ∃-bodies", "+28"], ["Un-Skolemize pointwise choice", "+26"], ["Keep polymorphic λ-definitions", "+26"], ["Curried-pattern loop guard", "+23"], ["Skolemize function variables", "+19"], ["Total", "151 (40% of 380)"]]}, {"type": "text", "text": "The tallest heuristic commit is +11 (closed λ-witnesses). A waterline at 1 gain leaves 53 of 112 commits at or below it; 15 gained 0 (refinements, gates, build and soundness fixes, since a row's gains go to its first commit). 104 more commits only record measurements. Takeaway: algorithmic changes are 29% of commits but 56% of paired gains; heuristics and matchers are a long tail under 3 gains per commit."}]

#### Visualization

slide-type: data
analytical-intent: part-to-whole, comparison, distribution
narrative-pattern: overview-to-detail, contrast
techniques: custom:marimekko, bar-chart, unit-chart
composition: juxtaposed
animation: morph

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 2, voice 3, memorability 3
fingerprint: 915eb041842f
rubric: 1
ranked: 2026-12-20

### Five sound rule families carry 211 of 380 gains {#algorithmic-rules}

#### Summary

The algorithmic changes are five rule families, A1–A5, written as inference rules: uncurrying fully applied constants (+49 paired gains), λ-lifting and λ-definition elimination (+69), quantifier-engine fixes including a soundness rule that answers unknown when λs are arguments (+36), un-Skolemization under choice (+39, the peak), and bounded overlap with HO unification (+18). Four are fired on real TPTP problems. Together they carry 211 of 380 paired gains and all five largest commits.

#### Keywords

algorithmic rules, inference rules, uncurrying, lambda lifting, un-Skolemization, axiom of choice, polymorphic definitions, trigger loop guard, MBQI soundness, bounded overlap, PUZ094^5, SYO535^1, SYO527^1, SEU927^5, show evidence

#### Captions

- So what does an algorithmic change look like, written as a rule rather than code?
- Uncurrying: if c is only ever fully applied, c @ a @ b becomes f_c(a, b). The steamroller stops timing out and proves in 0.036 seconds.
- And a λ hiding an existential inside a choice operator?
- λ-lifting pulls it out as a fresh f with a triggered definition, and the nested-choice problem drops from a timeout to 0.023 seconds.
- Did any rule cost soundness?
- The reverse: a λ passed as an argument fooled MBQI into a false countermodel on a theorem, so that answer is now unknown.
- Then the peak: a conjecture that turns into its own axiom?
- Un-Skolemization: ∃F. ∀x. r x (F x) becomes ∀x. ∃y. r x y, which is exactly the axiom. It is sound only under choice, which TPTP assumes by default. All five top commits are rules like these, and even the best heuristic commit gains only 11. What do the many small heuristics add?

#### Steps

- Fire A2 on PUZ094^5: select(select(eats, A), P) collapses to f_eats(A, P); timeout to Theorem 0.036 s, +29 paired.
- Deal A4 on SYO535^1: the ∃-bodied λ slides out into a triggered definition of a fresh f, leaving eps (f R); +28 paired.
- Deal A5 on SEU927^5: CounterSatisfiable on a theorem becomes unknown when a λ is an argument; later proved.
- Peak: deal A3 on SYO527^1: the conjecture ∃F. ∀x. r x (F x) becomes ∀x. ∃y. r x y, the axiom itself; +26 paired, valid under choice.
- Release: deal A1 collapsed and tally: the top five commits (+29, +28, +26, +26, +23/−2) are all algorithmic, each drawn inside its family total on the cards' scale; the best heuristic commit adds +11, and a share bar shows algorithmic 211 of all 380 paired gains. Next: the heuristic witnesses.

#### Reading

[{"type": "text", "text": "Five algorithmic rule families, A1–A5, drawn as cards sorted by paired gains, each an inference rule with a side condition. A rewrite machine applies four of them to real TPTP problems, redrawing the term tree. Paired gains: both binaries rechecked on 4,495 THF problems at 5 s (Z3Prover/z3@geoff 1cab5fb); Vampire 5.1.2 times for comparison. All bars share one scale."}, {"type": "table", "caption": "The five rule families", "columns": ["Family", "Rule (premise ⟶ conclusion)", "Side condition", "Paired gains"], "rows": [["A4 λ-lifting & λ-definitions", "φ[λx̄. ∃ȳ. B] ⟶ φ[f ū] with ∀ū x̄. f ū x̄ ⇔ ∃ȳ. B", "ū = free variables of the λ; the ∃ uses x̄; f fresh, triggered on f ū x̄", "+69"], ["A2 Uncurry first-order problems", "φ[c @ a₁ @ … @ aₙ] ⟶ φ[f_c(a₁, …, aₙ)]", "c only ever fully applied, whole problem first-order; model c ↦ λx̄. f_c(x̄)", "+49"], ["A3 Un-Skolemize function variables", "∃F. ∀x̄. B[x̄, F x̄] ⟶ ∀x̄. ∃y. B[x̄, y]", "F applied only to exactly x̄; sound under choice (tptp.choice, TPTP's default)", "+39"], ["A5 Quantifier engine & soundness", "MBQI: M ⊨ Γ with λ ∈ args(g) ⟶ unknown (not sat)", "g uninterpreted or a select index; same family: loop guard, clause splitting", "+36"], ["A1 Bounded overlap & HO unification", "∀x̄. l = r, ∀ȳ. C[s] ⟶ ∀z̄. C[r]σ", "σ = mgu(l, s), s ∉ Var, size-bounded; + projection, imitation", "+18"]]}, {"type": "table", "caption": "Rules fired on TPTP examples, in step order (HOZ3_PROGRESS.md investigations)", "columns": ["Rule", "Problem", "Before ⟶ after", "Z3", "Vampire", "Effect"], "rows": [["A2", "PUZ094^5 (steamroller)", "select(select(eats, A), P) ⟶ f_eats(A, P); model eats ↦ λx y. f_eats(x, y)", "Timeout ⟶ Theorem 0.036 s", "0.021 s", "+29 paired, 24 of them GRA problems Vampire misses"], ["A4", "SYO535^1 (nested choice)", "eps (λX. ∃Y. R X Y) ⟶ eps (f R) + triggered definition of f", "Timeout ⟶ Theorem 0.023 s", "0.148 s", "+28 paired, 8 of them problems Vampire misses"], ["A5", "SEU927^5", "P(λu. u) ∧ ∀j. P j ⇒ P(f ∘ j) ⊢ P(f ∘ f): λ is an argument, so the MBQI model is not trusted", "CounterSatisfiable (wrong) ⟶ unknown; later Theorem", "0.016 s", "−1 solve (SYO328^5) for a false answer gone"], ["A3 (peak)", "SYO527^1 (Skolem choice)", "goal ∃F. ∀x. r x (F x) ⟶ ∀x. ∃y. r x y, which is the axiom itself", "Timeout ⟶ Theorem ≈0.03 s", "0.01 s", "+26 paired; switched off by tptp.choice=false"]]}, {"type": "table", "caption": "Release: top five commits, each inside its family total, and the best heuristic", "columns": ["Commit", "Family", "Paired gains", "Family total"], "rows": [["Uncurrying", "A2", "+29", "49"], ["λ-lifting ∃-bodies", "A4", "+28", "69"], ["Un-Skolemize choice", "A3", "+26", "39"], ["Polymorphic λ-defs", "A4", "+26", "69"], ["Pattern loop guard", "A5", "+23 (−2 losses)", "36"], ["Heuristic: λ witnesses", "H1", "+11", "64"]]}, {"type": "text", "text": "A share bar splits all 380 paired gains: algorithmic 211, heuristic 103, special-purpose 66. Takeaway: sound rules, not guesses, carry the gains."}]

#### Visualization

slide-type: diagram
techniques: tree-diagram, bar-chart, stacked-bar, custom:rule-card-deck
composition: juxtaposed
animation: morph, progressive-reveal

#### Rank

total: 95.5
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: 6bc9c13c0a83
rubric: 1
ranked: 2026-12-20
why: Action title is true from step 00 and the release tally proves it. Cards are dealt in a meaningful order: A2 fired, A4 lifted, A5 adds the soundness twist, then the A3 peak where the conjecture becomes its own axiom. One accent hue, Vampire as the baseline chip, one px-per-gain scale for all bars, footer with n, time limit, Vampire version and commit, 5 evidence buttons, limits stated. Focus held back by density (170 words) and the unlabelled family-total outlines in the tally.
fix: Bar-in-envelope bullet chart: end-label each outline 'of N' and briefly accent A3 at release; title: 'Five sound rule families carry 211 of 380 gains — and every top-five commit'

### Heuristics only pick σ: a bad guess costs time, not truth {#heuristic-witnesses}

#### Summary

The 46 general-purpose heuristic commits are four candidate generators Σ_H for one sound rule, ∀x̄.φ ⊢ φ[σ]; a wrong σ only costs search time, and their 103 paired gains form a long tail.

#### Keywords

witness heuristics, primitive substitution, lambda witnesses, hypothesis matching, goal-directed instances, forward triggers, soundness, long tail, show evidence

#### Captions

- So what do the many small heuristic commits actually add?
- Four generators for one rule: closed lambdas, terms matched from hypotheses, Skolemized goal terms and forward triggers. Each only proposes which instance to try.
- And a bad proposal can never make Z3 wrong?
- No, an instance is a consequence. The cost ledger is the peak: every regression was a lost or slower solve, and the one wrong verdict came from a model shortcut.
- Then why so little gain per commit?
- Most guesses fit a handful of problems: half the commits gained one or none. Next, what if the witness is read off a recognised formula shape?

#### Steps

- H1 runs on SEV084^5: λP Q. ⊤ misses, λP Q. P = Q normalizes the body to ⊤ and closes (Z3 timeout → 0.016 s); the H1 bars stay lit.
- H2 runs on SYO309^5: λx. x is ill-sorted, λx. ∃u. R x (Q u) makes the goal β-equal to a hypothesis (timeout → 0.023 s).
- H3 runs on SEU715^2: MBQI model values miss; extensionality instantiated at the Skolemized goal terms closes (timeout → ≈0.02 s).
- H4 runs on SYO383^5: the backward trigger never fires, the forward trigger {P x y} derives P (f a) a and closes (timeout → 0.026 s).
- Peak: the cost ledger lists heuristic regressions as lost or slower solves, and the one wrong verdict (SEU927^5) as an MBQI model shortcut fixed in the engine.

#### Reading

[{"type": "text", "text": "Every general-purpose heuristic is one sound rule, ∀x̄. φ ⊢ φ[σ] with σ ∈ Σ_H: every instance is a consequence, so a heuristic only picks which σ E-matching and MBQI try, and a miss leaves the quantifier in place. Each of four generator families runs on a real TPTP problem, showing a missed candidate and the hit that closes the proof. A strip shows one bar per heuristic commit, height = paired gains (max 11), with a dashed line at 1 gain."}, {"type": "table", "caption": "The four generators on their examples (HOZ3_PROGRESS.md investigations, Z3Prover/z3@geoff 1cab5fb)", "columns": ["Family", "Generator Σ", "Problem", "Missed σ", "Hit σ", "Z3", "Vampire", "Commit"], "rows": [["H1 enumerate closed λs", "λx̄.⊤ | λx̄.⊥ | λx̄.xᵢ | λx̄.c | λf x. fⁿx | λx y. x = y | λz. z = c | truth tables | …", "SEV084^5: ∃R. refl R ∧ trans R ∧ ¬R (λx.⊤) (λx.⊥)", "λP Q. ⊤: body ⊥, keep searching", "λP Q. P = Q: body ⊤, closes", "timeout ⟶ 0.016 s", "0.046 s", "cbbe0e3 +8"], ["H2 match goal vs hypotheses", "λȳ.t with φ[F := λȳ.t] =β a hypothesis ∀ȳ.ψ ∈ Γ; ≤ 64 hypotheses, operation budget", "SYO309^5: ∃A. ∀x. A x ⇔ ¬A (S x)", "λx. x: ill-sorted, skipped", "λx. ∃u. R x (Q u): =β hypothesis, closes", "timeout ⟶ 0.023 s", "0.10 s", "619c101 +8"], ["H3 instances at the Skolemized goal", "ground terms of the Skolemized ¬goal", "SEU715^2: X, Y ⊆ A, same members in A ⇒ X = Y", "MBQI model value: new Skolems, never hits X, Y", "x, y := X_sk, Y_sk in extensionality, closes", "timeout ⟶ ≈0.02 s", "0.02 s", "e7f5beb +4"], ["H4 forward-chaining triggers", "matches of trigger {P x y} for ∀x y. P x y ⇒ P (f x) y", "SYO383^5: P a a, Q1 a b c, … ⊢ Q2 a b c", "{P (f x) y} only: no P (f a) _ term, never fires", "{P x y} at P a a derives P (f a) a, closes", "timeout ⟶ 0.026 s", "0.07 s", "c7baa0d +3"]]}, {"type": "table", "caption": "Long tail: heuristic commits and paired gains by family", "columns": ["Family", "Commits", "Paired gains", "Largest commit"], "rows": [["H1", "24", "64", "+11"], ["H2", "10", "19", "+8"], ["H3", "9", "14", "+4"], ["H4", "3", "6", "+3"], ["Total", "46", "103", "+11"]]}, {"type": "text", "text": "23 of 46 commits gained at most 1, three of them 0 (refinements): 2.2 paired gains per commit against 6.6 for algorithmic. Peak, the cost ledger: H1 cbbe0e3 made 2 problems give up or time out, restored once restricted; H3 2af78a0 had 4 paired losses, refined in da86de2; H4's first try had 13 paired losses (slower or lost CounterSatisfiable) and was rejected. The one wrong verdict on record, SEU927^5, predates the branch and came from an MBQI model shortcut fixed by A5 82db3c3; H4 8824c10 later proved it. Takeaway: heuristics change which instances are tried, never what an instance means; a bad σ costs seconds, not soundness."}]

#### Visualization

slide-type: diagram
techniques: flow-diagram, bar-chart, table
composition: juxtaposed
animation: staged-transition

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 2, voice 3, memorability 3
fingerprint: 1c6f3f6a1cae
rubric: 1
ranked: 2026-12-20

### Sound, fast shape rules, but 83% of gains sit in four domains {#special-patterns}

#### Summary

The 34 special-purpose commits are pattern rewrites φ ≅ P[x̄] ⟹ ψ (Leibniz equality, induction with the goal, Cantor's diagonal, set idioms, Church pairs); sound and fast when they fire, but 55 of their 66 paired gains are SYO, SEV, SEU and NUM problems.

#### Keywords

special-purpose matching, pattern rewriting, Leibniz equality, induction, Cantor diagonal, set idioms, Church pairs, overfitting, TPTP domains, show evidence

#### Captions

- And the changes that fire only on recognised formula shapes?
- Each is a lock: a schema with holes. A TPTP formula that fills the holes and passes the side condition is rewritten to an equivalent, or gains an instance.
- So a wrong match can't make Z3 wrong?
- Right, the misfires cost time: one first version lost fifteen solves just by scanning. When a lock opens, proofs take hundredths of a second.
- Then where's the catch?
- The domain matrix is the peak: 55 of 66 gains are textbook set theory, syntax and number problems, and ITP exports, where Vampire leads most, got one.
- So the shapes may be TPTP's, not mathematics'.
- Possibly. Next question: how does Z3 now compare with Vampire problem by problem?

#### Steps

- S1 on SYO005^1: ∀P. P F ⇒ P G fills ∀P. P s ⇒ P t, side P ∉ FV(s,t) holds, ψ is F = G (timeout → 0.017 s); row S1 fills with 22 dots.
- S2 on NUM636^1: the set-induction axiom and the negated goal suc x = x fill the induction lock; the instance S := setof(λy. suc y ≠ y) is added (timeout → 0.026 s); row S2 fills with 14 dots.
- S3 on SET557^1: ∀F. ∃X. G X = F fills the surjectivity lock; the diagonal F := λx. ¬(G x x) is added (timeout → 0.028 s); row S3 fills with 11 dots.
- S4 on SEV236^5: ∃P. P z ∧ ∀x. P x ⇒ S x becomes S z (timeout → 0.019 s); row S4 fills with 13 dots.
- S5 on SEV166^5: ∀g. g x y = g u v becomes x = u ∧ y = v (timeout → 0.017 s); row S5 fills with 6 dots.
- Peak: column totals appear, SYO·SEV·SEU·NUM boxed as 55 of 66, DAT·ITP dashed as 4 of 66; the left panel reads sound, then overfit, above large paired bars on one scale (gains vs Vampire-only per domain) that climax on ITP: 91 Vampire-only, 1 gain.

#### Reading

[{"type": "text", "text": "Each special-purpose family S1–S5 is a pattern rewrite φ ≅ P[x̄] ⟹ ψ, if side(x̄): a schema P (the lock) fires only when a formula (the key) fills its holes x̄ and the side condition holds; ψ is equivalent to φ, or an instance added beside a ∀ that stays. A matrix draws one dot per paired gain in the problem's TPTP domain column (Z3Prover/z3@geoff 1cab5fb, TPTP v10 THF, 5 s)."}, {"type": "table", "caption": "Five locks and their keys, in step order (HOZ3_PROGRESS.md investigations)", "columns": ["Family", "Lock P ⟹ ψ (side condition)", "Key", "Bindings ⟹ result", "Z3", "Vampire", "Commit"], "rows": [["S1 Leibniz equality (9 commits)", "∀P. P s ⇒ P t ⟹ s = t (P ∉ FV(s, t))", "SYO005^1: ∀P. P F ⇒ P G", "s := F, t := G ⟹ F = G", "timeout ⟶ 0.017 s", "0.013 s", "990f1d5 +4"], ["S2 induction with the goal (5 commits)", "∀V. V 0 ∧ ∀y. V y ⇒ V (s y) ⇒ ∀x. V x, goal fact F[c] ⟹ add V := λy. ¬F[y] (c a goal constant)", "NUM636^1 (Landau satz2)", "0 := n₁, s := suc, F[c] := suc c = c ⟹ add S := setof (λy. suc y ≠ y)", "timeout ⟶ 0.026 s", "0.168 s", "80dcf2e +2"], ["S3 Cantor diagonal (6 commits)", "Q F. ∃X. t X = F ⟹ add F := λx. d(t x x) (t mentions X, not F; B = o or ∀M. f M ≠ M)", "SET557^1: ∀F. ∃X. G X = F under ¬∃G", "t X := G X, d := ¬ ⟹ add F := λx. ¬(G x x)", "timeout ⟶ 0.028 s", "0.700 s", "b978cd9 +5"], ["S4 set idioms (9 commits)", "∃P. P t ∧ ∀x. P x ⇒ B x ⟹ B t (t, B free of P)", "SEV236^5", "t := z, B := S ⟹ S z", "timeout ⟶ 0.019 s", "0.167 s", "329ba64 +1"], ["S5 Church pairs (5 commits)", "∀F. F s₁ … sₙ = F t₁ … tₙ ⟹ ⋀ sᵢ = tᵢ (argument sorts = result sort)", "SEV166^5: ∀g. g x y = g u v", "s̄ := x y, t̄ := u v ⟹ x = u ∧ y = v", "timeout ⟶ 0.017 s", "0.420 s", "c417251 +1"]]}, {"type": "table", "caption": "Paired gains by family and TPTP domain, with Vampire-only problems per domain (final sweep)", "columns": ["Row", "Total", "SYO", "SEV", "SEU", "NUM", "PUZ", "SET", "QUA", "GRA", "DAT", "ITP"], "rows": [["S1", "22", "10", "4", "0", "5", "0", "0", "0", "0", "2", "1"], ["S2", "14", "0", "3", "5", "4", "2", "0", "0", "0", "0", "0"], ["S3", "11", "5", "2", "1", "0", "0", "2", "0", "1", "0", "0"], ["S4", "13", "4", "4", "2", "0", "0", "0", "2", "0", "1", "0"], ["S5", "6", "1", "3", "2", "0", "0", "0", "0", "0", "0", "0"], ["All gains", "66", "20", "16", "10", "9", "2", "2", "2", "1", "3", "1"], ["Vampire-only", "", "10", "24", "54", "31", "≤ 5", "≤ 5", "≤ 5", "≤ 5", "22", "91"]]}, {"type": "text", "text": "Peak: the textbook domains SYO, SEV, SEU and NUM hold 55 of 66 gains (83%); the ITP and DAT exports got 4 of 66, and ITP, where Vampire leads most (91 Vampire-only), got 1. Sound: the five keys went from timeout to 0.017–0.028 s, and misfires cost time, never verdicts (c65aecc lost 15 solves to a scan copy; 9f64bf5 fixed it). Overfit: 19 of 34 commits gained ≤ 1, and gains follow TPTP's textbook shapes, not Vampire's lead, so these locks may not open beyond TPTP."}]

#### Visualization

slide-type: diagram
techniques: custom:pattern-lock-and-key, unit-chart, table
composition: juxtaposed
animation: staged-transition
analytical-intent: distribution
narrative-pattern: reveal

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 2, voice 3, memorability 3
fingerprint: 2b573358041f
rubric: 1
ranked: 2026-12-20
why: Action title states the domain-concentration finding; lock & key makes schema matching tangible over five real TPTP keys; dot matrix plus one-scale paired bars climax on ITP 91 Vampire-only vs 1 gain. Docked for a dense final frame and for gains vs final-sweep Vampire-only being different measures.

### Z3 vs Vampire {#z3-vs-vampire}

#### Summary

Band header (Z3 vs Vampire): what each prover solves that the other cannot, and why.

#### Keywords

Z3 vs Vampire, unique solves, counter-models, superposition, band

#### Captions

- What can Z3 solve that Vampire cannot?
- And the reverse, because the honest answer needs both directions.

### 371 vs 311 unique solves, and not the same kind {#unique-solves}

#### Summary

On 4,495 TPTP THF problems Z3 and Vampire are complementary: both solve 2,079, Z3 alone 371, Vampire alone 311, neither 1,734, so together 2,761. Vampire's 311 are all proofs; 123 of Z3's 371 are counter-models or models.

#### Keywords

unique solves, Z3-only, Vampire-only, mosaic plot, contingency, union, portfolio, SZS status, CounterSatisfiable, Satisfiable, models vs proofs, SEV029^5, show evidence

#### Captions

- So does Z3 now just contain Vampire, problem by problem?
- No. They share 2,079, but Z3 alone solves 371 and Vampire alone 311; run together they reach 2,761.
- Is Z3's lead of 60 the same kind of win?
- Not quite. Vampire's 311 are all proofs, while 123 of Z3's are counter-models, answers a refutation prover rarely gives. So what lets Z3 win the 371?

#### Steps

- Split by Z3: each Vampire column splits into exact-area cells: both 2,079, Z3 only 371 (blue), Vampire only 311 (orange), neither 1,734.
- Union: an outline wraps the three solved cells: 2,761 (61%), +311 over Z3 alone and +371 over Vampire alone.
- Peel out: the two exclusive cells slide into bars on one scale, 371 vs 311, a +60 lead beyond ±10 noise; dashed ghosts stay in the mosaic.
- Peak: the bars split by SZS status. Vampire-only is 311 proofs, 0 models; Z3-only is Theorem 179 and Unsatisfiable 69 (248 proofs) plus a hollow block of 123 models (CounterSatisfiable 118, Satisfiable 5). Next: what lets Z3 win the 371?

#### Reading

[{"type": "text", "text": "One sweep per solver on 4,495 TPTP v10.0.0 THF problems, 5 s wall including start-up (Z3 revision 92be8aed6, 16 concurrent; Vampire 5.1.2 portfolio casc, 6 concurrent, measured once). Solved means SZS Theorem, Unsatisfiable, ContradictoryAxioms, Satisfiable or CounterSatisfiable."}, {"type": "table", "caption": "Problem-by-problem contingency (HOZ3.md per-problem table, Z3Prover/z3@geoff 1cab5fb)", "columns": ["Z3 \\ Vampire", "Vampire solves", "Vampire fails", "Total"], "rows": [["Z3 solves", "2,079", "371", "2,450"], ["Z3 fails", "311", "1,734", "2,045"], ["Total", "2,390", "2,105", "4,495"]]}, {"type": "table", "caption": "Exclusive solves by SZS status", "columns": ["Status", "Z3 only", "Vampire only"], "rows": [["Theorem", "179", "309"], ["Unsatisfiable", "69", "1"], ["ContradictoryAxioms", "0", "1"], ["CounterSatisfiable", "118", "0"], ["Satisfiable", "5", "0"], ["Total", "371", "311"]]}, {"type": "text", "text": "On Z3-only problems Vampire times out 367 times and rejects the input 4 times (Exit 4); on Vampire-only problems Z3 times out 310 times and gives up once. Across the whole suite Vampire reports CounterSatisfiable or Satisfiable 4 times, Z3 127 times; all 192 non-Theorem Z3-only verdicts match the TPTP header status. Run noise is about ±10 problems."}]

#### Visualization

slide-type: data
analytical-intent: part-to-whole, comparison
narrative-pattern: overview-to-detail, contrast
techniques: custom:mosaic-plot, stacked-bar, big-number
composition: sequential
animation: staged-transition

#### Rank

total: 95.5
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: f1f882b951b3
rubric: 1
ranked: 2026-12-20
why: Action title true at the Peak; strong arc Vampire split → Z3 split → union → aligned bars (+60) → proofs vs models, one idea per step; exact-area mosaic hands off to bars on one length scale; Show evidence, source line and ±10 noise make every number measured; captions add the refutation-prover angle; 'a third are models' twist distinct from fast-misses grid. Focus −1: Peak carries ~8 labelled values plus two text lines and a step-00 hint of the Z3 split.
fix: Keep step 00 to two clean columns; at the Peak trim side text to one line by moving the 4× vs 127× whole-suite note into Show evidence; label the hollow block 'models 123'.

### Z3 wins where a model or the right instances decide {#why-z3-wins}

#### Summary

On SEV180^5 Vampire must refute and times out, while Z3 finds a one-element counter-model in 0.059 s. Of Z3's 371 unique solves, 123 are such models, 68 GRA Ramsey refutations and 68 set-theory theorems turn on ground instances and case splits; ITP is even (81 vs 91) and theory input is no win (Z3 solves 4 of the 363 Vampire rejects).

#### Keywords

Z3 strengths, MBQI, model finding, counter-models, CounterSatisfiable, refutation, saturation, DPLL(T), E-matching, GRA Ramsey, Harary–Hell, set theory, lambda witness, ITP, theory reasoning, exit 4, SEV180^5, GRA081^1, show evidence

#### Captions

- So what lets Z3 win those 371 problems?
- Mostly the answer is a model. On this false Cantor conjecture refutation can only run out the clock, while MBQI finds a counter-model in 59 milliseconds; a one-element one suffices.
- And the ones that are real refutations?
- Ramsey graphs and set theory: six ground terms and a case split, or one lambda instance. But ITP is a wash, and Z3 proves just 4 of the 363 theory problems Vampire rejects. So where does Vampire still win?

#### Steps

- Peak: the 371 Z3-only problems flow into six branches; counter-models and models (123) light up beside the rule box refute vs model; Z3 reports models 127 times in the suite, Vampire 4.
- GRA: 68 Unsatisfiable Ramsey problems light up; a K6 on c … F⁵c shows a monochromatic triangle; DPLL(T) splits the 2¹⁵ colourings.
- Set theory: 68 theorems light up: E-matching on ~100 definitions (SEU579^1) and a λ-witness from lambda lifting (SEV021^5).
- Limits: brackets mark 259 as Z3's edge and 112 with no claim; ITP 81 vs Vampire's 91; a 363 dashed bar of Vampire-rejected theory input holds a 4-problem Z3 sliver. Next: where does Vampire still win?

#### Reading

[{"type": "text", "text": "A race on one Z3-only problem, SEV180^5 (Cantor-style; φ ≡ ¬Q (G (J F)) ∨ Q F, which is false), with a 5 s limit. Vampire 5.1.2 must refute Γ ∪ {¬φ}; since φ is false in some model, ⊥ never comes and it times out at 4.91 s. Z3's MBQI finds a counter-model in 0.059 s (CounterSatisfiable): ι = {e}, F = λx. ⊥, G = λx y. ⊤, J = λP. e, Q = λP. P e, so Q (G (J F)) = ⊤ and Q F = ⊥. This one-element model is checked by hand; Z3's own may differ."}, {"type": "table", "caption": "The 371 Z3-only problems split by reason (HOZ3.md per-problem table, Z3Prover/z3@geoff 1cab5fb; Z3 92be8aed6 vs Vampire 5.1.2)", "columns": ["Branch", "Problems", "Mechanism", "Bracket"], "rows": [["Counter-models & models (CounterSatisfiable 118 + Satisfiable 5)", "123", "MBQI: find M ⊨ Γ ∪ {¬φ}, e.g. SEV180^5", "Z3's edge"], ["GRA Ramsey refutations (Unsatisfiable)", "68", "ground terms c … F⁵c + CDCL case split over 2¹⁵ colourings; R(3,3) = 6, e.g. GRA081^1 0.168 s (inferred, medium confidence)", "Z3's edge"], ["Set-theory theorems (SEU 32, SEV 30, SYO 6)", "68", "E-matching on ~100 definitions (SEU579^1 0.078 s); λ-witness from lambda lifting (SEV021^5 0.061 s)", "Z3's edge"], ["ITP exports", "81", "Vampire-only ITP: 91", "no claim"], ["Other theorems", "27", "mechanism not traced", "no claim"], ["Inputs Vampire rejects (of 363)", "4", "theory reasoning: no win yet", "no claim"], ["Total", "371", "", "259 edge, 112 no claim"]]}, {"type": "text", "text": "Whole suite: Z3 reports a model 127 times, Vampire 4. Vampire times out on all 68 GRA problems and solves 2 of 188 GRA problems overall. Vampire exits 4 on 363 HO + theory problems; Z3 solves 4, gives up on 107 and times out on 251. Takeaway: models plus ground-instance refutations are 259 of 371; Z3 does not win on ITP, and not (yet) on theory input."}]

#### Visualization

slide-type: data
analytical-intent: part-to-whole, flow
narrative-pattern: contrast, overview-to-detail
techniques: custom:race, sankey, bar-chart
composition: sequential
animation: staged-transition

#### Rank

total: 95.5
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: 64ae08360d26
rubric: 1
ranked: 2026-12-20
why: Action title true from step 0; arc race (establisher) → models Peak → GRA → set theory → honest limits, clean hand-off to why-vampire-wins. Race clocks and hand-checked counter-model make 'refutation cannot say no' felt; sankey splits 371 truthfully; every readout has pinned evidence and states confidence. Focus 2: each readout panel adds a rule box, a mechanism paragraph and fine print.
fix: Progressive disclosure: show the rule box first and move the MBQI/DPLL(T) paragraph and fine print into notes or a second beat. (Applied after review: step-0 signature spacing, exit-4 sliver at true width with outline, K6 key.)

### Vampire's real lead: 311 proofs behind Z3's 5 s wall {#why-vampire-wins}

#### Summary

On the 2,079 shared solves Vampire is faster 1,448 times, but 1,213 of those finish under 0.1 s for both; beyond that Z3 is faster 491 to 235. Vampire's real lead is 311 proofs Z3 never finds in 5 s, 198 of them under 1 s; investigated cases need a term only a superposition rewrite chain derives.

#### Keywords

Vampire strengths, speed scatter, log-log, start-up time, timeout wall, superposition, demodulation, saturation, E-matching, instantiation, ALG281^5, ALG271^5, ITP, SEU, HO + theory, exit 4, concurrency caveat, show evidence

#### Captions

- Z3 leads on count. So where does Vampire still win?
- Not really on the stopwatch: of its 1,448 faster shared solves, 1,213 finish under a tenth of a second for both. Past that, Z3 is faster more often.
- Then what is Vampire's real lead?
- The wall: 311 proofs Z3 never finds in five seconds, 198 of them sub-second for Vampire. Those are not slow proofs; they are missing ones.
- Why can't instantiation get there?
- In the investigated group case the key instance needs j of j of c, a term that exists only after a rewrite chain; saturation derives it, E-matching would have to guess it.
- And on 363 higher-order problems with arithmetic, Vampire exits and Z3 proves four: nobody wins those. So what should next week target?

#### Steps

- Start-up corner: 1,213 of Vampire's 1,448 faster shared solves lie where both finish under 0.1 s; beyond 0.1 s Z3 is faster 491 times, Vampire 235. Caveat: Vampire ran 6 concurrent, Z3 16, and times include start-up.
- Peak: the 311 Vampire-only proofs drop onto Z3's 5 s timeout wall; 198 are under 1 s (filled), 104 of those ITP or SEU. ITP overall is a wash: 81 Z3-only vs 91 Vampire-only.
- Ladder: saturation of the ALG281^5 group axioms derives j(x)·(x·y) ≈ y, then j(j(x))·y ≈ x·y, then x·j(x) ≈ e, then ⊥; E-matching would need t = j(j(c)), which no ground fact contains.
- Release: not a win either way, Vampire exits 4 on 363 HO + theory problems and Z3 solves 4. Next: what should next week's work target?

#### Reading

[{"type": "text", "text": "Each dot is one of the 2,079 TPTP v10.0.0 THF problems both provers solve within 5 s, placed by Vampire 5.1.2 time (across) and Z3 time (up), both on log axes. Vampire is faster 1,448 times, Z3 621 times, with 10 ties. Times include process start-up and Vampire ran 6 problems concurrently against Z3's 16, so timing comparisons are skewed in both directions."}, {"type": "table", "caption": "Who is faster on shared solves, split at 0.1 s (HOZ3.md per-problem table, Z3Prover/z3@geoff 1cab5fb)", "columns": ["Region", "Problems", "Vampire faster", "Z3 faster", "Ties"], "rows": [["Both under 0.1 s", "1,353", "1,213", "130", "10"], ["Either at or above 0.1 s", "726", "235", "491", "0"], ["All shared", "2,079", "1,448", "621", "10"]]}, {"type": "text", "text": "Vampire alone proves 311 problems (309 Theorem); Z3 times out on 310 and gives up on 1. 198 take Vampire under 1 s, and 104 of those are ITP or SEU. In the investigated ALG281^5, saturation closes the axioms (x·y)·z ≈ x·(y·z), j(x)·x ≈ e, e·y ≈ y with the negated goal c·j(c) ≉ e under superposition and demodulation: j(x)·(x·y) ≈ y, then j(j(x))·y ≈ x·y, then x·j(x) ≈ e, then the empty clause. Instantiation ∀x.φ ⊢ φ[t/x] would need t = j(j(c)), which appears in no ground fact. Z3 now proves ALG281^5 after adding bounded overlap consequences; ALG271^5 to ALG273^5 still time out. Vampire exits 4 on 363 THF problems with arithmetic or dependent types, where Z3 solves only 4: an opening for both, not a win for either."}]

#### Visualization

slide-type: data
analytical-intent: comparison, distribution
narrative-pattern: reveal
techniques: scatter-plot, big-number
composition: superposed
animation: staged-transition
devices: annotation

#### Rank

total: 86.4
scores: thesis 3, arc 2, focus 2, encoding 3, evidence 3, voice 2, memorability 3
fingerprint: 7a24b9dd0d34
rubric: 1
ranked: 2026-12-20
why: Strong action title, truthful log-log scatter; corner→wall reversal and j(j(c)) ladder are specific and memorable; evidence on every step. Release only swaps the readout; faded corner competed at the Peak; 363 beat lacked a caption.
fix: Mute faded corner at s2/s4 (done, 0.07), defer wall count/legend to s2 (done), add release caption (done); remaining: give 363 its own neutral unit strip at s4.

### Next week: aim general rules at what is still open {#what-next}

#### Summary

The next week should aim general rules at the measured open pools: 311 Vampire-only problems (198 fast, 104 of them ITP or SEU), 359 λ-plus-arithmetic problems neither prover solves, and narrow matchers worth folding into general rules; three days, ±10 noise and unequal concurrency limit every claim, and the union 2,761 is the next mark.

#### Keywords

what next, roadmap, target board, union, portfolio ceiling, fast misses, superposition, theory reasoning, overfitting, limits, noise, concurrency

#### Captions

- So after three days, where should the next week of work aim?
- At general rules. Algorithmic changes paid about six paired gains per commit; the biggest open pool is the 311 only Vampire proves, which the superposition roadmap targets.
- And the arithmetic problems Vampire rejects, is that a Z3 win?
- No. Z3 parses them but proves 4 of 363. Also, half the commits gained one problem or none, and the noise is ten either way.
- So what is the scoreboard for next week?
- The same gauge, one new notch: together the provers solve 2,761. Closing Vampire's 311 gets Z3 there; the 1,734 nobody solves are the real frontier.

#### Steps

- Open targets appear as bars on one scale: algorithmic lane 311 Vampire-only (superposition roadmap) and 359 λ + arithmetic problems neither solves; heuristic lane 198 fast misses nested inside a dashed 311 outline, 104 of them ITP + SEU; special lane a dashed chip to fold one-problem matchers into general rules.
- Limits stamp the board: 3 days with ±10 noise, 53 of 112 commits at ≤ 1 paired gain (overfit risk), 6 vs 16 workers skewing speed, mechanisms inferred not traced (ITP 91 vs 81); theory problems are marked "not a Z3 win".
- Peak: on the title's gauge a dashed ghost needle swings from Z3's 2,450 past Vampire's 2,390 to the union mark 2,761, +311; 1,734 problems neither prover solves lie off the dial.

#### Reading

[{"type": "text", "text": "A target board with three lanes, labelled by last week's yield in paired gains per commit, places open targets as bars on one scale of open problems (0–400); beside it, the title's λ gauge runs from 2,000 to 2,800. Data: final run on 4,495 TPTP THF problems at 5 s (Z3Prover/z3@geoff 1cab5fb)."}, {"type": "table", "caption": "Open targets by lane", "columns": ["Lane (yield)", "Target", "Open problems"], "rows": [["Algorithmic (211 gains / 32 commits = 6.6 per commit)", "Vampire-only, superposition roadmap: l = r, C[s] ⟶ C[r]σ", "311"], ["Algorithmic", "Neither solves: λ + $int / $real; Vampire exits 4 on 363 and Z3 proves 4. Not a Z3 win", "359"], ["Heuristic (103 / 46 = 2.2)", "Fast misses, Vampire < 1 s, nested inside the 311 Vampire-only; 104 of them ITP + SEU", "198"], ["Special-purpose (66 / 34 = 1.9)", "Fold matchers into general rules; overfit risk, 55 of 66 gains in 4 domains", "no bar"]]}, {"type": "table", "caption": "Limits stamped on the board", "columns": ["Limit", "Consequence"], "rows": [["3 days, ±10 noise", "trust paired rechecks"], ["53 of 112 commits ≤ 1 gain", "overfit?"], ["6 vs 16 workers (Vampire vs Z3)", "speed skewed"], ["Inferred, not traced", "ITP: Vampire-only 91, Z3-only 81"]]}, {"type": "text", "text": "Peak: on the gauge, Z3's needle sits at 2,450 and Vampire's notch at 2,390; a dashed ghost needle swings to the union of both provers, 2,761 (2,079 both + 371 Z3-only + 311 Vampire-only), +311 away. The 1,734 problems neither prover solves (4,495 − 2,761) lie off the dial. Takeaway: aim general rules at what is still open; the union 2,761 is the next mark."}]

#### Visualization

slide-type: data
techniques: bar-chart, custom:gauge-callback
composition: juxtaposed
animation: staged-transition
analytical-intent: comparison, part-to-whole
narrative-pattern: contextualization, reveal

#### Rank

total: 89.4
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 3, voice 3, memorability 3
fingerprint: 0b8a422b5a65
rubric: 1
ranked: 2026-12-20
why: Strong closer; gauge callback lands the Peak, but the 311 Vampire-only pool appears in two lanes and 169 words plus evidence-icon collisions dilute focus.
fix: Draw the 311 once with 198/104 nested and label the heuristic row as the fast subset; add left margin to evidence buttons.
