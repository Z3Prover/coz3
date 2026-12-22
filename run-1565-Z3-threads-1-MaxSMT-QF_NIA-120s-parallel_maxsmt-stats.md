# .

* SAT 179
* UNSAT 7
* TIMEOUT 16
* UNKNOWN 0

* ERRORS 0

# Meta data

<pre>
Ramon benchmark for Z3
-
Experiment date and time: 2026-12-22 20:33:59 UTC
Job description: 
Job tag: Z3-threads-1-MaxSMT-QF_NIA-120s-parallel_maxsmt
Runner: rise-runner-2
Z3 repo: ilanashapiro/z3
Z3 commit: 9de42990b8e508d6fbc8aa9dff949423b53f3a65
Z3 branch: parallel_maxsmt
Z3 options: "-T:120 -v:0 -st smt.threads=1 parallel.enable=false parallel.threads.max=1"
Ramon options: ""
Input preset: raw
Z3 inputs: inputs/MaxSMT/QF_NIA
MaxSMT trivial filelist: inputs/filelists/MaxSMT/MaxSMT_QF_NIA_trivial.txt
MaxSMT historically intractable filelist: inputs/filelists/MaxSMT/MaxSMT_QF_NIA_historically_intractable.txt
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
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7858_safety_0.smt2 |    9.994s | 50.504MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p25611_safety_0.smt2              |   10.016s | 28.44MiB| sat | 0 |  |
|CInteger/SMT2/Ton_Chanh_15__Singapore_v1_false-termination.c__p27362_terminationG_0.smt2 |   10.211s | 34.768MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8307_safety_0.smt2 |   10.296s | 48.748MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juHashMapCreate.jar-obl-10__p4707_terminationG_0.smt2 |   10.400s | 42.516MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p25570_safety_0.smt2              |   10.502s | 28.368MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p9181_safety_0.smt2 |   10.547s | 42.836MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__Lcm.c__p23941_terminationG_0.smt2 |   10.590s | 34.552MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__PlusSwap.c__p25387_terminationG_0.smt2 |   10.632s | 28.496MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__SortCount.jar-obl-10__terminationQ_7_0.smt2 |   10.649s | 43.088MiB| unsat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p25623_safety_0.smt2              |   10.739s | 28.392MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p20918_safety_0.smt2               |   10.836s | 56.832MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p9164_safety_0.smt2 |   10.905s | 46.072MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p30927_safety_0.smt2              |   10.949s | 56.44MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31537_safety_0.smt2              |   10.983s | 29.956MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31149_safety_0.smt2              |   11.204s | 37.84MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8921_safety_0.smt2 |   11.229s | 45.696MiB| sat | 0 |  |
|ITS/SMT2/From_T2__java_Recursions.c.t2__p2536_terminationG_0.smt2 |   11.285s | 34.052MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31391_safety_0.smt2              |   11.333s | 31.22MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7804_safety_0.smt2 |   11.344s | 49.112MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8629_safety_0.smt2 |   11.421s | 50.884MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p21327_safety_0.smt2               |   11.442s | 56.852MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31387_safety_0.smt2              |   11.472s | 39.672MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p20018_safety_0.smt2               |   11.525s | 762.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p19814_safety_0.smt2               |   11.540s | 56.912MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juHashMapCreateIsEmpty.jar-obl-10__p2294_safety_0.smt2 |   11.617s | 30.336MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2__p22044_safety_0.smt2      |   11.663s | 41.556MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ndes.t2__p5373_terminationG_0.smt2         |   11.703s | 47.644MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p19973_safety_0.smt2               |   11.744s | 28.632MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex1.t2__p22352_terminationG_0.smt2         |   11.797s | 49.52MiB| unsat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8726_safety_0.smt2 |   11.906s | 46.992MiB| sat | 0 |  |
|ITS/SMT2/From_T2__weakness.t2__p25637_terminationG_0.smt2    |   12.097s | 29.184MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31333_safety_0.smt2              |   12.121s | 29.688MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p28403_safety_0.smt2              |   12.143s | 42.672MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__aaron3_true-termination.c__p20349_terminationG_0.smt2 |   12.173s | 35.092MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__RandomHard.jar-obl-10__p11840_safety_0.smt2 |   12.343s | 55.42MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__GCD.c__p23157_terminationG_0.smt2 |   12.390s | 39.796MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2_fixed__p21823_safety_0.smt2 |   12.414s | 54.548MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p28705_safety_0.smt2              |   12.442s | 29.872MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__TypeSwitch.jar-obl-8__p13089_edge_closing_0.smt2 |   12.462s | 33.708MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__TypeSwitch.jar-obl-8__p13086_edge_closing_0.smt2 |   12.508s | 33.864MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7831_safety_0.smt2 |   12.510s | 51.076MiB| sat | 0 |  |
|ITS/SMT2/From_T2__Prim_5.t2__p8097_terminationG_0.smt2       |   12.514s | 35.592MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__ChenFlurMukhopadhyay-SAS2012-Ex4.01_true-termination.c__p22113_terminationG_0.smt2 |   12.554s | 39.348MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3.t2__p22336_safety_0.smt2          |   12.647s | 43.036MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p20785_safety_0.smt2               |   12.754s | 27.864MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8248_safety_0.smt2 |   12.777s | 50.82MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p9147_safety_0.smt2 |   12.922s | 50.008MiB| sat | 0 |  |
|ITS/SMT2/From_T2__matmult.t2__p2671_terminationG_0.smt2      |   12.932s | 40.516MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8737_safety_0.smt2 |   12.933s | 51.096MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p9225_safety_0.smt2 |   12.933s | 46.944MiB| sat | 0 |  |
|ITS/SMT2/From_T2__tqli.t2__terminationQ_0_0.smt2             |   13.052s | 39.772MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31939_safety_0.smt2              |   13.065s | 34.052MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7731_safety_0.smt2 |   13.078s | 52.08MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p26746_safety_0.smt2              |   13.082s | 42.076MiB| sat | 0 |  |
|ITS/SMT2/From_T2__java_Recursions.c.t2__p2530_terminationG_0.smt2 |   13.087s | 35.632MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31735_safety_0.smt2              |   13.148s | 80.452MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8641_safety_0.smt2 |   13.165s | 43.62MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p9015_safety_0.smt2 |   13.262s | 47.244MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8328_safety_0.smt2 |   13.300s | 53.132MiB| sat | 0 |  |
|ITS/SMT2/From_T2__Prim_4.t2__p7924_terminationG_0.smt2       |   13.309s | 35.556MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3.t2__p22395_safety_0.smt2          |   13.355s | 60.652MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8288_safety_0.smt2 |   13.389s | 45.816MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p9074_safety_0.smt2 |   13.646s | 49.276MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2__p22016_safety_0.smt2      |   13.743s | 40.012MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p30449_safety_0.smt2              |   13.784s | 35.272MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__CookSeeZuleger-TACAS2013-Fig8b_true-termination.c__p22419_terminationG_0.smt2 |   13.832s | 52.824MiB| sat | 0 |  |
|ITS/SMT2/From_T2__tqli.c.i.tqli.pl.t2.fixed.t2__terminationQ_0_0.smt2 |   13.854s | 43.12MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p19863_safety_0.smt2               |   13.978s | 29.26MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p9075_safety_0.smt2 |   14.041s | 51.22MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__Gothenburg_true-termination.c__p23243_terminationG_0.smt2 |   14.147s | 42.584MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__LessLeaves.jar-obl-10__p9978_terminationG_0.smt2 |   14.347s | 34.872MiB| sat | 0 |  |
|ITS/SMT2/From_T2__tqli.t2__p25215_terminationG_0.smt2        |   14.611s | 44.8MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p28690_safety_0.smt2              |   14.746s | 63.448MiB| sat | 0 |  |
|ITS/SMT2/From_T2__tqli.c.i.tqli.pl.t2.fixed.t2__p25004_terminationG_0.smt2 |   14.993s | 45.516MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p28666_safety_0.smt2              |   15.030s | 63.756MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAll.jar-obl-11__terminationQ_2_0.smt2 |   15.099s | 41.684MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7960_safety_0.smt2 |   15.299s | 56.736MiB| sat | 0 |  |
|ITS/SMT2/From_T2__broydn.t2__term_unfeasibility_11_0.smt2    |   15.482s | 28.92MiB| unsat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8728_safety_0.smt2 |   15.731s | 47.604MiB| sat | 0 |  |
|ITS/SMT2/From_T2__n-4.t2__p4541_safety_0.smt2                |   15.731s | 111.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__florian_sas2.t2__terminationQ_6_0.smt2     |   15.776s | 32.236MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31809_safety_0.smt2              |   15.921s | 119.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p30489_safety_0.smt2              |   16.027s | 31.564MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8345_safety_0.smt2 |   16.033s | 53.124MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3.t2__p22389_safety_0.smt2          |   16.336s | 40.264MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-n5-filtered.t2__p23248_terminationG_0.smt2 |   16.383s | 99.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-filtered.t2__p21714_safety_0.smt2 |   16.450s | 34.716MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p28130_safety_0.smt2              |   16.644s | 68.9MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p25350_safety_0.smt2              |   16.709s | 45.868MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8768_safety_0.smt2 |   16.765s | 53.508MiB| sat | 0 |  |
|ITS/SMT2/From_T2__n-5.t2_fixed__p4626_edge_closing_0.smt2    |   16.793s | 38.168MiB| sat | 0 |  |
|ITS/SMT2/From_T2__fun1b.t2__terminationQ_0_0.smt2            |   17.351s | 79.1MiB| unsat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p30168_safety_0.smt2              |   17.517s | 68.904MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8820_safety_0.smt2 |   17.647s | 49.96MiB| sat | 0 |  |
|ITS/SMT2/From_T2__florian_sas2.t2__p32392_terminationG_0.smt2 |   17.819s | 33.752MiB| sat | 0 |  |
|ITS/SMT2/From_T2__zlib-crc32-BYFOUR.c.t2__p26420_terminationG_0.smt2 |   18.003s | 37.716MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAll.jar-obl-11__terminationQ_5_0.smt2 |   18.023s | 61.464MiB| sat | 0 |  |
|ITS/SMT2/From_T2__polling.t2__p7346_terminationG_0.smt2      |   18.127s | 52.76MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2__p22065_safety_0.smt2      |   18.220s | 68.052MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__RandomHard.jar-obl-10__p11837_safety_0.smt2 |   18.228s | 34.04MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7750_safety_0.smt2 |   19.282s | 50.568MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2_fixed__p21851_safety_0.smt2 |   19.490s | 56.844MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p19816_safety_0.smt2               |   19.661s | 57.516MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8210_safety_0.smt2 |   19.851s | 51.928MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p30475_safety_0.smt2              |   19.931s | 35.788MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p20690_safety_0.smt2               |   20.037s | 30.392MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-5-filtered.t2__p22827_terminationG_0.smt2 |   20.100s | 40.232MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-filtered.t2__p21712_safety_0.smt2 |   20.274s | 31.304MiB| sat | 0 |  |
|ITS/SMT2/From_T2__fun6.t2_fixed__p1071_edge_closing_0.smt2   |   20.507s | 42.656MiB| sat | 0 |  |
|ITS/SMT2/From_T2__n-40.t2__p4263_terminationG_0.smt2         |   20.578s | 39.624MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p30450_safety_0.smt2              |   20.712s | 77.736MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p20046_safety_0.smt2               |   20.834s | 31.772MiB| sat | 0 |  |
|ITS/SMT2/From_T2__tqli.c.i.tqli.pl.t2.fixed.t2__p25028_terminationG_0.smt2 |   20.982s | 56.604MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3.t2__p22337_safety_0.smt2          |   21.094s | 41.06MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p28730_safety_0.smt2              |   21.963s | 51.596MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p25727_safety_0.smt2              |   21.968s | 130.0MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__AProVE12-cyclic-Visit.jar-obl-9__p27691_edge_closing_0.smt2 |   22.418s | 43.028MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p19953_safety_0.smt2               |   22.575s | 59.832MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__AProVE12-cyclic-Visit.jar-obl-9__p27687_edge_closing_0.smt2 |   22.856s | 43.056MiB| sat | 0 |  |
|ITS/SMT2/From_T2__compress.t2__p17891_edge_closing_0.smt2    |   23.261s | 33.264MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8386_safety_0.smt2 |   23.347s | 73.148MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__Samefringe.jar-obl-10__p11956_terminationG_0.smt2 |   23.592s | 78.616MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__BinTreeChanger.jar-obl-10__p27723_terminationG_0.smt2 |   23.700s | 78.596MiB| sat | 0 |  |
|ITS/SMT2/From_T2__java_Recursions.c.t2__p2525_terminationG_0.smt2 |   23.779s | 43.476MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3.t2__p22350_safety_0.smt2          |   25.077s | 58.768MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3.t2_fixed__p22154_safety_0.smt2    |   25.475s | 133.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__wrong_loop.t2__p25723_terminationG_0.smt2  |   26.033s | 50.72MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-filtered.t2__p21693_safety_0.smt2 |   26.311s | 34.884MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8108_safety_0.smt2 |   26.690s | 55.208MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__Lcm.c__p23910_terminationG_0.smt2 |   26.713s | 38.26MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2__p22058_safety_0.smt2      |   26.911s | 56.168MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7672_safety_0.smt2 |   26.995s | 58.86MiB| sat | 0 |  |
|ITS/SMT2/From_T2__nakata.t2__terminationQ_0_0.smt2           |   27.427s | 44.22MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2__p22080_safety_0.smt2      |   27.552s | 54.708MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p29523_safety_0.smt2              |   27.601s | 34.988MiB| sat | 0 |  |
|CInteger/SMT2/Ton_Chanh_15__Hanoi_3vars_false-termination.c__p26962_terminationG_0.smt2 |   27.994s | 49.568MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juHashMapCreate.jar-obl-10__p5340_terminationG_0.smt2 |   28.024s | 46.864MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p29508_safety_0.smt2              |   28.107s | 34.928MiB| sat | 0 |  |
|ITS/SMT2/From_T2__zlib-adler32.c.t2_fixed__p25880_safety_0.smt2 |   28.670s | 27.352MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p21399_safety_0.smt2               |   28.826s | 58.552MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p21391_safety_0.smt2               |   28.965s | 58.684MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p29576_safety_0.smt2              |   29.062s | 34.992MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p20222_safety_0.smt2               |   29.286s | 40.788MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7865_safety_0.smt2 |   29.490s | 85.308MiB| sat | 0 |  |
|ITS/SMT2/From_T2__zlib-crc32.c.t2__p26591_terminationG_0.smt2 |   29.539s | 66.892MiB| sat | 0 |  |
|ITS/SMT2/From_T2__fun1.t2__terminationQ_0_0.smt2             |   29.937s | 92.128MiB| unsat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p21369_safety_0.smt2               |   30.569s | 58.76MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ruslan-benchmarks_misc_n-38.t2__p9194_terminationG_0.smt2 |   31.132s | 55.672MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8687_safety_0.smt2 |   31.743s | 57.952MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p8344_safety_0.smt2 |   32.392s | 55.164MiB| sat | 0 |  |
|ITS/SMT2/From_T2__polling.bug.t2__p7324_terminationG_0.smt2  |   32.882s | 64.508MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__Flatten.jar-obl-10__p29369_safety_0.smt2 |   33.679s | 90.168MiB| sat | 0 |  |
|ITS/SMT2/From_T2__tqli.t2__p25271_edge_closing_0.smt2        |   34.164s | 46.228MiB| sat | 0 |  |
|ITS/SMT2/From_T2__small04.t2__p23550_terminationG_0.smt2     |   34.470s | 78.46MiB| unsat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7868_safety_0.smt2 |   34.609s | 76.336MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__GCD2.c__p23111_terminationG_0.smt2 |   35.533s | 42.948MiB| sat | 0 |  |
|CInteger/SMT2/Ton_Chanh_15__Hanoi_3vars_false-termination.c__p27031_terminationG_0.smt2 |   37.685s | 50.92MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2__p22093_safety_0.smt2      |   37.947s | 54.624MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31285_safety_0.smt2              |   38.174s | 101.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2_fixed__p21815_safety_0.smt2 |   38.229s | 48.916MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__NestedLoop.jar-obl-10__p11152_terminationG_0.smt2 |   38.900s | 73.776MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p29569_safety_0.smt2              |   40.188s | 43.0MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__DivWithoutMinus.c__p22481_terminationG_0.smt2 |   40.251s | 99.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__consts3nt.t2__p18201_edge_closing_0.smt2   |   40.504s | 44.96MiB| sat | 0 |  |
|ITS/SMT2/From_T2__zlib-crc32-BYFOUR.c.t2__p26520_safety_0.smt2 |   41.257s | 49.184MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p29417_safety_0.smt2              |   42.149s | 101.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3.t2__p22357_safety_0.smt2          |   42.405s | 55.164MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31787_safety_0.smt2              |   43.715s | 78.732MiB| sat | 0 |  |
|ITS/SMT2/From_T2__eric2.t2__p22034_edge_closing_0.smt2       |   44.304s | 60.944MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p25594_safety_0.smt2              |   44.715s | 111.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p19685_safety_0.smt2               |   46.436s | 65.876MiB| sat | 0 |  |
|ITS/SMT2/From_T2__eric2.t2__p22031_edge_closing_0.smt2       |   47.167s | 61.12MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3.t2__p22361_safety_0.smt2          |   47.923s | 124.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p19673_safety_0.smt2               |   48.046s | 65.896MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__FlattenTreeListRec.jar-obl-10__p29566_safety_0.smt2 |   49.958s | 61.244MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p31491_safety_0.smt2              |   52.191s | 150.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__slayer-3-filtered.t2__p21721_safety_0.smt2 |   59.045s | 37.976MiB| sat | 0 |  |
|ITS/SMT2/From_T2__n-4.t2__p4542_safety_0.smt2                |   65.263s | 53.944MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__FlattenTreeListRec.jar-obl-10__p29572_safety_0.smt2 |   73.246s | 43.108MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p30518_safety_0.smt2              |   80.664s | 182.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__small15.t2__p23751_terminationG_0.smt2     |   83.462s | 72.064MiB| unsat | 0 |  |
|CInteger/SMT2/Ton_Chanh_15__Mysore_false-termination.c__p27288_edge_closing_0.smt2 |   84.393s | 58.3MiB| sat | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p30605_safety_0.smt2              |   91.512s | 199.0MiB| sat | 0 |  |
|CInteger/SMT2/Stroeder_15__AliasDarteFeautrierGonnord-SAS2010-loops_true-termination.c__p20440_terminationG_0.smt2 |   99.722s | 104.0MiB| sat | 0 |  |
|ITS/SMT2/From_T2__agafp.t2__p15582_terminationG_0.smt2       |  109.736s | 96.192MiB| sat | 0 |  |
|ITS/SMT2/From_AProVE_2014__juHashMapCreatePut.jar-obl-10__p6445_safety_0.smt2 |  120.016s | 34.8MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__n-18a.t2__p3693_edge_closing_0.smt2        |  120.021s | 94.224MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__n-18a.t2__p3689_edge_closing_0.smt2        |  120.023s | 94.22MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__zlib-crc32-BYFOUR.c.t2__p26558_edge_closing_0.smt2 |  120.024s | 86.988MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2_fixed__p21812_safety_0.smt2 |  120.033s | 122.0MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__edn.t2__p20628_safety_0.smt2               |  120.033s | 33.164MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__slayer-3-filtered.t2__p21760_safety_0.smt2 |  120.047s | 173.0MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__n-6a.t2__p4752_edge_closing_0.smt2         |  120.051s | 69.816MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__s1.t2_fixed__p16926_safety_0.smt2          |  120.052s | 66.48MiB| timeout | 0 |  |
|ITS/SMT2/From_AProVE_2014__SortCount.jar-obl-10__p12085_terminationG_0.smt2 |  120.053s | 98.344MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__small15.t2__p23746_terminationG_0.smt2     |  120.053s | 60.556MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__zlib-crc32-BYFOUR.c.t2__p26555_edge_closing_0.smt2 |  120.054s | 85.736MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__ex36.t2__p30729_safety_0.smt2              |  120.055s | 96.16MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__slayer-3-new.t2__p22027_safety_0.smt2      |  120.057s | 94.368MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__wrong_loop.t2__p25728_terminationG_0.smt2  |  120.068s | 234.0MiB| timeout | 0 |  |
|ITS/SMT2/From_T2__Prim_4.t2__p7926_terminationG_0.smt2       |  120.070s | 178.0MiB| timeout | 0 |  |
