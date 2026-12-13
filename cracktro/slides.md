# CoZ3 · Evidence before autonomy

Canonical slide order, stable links and conversation captions. Architecture
diagrams are illustrative. Pinned public excerpts are configuration evidence;
the public Z3 file census is the only measured dataset.

### Evidence before autonomy {#title}

#### Summary

CoZ3 agentic maintenance is best understood as an evidence-to-review loop, not an unrestricted coding mandate.

#### Keywords

CoZ3, Z3, agents, evidence, autonomy, feedback loop

#### Captions

- Host: What makes an agentic workflow different from handing an agent the whole repository?
- Builder: The question it receives, the evidence it must produce, and the point where it has to stop. This tour follows those boundaries.

#### Reading

[{"type":"text","text":"CoZ3: Evidence before autonomy. The conceptual feedback loop is observe, investigate, verify, then review. This public-safe tour explains how a reproducible question constrains an agent's work. The orbit is illustrative, not a record of execution."}]

#### Visualization

slide-type: concept
analytical-intent: flow
narrative-pattern: journey
techniques: custom:orbit-loop
composition: juxtaposed
animation: progressive-reveal
devices: direct-labels

#### Rank

total: 93
scores: thesis 3, arc 2, focus 3, encoding 3, evidence -, voice 3, memorability 3
fingerprint: 04aa5589b4b9
rubric: 1
ranked: 2026-12-13
why: A clear opening thesis and distinctive loop; only one reveal.
fix: Retain the orbit-loop motif and falsifiable-task callback.

### Make it observable {#make-it-observable}

#### Summary

Band header (observe): understand the solver, the testing observatory and the replayable evidence an agent should receive.

#### Keywords

product, solver, benchmarks, reports, observability

#### Captions

- Host: Before we talk about agents, what are they helping maintain?
- Builder: A solver whose answers feed other tools, and an observatory that makes changes in its behavior inspectable.

#### Rank

total: 82.5
scores: thesis 3, arc 2, focus 3, encoding 2, evidence -, voice 3, memorability 2
fingerprint: 7461776c7fdf
rubric: 1
ranked: 2026-12-13
why: Functional chapter map rather than a standalone animated argument.
fix: Keep the replayable-question subtitle and short navigable tile labels.

### A tiny answer can carry enormous stakes {#solver}

#### Summary

Z3 decides logical constraints; even a small answer matters when downstream verification tools rely on it.

#### Keywords

SMT, solver, satisfiability, Z3, illustrative, constraints

#### Captions

- Host: Do I need to know solver internals to follow the story?
- Builder: No. Here the constraints contradict each other, so there is no satisfying integer. The important part is that another program may rely on that answer.
- Host: And a timeout is different from proving there is no solution?
- Builder: Exactly. We need to preserve that distinction when interpreting benchmark results.

#### Reading

[{"type":"code","text":"(declare-const x Int)\n(assert (> x 10))\n(assert (< x 3))\n(check-sat)"},{"type":"text","text":"Illustrative answer: unsat. There is no integer both greater than ten and less than three. This example was not run. Downstream verification tools encode questions as constraints and depend on correctly interpreted solver results."}]

#### Visualization

slide-type: code
analytical-intent: flow
narrative-pattern: reveal
techniques: custom:query-to-answer
composition: juxtaposed
animation: progressive-reveal
devices: direct-labels

#### Rank

total: 93.9
scores: thesis 3, arc 3, focus 3, encoding 3, evidence 3, voice 2, memorability 2
fingerprint: d8cd8cac9fc1
rubric: 1
ranked: 2026-12-13
why: The illustrative contradiction is directly legible; captions partly repeat its basic distinction.
fix: Retain query-to-answer contrast and explicit no-solver-run label.

### Turn solver behavior into something inspectable {#observatory}

#### Summary

Bench experiments and CoZ3 reports turn benchmark inputs, outputs and timings into inspectable evidence for diagnosis.

#### Keywords

bench, CoZ3, benchmark, reports, artifacts, illustrative

#### Captions

- Host: How do we notice when behavior changes?
- Builder: Keep the experiment's inputs and settings, then compare the results. A report lets us inspect what happened before anyone guesses why.
- Host: So a report does not mean we already have a bug?
- Builder: Right. It gives the investigation a place to begin.

#### Reading

[{"type":"text","text":"Illustrative observatory model. Capture benchmark input, solver revision and options. Compare output answers, errors and timings. Explore CoZ3 reports and the public workflow map. A report begins an investigation; it is not itself a bug fix or a throughput measurement."}]

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: accumulation
techniques: custom:observatory-layers
composition: panels
animation: progressive-reveal
devices: direct-labels

#### Rank

total: 86.4
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 2, voice 3, memorability 2
fingerprint: 72a8e95987f3
rubric: 1
ranked: 2026-12-13
why: Three clear product layers, but the columns are conventional and mechanism evidence is intentionally public-safe.
fix: Keep the report-is-not-the-fix release and public workflow-map link.

### A useful agent task arrives with a replay kit {#artifacts}

#### Summary

Keep a finding attached to its input, revision and options so a later investigator can reproduce it; a public Z3 reporter demonstrates an explicit discussion output.

#### Keywords

reproduction, artifacts, provenance, discussion, show evidence, public source

#### Captions

- Host: What should cross the boundary from benchmark automation to an agent?
- Builder: Enough context to replay the experiment. A label like slow or broken is not a reproducer.
- Host: Why keep a discussion or report too?
- Builder: It preserves the reasoning for the next investigator. The public source excerpt shows an output contract, not a claim that the report fixed anything.

#### Reading

[{"type":"text","text":"Illustrative hand-off: observe an answer, error or timing; package the input, revision and options; then reproduce before editing. A pinned public Z3 reporter configuration names create-discussion as a safe output. This shows an intended report format, not a successfully fixed defect."}]

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: journey
techniques: custom:replay-chain
composition: nested
animation: progressive-reveal
devices: direct-labels, evidence-drill

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: a4f610948c5b
rubric: 1
ranked: 2026-12-13
why: Pinned configuration and explicit uncertainty support the chain; rectangular flow is straightforward.
fix: Keep the replay-kit metaphor connected to inspectable discussion evidence.

### Bound the loop {#bound-the-loop}

#### Summary

Band header (loop): match the signal to an investigation, require validation and return bounded outputs for review.

#### Keywords

routing, scope, validation, review, bounded autonomy

#### Captions

- Host: Now that the evidence is packaged, what should the agent actually do?
- Builder: That depends on the signal. We will route it, test a hypothesis, and keep the result small enough to review.

#### Rank

total: 82.5
scores: thesis 3, arc 2, focus 3, encoding 2, evidence -, voice 3, memorability 2
fingerprint: 5c4d92bc53ba
rubric: 1
ranked: 2026-12-13
why: A useful interactive chapter map; the subtitle carries its thesis.
fix: Retain short labels and group the conceptual loop from signal to review.

### Unknown is not just another crash {#route}

#### Summary

Errors, unknown answers and slow results demand different investigation contracts; a route should not assume that every signal is a solver bug.

#### Keywords

Quickfix, Deepunknown, DeepScan, router, unknown, performance, interactive, illustrative

#### Captions

- Host: Why not put every unusual result into the same fix queue?
- Builder: Because unknown can be an honest limitation of a logical fragment. A crash needs reproduction; a slow result needs profiling.
- Host: Can I try the alternatives?
- Builder: Select a signal. Only the explanation changes; this presentation never starts a workflow.

#### Reading

[{"type":"text","text":"Illustrative routes. Error: Quickfix investigates a reproducible failure and distinguishes solver defects from harness problems. Unknown: Deepunknown distinguishes feature limitations, bugs and seed-dependent instability. Slow: DeepScan profiles behavior before Deepperf proposes an optimization. The buttons update explanations only; no work is dispatched."}]

#### Visualization

slide-type: diagram
analytical-intent: comparison
narrative-pattern: contrast
techniques: custom:signal-router
composition: juxtaposed
animation: progressive-reveal
devices: direct-labels

#### Rank

total: 95.5
scores: thesis 3, arc 3, focus 3, encoding 3, evidence 2, voice 3, memorability 3
fingerprint: 01966f105d28
rubric: 1
ranked: 2026-12-13
why: Clicking or stepping changes the investigation contract, not just decoration; routes are explicitly illustrative.
fix: Preserve keyboard-equivalent routing and the unknown-is-not-crash reversal.

### One reproducer beats a repository-wide mandate {#quickfix}

#### Summary

A focused repair starts with one reported input and can responsibly end without a patch when reproduction or diagnosis is insufficient.

#### Keywords

Quickfix, reproducer, draft PR, stop condition, diagnosis, illustrative

#### Captions

- Host: What keeps a fixer from wandering through unrelated code?
- Builder: One selected query and a concrete failure to confirm. If that foundation is missing, the useful output is the limitation, not a speculative patch.
- Host: So doing less can be the right result?
- Builder: Yes. Reviewers need a trustworthy diagnosis more than another unexplained diff.

#### Reading

[{"type":"text","text":"Illustrative focused repair: select one reported query; reproduce it with a fresh build and exact input; patch the root cause and test; propose a draft pull request or a diagnosis-only issue. Stop if the input is unavailable or reproduction cannot be confirmed. No claim about observed fix success is made."}]

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: journey
techniques: custom:focused-repair
composition: single
animation: progressive-reveal
devices: direct-labels

#### Rank

total: 89.4
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 2, voice 3, memorability 3
fingerprint: 91497115e3ce
rubric: 1
ranked: 2026-12-13
why: The no-fix stop condition gives a useful reversal; the flow is conceptual, not a measured episode.
fix: Keep not-enough-evidence as a legitimate outcome instead of inventing a success case.

### A hotspot is a place to investigate, not a speedup {#performance}

#### Summary

DeepScan and Deepperf illustrate a hypothesis-validation loop: compilation, behavioral comparison, re-profiling and timing are distinct evidence gates.

#### Keywords

DeepScan, Deepperf, profiling, correctness, wall time, gates, illustrative

#### Captions

- Host: If a function dominates a profile, why not optimize it immediately?
- Builder: It is a useful lead, but we still need to explain avoidable work. Then the candidate must compile and preserve behavior.
- Host: And a better profile is the finish line?
- Builder: Not alone. Check end-to-end timing too, and report a rejected attempt honestly.

#### Reading

[{"type":"text","text":"Illustrative optimization funnel: profile expensive behavior, hypothesize avoidable work, then make a focused change. Candidate evidence gates are compilation, differential behavioral agreement, re-profiling and wall-time measurements. A hotspot is not proof of a speedup, and no performance improvement is measured here."}]

#### Visualization

slide-type: diagram
analytical-intent: hierarchy
narrative-pattern: accumulation
techniques: custom:optimization-funnel
composition: juxtaposed
animation: progressive-reveal
devices: direct-labels

#### Rank

total: 86.4
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 2, voice 3, memorability 2
fingerprint: 1ab59ec41137
rubric: 1
ranked: 2026-12-13
why: The dual funnel separates hypothesis from validation, using intentionally conventional lists.
fix: Retain the final no-passing-gate rule and do not imply a measured speedup.

### A changed answer is a question, not a verdict {#snapshot}

#### Summary

Snapshot divergences require replay and diagnosis; genuine source regressions and demonstrated flaky timeout expectations need different reviewed changes.

#### Keywords

snapshot, oracle, regression, flaky timeout, baseline, illustrative

#### Captions

- Host: If the new run disagrees with the stored answer, which one do we trust?
- Builder: First replay the experiment. A source regression needs a fix, but a seed-sensitive timeout can make the expectation itself unreliable.
- Host: Does that make deleting a baseline an easy escape?
- Builder: No. That alternative needs evidence and review too; it is not permission to hide a failure.

#### Reading

[{"type":"text","text":"Illustrative snapshot diagnosis: compare expected output with current output and replay any divergence under controlled revision and options. A genuine solver regression needs a source fix. A demonstrated flaky timeout may require review of the stored oracle instead. Changing an expectation also requires evidence and human review."}]

#### Visualization

slide-type: diagram
analytical-intent: comparison
narrative-pattern: contrast
techniques: custom:oracle-fork
composition: nested
animation: progressive-reveal
devices: direct-labels

#### Rank

total: 95.5
scores: thesis 3, arc 3, focus 3, encoding 3, evidence 2, voice 3, memorability 3
fingerprint: e2cb606f676f
rubric: 1
ranked: 2026-12-13
why: The replay-first fork makes the oracle reversal concrete without a fabricated execution.
fix: Keep both reviewed branches and the warning against erasing red checks.

### When the answer is opaque, improve the explanation {#formal}

#### Summary

Trace analysis, specification-guided testing and downstream F* integration offer complementary evidence, none of which should be confused with a universal correctness proof.

#### Keywords

DeepStab, trace mapper, DeepStar, specification, Fstar, F*, proof, show evidence, illustrative

#### Captions

- Host: What if the failure is too subtle for a simple replay?
- Builder: Trace paths can explain a divergence, inferred expectations can generate tests, and a real downstream client can expose integration problems.
- Host: Which one proves the solver is correct?
- Builder: None on its own. Each answers a narrower question. The public F* configuration shows how failing queries can be retained for investigation.

#### Reading

[{"type":"text","text":"Illustrative evidence lenses: DeepStab and trace mapping investigate divergent paths; DeepStar explores source-backed specifications and generated tests; F* integration exercises the solver through a downstream verification tool. A pinned public F* workflow exposes failing-query logging and a test-suite input. Generated tests are not formal proofs. Historical bench NFV experiments are retired and are not presented as active."}]

#### Visualization

slide-type: diagram
analytical-intent: comparison
narrative-pattern: accumulation
techniques: custom:evidence-lenses
composition: panels
animation: progressive-reveal
devices: direct-labels, evidence-drill

#### Rank

total: 86.4
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: f8c7a819887c
rubric: 1
ranked: 2026-12-13
why: Three evidence lenses are somewhat denser than neighboring slides, but the proof limitation and pinned F-star source stay explicit.
fix: Preserve the generated-test-is-not-proof release and public-configuration caveat.

### The agent proposes. Evidence constrains. People decide {#boundaries}

#### Summary

An illustrative agentic workflow separates trigger and scope gates, investigation, mediated outputs and review; finishing a run is not the same as landing a correct change.

#### Keywords

safe outputs, permissions, PR, human review, authority, show evidence, illustrative

#### Captions

- Host: Where does autonomy stop?
- Builder: At explicit boundaries: what activates the run, what task it may investigate, and what outputs it may request.
- Host: Does opening a pull request finish the job?
- Builder: It makes the proposal inspectable. Adoption and correctness are separate questions, and the review decision still matters.

#### Reading

[{"type":"text","text":"Illustrative authority boundary: a trigger passes selection, deduplication and scope gates; an agent investigates; a mediated output creates a proposal; review accepts, revises or declines it. A public code-simplifier workflow names a pull-request safe output and requested reviewer. This is configuration evidence, not proof that review happened, the proposal landed, or all workflows are secure."}]

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: journey
techniques: custom:authority-boundary
composition: nested
animation: progressive-reveal
devices: direct-labels, evidence-drill

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 8af1ffa4fedf
rubric: 1
ranked: 2026-12-13
why: Clear separation of intended authority and observed outcomes; standard flow layout.
fix: Retain the configuration-versus-adoption distinction beside the source trigger.

### Agents add a layer. Deterministic CI still matters {#inventory}

#### Summary

A reproducible public Z3 workflow-file census puts agentic configuration beside conventional automation without making claims about runtime activity, adoption or effectiveness.

#### Keywords

measured, inventory, Z3Prover/z3, workflow files, snapshot, public data, census

#### Captions

- Host: Is this all agentic now?
- Builder: The public source tree offers a narrower answer: a file census distinguishes ordinary workflow YAML from compiled agent workflow YAML.
- Host: Does counting those files tell us which workflows are working?
- Builder: No. Historical files are included, and a configured workflow may not be enabled. This is measured context, not a success rate or an impact study.

#### Reading

[{"type":"text","text":"Measured public Z3Prover/z3 workflow-file census at revision 67ab3505fd1c54cd2bdfae9f8aa3c93e6d5a3a11, collected 2026-12-13 UTC. Direct-child YAML files only, with historical entries included. This is not a private bench inventory or an execution census."},{"type":"table","caption":"Public Z3 workflow files by filename category","columns":["Category","Files"],"rows":[["Ordinary YAML",40],["Compiled agent .lock.yml",18]]},{"type":"text","text":"Bars start at zero and use a common scale. File presence does not imply enabled execution. Activity does not prove adoption or correctness. Sources, query and JSON snapshot are linked from the slide."}]

#### Visualization

slide-type: data
analytical-intent: comparison
narrative-pattern: accumulation
techniques: bar-chart
composition: single
animation: progressive-reveal
devices: direct-labels, evidence-drill

#### Rank

total: 97
scores: thesis 3, arc 3, focus 3, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: eed2a3c84f0e
rubric: 1
ranked: 2026-12-13
why: Zero-based common-scale bars, pinned snapshot, population and limitations are explicit; the caution is more important than the counts.
fix: Keep the file-presence-not-activation release and refresh plan.

### Give the agent a falsifiable task {#next-step}

#### Summary

Start with a reproducible input, an explicit baseline and a stop condition; require evidence that a reviewer can use even when the experiment produces no fix.

#### Keywords

next step, experiment, review, evidence, reproducibility

#### Captions

- Host: What should I borrow for my own repository?
- Builder: Start with one question you can falsify, preserve the experiment, and define the evidence required before a proposal moves forward.
- Host: Not the biggest possible autonomous task?
- Builder: The smallest one that leaves a useful, inspectable result. That is the loop worth scaling.

#### Rank

total: 86
scores: thesis 3, arc 2, focus 3, encoding 2, evidence -, voice 3, memorability 3
fingerprint: e36af2b7e0c7
rubric: 1
ranked: 2026-12-13
why: The opening thesis returns as an actionable task definition; intentionally spare rather than data-driven.
fix: Keep one falsifiable experiment as the final call to action.
