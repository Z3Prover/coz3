# CoZ3 · Evidence before autonomy

Canonical slide order, stable links and conversation captions. Architecture
diagrams are illustrative. Pinned public excerpts are configuration evidence;
the public Z3 file census is the only measured dataset.

### Evidence before autonomy: every agent run stops at review {#title}

#### Summary

CoZ3 agentic maintenance is an evidence-to-review loop, not an unrestricted coding mandate: signals are observed, an agent investigates one question, verification sorts the result into a proposal with evidence or "not enough evidence to fix", and every run stops at review where people decide what merges.

#### Keywords

CoZ3, Z3, agents, evidence, autonomy, review gate, observe, investigate, verify, review, illustrative, census

#### Captions

- Host: Most agent demos end with the robot merging its own pull request. Where does yours end?
- Builder: At a closed gate. The interesting part is that a run which found nothing still arrives there, as a clear "not enough evidence," and that counts as a result.
- Host: So autonomy gets earned per run, not granted up front.
- Builder: Right. The rest of this tour is about what has to be captured before an agent starts, and what keeps its claim small enough to check.

#### Reading

[{"type":"text","text":"Evidence before autonomy: every agent run stops at review. Illustrative signal flow, not a recorded run: signals enter at 1 Observe (input, revision, options), 2 Investigate (an agent takes one question) and 3 Verify (replay and gates). Each run becomes a proposal with evidence (diamond) or \"not enough evidence to fix\" (hollow circle), and all of them queue at the 4 Review gate. Past the gate, people decide what merges."},{"type":"text","text":"Measured context: 18 of 58 direct-child workflow files in public Z3Prover/z3 at revision a15196ee1b24a0135de456cadb0231d52665f697 (snapshot 2026-12-14) are compiled agent workflow files. A file count, not runs, enablement or results."}]

#### Visualization

slide-type: title
analytical-intent: flow
narrative-pattern: reveal, accumulation
techniques: custom:particle-flow-to-gate
composition: single
animation: progressive-reveal, outcome-loop
devices: direct-labels, highlight, annotation

#### Rank

total: 92.4
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: 69ff8fe33fb9
rubric: 1
ranked: 2026-12-15
why: An action title is shown at once. The build runs in order: observe, then investigate and verify, then the gate holds every run as the one Peak, then measured context as the Release. Runs that stop at the gate as diamonds or circles carry the meaning truthfully. ILLUSTRATIVE and MEASURED are labelled with n, revision, date, limits and a browse link. Captions add perspective and name the Peak. Weaknesses: about 120 words, with a kicker, tagline, peak line, census line and key legend all competing on a title slide; the gate is a conventional pipeline diagram with little demo bang, and the finale redraws the same loop.
fix: Use the slide-patterns 'Title slide: a demo opening' (text safe zone). Cut the tagline or move the census line to step 3 alone and dim the key legend. Let the gate burst be the one surprise: open-circle runs land beside the proposals and count as results. Proposed action title: 'Every agent run stops at review, even the ones that find nothing'.

### Hold evidence, then act {#make-it-observable}

#### Summary

Band header (observe): an agent should hold evidence before it acts on a solver change: a decided answer, a marked change and a replay kit, in that order, so it starts from evidence, not a hunch.

#### Keywords

observability, replayable question, solver answers, benchmarks, reports, replay kit

#### Captions

- Host: Before any agent touches Z3, what does it need from us?
- Builder: Three things, and the order matters. First, an answer we can trust: a timeout is not unsat. Then a change that marks the question. Last, a kit anyone can replay.
- Host: And if we can't replay it?
- Builder: Then the agent has nothing to stand on yet. That kit is where this part lands.

#### Reading

[{"type":"text","text":"Part 1 of 2, Hold evidence, then act: a decided answer, a marked change, a replay kit. Question: what does an agent need before it touches code? Three numbered tiles, 03 to 05, open the band's slides in order, each labelled with its claim and a filling three-slot counter: timeout is not unsat, a change marks the question, and ship a kit, not a label. A wedge under the tiles widens left to right, labelled evidence held before acting."}]

#### Visualization

slide-type: header
analytical-intent: flow
narrative-pattern: overview-to-detail
techniques: custom:band-map
composition: single
animation: staged-transition
devices: direct-labels

#### Rank

total: 82.5
scores: thesis 3, arc 2, focus 3, encoding 2, evidence -, voice 3, memorability 2
fingerprint: a4b9cf76fe18
rubric: 1
ranked: 2026-12-15
why: The action title, the ordered subtitle and the dramatic question clearly set up the band, and the 3-tile ladder (■□□→■■■) shows the order. Beyond that it is the standard runtime band map, and the tiles are not drawn as dependent steps. The captions add a reason for the order (no kit means nothing to stand on) instead of reading the tiles.
fix: Add a CSS decoration (overview-to-detail band map) that joins tiles 03→04→05 with arrows so the order looks like a dependency, and keep the title "Hold evidence, then act".

### A timeout is a missing answer, never an unsat {#solver}

#### Summary

Z3 gives one of four answers: sat and unsat are decisions, unknown and timeout are not. In an illustrative pair of runs, the same query is unsat with ample time and a timeout under a tiny limit; a verifier's accept gate passes only the unsat, because reading a timeout as unsat would accept something nobody proved.

#### Keywords

SMT, solver, Z3, sat, unsat, unknown, timeout, time limit, predict-reveal, accept gate, downstream verifier, illustrative

#### Captions

- Host: Before we talk about agents, what are they helping maintain? Give me something I can guess.
- Builder: An integer above ten and below three. Most of the room says unsat before Z3 does, and with enough time Z3 agrees, so a verifier can safely accept.
- Host: And if I give it almost no time?
- Builder: Then the same question comes back as a timeout. Nothing about the property changed, only the budget, so the gate has to refuse it. That one reading rule is what every report downstream depends on.
- Host: Then how do we notice when those answers start to change?

#### Reading

[{"type":"code","text":"(declare-const x Int)\n(assert (> x 10))\n(assert (< x 3))\n(check-sat)"},{"type":"text","text":"Illustrative example; no solver was run. Predict which of the four answers comes back: sat, unsat, unknown or timeout. Decided answers are sat, a value exists, and unsat, no value exists. Not decided are unknown, the solver gave up, and timeout, it ran out of time. Run 1, with ample time, returns unsat, and the verifier's accept gate passes it. Run 2, the same query with a tiny time limit, returns timeout, and the gate refuses it: timeout is not unsat. Same query, no new fact: reading that timeout as unsat would let a verifier accept what nobody proved. So every report keeps all four answers distinct."}]

#### Visualization

slide-type: concept
analytical-intent: comparison
narrative-pattern: reveal
techniques: custom:answer-matrix
composition: juxtaposed
animation: progressive-reveal
devices: predict-reveal, highlight, direct-labels, annotation

#### Rank

total: 81.8
scores: thesis 3, arc 2, focus 2, encoding 3, evidence 2, voice 3, memorability 2
fingerprint: d03aee6f4ab0
rubric: 1
ranked: 2026-12-15
why: Strong action title, and the 2x2 decided/not-decided matrix with an accept gate maps the reading rule truthfully. Only 3 steps, so the predict, the runs, the gate and the takeaway land close together. The boxed monospace takeaway competes with the bold release line (two text releases). The runs are invented for a trivially unsat query that real Z3 could have been run on cheaply.
fix: Apply the data-stories §8 predict-reveal recipe as separate steps: query, predict, run 1, run 2 (Peak: the gate refuses the timeout), then one release line. Drop the boxed duplicate. Retitle: 'Same query, less time: a timeout proves nothing, so the gate refuses it.'

### Compare two runs, and the change points at the question to ask {#observatory}

#### Summary

Running the same inputs and options under two solver revisions turns single answers into comparable evidence; in an illustrative per-input comparison, one flipped answer and one roughly 12x slowdown stand out, and each names a question rather than a diagnosis.

#### Keywords

bench, CoZ3, compare runs, solver revision, regression, timeout, illustrative, compare-stats

#### Captions

- Host: How do we notice when behavior changes?
- Builder: Hold the inputs and options fixed, change only the solver revision, and line the runs up input by input. Most rows barely move, which is exactly what makes the two that do move impossible to miss.
- Host: So the flipped answer is a bug, and the slow one is a regression?
- Builder: Not yet. A flip means one of the two runs is wrong, and we do not know which until we replay it. A slowdown might be noise. The comparison tells us which question to ask, not the answer.

#### Reading

[{"type":"text","text":"Illustrative per-input comparison of two solver revisions on the same eight invented inputs and options. Each row shows revision A's and revision B's answer, and run time on a log scale from 0.1 to 10 seconds with a timeout limit. Six rows hold steady. Input 3 flips from sat to unsat; input 6 keeps its answer but is about 12 times slower. A flip asks which run is right; a slowdown asks whether it is a regression or noise. No solver was run. The public Z3 census at revision a15196e (snapshot 2026-12-14) contains compare-stats-anomaly-reporter.lock.yml; that is configuration presence, not activity."}]

#### Visualization

slide-type: data
analytical-intent: comparison
narrative-pattern: anomaly
techniques: dumbbell, table
composition: juxtaposed
animation: progressive-reveal
devices: highlight, direct-labels, annotation, reference-line

#### Rank

total: 90.9
scores: thesis 3, arc 2, focus 3, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: 48d1190f3df3
rubric: 1
ranked: 2026-12-15
why: Best slide in the band: log-scale dumbbells with a timeout reference line make the ≈12× stretch and the flip pop against six muted steady rows; illustrative label and 'configuration, not activity' limit visible; captions name the peak and add the 'not yet a bug' perspective. Arc only 2 because all eight rows and both revisions land at once, so the two anomalies are not staged as a separate peak.
fix: data-stories.md §8 anomaly recipe: step 1 rev A dots only, step 2 rev B dots slide in (most barely move), step 3 highlight the flip and the 12× stretch, step 4 the 'question, not diagnosis' panel; action title 'Two of eight inputs moved, and each names a question, not a culprit'.

### A label can't be replayed; a kit reproduces the slowdown {#artifacts}

#### Summary

A finding is only actionable when someone else can reproduce it. The bare label "input 6 got slow" from the comparison fails to replay, and the failure names what is missing; an illustrative kit fills those slots one by one (input, both solver builds, options and seed, the baseline). At the peak the kit replays and the same roughly 12x gap reappears on the comparison's log axis. A pinned public Z3 compare-stats reporter configuration shows a finding published as a discussion.

#### Keywords

replay kit, reproduction, solver revision, options, seed, provenance, discussion, show evidence, public source, census

#### Captions

- Host: The comparison flagged input 6. Can't we just tell the agent it got slow?
- Builder: Try handing that sentence to anyone a week later. The useful part is that the failure tells you exactly what it needed: a file, two builds, the flags, and something to be slow against.
- Host: And once those are filled in, the agent sees the same slowdown?
- Builder: Anyone does, and that is the turn. When the same gap comes back on a second run, it stops being a rumour and becomes a question an agent can work on. Posting it somewhere durable, like a discussion, keeps it checkable for whoever comes next.

#### Reading

[{"type":"text","text":"Illustrative replay session for input 6, the input that slowed in the previous comparison. Replaying the bare label input 6 got slow gives nothing to rerun, and lists four missing slots: which input, which builds, which options, and slow compared to what. The slots fill one per step: input-6.smt2, builds A and B, options with a fixed seed, and the baseline (revision A sat in 0.45 seconds, revision B sat in 5.6 seconds). Replaying the kit reproduces it: on a log time axis the replay dumbbell (0.44 to 5.5 seconds) matches the reported one, the same gap of about 12 times. File, hashes and times are invented; no solver was run. A pinned public Z3 compare-stats reporter configuration names create-discussion as its output, which is a report format, not evidence of a fix. The public Z3 census at revision a15196e (snapshot 2026-12-14) contains compare-stats-anomaly-reporter.lock.yml; that is configuration presence, not activity."}]

#### Visualization

slide-type: concept
analytical-intent: comparison
narrative-pattern: contrast
techniques: custom:failing-replay-slots, dumbbell
composition: juxtaposed
animation: progressive-reveal
devices: predict-reveal, direct-labels, highlight, evidence-drill

#### Rank

total: 92.4
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: 37078fd67774
rubric: 1
ranked: 2026-12-15
why: Clear arc: the bare label fails, the failure names the four missing slots, the slots fill, and the replay reproduces the slowdown (the Peak). It is honestly labelled ILLUSTRATIVE, and the census note says 'configuration, not activity'. The public-evidence box and the second dumbbell split attention at the last step (131 words), and the log-axis dumbbell repeats observatory's encoding, which weakens how distinct it feels.
fix: Use the slide-patterns before/after archetype. Let the terminal carry the Peak, shrink the dumbbell to an inline 'report 0.45→5.6 s / replay 0.44→5.5 s' sparkline and move the census note behind Show evidence. Retitle: 'Fill four slots and anyone can replay the 12x slowdown.'

### Every stop narrows a claim {#bound-the-loop}

#### Summary

Band header (loop): every stop narrows what an agent may claim: route, shrink, gate, replay, explain, and people decide. Each slide narrows what the agent may claim, ending with people deciding and the agents seen beside ordinary CI.

#### Keywords

overclaiming, routing, scope, validation, review, bounded autonomy

#### Captions

- Host: Now that the evidence is packaged, what should the agent actually do?
- Builder: Less than you might expect. The risk is not that it does nothing; it is that it says more than its evidence supports.
- Host: So each stop in this part takes something away?
- Builder: Exactly. Each one trades a broad mandate for a smaller claim, until the agent holds only a proposal.
- Host: And who turns a proposal into a merge?
- Builder: A person. That is the last cut, and the point of this part; the census afterwards only shows where these agents sit.

#### Reading

[{"type":"text","text":"Part 2 of 2, Every stop narrows a claim. Question: what stops an agent from overclaiming? Seven numbered tiles, 07 to 13, open the band's slides in order, each labelled with its claim: few exits end in a patch, seven checks to one replay, every gate or no claim, replay before you blame, lit means seen not covered, people decide merges (marked as the peak), and 18 of 58 are agents. Under the tiles a stepped bar gets thinner at every tile, each step labelled with the claim left: a routed bug, one failing input, a checked speedup, an explained diff, partial insight, and a proposal at the peak, the last cut. Tile 13 has no bar and is labelled coda: where it lives."}]

#### Visualization

slide-type: header
analytical-intent: flow
narrative-pattern: overview-to-detail
techniques: custom:band-map
composition: single
animation: staged-transition
devices: direct-labels

#### Rank

total: 84.2
scores: thesis 3, arc 2, focus 2, encoding 3, evidence -, voice 3, memorability 2
fingerprint: 8769907b0789
rubric: 1
ranked: 2026-12-15
why: The action title and the question 'What stops an agent from overclaiming?' give the band a clear claim. The bar under the tiles gets thinner from 'a routed bug' to 'a proposal: last cut', which shows the narrowing directly, and the captions name people as the Peak. The slide has no in-slide steps, though, so the arc is only implied by the map. Its seven tiles plus seven sub-labels and the two-tone title also crowd it more than a header needs.
fix: Use a progressive-reveal band map (visual-language.md staged transition): thin the bar one stop per step, add a pulse when it reaches the PEAK tile (12), then show the coda. Retitle the slide 'Each stop leaves the agent less to claim' and drop the per-tile sub-labels that repeat what the tile titles say.

### Route before you fix: of eight exits, only two end in a patch. {#route}

#### Summary

One solver signal enters a router and fans out by kind: error to Quickfix, slow to Deepperf, unknown to Deepunknown, with eight allowed exits in all. Only two end in a patch (a reproduced bug, a gated speedup); the other six end in a write-up, and unknown has no patch exit at all: its confirmed bug goes back to Quickfix.

#### Keywords

Quickfix, Deepunknown, DeepScan, Deepperf, routing, router, unknown, timeout, allowed exits, census, illustrative

#### Captions

- Host: I'd have guessed most of those endings are code changes. Isn't fixing the point?
- Builder: Two of eight. Everything else is a write-up: not reproduced, a harness fault, a rejected attempt, an explained limit.
- Host: That sounds like a lot of agents not doing much.
- Builder: It's the opposite of wasted work. Each ending says exactly what the evidence supports, and a reviewer can check that. A patch nobody needed is much harder to review.
- Host: And unknown never gets a patch of its own?
- Builder: No. Some logics have no complete decision procedure. If it really is a bug, it goes back through Quickfix and earns its patch there, with a reproducer.

#### Reading

[{"type":"text","text":"Illustrative router. One solver signal enters a hub that routes it by kind into three lanes with eight exits, first drawn as identical dots. Error goes to Quickfix: is it reproducible? Exits: patch, not reproduced, harness fault. Slow goes to Deepperf: where is the time? Exits: gated speedup, or rejected. Unknown goes to Deepunknown: is the limit expected? Exits: bug handed to Quickfix, seed-dependent, limit explained. The slide asks how many of the eight exits end in a patch, then answers: two of eight, drawn as squares; the other six become rings, meaning a write-up. Finally a dashed arc shows unknown never patches: its bug goes back to Quickfix. The public Z3 workflow census at revision a15196e (2026-12-14) names no Quickfix, Deepunknown, DeepScan or Deepperf workflow among its 58 files; no run or outcome is shown."}]

#### Visualization

slide-type: diagram
analytical-intent: part-to-whole
narrative-pattern: reveal
techniques: custom:router-fan-out, custom:exit-shape-tally
composition: single
animation: staged-transition
devices: predict-reveal, highlight, direct-labels, annotation

#### Rank

total: 89.4
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 3, voice 3, memorability 3
fingerprint: 6624bf5f9206
rubric: 1
ranked: 2026-12-15
why: Action title proven by a router fan-out, an exit tally and a predict-reveal ('2 of 8') with the dashed unknown-to-Quickfix return as the surprise; labelled ILLUSTRATIVE with an honest 'no such workflow in the census' note. However '2 of 8' counts designed exit categories, not outcomes, so it can read as a 25% patch rate, and three annotation layers (left note, tally, legend) compete with the reveal.
fix: Router fan-out with predict-reveal (data-stories §8 part-to-whole): label the tally 'exit kinds, not runs', drop the duplicate left note once the arrow lands, and retitle 'Route first: only two of eight exit kinds may end in a patch'.

### A fixer allowed to stop turns seven reviewer questions into one replay {#quickfix}

#### Summary

An illustrative tally of reviewer work on one reported error: a broad "fix the solver" mandate returns a three-file diff that leaves seven reviewer questions, while the reproduce-first quickfix contract, allowed to stop, returns one replay claim that answers the question the mandate never settles: was the bug ever real? Stopping is not giving up: if it reproduces, the contract continues to patch plus test and a draft pull request.

#### Keywords

Quickfix, reproducer, stop condition, reviewer cost, replay claim, speculative diff, draft PR, mandate, falsifiable task, illustrative

#### Captions

- Host: Same bug report, two agents. Where does the difference actually show up?
- Builder: On the reviewer's desk. Every edit the agent makes becomes a question somebody has to answer before merging.
- Host: Seven questions for three edits sounds generous.
- Builder: Conceptual, sure, but the last one is the killer: was the bug ever real? The mandate never had to show it.
- Host: And the contract hands over a single replay?
- Builder: One claim, and it is cheap to falsify. When the replay does fail, the same contract keeps going to a patch with a test.
- Host: What changes when the complaint is speed, not correctness?

#### Reading

[{"type":"text","text":"Illustrative tally of what the reviewer must check on one reported error. Under the mandate fix the solver, the agent returns a three-file diff and the reviewer inherits seven questions: soundness, equivalence, a hidden hang, other answers, run time, which edit fixed it, and was the bug ever real. Under the quickfix contract, reproduce first and allowed to stop, the reviewer checks one replay claim at the stated revision and options, which answers whether the bug was ever real. Seven checks become one. Stopping is not giving up: if it reproduces, patch plus test, then a draft pull request. One tile is one reviewer check; counts are conceptual, not measured."}]

#### Visualization

slide-type: concept
analytical-intent: comparison
narrative-pattern: contrast
techniques: unit-chart, custom:before-after-unit-tally
composition: juxtaposed
animation: progressive-reveal
devices: pictograms, highlight, direct-labels, annotation

#### Rank

total: 95.5
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: aad91509d6d3
rubric: 1
ranked: 2026-12-15
why: The build goes from the shared input to seven mandate checks, then the single replay. It peaks when the two 'Bug ever real?' tiles are paired, and it ends on 'stopping isn't giving up'. The unit tally is clearly labelled illustrative. The slide holds a lot of text (about 100 words), and the two large numerals compete with the tiles.
fix: Use the before-after unit chart and shrink the 7 and 1 numerals into the column labels so the paired 'Bug ever real?' tiles become the only accent. Suggested title: 'Allowed to stop, a fixer hands reviewers one replay instead of seven questions'.

### A hotspot becomes a speedup claim only after every gate passes {#performance}

#### Summary

A profiled hotspot is only a lead: candidate changes must build, keep solver answers unchanged, move the profiled cost and speed up the whole run; only a survivor of every gate may carry a speedup claim, and rejected attempts remain reportable results.

#### Keywords

DeepScan, Deepperf, profiling, hotspot, funnel, gates, differential testing, wall time, speedup claim, rejected attempts, census, illustrative

#### Captions

- Host: What if the signal is slow rather than wrong?
- Builder: Then the profile hands you a suspect, not a culprit. A dozen plausible patches can come out of one hotspot.
- Host: And most of them never make it to a claim?
- Builder: Right. Some don't compile, some quietly flip an answer. The sneaky ones make the hotspot cheaper while the full run takes just as long.
- Host: So the failed attempts just get thrown away?
- Builder: No, write them down. "We tried this and it didn't help" saves the next person a week.

#### Reading

[{"type":"text","text":"Illustrative funnel with schematic counts. A profiled hotspot yields twelve candidate changes. The build gate leaves nine, the differential answer check leaves six, re-profiling leaves four, and the end-to-end wall-time gate leaves one: three candidates made the hotspot cheaper without making the run faster. Only the survivor of every gate may claim a speedup; the eleven rejected attempts are still reportable results. The public Z3 workflow census at the pinned revision contains no workflow file named DeepScan, Deepperf or profiling, so these gates are a contract, not a configured public pipeline. No speedup is measured."}]

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: accumulation
techniques: funnel, unit-chart
composition: sequential
animation: progressive-reveal
devices: annotation, highlight, direct-labels, pictograms

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 2, voice 3, memorability 3
fingerprint: d332b38c5ebd
rubric: 1
ranked: 2026-12-15
why: Best slide in the band: the funnel with unit dots builds gate by gate to the Peak 'cheaper hotspot, same wall time', and the release (11 rejected attempts stay reportable) lands; the precise 12-9-6-4-1 counts are labelled ILLUSTRATIVE, but they still invite a reading as a real pass rate, and the two footer strips dilute focus.
fix: Funnel with evidence strip recipe: replace exact counts with unnumbered dots, or one 'n of N' line flagged schematic; merge the two footers into one census line; retitle 'A cheaper hotspot is not a faster solver: only end-to-end wall time earns a speedup claim.'

### Replay first: a changed answer may indict the oracle, not the solver {#snapshot}

#### Summary

Replaying a divergent snapshot query across seeds on the baseline and current solver separates a stable regression (fix the solver) from a seed-sensitive timeout that predates the change (a reviewed oracle retirement with per-seed evidence); seed-dependent unknowns are not timeout evidence, so the oracle stays.

#### Keywords

snapshot, oracle, regression, flaky timeout, seed sweep, replay, random seed, unknown, determinism, census, show evidence, illustrative

#### Captions

- Host: If the new run disagrees with the stored answer, which one do we trust?
- Builder: Neither, yet. Rerun it under a handful of seeds, on the old build and the new one, and watch the pattern rather than a single run.
- Host: And if the new build simply times out on every seed?
- Builder: That is a regression wearing a timeout's clothes. The oracle stays and the solver gets fixed.
- Host: So when does the stored answer lose?
- Builder: Only when the old build was already flipping between answering and timing out. Then the test was lying, and retiring it goes to review with the seed table attached. A few unknowns never earn that.

#### Reading

[{"type":"text","text":"Illustrative replay strip: a stored oracle says sat; the divergent query is replayed under ten random seeds on the baseline solver and the current solver. A stable divergence, every current replay timing out while the baseline answers, is a regression: keep the oracle and fix the solver. A seed-sensitive timeout, where both solvers time out on some seeds and answer on others, makes the stored oracle unreliable: propose a reviewed retirement with per-seed evidence. A seed-dependent unknown is incompleteness, not a timeout, so the oracle stays. Per-seed outcomes are schematic. The public Z3 workflow-file census at revision a15196e (snapshot 2026-12-14) contains determinism.yml and determinism-comment.yml (ordinary YAML), which compare traces across repetitions and build profiles; no public workflow file is named snapshot."}]

#### Visualization

slide-type: concept
analytical-intent: comparison
narrative-pattern: contrast
techniques: custom:seed-replay-strip, unit-chart
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight, direct-labels, pictograms, evidence-drill

#### Rank

total: 89.4
scores: thesis 3, arc 2, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: bb9fb2bf1625
rubric: 1
ranked: 2026-12-15
why: The seed-replay strip encodes the argument directly (positions per seed, shape-coded outcomes, the seed-sensitive row accented) and makes 'the test was lying' visible; ILLUSTRATIVE plus Show evidence with census limits is exemplary; but the three cases arrive as parallel peers rather than building to the accented one, and 154 words crowd the frame.
fix: Predict, then reveal: show the baseline row only and ask 'whose fault?', then reveal current-z3 rows one case at a time ending on the seed-sensitive band; retitle 'Replay before you blame: a flipping baseline convicts the oracle, not the solver.'

### Stacked, traces, specs and F* still leave gaps, so a person decides {#formal}

#### Summary

One illustrative grid of solver behaviours is lit in turn by trace comparison, specification-guided tests and a downstream F* client build; each earlier lens fades to a light tint as the next lights, and a lit cell means a lens showed that behaviour, not a coverage share. On the peak every lens is muted and the cells no lens reached light up, hatched at full contrast: stacked, the lenses still leave gaps, so a person decides.

#### Keywords

DeepStab, trace comparison, DeepStar, specification, generated tests, Fstar, F*, downstream client, proof, coverage gaps, superposition, census, show evidence, illustrative

#### Captions

- Host: What if the failure is too subtle for a simple replay?
- Builder: Then you change the question. A trace tells you where two runs forked, not whether either one was right.
- Host: And the generated tests, or the F* build?
- Builder: Tests check what we inferred the code promised; F* checks the queries one real client happens to send. Different slices, all useful.
- Host: So stack them up and you have a proof?
- Builder: Stack them and look at what is still dark. The grid is a sketch, but the gap is real, and it is why the result goes to a person, not straight to main.

#### Reading

[{"type":"text","text":"Illustrative superposition on one shared grid where each cell stands for one solver behaviour (an input, options and revision); no scale is implied. Trace comparison (DeepStab) lights a forking line of circles, specification-guided tests (DeepStar) light a dashed block of squares, and a downstream F* client build lights scattered diamonds. Each earlier lens fades to a light tint as the next one lights; a lit cell means one lens showed that behaviour, not a share of coverage. On the last step every lens is muted and the cells no lens reached pop in, hatched at full contrast: what stays dark goes to a person. Behind Show evidence, a pinned public F* workflow excerpt exposes failing-query logging and a test-suite input, and the public Z3 workflow-file census at revision a15196e (snapshot 2026-12-14) lists fstar-master-build.yml (ordinary YAML) and fstar-nfv-audit.lock.yml (compiled agent workflow); files present, not runs."}]

#### Visualization

slide-type: diagram
analytical-intent: uncertainty, comparison
narrative-pattern: accumulation, reveal
techniques: custom:shared-grid-superposition, custom:hatched-gap-annotation, custom:dim-on-advance
composition: superposed
animation: progressive-reveal
devices: highlight, annotation, direct-labels, evidence-drill

#### Rank

total: 84.8
scores: thesis 2, arc 3, focus 2, encoding 3, evidence 2, voice 3, memorability 3
fingerprint: 73474bde7bad
rubric: 1
ranked: 2026-12-15
why: The heading's opening clause ('Stacked, traces, specs and F*') is garbled, which weakens an otherwise clear finding. The lens-by-lens superposition on a shared grid, ending with the hatched gaps, encodes the message very well. However, the DeepStab and DeepStar labels are not explained for newcomers, and the hatched region dominates the frame.
fix: Keep the shared-grid superposition but rewrite the title. Suggested title: 'Even stacked, traces, specs and F* leave gaps, so a person decides'. Also replace the tool names with plain roles, for example 'trace diff' and 'spec-derived tests'.

### The agent proposes up to the line; people decide past it {#boundaries}

#### Summary

An illustrative authority map splits a reversible agent zone from a durable people zone; only a proposal such as a PR crosses the line, and a direct merge stops there. The public code-simplifier source configures that crossing, which is not proof that review happened.

#### Keywords

authority line, safe outputs, pull request, review, merge, show evidence, census, illustrative

#### Captions

- Host: So if no lens is a proof, who actually decides what lands?
- Builder: Whoever stands on the durable side. The agent can try, test and throw work away freely; the trouble starts only when something becomes history.
- Host: And the moment the agent tries to merge on its own?
- Builder: That's the peak: it stops at the line. What reaches people is something they can read, question or close.
- Host: Does the public code prove people did that review?
- Builder: No, and look closely: the requested reviewer there is copilot. The configuration shows the intended crossing, not who decided.

#### Reading

[{"type":"text","text":"Illustrative authority map. Agent zone, reversible: read the code, run the tests, draft a change. People zone, durable: review (accept, revise or decline), then main. A dashed authority line separates them. Only a proposal (a pull request, issue or discussion) crosses; a direct merge or push to main stops at the line."},{"type":"text","text":"Evidence: public Z3Prover/z3 code-simplifier source pinned at 67ab3505 names a create-pull-request safe output with a requested reviewer (copilot). The public workflow-file census at a15196e (2026-12-14) lists code-simplifier.lock.yml as one of 18 compiled agent workflow files; it records files, not their outputs, enablement or merges."}]

#### Visualization

slide-type: diagram
analytical-intent: spatial
narrative-pattern: reveal
techniques: custom:authority-boundary-map
composition: superposed
animation: progressive-reveal
devices: reference-line, highlight, direct-labels, annotation, evidence-drill

#### Rank

total: 86.4
scores: thesis 3, arc 2, focus 2, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: eb1e53ff428f
rubric: 1
ranked: 2026-12-15
why: The boundary map maps authority truthfully, with the struck-out merge path stopping at the line, and the evidence strip honestly concedes the configured reviewer is copilot; but two accented statements ('By design…' and 'Configuration shows…') compete, and the surprising copilot-reviewer twist sits in a footer instead of being the Peak.
fix: Boundary map with travelling packets: animate a draft packet crossing as a PR and a merge packet bouncing off the line, then make the copilot-reviewer config the final reveal; retitle 'Agents may only propose; even the configured reviewer does not prove a person decided.'

### Agents are 18 of 58 Z3 workflow files; the five this talk named span both kinds {#inventory}

#### Summary

A measured unit chart closes the loop band: one unlabelled cell per public Z3 workflow file, first in folder order, then grouped 18 compiled agent above 40 ordinary. The peak labels only the five files earlier slides named: three are agent workflows, two (the F* build and the determinism check) are ordinary CI. A file census, not evidence of activity, review practice, adoption or effectiveness.

#### Keywords

measured, inventory, Z3Prover/z3, workflow files, unit chart, part-to-whole, callback, snapshot, public data, census, show evidence, lock.yml

#### Captions

- Host: After all those agents, is the repo mostly agentic now?
- Builder: Count the files and it's under a third. Agents are a slice of the folder, not the folder.
- Host: And the workflows we leaned on earlier, were those all agents?
- Builder: No, and that's the bit I like. The F* build and the determinism check are plain workflows; the agents sit next to them.
- Host: So a cell on this chart means the agent did its job?
- Builder: Careful. A file is not a run. This shows what's filed, not what's enabled or what worked.

#### Reading

[{"type":"text","text":"Measured public Z3Prover/z3 workflow-file census at revision a15196ee1b24a0135de456cadb0231d52665f697, collected 2026-12-14 UTC. Direct-child YAML files only, with historical entries included. One unlabelled cell per file, first in folder order, then grouped by category (18 compiled agent above 40 ordinary); the two categories are disjoint and sum to 58. Only the five files named on earlier slides are labelled. This is not a private bench inventory or an execution census."},{"type":"table","caption":"Public Z3 workflow files by filename category","columns":["Category","Files"],"rows":[["Ordinary YAML",40],["Compiled agent .lock.yml",18]]},{"type":"table","caption":"Files named on earlier slides","columns":["File","Category","Slide"],"rows":[["fstar-master-build.yml","Ordinary","formal"],["fstar-nfv-audit.lock.yml","Compiled agent","formal"],["determinism.yml","Ordinary","snapshot"],["compare-stats-anomaly-reporter.lock.yml","Compiled agent","observatory"],["code-simplifier.lock.yml","Compiled agent","boundaries"]]},{"type":"text","text":"Show evidence quotes the compiled header of code-simplifier.lock.yml at the same revision. File presence does not imply enabled execution, success or adoption. Sources, query and JSON snapshot are linked from the slide."}]

#### Visualization

slide-type: data
analytical-intent: part-to-whole
narrative-pattern: reveal
techniques: unit-chart
composition: sequential
animation: staged-transition
devices: direct-labels, highlight, annotation, evidence-drill

#### Rank

total: 80.3
scores: thesis 2, arc 2, focus 2, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: a7e79badf263
rubric: 1
ranked: 2026-12-15
why: The unit chart fits the part-to-whole question. The counts are measured, match public-inventory.json (18 compiled agents, 40 ordinary files at a15196e) and come with a pinned commit, a date, a reproduce link, Show evidence and the caveat that a file is not a run. The two-line title packs in two findings, the 18-of-58 share and the five named files spanning both kinds, and the final frame adds a third message (present ≠ enabled ≠ successful), so the Peak competes for attention.
fix: Follow the data-stories.md part-to-whole unit-chart recipe with one Peak. Put the 18-of-58 share in the eyebrow and let the title carry only the surprise: 'Two of the five workflows this talk leaned on are ordinary CI, not agents'. Move the file-is-not-a-run caveat into the source line.

### Start small: one falsifiable task that ends in reviewable evidence {#next-step}

#### Summary

The title's observe → investigate → verify → review loop returns as an illustrative task card: each station adds one field (reproducible input, explicit baseline, stop condition), and the loop closes at review with evidence a reviewer can use, even when that evidence is "not enough to fix." The release points to public examples: 18 of 58 Z3Prover/z3 workflow files are compiled agent workflows (measured file census, a15196e, 2026-12-14).

#### Keywords

next step, falsifiable task, task card, reproducible input, baseline, stop condition, review, callback, illustrative, census

#### Captions

- Host: So what should I borrow for my own repository?
- Builder: Not the agent. Borrow the contract: before anything runs, write down what would prove the run wrong.
- Host: And if the agent comes back with no patch at all?
- Builder: Then the loop still closes. A clean "couldn't reproduce" or "not enough evidence" saves the next person a day, and it's easy to review.
- Host: Pick one input, one baseline, one stop rule. Thanks for joining us, and happy building!

#### Reading

[{"type":"text","text":"Illustrative task card for one agent run, drawn on the opening slide's loop. 1 Observe: reproducible input (one .smt2 file, Z3 revision, options). 2 Investigate: explicit baseline (today's answer and time on that revision). 3 Verify: stop condition (replay agrees and gates pass, or budget spent). 4 Review: evidence a reviewer can use (a proposal, or \"not enough evidence to fix\"). At review the loop closes back to observe."},{"type":"text","text":"Measured context: 18 of 58 direct-child workflow files in public Z3Prover/z3 at revision a15196ee1b24a0135de456cadb0231d52665f697 (snapshot 2026-12-14) are compiled agent .lock.yml files. A file census, not runs, enablement or results."}]

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: accumulation
techniques: custom:closed-loop-task-card
composition: juxtaposed
animation: progressive-reveal
devices: direct-labels, highlight, annotation

#### Rank

total: 80.3
scores: thesis 3, arc 2, focus 2, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 0d00bf4b07d3
rubric: 1
ranked: 2026-12-15
why: Strong action title and well-labelled evidence (ILLUSTRATIVE card; 18 of 58 census with revision, date and 'files, not runs' limit); captions add perspective and name the peak (a no-patch run still closes the loop). But the card is a 4-item checklist beside the title loop rather than driven by it: card fields do not map one-to-one onto observe/investigate/verify/review, and in the final frame the accent arc covers only a sliver after OBSERVE, so the summary's 'loop closes at review' is not visible. The link/footer strip adds a second message competing with the card.
fix: slide-patterns.md closing callback + visual-language.md progressive reveal along a path: attach each card field to its loop station and draw the accent arc station by station so it visibly closes at REVIEW on the 'not enough evidence' step; title: "Even 'not enough evidence' closes the loop, so write the stop rule first."
