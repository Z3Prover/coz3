# .

* SAT 35
* UNSAT 0
* TIMEOUT 31
* UNKNOWN 0

* ERRORS 0

# Meta data

<pre>
Ramon benchmark for Z3
-
Experiment date and time: 2026-12-22 20:30:18 UTC
Job description: 
Job tag: Z3-threads-1-MaxSMT-QF_LRA-120s-parallel_maxsmt
Runner: rise-runner-2
Z3 repo: ilanashapiro/z3
Z3 commit: 9de42990b8e508d6fbc8aa9dff949423b53f3a65
Z3 branch: parallel_maxsmt
Z3 options: "-T:120 -v:0 -st smt.threads=1 parallel.enable=false parallel.threads.max=1"
Ramon options: ""
Input preset: raw
Z3 inputs: inputs/MaxSMT/QF_LRA
MaxSMT trivial filelist: inputs/filelists/MaxSMT/MaxSMT_QF_LRA_trivial.txt
MaxSMT historically intractable filelist: inputs/filelists/MaxSMT/MaxSMT_QF_LRA_historically_intractable.txt
Z3 commit message: Issue #12166: inc_sat_solver: keep the bits of earlier constants when preprocessing is interrupted (#12168)

Fixes #12166.

## The problem

In incremental `QF_BV`, a `check-sat` that stops at its resource limit
can make a later `check-sat` answer `sat` for an unsatisfiable input:

```smt2
(set-logic QF_BV)
(declare-fun x () (_ BitVec 8))
(assert (= x #x00))
(push 1)
(assert (= x #x01))
(set-option :rlimit 1)
(check-sat)
(set-option :rlimit 0)
(check-sat)   ; master: sat, with this change: unsat
```

We ran into this in hardware model checking, where one solver is kept
alive for many queries, each with a timeout.

## The cause

`inc_sat_solver` keeps two things that belong together: the clauses in
the SAT solver, and the bit-blaster's map from each bit-vector constant
to the bits used in those clauses. When preprocessing was interrupted,
the exception handlers in `internalize_goal` deleted the bit-blaster but
kept the clauses. The next check gave `x` new bits, unrelated to the old
ones.

Keeping the bit-blaster unchanged is not enough. The interrupted run may
have added constants to the map, and the model converter that defines
them is lost with the goal. The next run finds these constants in the
map, adds no definition for them, and the model can be wrong. The reset
was added in 7f8738dd8, the fix for #3542, which was about an invalid
model.

## The change

Interrupted preprocessing now leaves the bit-blaster as it was before
that run:

- `bit_blaster_rewriter` has a new function, `undo_rewrite`. It removes
the constants and bits added since the last `start_rewrite`, and resets
the rewriter, including its cache. `pop` and `undo_rewrite` share the
code that removes entries.
- `inc_sat_solver::internalize_goal` calls `start_rewrite` before
preprocessing, and `undo_rewrite` in the two exception handlers. This is
done here and not in the bit-blaster tactic, because the simplifier that
runs after bit-blasting can be interrupted too.
- `mk_const` adds to `m_keys` before `m_const2bits`, so that
`undo_rewrite` also finds the entry if an allocation fails in between.

The alternative is to delete the clauses together with the bit-blaster.
That would also be correct, but every interrupted check would then lose
the learned clauses, and all assertions would have to be internalized
again. This matters for uses with many short queries on one solver.

## Testing

Tested on macOS arm64 only, on top of 80cb11f67. I have not tested on
Windows or Linux and rely on CI for those.

- New unit test `inc_sat_solver_interrupt`. It stops a check at every
resource limit until the check finishes, then checks again without a
limit. It tests that the second answer is not a wrong `sat`, and that
models satisfy the assertions. It fails on master. It also fails if the
bit-blaster is kept without undoing the interrupted run.
- `test-z3 -a`: 152 passed, 0 failed, in Release and in Debug.
- z3test `regressions/smt2`: pass (Release).
- 10,000 random incremental `QF_BV` scripts in which some checks have a
resource limit, compared with cvc5, with `model_validate=true`
(Release). Master gives 74 wrong `sat` answers, this change gives none.

With this change, 12 of the 10,000 scripts still differ from the
expected result, and the same 12 differ on master:

- 11 report an invalid model. These no longer occur when #12149 (the fix
for #12133) is applied as well.
- In the last one, `(push 1)` fails with `operator (distinct ...) not
supported` after an interrupted check, so the script continues in a
different scope than expected. This seems to be a separate problem.
</pre>


# Statistics
|FILE                                                         |TIME     |MEM        | STATUS   | EXIT | INFO |
|------------|----------:|---------:|-------------:| ----------:|------|
|benchmark_sat/2268380_sat13LL_LRA.smt2                       |   12.487s | 34.38MiB| sat | 0 |  |
|benchmark_sat/2268380_sat13LL_LRA_uw.smt2                    |   13.568s | 32.964MiB| sat | 0 |  |
|benchmark_sat/2268091_sat13LL_LRA.smt2                       |   17.655s | 23.424MiB| sat | 0 |  |
|benchmark_sat/2268654_sat13LL_LRA_uw.smt2                    |   20.191s | 36.34MiB| sat | 0 |  |
|benchmark_sat/2268608_sat13LL_LRA.smt2                       |   20.769s | 38.096MiB| sat | 0 |  |
|benchmark_sat/2268392_sat13LL_LRA_uw.smt2                    |   21.910s | 33.892MiB| sat | 0 |  |
|benchmark_sat/2268091_sat13LL_LRA_uw.smt2                    |   22.437s | 23.456MiB| sat | 0 |  |
|benchmark_sat/2268608_sat13LL_LRA_uw.smt2                    |   23.296s | 37.36MiB| sat | 0 |  |
|benchmark_sat/2268392_sat13LL_LRA.smt2                       |   25.657s | 35.796MiB| sat | 0 |  |
|benchmark_sat/2268658_sat13LL_LRA_uw.smt2                    |   27.462s | 42.748MiB| sat | 0 |  |
|benchmark_sat/2268658_sat13LL_LRA.smt2                       |   27.729s | 43.148MiB| sat | 0 |  |
|benchmark_sat/2268654_sat13LL_LRA.smt2                       |   31.838s | 37.284MiB| sat | 0 |  |
|benchmark_sat/2268408_sat13LL_LRA.smt2                       |   41.162s | 37.244MiB| sat | 0 |  |
|benchmark_sat/2268400_sat13LL_LRA.smt2                       |   41.622s | 36.692MiB| sat | 0 |  |
|benchmark_sat/2268400_sat13LL_LRA_uw.smt2                    |   41.666s | 37.044MiB| sat | 0 |  |
|benchmark_sat/2268420_sat13LL_LRA.smt2                       |   43.481s | 39.284MiB| sat | 0 |  |
|benchmark_sat/2268432_sat13LL_LRA_uw.smt2                    |   49.071s | 44.884MiB| sat | 0 |  |
|benchmark_sat/2268408_sat13LL_LRA_uw.smt2                    |   51.244s | 40.828MiB| sat | 0 |  |
|benchmark_sat/2268228_sat13LL_LRA_uw.smt2                    |   53.925s | 29.904MiB| sat | 0 |  |
|benchmark_sat/2268666_sat13LL_LRA.smt2                       |   54.328s | 52.208MiB| sat | 0 |  |
|benchmark_sat/2268436_sat13LL_LRA_uw.smt2                    |   57.312s | 46.556MiB| sat | 0 |  |
|benchmark_sat/2268666_sat13LL_LRA_uw.smt2                    |   58.609s | 55.528MiB| sat | 0 |  |
|benchmark_sat/2268424_sat13LL_LRA_uw.smt2                    |   58.929s | 42.384MiB| sat | 0 |  |
|benchmark_sat/2268440_sat13LL_LRA_uw.smt2                    |   60.239s | 47.988MiB| sat | 0 |  |
|benchmark_sat/2268432_sat13LL_LRA.smt2                       |   60.460s | 44.84MiB| sat | 0 |  |
|benchmark_sat/2268436_sat13LL_LRA.smt2                       |   63.104s | 46.072MiB| sat | 0 |  |
|benchmark_sat/2268428_sat13LL_LRA_uw.smt2                    |   72.454s | 43.652MiB| sat | 0 |  |
|benchmark_sat/2268420_sat13LL_LRA_uw.smt2                    |   72.554s | 42.452MiB| sat | 0 |  |
|benchmark_sat/2268440_sat13LL_LRA.smt2                       |   96.275s | 51.288MiB| sat | 0 |  |
|benchmark_sat/2268424_sat13LL_LRA.smt2                       |  101.080s | 44.756MiB| sat | 0 |  |
|benchmark_sat/2268428_sat13LL_LRA.smt2                       |  102.536s | 44.892MiB| sat | 0 |  |
|benchmark_sat/2268674_sat13LL_LRA_uw.smt2                    |  106.195s | 70.728MiB| sat | 0 |  |
|benchmark_sat/2268674_sat13LL_LRA.smt2                       |  109.284s | 71.392MiB| sat | 0 |  |
|benchmark_sat/2268468_sat13LL_LRA.smt2                       |  116.411s | 57.464MiB| sat | 0 |  |
|benchmark_sat/2268073_sat13LL_LRA_uw.smt2                    |  116.733s | 51.512MiB| sat | 0 |  |
|benchmark_sat/2268107_sat13LL_LRA_uw.smt2                    |  120.014s | 27.916MiB| timeout | 0 |  |
|benchmark_sat/2268456_sat13LL_LRA.smt2                       |  120.016s | 55.62MiB| timeout | 0 |  |
|benchmark_sat/2268236_sat13LL_LRA.smt2                       |  120.016s | 46.0MiB| timeout | 0 |  |
|benchmark_sat/2268460_sat13LL_LRA_uw.smt2                    |  120.016s | 56.6MiB| timeout | 0 |  |
|benchmark_sat/2268468_sat13LL_LRA_uw.smt2                    |  120.017s | 58.724MiB| timeout | 0 |  |
|benchmark_sat/2268690_sat13LL_LRA_uw.smt2                    |  120.020s | 92.98MiB| timeout | 0 |  |
|benchmark_sat/2268578_sat13LL_LRA.smt2                       |  120.022s | 110.0MiB| timeout | 0 |  |
|benchmark_sat/2268456_sat13LL_LRA_uw.smt2                    |  120.031s | 53.72MiB| timeout | 0 |  |
|benchmark_sat/2268464_sat13LL_LRA_uw.smt2                    |  120.032s | 55.708MiB| timeout | 0 |  |
|benchmark_sat/2268686_sat13LL_LRA.smt2                       |  120.044s | 75.98MiB| timeout | 0 |  |
|benchmark_sat/2268690_sat13LL_LRA.smt2                       |  120.045s | 83.304MiB| timeout | 0 |  |
|benchmark_sat/2268682_sat13LL_LRA.smt2                       |  120.047s | 83.72MiB| timeout | 0 |  |
|benchmark_sat/2268688_sat13LL_LRA.smt2                       |  120.048s | 93.548MiB| timeout | 0 |  |
|benchmark_sat/2268107_sat13LL_LRA.smt2                       |  120.048s | 28.576MiB| timeout | 0 |  |
|benchmark_sat/2268075_sat13LL_LRA.smt2                       |  120.049s | 29.308MiB| timeout | 0 |  |
|benchmark_sat/2268228_sat13LL_LRA.smt2                       |  120.049s | 33.796MiB| timeout | 0 |  |
|benchmark_sat/2268682_sat13LL_LRA_uw.smt2                    |  120.051s | 68.068MiB| timeout | 0 |  |
|benchmark_sat/2268075_sat13LL_LRA_uw.smt2                    |  120.051s | 29.216MiB| timeout | 0 |  |
|benchmark_sat/2268236_sat13LL_LRA_uw.smt2                    |  120.051s | 48.396MiB| timeout | 0 |  |
|benchmark_sat/2268460_sat13LL_LRA.smt2                       |  120.052s | 54.732MiB| timeout | 0 |  |
|benchmark_sat/2268073_sat13LL_LRA.smt2                       |  120.052s | 56.1MiB| timeout | 0 |  |
|benchmark_sat/2268464_sat13LL_LRA.smt2                       |  120.052s | 57.496MiB| timeout | 0 |  |
|benchmark_sat/2268688_sat13LL_LRA_uw.smt2                    |  120.052s | 96.636MiB| timeout | 0 |  |
|benchmark_sat/2268572_sat13LL_LRA.smt2                       |  120.053s | 76.236MiB| timeout | 0 |  |
|benchmark_sat/2268566_sat13LL_LRA.smt2                       |  120.054s | 71.244MiB| timeout | 0 |  |
|benchmark_sat/2268680_sat13LL_LRA_uw.smt2                    |  120.054s | 80.824MiB| timeout | 0 |  |
|benchmark_sat/2268566_sat13LL_LRA_uw.smt2                    |  120.055s | 67.484MiB| timeout | 0 |  |
|benchmark_sat/2268680_sat13LL_LRA.smt2                       |  120.057s | 73.296MiB| timeout | 0 |  |
|benchmark_sat/2268686_sat13LL_LRA_uw.smt2                    |  120.057s | 76.436MiB| timeout | 0 |  |
|benchmark_sat/2268572_sat13LL_LRA_uw.smt2                    |  120.058s | 95.5MiB| timeout | 0 |  |
|benchmark_sat/2268578_sat13LL_LRA_uw.smt2                    |  120.058s | 90.684MiB| timeout | 0 |  |
