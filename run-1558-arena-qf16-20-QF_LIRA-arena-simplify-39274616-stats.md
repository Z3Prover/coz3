# .

* SAT 0
* UNSAT 2
* TIMEOUT 0
* UNKNOWN 0

* ERRORS 5 (signal-15:5)

# Meta data

<pre>
Ramon benchmark for Z3
-
Experiment date and time: 2026-12-17 05:13:12 UTC
Job description: Paired simplify/arena-simplify comparison; QF_LIRA; pinned Z3; 5s; benchmarks-qf.txt categories 16-20
Job tag: arena-qf16-20-QF_LIRA-arena-simplify-39274616
Runner: rise-runner-2
Z3 repo: Z3Prover/z3
Z3 commit: 392746168c5f11dde560c758f010554c40188f3c
Z3 branch: arena
Z3 options: "-T:5 -st model_validate=true tactic.arena_simplify=true"
Ramon options: "--limit-time 5"
Input preset: raw
Z3 inputs: https://zenodo.org/records/16740866/files/QF_LIRA.tar.zst?download=1
Z3 commit message: Add a tactic-level arena simplifier switch for paired benchmarks

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>

Copilot-Session: 2a7d5596-871b-4e21-a198-74f60026199c
</pre>


# Statistics
|FILE                                                         |TIME     |MEM        | STATUS   | EXIT | INFO |
|------------|----------:|---------:|-------------:| ----------:|------|
|non-incremental/QF_LIRA/LCTES/cruise-control.smt2            |    0.180s | 21.972MiB| unsat | 0 |  |
|non-incremental/QF_LIRA/LCTES/cruise-control.nosummaries.smt2 |    0.188s | 22.736MiB| unsat | 0 |  |
|non-incremental/QF_LIRA/LCTES/fly-by-wire.locals.smt2        |    5.010s | 72.732MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969988899-1-run-all-9DaQRj |
|non-incremental/QF_LIRA/LCTES/tdf.locals.smt2                |    5.020s | 242.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969988899-1-run-all-9DaQRj |
|non-incremental/QF_LIRA/LCTES/tdf.locals.nosummaries.smt2    |    5.023s | 243.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969988899-1-run-all-9DaQRj |
|non-incremental/QF_LIRA/LCTES/smtopt.smt2                    |    5.025s | 243.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969988899-1-run-all-9DaQRj |
|non-incremental/QF_LIRA/LCTES/fly-by-wire.locals.nosummaries.smt2 |    5.027s | 243.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969988899-1-run-all-9DaQRj |
