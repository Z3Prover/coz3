# .

* SAT 786
* UNSAT 525
* TIMEOUT 1
* UNKNOWN 0

* ERRORS 1216 (signal-15:1216)

# Meta data

<pre>
Ramon benchmark for Z3
-
Experiment date and time: 2026-12-17 04:47:47 UTC
Job description: Paired simplify/arena-simplify comparison; QF_IDL; pinned Z3; 5s; benchmarks-qf.txt categories 16-20
Job tag: arena-qf16-20-QF_IDL-arena-simplify-39274616
Runner: rise-runner-2
Z3 repo: Z3Prover/z3
Z3 commit: 392746168c5f11dde560c758f010554c40188f3c
Z3 branch: arena
Z3 options: "-T:5 -st model_validate=true tactic.arena_simplify=true"
Ramon options: "--limit-time 5"
Input preset: raw
Z3 inputs: https://zenodo.org/records/16740866/files/QF_IDL.tar.zst?download=1
Z3 commit message: Add a tactic-level arena simplifier switch for paired benchmarks

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>

Copilot-Session: 2a7d5596-871b-4e21-a198-74f60026199c
</pre>


# Statistics
|FILE                                                         |TIME     |MEM        | STATUS   | EXIT | INFO |
|------------|----------:|---------:|-------------:| ----------:|------|
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc001.smt2 |    0.024s | 19.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_bgmc001.smt2 |    0.024s | 19.924MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc001.smt2 |    0.024s | 20.056MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen2-1.smt2 |    0.024s | 20.204MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen2-1.smt2 |    0.024s | 19.896MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_prefix_sum/ParallelPrefixSum_safe_bgmc001.smt2 |    0.025s | 20.172MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc001.smt2 |    0.025s | 20.184MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_safe_bgmc001.smt2 |    0.025s | 19.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen4-1.smt2 |    0.025s | 20.1MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen3-1.smt2 |    0.025s | 20.096MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_bgmc001.smt2 |    0.026s | 20.076MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_bgmc000.smt2 |    0.026s | 20.096MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc000.smt2 |    0.027s | 20.14MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/cache.2steps.smt2        |    0.027s | 20.272MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_safe_bgmc001.smt2 |    0.028s | 20.24MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc000.smt2 |    0.028s | 20.048MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop2-2-1-1-2-4-12.smt2 |    0.028s | 20.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen3-1.smt2 |    0.028s | 20.116MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen4-1.smt2    |    0.028s | 20.032MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen5-1.smt2    |    0.028s | 20.096MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_bgmc001.smt2 |    0.029s | 20.216MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc000.smt2 |    0.029s | 19.976MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER1-1-ninc.smt2  |    0.029s | 20.14MiB| unsat | 0 |  |
|non-incremental/QF_IDL/check/bignum_idl1.smt2                |    0.029s | 20.232MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen6-1.smt2 |    0.030s | 20.128MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/railroad/RailRoad_neg_0.smt2      |    0.030s | 20.588MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen7-1.smt2 |    0.031s | 19.972MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen6-1.smt2 |    0.031s | 20.004MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop2-2-1-1-4-4-16.smt2 |    0.032s | 20.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen3-1.smt2    |    0.032s | 20.152MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-1.smt2  |    0.033s | 20.4MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen7-1.smt2    |    0.033s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_bgmc000.smt2 |    0.034s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop2-4-1-1-2-4-24.smt2 |    0.034s | 20.444MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen7-1.smt2 |    0.034s | 20.02MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_bgmc000.smt2 |    0.035s | 20.148MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-1.smt2    |    0.035s | 20.392MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen6-1.smt2    |    0.035s | 20.132MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen9-1.smt2    |    0.036s | 20.372MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/railroad/RailRoad1_neg_2.smt2     |    0.037s | 20.488MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/railroad/RailRoad1_neg_4.smt2     |    0.037s | 20.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop4-2-2-2-2-4-12.smt2 |    0.038s | 20.588MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen8-1.smt2    |    0.038s | 20.196MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen8-1.smt2 |    0.038s | 20.368MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/OOO_neg.2steps.smt2      |    0.039s | 20.496MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER2-1-ninc.smt2  |    0.040s | 20.192MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen9-1.smt2 |    0.041s | 20.196MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen5-1.smt2 |    0.041s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen11-1.smt2 |    0.041s | 20.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/LD_ST_neg.1step.smt2     |    0.041s | 20.52MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/railroad/RailRoad1_neg_3.smt2     |    0.042s | 20.556MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/cache_neg.2step.smt2     |    0.042s | 20.356MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_bgmc000.smt2 |    0.043s | 20.348MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen11-1.smt2   |    0.043s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER3-1-ninc.smt2  |    0.043s | 20.336MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop4-2-2-2-2-4-12.smt2   |    0.043s | 20.412MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc000.smt2 |    0.044s | 20.176MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen10-1.smt2 |    0.044s | 20.26MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop4-2-2-2-4-4-16.smt2 |    0.045s | 20.544MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop4-2-2-2-4-4-11.smt2   |    0.045s | 20.336MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_bgmc000.smt2 |    0.046s | 20.788MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER1-2-ninc.smt2  |    0.046s | 20.376MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in2.smt2            |    0.046s | 20.548MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in1.smt2            |    0.046s | 20.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_safe_bgmc000.smt2 |    0.048s | 20.304MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_prefix_sum/ParallelPrefixSum_safe_bgmc000.smt2 |    0.048s | 20.84MiB| unsat | 0 |  |
|non-incremental/QF_IDL/check/int_incompleteness1.smt2        |    0.048s | 20.1MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-2.smt2  |    0.049s | 20.392MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-2.smt2    |    0.049s | 20.392MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER4-1-ninc.smt2  |    0.049s | 20.42MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_11.smt2 |    0.050s | 20.94MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen4-1.smt2 |    0.050s | 19.852MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop2-2-1-1-4-4-12.smt2   |    0.050s | 20.368MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen12-1.smt2   |    0.051s | 20.116MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen12-1.smt2 |    0.051s | 20.26MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.10.3.i.a.u.smt2     |    0.052s | 20.908MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen10-1.smt2   |    0.054s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop6-2-3-3-4-4-11.smt2   |    0.054s | 20.62MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc001.smt2 |    0.055s | 20.056MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen15-1.smt2   |    0.055s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/railroad/RailRoad_neg_2.smt2      |    0.056s | 20.356MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop2-2-1-1-2-4-9.smt2    |    0.056s | 20.384MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen5-1.smt2 |    0.057s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen10-1.smt2 |    0.057s | 20.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen15-1.smt2 |    0.057s | 20.328MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-1-ninc.smt2  |    0.057s | 20.608MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_bgmc000.smt2 |    0.058s | 20.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen8-1.smt2 |    0.059s | 20.016MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop6-2-3-3-4-4-12.smt2   |    0.059s | 20.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_bgmc001.smt2 |    0.060s | 20.288MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen13-1.smt2 |    0.060s | 20.54MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen16-1.smt2   |    0.060s | 20.308MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen9-1.smt2 |    0.060s | 20.084MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/cache_neg.1step.smt2     |    0.060s | 20.228MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop2-2-1-1-2-4-12.smt2   |    0.060s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_safe_bgmc000.smt2 |    0.061s | 20.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen16-1.smt2 |    0.061s | 20.584MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop2-4-1-1-4-4-32.smt2 |    0.062s | 20.428MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-3.smt2  |    0.062s | 20.692MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER2-2-ninc.smt2  |    0.062s | 20.62MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_bgmc002.smt2 |    0.064s | 20.924MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop8-2-4-4-2-4-12.smt2   |    0.064s | 21.088MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop6-2-3-3-4-4-16.smt2 |    0.065s | 21.364MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen17-1.smt2 |    0.066s | 20.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/LD_ST_neg.2step.smt2     |    0.067s | 20.928MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.10.5.i.a.u.smt2     |    0.068s | 21.256MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop6-2-3-3-2-4-12.smt2 |    0.068s | 20.976MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=12-height=12-density=0.01-run=3.smt2 |    0.068s | 19.88MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop4-2-2-2-4-4-12.smt2   |    0.068s | 20.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-3.smt2    |    0.069s | 20.644MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen11-1.smt2 |    0.069s | 20.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-1-ninc.smt2  |    0.070s | 20.676MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.11.3.i.a.u.smt2     |    0.071s | 21.192MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_live_bgmc000.smt2 |    0.071s | 20.392MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen13-1.smt2   |    0.071s | 20.248MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen17-1.smt2   |    0.072s | 20.228MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen13-1.smt2 |    0.073s | 20.504MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen18-1.smt2 |    0.073s | 20.516MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-1-ninc.smt2  |    0.073s | 20.824MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-4.smt2    |    0.074s | 20.736MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen14-1.smt2   |    0.074s | 20.252MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_bgmc002.smt2 |    0.075s | 20.66MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-4.smt2  |    0.075s | 20.596MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop2-2-1-1-4-4-11.smt2   |    0.075s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s17.smt2          |    0.076s | 20.88MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s11.smt2          |    0.076s | 20.896MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-3-PO2.smt2    |    0.076s | 20.652MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER3-2-ninc.smt2  |    0.076s | 20.604MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop8-2-4-4-4-4-12.smt2   |    0.076s | 21.044MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s10.smt2          |    0.077s | 20.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-2-PO2.smt2    |    0.077s | 20.4MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER2-3-ninc.smt2  |    0.078s | 20.656MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s5.smt2           |    0.079s | 20.856MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s9.smt2           |    0.079s | 20.864MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s16.smt2          |    0.079s | 21.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen12-1.smt2 |    0.079s | 20.392MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop10-2-5-5-2-4-12.smt2  |    0.079s | 21.376MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s12.smt2          |    0.081s | 20.88MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop6-2-3-3-2-4-12.smt2   |    0.081s | 20.58MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop4-2-2-2-2-4-9.smt2    |    0.081s | 20.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s18.smt2          |    0.082s | 20.884MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen19-1.smt2   |    0.083s | 20.448MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop4-4-2-2-4-4-32.smt2 |    0.084s | 21.12MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen14-1.smt2 |    0.085s | 20.612MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop8-2-4-4-4-4-16.smt2 |    0.086s | 21.172MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen21-1.smt2   |    0.086s | 20.452MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s3.smt2           |    0.087s | 20.888MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_bgmc002.smt2 |    0.087s | 20.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-5.smt2  |    0.088s | 20.692MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-1-ninc.smt2  |    0.088s | 20.76MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-5.smt2    |    0.089s | 20.668MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s8.smt2           |    0.090s | 21.008MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_safe_bgmc000.smt2 |    0.090s | 21.368MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s9.smt2           |    0.092s | 20.988MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s20.smt2          |    0.092s | 20.88MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-1-ninc.smt2  |    0.092s | 20.548MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop12-2-6-6-2-4-12.smt2  |    0.092s | 21.384MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s16.smt2          |    0.093s | 20.988MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/misc/ring2-10.smt2                |    0.093s | 20.644MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER4-2-ninc.smt2  |    0.093s | 20.732MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop6-2-3-3-2-4-9.smt2    |    0.093s | 20.888MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.11.5.i.a.u.smt2     |    0.094s | 21.512MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s15.smt2          |    0.095s | 21.272MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_live_bgmc000.smt2 |    0.095s | 20.932MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s14.smt2          |    0.096s | 20.828MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s1.smt2           |    0.097s | 20.96MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/OOO_neg.3steps.smt2      |    0.097s | 21.292MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-1-ninc.smt2 |    0.097s | 20.872MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_live_bgmc002.smt2 |    0.098s | 20.424MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-4-PO2.smt2    |    0.098s | 20.916MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_bgmc003.smt2 |    0.099s | 22.084MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s5.smt2           |    0.100s | 21.18MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s18.smt2          |    0.100s | 20.972MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s11.smt2          |    0.101s | 20.868MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/misc/2ba.smt2                     |    0.101s | 20.752MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s2.smt2           |    0.102s | 20.884MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s4.smt2           |    0.102s | 21.256MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen23-1.smt2   |    0.103s | 20.68MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen18-1.smt2   |    0.103s | 20.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen19-1.smt2 |    0.104s | 20.576MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop8-2-4-4-4-4-11.smt2   |    0.104s | 20.868MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s15.smt2          |    0.105s | 20.96MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen21-1.smt2 |    0.105s | 20.604MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-6.smt2  |    0.106s | 20.924MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen19-1.smt2 |    0.106s | 20.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s20.smt2          |    0.107s | 21.08MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen17-1.smt2 |    0.107s | 20.38MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-2-ninc.smt2  |    0.107s | 21.044MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s7.smt2           |    0.108s | 20.956MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s6.smt2           |    0.108s | 20.88MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s1.smt2           |    0.108s | 20.972MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.12.3.i.a.u.smt2     |    0.108s | 21.228MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-1-ninc.smt2 |    0.108s | 21.06MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s5.smt2           |    0.109s | 21.232MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s19.smt2          |    0.109s | 20.98MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s1.smt2           |    0.109s | 20.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-1-ninc.smt2 |    0.109s | 21.128MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop14-2-7-7-2-4-9.smt2   |    0.109s | 21.568MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s17.smt2          |    0.111s | 20.984MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s19.smt2          |    0.112s | 21.012MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s3.smt2           |    0.112s | 21.016MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_bgmc004.smt2 |    0.113s | 20.6MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_bgmc003.smt2 |    0.113s | 20.616MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s6.smt2           |    0.114s | 20.948MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-7.smt2    |    0.114s | 20.976MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen20-1.smt2 |    0.114s | 20.428MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/LD_ST_neg.3step.smt2     |    0.114s | 22.076MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s2.smt2           |    0.115s | 21.172MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_blmc000.smt2 |    0.115s | 20.864MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s13.smt2          |    0.116s | 20.868MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_bgmc002.smt2 |    0.116s | 21.64MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s8.smt2           |    0.117s | 21.14MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop10-2-5-5-4-4-16.smt2 |    0.117s | 21.288MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-1-ninc.smt2 |    0.117s | 20.816MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s11.smt2          |    0.118s | 20.964MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s7.smt2           |    0.119s | 21.156MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-7.smt2  |    0.119s | 21.028MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-2-PO3.smt2    |    0.119s | 21.656MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.10.10.i.a.u.smt2    |    0.121s | 23.044MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_live_bgmc000.smt2 |    0.121s | 20.668MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s20.smt2          |    0.122s | 20.9MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_live_blmc000.smt2 |    0.122s | 20.82MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen25-1.smt2   |    0.122s | 20.744MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-1-ninc.smt2 |    0.122s | 21.128MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop10-2-5-5-2-4-9.smt2   |    0.122s | 21.652MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-2-ninc.smt2  |    0.123s | 21.008MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s14.smt2          |    0.124s | 20.944MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_safe_bgmc002.smt2 |    0.125s | 22.768MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in2.smt2 |    0.125s | 21.52MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER3-3-ninc.smt2  |    0.126s | 20.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s19.smt2          |    0.127s | 20.836MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1079.smt2 |    0.129s | 21.7MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_bgmc003.smt2 |    0.129s | 20.736MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-5-PO2.smt2    |    0.129s | 21.056MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s4.smt2           |    0.130s | 20.916MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s7.smt2           |    0.130s | 20.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop16-2-8-8-2-4-12.smt2  |    0.130s | 22.272MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop10-2-5-5-2-4-12.smt2 |    0.131s | 21.28MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER4-3-ninc.smt2  |    0.131s | 21.088MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s2.smt2           |    0.132s | 21.144MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s10.smt2          |    0.132s | 21.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-8.smt2  |    0.132s | 20.992MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s6.smt2           |    0.135s | 21.032MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_blmc000.smt2 |    0.135s | 22.172MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s3.smt2           |    0.136s | 20.872MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop6-4-3-3-2-4-24.smt2 |    0.136s | 21.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s12.smt2          |    0.137s | 20.984MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_bgmc004.smt2 |    0.137s | 20.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-8.smt2    |    0.137s | 20.916MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-6.smt2    |    0.138s | 20.7MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-9.smt2  |    0.138s | 21.244MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop14-2-7-7-2-4-12.smt2  |    0.138s | 21.644MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s16.smt2          |    0.139s | 21.156MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s13.smt2          |    0.142s | 20.948MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-9.smt2    |    0.142s | 21.04MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s4.smt2           |    0.143s | 21.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop10-2-5-5-4-4-11.smt2  |    0.143s | 21.408MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s14.smt2          |    0.144s | 21.084MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_blmc000.smt2 |    0.144s | 20.852MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen27-1.smt2 |    0.144s | 22.704MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s17.smt2          |    0.145s | 20.98MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_safe_blmc000.smt2 |    0.148s | 21.964MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_safe_bgmc002.smt2 |    0.149s | 22.052MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_live_bgmc002.smt2 |    0.149s | 20.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_bgmc004.smt2 |    0.149s | 22.972MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-10.smt2 |    0.150s | 21.364MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-6-PO2.smt2    |    0.152s | 21.3MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.10.2.i.a.u.smt2     |    0.154s | 21.828MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-10.smt2   |    0.156s | 21.204MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen20-1.smt2   |    0.156s | 20.66MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in6.smt2            |    0.158s | 22.224MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_bgmc000.smt2 |    0.159s | 21.148MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen28-1.smt2 |    0.159s | 23.044MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1055.smt2 |    0.160s | 21.64MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s13.smt2          |    0.160s | 20.96MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen23-1.smt2 |    0.161s | 20.78MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER3-4-ninc.smt2  |    0.161s | 21.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen27-1.smt2   |    0.162s | 22.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s18.smt2          |    0.163s | 21.048MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_bgmc003.smt2 |    0.163s | 22.636MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop12-2-6-6-4-4-12.smt2  |    0.163s | 21.284MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop6-4-3-3-4-4-32.smt2 |    0.164s | 21.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop14-2-7-7-4-4-12.smt2  |    0.165s | 21.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen28-1.smt2   |    0.170s | 22.94MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s15.smt2          |    0.171s | 21.116MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_safe_blmc000.smt2 |    0.171s | 23.948MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-11.smt2   |    0.171s | 21.328MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/02.200.graph.smt2              |    0.171s | 34.62MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-2-ninc.smt2  |    0.172s | 21.676MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in3.smt2            |    0.175s | 22.368MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop12-2-6-6-2-4-12.smt2 |    0.176s | 21.956MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-7-PO2.smt2    |    0.176s | 21.5MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER4-4-ninc.smt2  |    0.177s | 21.516MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s8.smt2           |    0.179s | 21.212MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-3-PO3.smt2    |    0.179s | 22.1MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_live_blmc000.smt2 |    0.181s | 21.08MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-12.smt2   |    0.181s | 21.58MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-3-ninc.smt2  |    0.181s | 21.26MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-3-ninc.smt2  |    0.182s | 21.548MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-2-ninc.smt2  |    0.182s | 21.42MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop18-2-9-9-2-4-12.smt2  |    0.183s | 22.34MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in1.smt2 |    0.184s | 22.272MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s12.smt2          |    0.188s | 21.256MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen31-1.smt2 |    0.189s | 23.404MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1034.smt2 |    0.191s | 22.448MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen32-1.smt2 |    0.191s | 23.876MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop12-2-6-6-4-4-11.smt2  |    0.192s | 21.404MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-1.smt2           |    0.193s | 23.996MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_blmc002.smt2 |    0.194s | 21.136MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/17.200.graph.smt2              |    0.194s | 43.936MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.13.3.i.a.u.smt2     |    0.195s | 21.724MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop20-2-10-10-2-4-12.smt2 |    0.197s | 22.8MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen30-1.smt2 |    0.200s | 23.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen22-1.smt2 |    0.200s | 20.688MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop10-2-5-5-4-4-12.smt2  |    0.200s | 21.896MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-13.smt2   |    0.201s | 21.508MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-8-PO2.smt2    |    0.201s | 21.764MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen29-1.smt2 |    0.206s | 23.268MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen24-1.smt2   |    0.207s | 20.732MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_live_bgmc003.smt2 |    0.208s | 21.016MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/06.200.graph.smt2              |    0.208s | 36.584MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_blmc000.smt2 |    0.209s | 23.352MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/misc/abz5-900.smt2                |    0.209s | 22.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-2-ninc.smt2  |    0.209s | 21.244MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/18.200.graph.smt2              |    0.209s | 35.76MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop12-2-6-6-4-4-16.smt2 |    0.210s | 22.18MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-14.smt2   |    0.212s | 21.608MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s10.smt2          |    0.213s | 21.172MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_blmc002.smt2 |    0.213s | 21.248MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_1_mkspan1005.smt2 |    0.215s | 21.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_bgmc005.smt2 |    0.216s | 20.872MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen26-1.smt2   |    0.216s | 20.928MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen35-1.smt2 |    0.216s | 24.14MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc000.smt2 |    0.217s | 21.22MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.11.10.i.a.u.smt2    |    0.218s | 23.724MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen34-1.smt2 |    0.219s | 24.264MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen33-1.smt2 |    0.219s | 24.036MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s9.smt2           |    0.222s | 21.204MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.12.5.i.a.u.smt2     |    0.224s | 21.888MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_blmc001.smt2 |    0.226s | 23.408MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR6_SUB0.smt2               |    0.226s | 21.904MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-2-ninc.smt2 |    0.226s | 21.9MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_1_mkspan1002.smt2 |    0.228s | 21.636MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-4-ninc.smt2  |    0.228s | 21.68MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-2-ninc.smt2 |    0.228s | 21.896MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop22-2-11-11-2-4-12.smt2 |    0.231s | 23.536MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-15.smt2   |    0.233s | 21.852MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-3-ninc.smt2  |    0.233s | 22.148MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-3-ninc.smt2  |    0.234s | 21.836MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER4-5-ninc.smt2  |    0.235s | 21.928MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop18-2-9-9-4-4-12.smt2  |    0.239s | 22.308MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_bgmc002.smt2 |    0.240s | 23.536MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen32-1.smt2   |    0.241s | 23.672MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-2-ninc.smt2 |    0.241s | 22.228MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-2-ninc.smt2 |    0.242s | 22.156MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop16-2-8-8-4-4-12.smt2  |    0.244s | 22.296MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-16.smt2   |    0.247s | 22.016MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop16-2-8-8-2-4-9.smt2   |    0.247s | 22.056MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen37-1.smt2 |    0.248s | 24.84MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-17.smt2   |    0.249s | 21.94MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_live_bgmc002.smt2 |    0.251s | 20.808MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen36-1.smt2   |    0.252s | 24.328MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen35-1.smt2   |    0.252s | 24.168MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-4-PO3.smt2    |    0.255s | 22.708MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/26.200.graph.smt2              |    0.255s | 44.324MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-5-ninc.smt2  |    0.256s | 22.016MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc002.smt2 |    0.259s | 24.868MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-5.cvc.smt2              |    0.259s | 22.304MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=10-height=10-density=0.01-run=3.smt2 |    0.261s | 22.708MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop8-2-4-4-2-4-9.smt2    |    0.261s | 21.716MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_1_mkspan1000.smt2 |    0.263s | 21.644MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-18.smt2   |    0.263s | 21.956MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/14.200.graph.smt2              |    0.263s | 47.608MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/25.200.graph.smt2              |    0.264s | 45.216MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop20-2-10-10-4-4-12.smt2 |    0.265s | 22.7MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1068.smt2 |    0.266s | 21.236MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-3-ninc.smt2  |    0.266s | 22.176MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=10-height=10-density=0.01-run=2.smt2 |    0.266s | 22.94MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/11.100.graph.smt2              |    0.267s | 22.92MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_blmc003.smt2 |    0.269s | 21.404MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-4-ninc.smt2  |    0.270s | 22.152MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop14-2-7-7-4-4-16.smt2 |    0.271s | 22.424MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=10-height=10-density=0.01-run=4.smt2 |    0.271s | 22.684MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1017.smt2 |    0.272s | 22.284MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen36-1.smt2 |    0.272s | 24.428MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1004.smt2 |    0.274s | 22.204MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-2.smt2           |    0.274s | 24.456MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-2-ninc.smt2 |    0.274s | 22.504MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/20.200.graph.smt2              |    0.275s | 47.932MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR7_SUB1.smt2               |    0.276s | 22.396MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen29-1.smt2   |    0.276s | 23.12MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen38-1.smt2 |    0.279s | 24.952MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_2_mkspan1004.smt2 |    0.281s | 21.832MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/11.200.graph.smt2              |    0.281s | 46.896MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-19.smt2   |    0.282s | 22.068MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-6.cvc.smt2              |    0.286s | 22.46MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_1_mkspan1004.smt2 |    0.288s | 21.676MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/19.200.graph.smt2              |    0.288s | 47.508MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen25-1.smt2 |    0.289s | 20.968MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen33-1.smt2   |    0.290s | 23.888MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/30.200.graph.smt2              |    0.291s | 46.728MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR6_SUB1.smt2               |    0.292s | 22.404MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/02.100.graph.smt2              |    0.292s | 25.572MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.13.5.i.a.u.smt2     |    0.295s | 22.3MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-20.smt2   |    0.296s | 22.204MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1077.smt2 |    0.297s | 22.408MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/01.200.graph.smt2              |    0.297s | 46.824MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_blmc001.smt2 |    0.299s | 24.484MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/22.200.graph.smt2              |    0.300s | 48.376MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen41-1.smt2 |    0.301s | 39.764MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/04.200.graph.smt2              |    0.301s | 47.28MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/29.200.graph.smt2              |    0.302s | 47.328MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1036.smt2 |    0.303s | 22.32MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-3-ninc.smt2 |    0.306s | 22.732MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop24-2-12-12-2-4-12.smt2 |    0.306s | 24.016MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_bgmc002.smt2 |    0.309s | 21.52MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-6-ninc.smt2  |    0.309s | 22.916MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-4-ninc.smt2  |    0.310s | 22.784MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/10.200.graph.smt2              |    0.311s | 47.656MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.11.2.i.a.u.smt2     |    0.312s | 22.8MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_blmc002.smt2 |    0.312s | 25.28MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/15.200.graph.smt2              |    0.312s | 47.66MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1059.smt2 |    0.315s | 21.588MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_2_mkspan1009.smt2 |    0.316s | 21.684MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_blmc003.smt2 |    0.317s | 21.484MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=10-height=10-density=0.01-run=1.smt2 |    0.317s | 22.988MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1068.smt2 |    0.318s | 21.54MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-5-ninc.smt2  |    0.319s | 22.648MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/27.200.graph.smt2              |    0.319s | 48.392MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen42-1.smt2 |    0.320s | 39.968MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-3-ninc.smt2 |    0.321s | 22.868MiB| unsat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR7_SUB2.smt2               |    0.322s | 22.636MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen43-1.smt2 |    0.322s | 39.86MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/14.100.graph.smt2              |    0.322s | 25.84MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/31.200.graph.smt2              |    0.325s | 46.696MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen23-1.smt2 |    0.326s | 20.944MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_5_mkspan644.smt2 |    0.330s | 24.376MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/16.200.graph.smt2              |    0.331s | 49.604MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_safe_blmc000.smt2 |    0.333s | 24.228MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_live_blmc002.smt2 |    0.333s | 21.332MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-5-PO3.smt2    |    0.333s | 23.292MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen40-1.smt2   |    0.334s | 25.816MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_1_mkspan1008.smt2 |    0.336s | 21.516MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_live_blmc000.smt2 |    0.340s | 21.072MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop16-2-8-8-4-4-16.smt2 |    0.342s | 23.188MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/21.200.graph.smt2              |    0.343s | 48.092MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR6_SUB2.smt2               |    0.344s | 22.692MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1008.smt2 |    0.345s | 22.256MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/24.200.graph.smt2              |    0.346s | 48.816MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen37-1.smt2   |    0.348s | 25.04MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-5-ninc.smt2  |    0.348s | 22.936MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/09.100.graph.smt2              |    0.349s | 25.856MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1019.smt2 |    0.350s | 22.428MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop26-2-13-13-2-4-12.smt2 |    0.350s | 24.628MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop8-4-4-4-4-4-32.smt2 |    0.351s | 23.036MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-7.cvc.smt2              |    0.352s | 22.532MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-3-ninc.smt2 |    0.352s | 23.156MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan633.smt2 |    0.353s | 24.432MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/23.100.graph.smt2              |    0.353s | 24.06MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/01.100.graph.smt2              |    0.355s | 24.7MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/03.200.graph.smt2              |    0.356s | 50.168MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/13.200.graph.smt2              |    0.357s | 48.268MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/10.100.graph.smt2              |    0.358s | 26.08MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/30.100.graph.smt2              |    0.360s | 24.248MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen44-1.smt2 |    0.361s | 40.212MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_2_mkspan1003.smt2 |    0.362s | 21.572MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/09.200.graph.smt2              |    0.362s | 48.084MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/23.200.graph.smt2              |    0.366s | 49.104MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen30-1.smt2   |    0.368s | 23.452MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_5_mkspan640.smt2 |    0.370s | 24.316MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-4-ninc.smt2  |    0.370s | 22.356MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/08.200.graph.smt2              |    0.371s | 50.004MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_9_mkspan597.smt2 |    0.372s | 24.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_10_mkspan598.smt2 |    0.373s | 24.316MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-4-ninc.smt2  |    0.374s | 22.972MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/05.200.graph.smt2              |    0.375s | 46.68MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_10/ckt_PROP2_tf_10.smt2   |    0.380s | 23.828MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_9_mkspan595.smt2 |    0.381s | 24.316MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/12.200.graph.smt2              |    0.381s | 50.288MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR7_SUB3.smt2               |    0.383s | 22.992MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop28-2-14-14-2-4-12.smt2 |    0.383s | 25.34MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/07.200.graph.smt2              |    0.384s | 48.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/22.100.graph.smt2              |    0.386s | 24.6MiB| unsat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR6_SUB3.smt2               |    0.387s | 23.128MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-2-PO4.smt2    |    0.387s | 25.26MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-6-ninc.smt2  |    0.387s | 22.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop22-2-11-11-4-4-12.smt2 |    0.389s | 23.512MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-8.cvc.smt2              |    0.393s | 22.776MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-5-ninc.smt2  |    0.393s | 23.172MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/19.100.graph.smt2              |    0.395s | 27.708MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen48-1.smt2 |    0.396s | 40.568MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-4-ninc.smt2 |    0.397s | 23.22MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_blmc004.smt2 |    0.399s | 21.644MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_5_mkspan641.smt2 |    0.400s | 24.304MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen47-1.smt2   |    0.405s | 40.328MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/08.100.graph.smt2              |    0.406s | 25.3MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/27.100.graph.smt2              |    0.407s | 24.212MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_bgmc003.smt2 |    0.408s | 26.372MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_blmc003.smt2 |    0.408s | 26.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1001.smt2 |    0.410s | 22.2MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/07.100.graph.smt2              |    0.412s | 24.888MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-3-ninc.smt2 |    0.413s | 23.256MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/05.100.graph.smt2              |    0.415s | 26.988MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1000.smt2 |    0.416s | 22.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-3.smt2           |    0.416s | 24.804MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_10_mkspan596.smt2 |    0.417s | 24.472MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan624.smt2 |    0.417s | 24.644MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.14.3.i.a.u.smt2     |    0.419s | 22.276MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan645.smt2 |    0.422s | 24.584MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_10/ckt_PROP1_tf_10.smt2   |    0.422s | 24.452MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-7-ninc.smt2  |    0.425s | 23.476MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/18.100.graph.smt2              |    0.425s | 22.796MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_1_mkspan1001.smt2 |    0.431s | 21.52MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR7_SUB4.smt2               |    0.431s | 23.528MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-4-ninc.smt2 |    0.431s | 23.652MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1009.smt2 |    0.432s | 22.292MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR6_SUB4.smt2               |    0.433s | 23.548MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-6-ninc.smt2  |    0.433s | 23.452MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc002.smt2 |    0.434s | 21.772MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/04.100.graph.smt2              |    0.435s | 25.404MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen49-1.smt2 |    0.439s | 40.504MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-6-PO3.smt2    |    0.439s | 23.74MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-3-ninc.smt2 |    0.439s | 23.388MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrosesmall.5.asp.smt2 |    0.439s | 25.056MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/13.100.graph.smt2              |    0.441s | 27.6MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_9_PROP7/ckt_PROP7_tf_9.smt2 |    0.445s | 24.384MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen39-1.smt2 |    0.446s | 25.896MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-9.cvc.smt2              |    0.447s | 22.924MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_2_mkspan589.smt2 |    0.450s | 24.384MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_9_PROP14/ckt_PROP14_tf_9.smt2 |    0.456s | 24.388MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_1_mkspan1002.smt2 |    0.457s | 21.6MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop30-2-15-15-2-4-12.smt2 |    0.457s | 26.288MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan616.smt2 |    0.458s | 24.364MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_2_mkspan593.smt2 |    0.460s | 24.464MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-5-ninc.smt2  |    0.460s | 23.528MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_blmc000.smt2 |    0.461s | 21.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/06.100.graph.smt2              |    0.461s | 27.984MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_5_mkspan642.smt2 |    0.465s | 24.22MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/29.100.graph.smt2              |    0.465s | 27.948MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan617.smt2 |    0.468s | 24.492MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen22-1.smt2   |    0.469s | 20.7MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop24-2-12-12-4-4-12.smt2 |    0.473s | 24.024MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_2_mkspan588.smt2 |    0.476s | 24.432MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen40-1.smt2 |    0.477s | 39.732MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=12-height=12-density=0.01-run=5.smt2 |    0.477s | 24.756MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/26.100.graph.smt2              |    0.480s | 28.86MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/31.100.graph.smt2              |    0.481s | 27.212MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/misc/ring2-100.smt2               |    0.483s | 22.968MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/17.300.graph.smt2              |    0.484s | 85.392MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen53-1.smt2 |    0.485s | 40.812MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan641.smt2 |    0.489s | 24.492MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen34-1.smt2   |    0.491s | 24.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan618.smt2 |    0.496s | 24.34MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-4-ninc.smt2 |    0.499s | 23.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen24-1.smt2 |    0.501s | 20.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_0_mkspan1018.smt2 |    0.502s | 21.64MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_blmc000.smt2 |    0.506s | 26.948MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/28.100.graph.smt2              |    0.506s | 27.8MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-7-PO3.smt2    |    0.507s | 24.572MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-4-ninc.smt2 |    0.507s | 24.236MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc003.smt2 |    0.509s | 29.564MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_blmc002.smt2 |    0.511s | 26.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/03.100.graph.smt2              |    0.512s | 25.428MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/15.100.graph.smt2              |    0.516s | 26.092MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen55-1.smt2 |    0.517s | 41.004MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen47-1.smt2 |    0.517s | 40.292MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/17.100.graph.smt2              |    0.518s | 25.556MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-6-ninc.smt2  |    0.525s | 24.012MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-10.cvc.smt2             |    0.527s | 22.92MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-5-ninc.smt2 |    0.533s | 23.992MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen50-1.smt2 |    0.537s | 40.732MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-5-ninc.smt2 |    0.543s | 24.496MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-6-ninc.smt2  |    0.546s | 24.328MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_bgmc003.smt2 |    0.547s | 21.748MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/21.100.graph.smt2              |    0.548s | 27.368MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_1_mkspan1004.smt2 |    0.550s | 21.656MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop32-2-16-16-2-4-9.smt2 |    0.550s | 26.636MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen55-1.smt2   |    0.551s | 40.952MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc000.smt2 |    0.553s | 29.832MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-11.cvc.smt2             |    0.553s | 23.076MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-4.smt2           |    0.555s | 25.216MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1017.smt2 |    0.557s | 22.504MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen56-1.smt2 |    0.558s | 41.344MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-8-ninc.smt2  |    0.559s | 24.64MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1009.smt2 |    0.561s | 22.448MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen14-1.smt2 |    0.562s | 20.328MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1002.smt2 |    0.565s | 22.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_10/ckt_PROP5_tf_10.smt2   |    0.568s | 30.708MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-7-ninc.smt2  |    0.573s | 24.248MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/25.100.graph.smt2              |    0.578s | 28.744MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-8-PO3.smt2    |    0.579s | 24.816MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/24.100.graph.smt2              |    0.582s | 26.412MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen52-1.smt2   |    0.583s | 40.632MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1013.smt2 |    0.590s | 22.272MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-3-PO4.smt2    |    0.590s | 27.372MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/16.100.graph.smt2              |    0.590s | 26.184MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=12-height=12-density=0.01-run=1.smt2 |    0.591s | 25.816MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/28.200.graph.smt2              |    0.592s | 61.744MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop34-2-17-17-2-4-12.smt2 |    0.594s | 27.636MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_blmc004.smt2 |    0.595s | 29.344MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-6-ninc.smt2 |    0.597s | 24.764MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc003.smt2 |    0.600s | 22.024MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-5-ninc.smt2 |    0.606s | 25.148MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop36-2-18-18-2-4-12.smt2 |    0.606s | 28.304MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-7-ninc.smt2  |    0.607s | 24.724MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan637.smt2 |    0.609s | 24.568MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1004.smt2 |    0.617s | 22.572MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1057.smt2 |    0.618s | 21.892MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan654.smt2 |    0.622s | 24.564MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop26-2-13-13-4-4-12.smt2 |    0.624s | 24.456MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_10/ckt_PROP3_tf_10.smt2   |    0.625s | 24.996MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_40_200_1235844018_0_k=4_unsat.gph.smt2 |    0.625s | 24.42MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1027.smt2 |    0.626s | 21.84MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan620.smt2 |    0.626s | 24.38MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-4-ninc.smt2 |    0.628s | 24.68MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-5-ninc.smt2 |    0.631s | 25.252MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc000.smt2 |    0.633s | 22.172MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/12.300.graph.smt2              |    0.634s | 78.984MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_40_200_1235844018_0_k=5_sat.gph.smt2 |    0.642s | 24.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-12.cvc.smt2             |    0.643s | 23.156MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1058.smt2 |    0.645s | 22.308MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_bgmc004.smt2 |    0.648s | 29.052MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/20.100.graph.smt2              |    0.657s | 30.4MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen46-1.smt2   |    0.671s | 40.14MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc000.smt2 |    0.672s | 23.34MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop28-2-14-14-2-4-9.smt2 |    0.675s | 24.988MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/12.100.graph.smt2              |    0.677s | 31.072MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen61-1.smt2 |    0.681s | 67.9MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-6-ninc.smt2 |    0.681s | 25.376MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-5-ninc.smt2 |    0.690s | 25.576MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan639.smt2 |    0.695s | 24.492MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen60-1.smt2 |    0.695s | 67.84MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-5.smt2           |    0.696s | 25.604MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-13.cvc.smt2             |    0.696s | 23.4MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=15-height=15-density=0.01-run=1.smt2 |    0.697s | 28.328MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.12.10.i.a.u.smt2    |    0.698s | 25.3MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_10/ckt_PROP8_tf_10.smt2   |    0.701s | 25.4MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop32-2-16-16-2-4-12.smt2 |    0.703s | 27.124MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_live_bgmc000.smt2 |    0.707s | 24.048MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.14.5.i.a.u.smt2     |    0.715s | 23.44MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen57-1.smt2 |    0.717s | 67.476MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_15_75_1235849326_0_k=3_v=7_e=30_sat.gph.smt2 |    0.717s | 29.724MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop18-2-9-9-4-4-16.smt2 |    0.723s | 24.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-7-ninc.smt2  |    0.724s | 25.164MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-9-ninc.smt2  |    0.728s | 25.716MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-14.cvc.smt2             |    0.732s | 23.6MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_03_mkspan1082.smt2 |    0.739s | 24.372MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-6-ninc.smt2 |    0.741s | 25.908MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-10-PO3.smt2   |    0.745s | 27.116MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-7-ninc.smt2 |    0.745s | 25.652MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen51-1.smt2   |    0.749s | 40.664MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop38-2-19-19-2-4-12.smt2 |    0.749s | 29.568MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc004.smt2 |    0.755s | 33.7MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc002.smt2 |    0.760s | 31.096MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop20-2-10-10-4-4-16.smt2 |    0.764s | 24.828MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-9-PO3.smt2    |    0.768s | 26.184MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen43-1.smt2   |    0.773s | 40.036MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_bgmc004.smt2 |    0.775s | 21.972MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/11.300.graph.smt2              |    0.775s | 82.072MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/29.300.graph.smt2              |    0.780s | 84.352MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop28-2-14-14-4-4-12.smt2 |    0.782s | 25.412MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop42-2-21-21-2-4-12.smt2 |    0.783s | 32.228MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_03_mkspan1081.smt2 |    0.784s | 24.504MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_45_250_1235855661_0_k=4_unsat.gph.smt2 |    0.787s | 25.196MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-6-ninc.smt2 |    0.788s | 26.128MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1000.smt2 |    0.790s | 22.584MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_blmc001.smt2 |    0.794s | 29.916MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=15-height=15-density=0.01-run=5.smt2 |    0.797s | 29.072MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen41-1.smt2   |    0.800s | 26.08MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-15.cvc.smt2             |    0.801s | 24.052MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop40-2-20-20-2-4-12.smt2 |    0.801s | 30.544MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc004.smt2 |    0.804s | 22.416MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/19.300.graph.smt2              |    0.810s | 82.32MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen58-1.smt2 |    0.812s | 67.484MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/20.300.graph.smt2              |    0.815s | 86.524MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen63-1.smt2 |    0.816s | 68.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/07.300.graph.smt2              |    0.816s | 78.468MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/10.300.graph.smt2              |    0.820s | 83.052MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/04.400.graph.smt2              |    0.825s | 140.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen44-1.smt2   |    0.828s | 40.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a9.8.11.asp.smt2         |    0.829s | 41.784MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/27.300.graph.smt2              |    0.836s | 86.004MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/06.300.graph.smt2              |    0.838s | 88.228MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1018.smt2 |    0.839s | 22.38MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b02_tf_15/ckt_PROP0_tf_15.smt2   |    0.840s | 23.096MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-7-ninc.smt2 |    0.840s | 26.064MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_03_mkspan1074.smt2 |    0.846s | 23.664MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/24.300.graph.smt2              |    0.850s | 82.796MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen52-1.smt2 |    0.852s | 40.792MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/31.300.graph.smt2              |    0.856s | 88.976MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/13.300.graph.smt2              |    0.857s | 80.388MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen59-1.smt2 |    0.859s | 67.576MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-16.cvc.smt2             |    0.862s | 24.08MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/09.300.graph.smt2              |    0.862s | 78.792MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-6.smt2           |    0.866s | 25.744MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop34-2-17-17-4-4-12.smt2 |    0.868s | 27.26MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-4-PO4.smt2    |    0.869s | 29.376MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen71-1.smt2 |    0.870s | 69.188MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_bgmc002.smt2 |    0.873s | 28.328MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/31.400.graph.smt2              |    0.875s | 136.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/25.300.graph.smt2              |    0.876s | 86.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/26.300.graph.smt2              |    0.876s | 86.648MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1039.smt2 |    0.877s | 21.9MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/08.300.graph.smt2              |    0.883s | 87.784MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-17.cvc.smt2             |    0.884s | 24.376MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/01.300.graph.smt2              |    0.889s | 88.884MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/23.300.graph.smt2              |    0.891s | 86.656MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen26-1.smt2 |    0.892s | 20.892MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen72-1.smt2 |    0.893s | 69.332MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-7-ninc.smt2 |    0.893s | 26.5MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/05.300.graph.smt2              |    0.893s | 83.588MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/18.300.graph.smt2              |    0.894s | 85.576MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen54-1.smt2   |    0.902s | 40.788MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/28.300.graph.smt2              |    0.902s | 86.436MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/22.300.graph.smt2              |    0.904s | 87.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen68-1.smt2 |    0.918s | 68.924MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen38-1.smt2   |    0.923s | 25.5MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/02.300.graph.smt2              |    0.923s | 89.232MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop14-2-7-7-4-4-11.smt2  |    0.926s | 23.12MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_03_mkspan1080.smt2 |    0.936s | 23.492MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen31-1.smt2   |    0.936s | 23.98MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_blmc002.smt2 |    0.938s | 22.604MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop44-2-22-22-2-4-12.smt2 |    0.938s | 33.088MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_05_mkspan1071.smt2 |    0.942s | 24.364MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen73-1.smt2 |    0.945s | 69.524MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_50_250_1235842610_0_k=7_sat.gph.smt2 |    0.946s | 26.3MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=17-height=17-density=0.01-run=3.smt2 |    0.946s | 43.46MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen65-1.smt2 |    0.951s | 68.324MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.15.3.i.a.u.smt2     |    0.952s | 23.44MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-10-ninc.smt2 |    0.956s | 27.452MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_03_mkspan1079.smt2 |    0.960s | 23.552MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/14.300.graph.smt2              |    0.960s | 86.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=17-height=17-density=0.01-run=1.smt2 |    0.961s | 43.084MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-8-ninc.smt2  |    0.962s | 26.344MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen69-1.smt2 |    0.965s | 68.98MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-18.cvc.smt2             |    0.970s | 24.668MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen66-1.smt2 |    0.973s | 68.412MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.12.2.i.a.u.smt2     |    0.985s | 24.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen74-1.smt2 |    0.991s | 69.592MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen25-1.smt2 |    0.996s | 21.208MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-19.cvc.smt2             |    1.000s | 25.072MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-6-ninc.smt2 |    1.000s | 26.844MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-7.smt2           |    1.002s | 26.284MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/21.300.graph.smt2              |    1.003s | 89.572MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-8-ninc.smt2  |    1.008s | 26.344MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/16.300.graph.smt2              |    1.014s | 90.608MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-7-ninc.smt2 |    1.018s | 26.984MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen75-1.smt2 |    1.020s | 69.576MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc005.smt2 |    1.023s | 22.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1056.smt2 |    1.044s | 21.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop46-2-23-23-2-4-12.smt2 |    1.044s | 33.9MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-7-ninc.smt2 |    1.049s | 27.86MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b02_tf_20/ckt_PROP0_tf_20.smt2   |    1.055s | 24.208MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-20.cvc.smt2             |    1.055s | 25.408MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen80-1.smt2 |    1.062s | 70.148MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc001.smt2 |    1.063s | 35.624MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=14-height=14-density=0.01-run=3.smt2 |    1.064s | 28.832MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.12.lp.smt2 |    1.066s | 34.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc005.smt2 |    1.068s | 38.14MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1056.smt2 |    1.086s | 21.976MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-5.base.cvc.smt2      |    1.092s | 26.224MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/15.300.graph.smt2              |    1.098s | 90.984MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop48-2-24-24-2-4-12.smt2 |    1.101s | 35.02MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/03.300.graph.smt2              |    1.109s | 91.584MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1056.smt2 |    1.111s | 22.724MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_bgmc005.smt2 |    1.112s | 22.404MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan1165.smt2 |    1.113s | 43.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-11-ninc.smt2 |    1.115s | 28.58MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.2.lp.smt2 |    1.124s | 34.772MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/30.300.graph.smt2              |    1.128s | 93.292MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop22-2-11-11-2-4-12.smt2 |    1.134s | 26.168MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-8.smt2           |    1.141s | 26.58MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan962.smt2 |    1.145s | 38.376MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen48-1.smt2   |    1.145s | 40.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-21.cvc.smt2             |    1.147s | 26.1MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-5.induction.cvc.smt2 |    1.154s | 26.34MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan1175.smt2 |    1.162s | 41.14MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/04.300.graph.smt2              |    1.169s | 91.536MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan1174.smt2 |    1.178s | 42.376MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan923.smt2 |    1.183s | 38.084MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-8-ninc.smt2 |    1.185s | 27.788MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan954.smt2 |    1.187s | 38.68MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan1003.smt2 |    1.191s | 39.036MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1037.smt2 |    1.192s | 21.892MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-5-PO4.smt2    |    1.194s | 31.24MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_3_mkspan872.smt2 |    1.196s | 38.628MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen77-1.smt2 |    1.196s | 69.768MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_10_mkspan904.smt2 |    1.201s | 37.808MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-22.cvc.smt2             |    1.213s | 25.948MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.16.lp.smt2 |    1.213s | 44.568MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan1144.smt2 |    1.217s | 43.896MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan638.smt2 |    1.231s | 24.524MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_blmc002.smt2 |    1.231s | 34.936MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc002.smt2 |    1.236s | 23.18MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a8.7.5.asp.smt2          |    1.240s | 47.064MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc006.smt2 |    1.242s | 23.216MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen64-1.smt2 |    1.242s | 68.2MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan1139.smt2 |    1.246s | 44.128MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc000.smt2 |    1.247s | 24.192MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_3_mkspan871.smt2 |    1.249s | 38.324MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-8-ninc.smt2 |    1.253s | 28.22MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_05_mkspan1069.smt2 |    1.254s | 23.64MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen67-1.smt2 |    1.254s | 68.748MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=19-height=19-density=0.01-run=3.smt2 |    1.256s | 43.06MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-23.cvc.smt2             |    1.259s | 26.32MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-9.smt2           |    1.261s | 26.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1056.smt2 |    1.262s | 22.156MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan949.smt2 |    1.263s | 37.536MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1049.smt2 |    1.266s | 21.992MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_05_mkspan1070.smt2 |    1.266s | 23.472MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop30-2-15-15-4-4-12.smt2 |    1.267s | 26.316MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_3_mkspan1120.smt2 |    1.272s | 42.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=19-height=19-density=0.01-run=5.smt2 |    1.276s | 42.976MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_4_mkspan1176.smt2 |    1.278s | 44.02MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_12.smt2 |    1.289s | 55.656MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/scen06.smt2                    |    1.291s | 30.16MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen49-1.smt2   |    1.292s | 40.464MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_12_PROP4/ckt_PROP4_tf_12.smt2 |    1.293s | 26.916MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.8.lp.smt2 |    1.293s | 44.5MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan963.smt2 |    1.294s | 38.812MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.42.lp.smt2 |    1.297s | 45.384MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen78-1.smt2 |    1.299s | 69.96MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-24.cvc.smt2             |    1.303s | 26.704MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan1153.smt2 |    1.304s | 42.892MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.13.10.i.a.u.smt2    |    1.309s | 25.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_10_mkspan906.smt2 |    1.311s | 38.364MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.34.steps.14.asp.smt2 |    1.315s | 44.1MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-12-ninc.smt2 |    1.317s | 30.552MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_14.smt2 |    1.325s | 56.46MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_15.smt2 |    1.330s | 56.38MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan943.smt2 |    1.332s | 38.14MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc002.smt2 |    1.332s | 30.84MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-6.base.cvc.smt2      |    1.332s | 26.756MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_3_mkspan878.smt2 |    1.333s | 38.032MiB| sat | 0 |  |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling145.smt2   |    1.334s | 25.1MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan948.smt2 |    1.342s | 38.908MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan949.smt2 |    1.344s | 37.78MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.33.lp.smt2 |    1.344s | 44.944MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop50-2-25-25-2-4-12.smt2 |    1.348s | 36.492MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_60_400_1235843083_0_k=7_sat.gph.smt2 |    1.351s | 28.724MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc006.smt2 |    1.352s | 42.32MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc007.smt2 |    1.353s | 23.404MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-25.cvc.smt2             |    1.354s | 26.872MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc002.smt2 |    1.358s | 23.888MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan1140.smt2 |    1.362s | 43.68MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-6.induction.cvc.smt2 |    1.369s | 26.76MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan933.smt2 |    1.370s | 37.728MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop38-2-19-19-4-4-12.smt2 |    1.372s | 28.828MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.6.lp.smt2 |    1.377s | 44.992MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan896.smt2 |    1.379s | 37.076MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop32-2-16-16-4-4-12.smt2 |    1.379s | 26.976MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen82-1.smt2 |    1.383s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_45_250_1235855661_0_k=5_sat.gph.smt2 |    1.388s | 26.832MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen70-1.smt2 |    1.397s | 69.112MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_10_mkspan903.smt2 |    1.407s | 37.484MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan960.smt2 |    1.409s | 38.308MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1055.smt2 |    1.429s | 22.212MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.77.steps.9.asp.smt2 |    1.430s | 43.46MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-8-ninc.smt2 |    1.437s | 27.704MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-10.smt2          |    1.446s | 27.032MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen82-1.smt2   |    1.447s | 70.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_10_mkspan910.smt2 |    1.450s | 38.084MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.44.lp.smt2 |    1.455s | 47.008MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan900.smt2 |    1.458s | 37.952MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-8-ninc.smt2 |    1.460s | 28.648MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_2_mkspan1002.smt2 |    1.461s | 22.212MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_13_PROP40/ckt_PROP40_tf_13.smt2 |    1.464s | 27.46MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_13.smt2 |    1.471s | 58.388MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan914.smt2 |    1.492s | 38.784MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc003.smt2 |    1.502s | 41.348MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-26.cvc.smt2             |    1.503s | 27.464MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.57.steps.12.asp.smt2 |    1.506s | 44.192MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.39.lp.smt2 |    1.507s | 46.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=15-height=15-density=0.01-run=2.smt2 |    1.510s | 30.472MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-6-PO4.smt2    |    1.518s | 33.252MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-27.cvc.smt2             |    1.520s | 27.332MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1017.smt2 |    1.527s | 22.88MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1054.smt2 |    1.532s | 21.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=21-height=21-density=0.01-run=4.smt2 |    1.539s | 46.412MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan930.smt2 |    1.542s | 37.032MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=21-height=21-density=0.01-run=1.smt2 |    1.546s | 46.648MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.40.lp.smt2 |    1.547s | 45.964MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-7.induction.cvc.smt2 |    1.550s | 27.064MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan925.smt2 |    1.552s | 37.448MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-7.base.cvc.smt2      |    1.552s | 27.004MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.50.steps.9.asp.smt2 |    1.554s | 43.108MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen84-1.smt2 |    1.562s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan948.smt2 |    1.563s | 38.1MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen46-1.smt2 |    1.563s | 40.204MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.16.2.i.a.u.smt2     |    1.568s | 25.12MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_50_250_1235336870_0_k=8_sat.gph.smt2 |    1.570s | 26.736MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-28.cvc.smt2             |    1.573s | 27.976MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc007.smt2 |    1.584s | 46.92MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-13-ninc.smt2 |    1.584s | 32.408MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/dimitri_yorick.59.steps.8.asp.smt2 |    1.586s | 42.808MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop52-2-26-26-2-4-12.smt2 |    1.590s | 36.612MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.22.lp.smt2 |    1.594s | 47.528MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.45.steps.12.asp.smt2 |    1.594s | 44.016MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen51-1.smt2 |    1.599s | 40.656MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.11.x.11.r.3.712566045.949579.data_k=3_l=3_unsat.gph.smt2 |    1.599s | 46.916MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-11.smt2          |    1.604s | 27.372MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_blmc003.smt2 |    1.617s | 23.84MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.7.lp.smt2 |    1.623s | 46.9MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan906.smt2 |    1.629s | 37.58MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan933.smt2 |    1.633s | 37.556MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO5-2-PO5.smt2    |    1.634s | 54.912MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_3_mkspan874.smt2 |    1.641s | 37.468MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen70-1.smt2   |    1.642s | 69.012MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan898.smt2 |    1.646s | 37.932MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-29.cvc.smt2             |    1.647s | 28.448MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop58-2-29-29-2-4-12.smt2 |    1.648s | 44.224MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.41.lp.smt2 |    1.653s | 48.076MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop54-2-27-27-2-4-12.smt2 |    1.653s | 39.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan894.smt2 |    1.654s | 37.684MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1055.smt2 |    1.659s | 21.928MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-30.cvc.smt2             |    1.664s | 28.808MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.73.steps.9.asp.smt2 |    1.666s | 43.416MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan921.smt2 |    1.669s | 38.356MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_live_bgmc002.smt2 |    1.675s | 25.156MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1012.smt2 |    1.689s | 22.724MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop56-2-28-28-2-4-12.smt2 |    1.693s | 41.192MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen88-1.smt2 |    1.696s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-8-ninc.smt2 |    1.699s | 29.868MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=2.smt2 |    1.700s | 45.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=21-height=21-density=0.01-run=2.smt2 |    1.705s | 49.048MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc000.smt2 |    1.710s | 41.468MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.26.lp.smt2 |    1.718s | 48.348MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_4_mkspan941.smt2 |    1.720s | 37.92MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_blmc003.smt2 |    1.724s | 38.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc002.smt2 |    1.726s | 44.336MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1011.smt2 |    1.728s | 22.76MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan953.smt2 |    1.729s | 37.984MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.15.5.i.a.u.smt2     |    1.732s | 24.64MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.21.lp.smt2 |    1.734s | 48.508MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=9.smt2 |    1.738s | 45.988MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_4_mkspan937.smt2 |    1.739s | 37.604MiB| sat | 0 |  |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling100.smt2   |    1.743s | 24.536MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.19.lp.smt2 |    1.744s | 49.9MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.32.lp.smt2 |    1.748s | 47.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.46.lp.smt2 |    1.752s | 50.12MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan946.smt2 |    1.753s | 38.236MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-12.smt2          |    1.753s | 27.88MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan892.smt2 |    1.759s | 37.216MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen90-1.smt2 |    1.761s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.30.lp.smt2 |    1.764s | 48.98MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1027.smt2 |    1.767s | 22.496MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/24.400.graph.smt2              |    1.770s | 140.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.31.lp.smt2 |    1.786s | 48.68MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-31.cvc.smt2             |    1.795s | 29.228MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-8.induction.cvc.smt2 |    1.803s | 27.556MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan934.smt2 |    1.805s | 38.148MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.18.lp.smt2 |    1.809s | 48.764MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/15.400.graph.smt2              |    1.832s | 138.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan894.smt2 |    1.847s | 37.692MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/03.400.graph.smt2              |    1.859s | 105.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-7-PO4.smt2    |    1.863s | 36.028MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/18.400.graph.smt2              |    1.863s | 140.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan893.smt2 |    1.867s | 37.74MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-8.base.cvc.smt2      |    1.868s | 27.324MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan936.smt2 |    1.869s | 38.232MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/dimitri_yorick.54.steps.12.asp.smt2 |    1.874s | 44.748MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_0_mkspan1013.smt2 |    1.878s | 22.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen15-1.smt2 |    1.880s | 20.3MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-33.cvc.smt2             |    1.880s | 29.58MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/30.400.graph.smt2              |    1.886s | 143.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan940.smt2 |    1.890s | 38.068MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen45-1.smt2   |    1.902s | 40.052MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-13.smt2          |    1.909s | 28.216MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen42-1.smt2   |    1.915s | 39.732MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/19.400.graph.smt2              |    1.929s | 145.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1047.smt2 |    1.935s | 22.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/27.400.graph.smt2              |    1.936s | 146.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_0_mkspan1009.smt2 |    1.939s | 22.052MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen96-1.smt2 |    1.949s | 122.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_4_mkspan935.smt2 |    1.954s | 37.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.75.steps.10.asp.smt2 |    1.964s | 45.2MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.51.steps.12.asp.smt2 |    1.967s | 44.06MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b01_tf_15/ckt_PROP0_tf_15.smt2   |    1.971s | 31.268MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan947.smt2 |    1.979s | 38.256MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.35.asp.smt2 |    1.993s | 53.428MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop60-2-30-30-2-4-12.smt2 |    1.996s | 58.496MiB| sat | 0 |  |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling144.smt2   |    2.008s | 25.5MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-34.cvc.smt2             |    2.008s | 30.088MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.20.lp.smt2 |    2.023s | 50.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan908.smt2 |    2.024s | 38.22MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/06.400.graph.smt2              |    2.026s | 141.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=15-height=15-density=0.01-run=3.smt2 |    2.034s | 31.584MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_bgmc003.smt2 |    2.036s | 37.692MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/17.400.graph.smt2              |    2.037s | 145.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-9.induction.cvc.smt2 |    2.040s | 27.984MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_5.lp.smt2 |    2.043s | 30.1MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen62-1.smt2 |    2.045s | 67.856MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-32.cvc.smt2             |    2.047s | 29.36MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.49.steps.13.asp.smt2 |    2.052s | 47.032MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_15/ckt_PROP2_tf_15.smt2   |    2.060s | 29.016MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.52.steps.15.asp.smt2 |    2.063s | 47.992MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan937.smt2 |    2.068s | 38.228MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan902.smt2 |    2.070s | 37.576MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc003.smt2 |    2.070s | 24.964MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.37.lp.smt2 |    2.073s | 49.66MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc003.smt2 |    2.083s | 24.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-35.cvc.smt2             |    2.083s | 30.784MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/23.400.graph.smt2              |    2.084s | 147.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.23.lp.smt2 |    2.084s | 49.516MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/13.400.graph.smt2              |    2.085s | 146.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-14.smt2          |    2.092s | 28.584MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.10.schur.lp.smt2  |    2.105s | 85.288MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.69.steps.14.asp.smt2 |    2.106s | 46.12MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.34.asp.smt2 |    2.114s | 54.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_0_mkspan1014.smt2 |    2.115s | 22.572MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.1.schur.lp.smt2   |    2.132s | 85.968MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-14-ninc.smt2 |    2.134s | 35.492MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.50.asp.smt2 |    2.134s | 53.612MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.67.steps.10.asp.smt2 |    2.144s | 45.948MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan899.smt2 |    2.151s | 37.456MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/02.400.graph.smt2              |    2.167s | 147.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1002.smt2 |    2.180s | 22.9MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc000.smt2 |    2.186s | 24.64MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-9.base.cvc.smt2      |    2.191s | 27.708MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/05.400.graph.smt2              |    2.192s | 148.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/21.400.graph.smt2              |    2.192s | 155.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.70.steps.13.asp.smt2 |    2.206s | 45.472MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-8-PO4.smt2    |    2.207s | 51.408MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.15.lp.smt2 |    2.207s | 51.292MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-37.cvc.smt2             |    2.209s | 31.256MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.50.steps.10.asp.smt2 |    2.220s | 46.58MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/28.400.graph.smt2              |    2.222s | 154.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-36.cvc.smt2             |    2.233s | 31.484MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop22-2-11-11-4-4-16.smt2 |    2.249s | 26.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.48.asp.smt2 |    2.251s | 55.6MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1001.smt2 |    2.253s | 23.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-10.induction.cvc.smt2 |    2.261s | 28.224MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.20.schur.lp.smt2  |    2.278s | 86.748MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/dimitri_yorick.57.steps.7.asp.smt2 |    2.289s | 73.828MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop36-2-18-18-4-4-12.smt2 |    2.289s | 28.708MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.48.lp.smt2 |    2.291s | 51.684MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_blmc004.smt2 |    2.298s | 45.44MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-38.cvc.smt2             |    2.306s | 32.196MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen85-1.smt2 |    2.310s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in01.smt2   |    2.312s | 44.812MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1053.smt2 |    2.316s | 22.94MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-15.smt2          |    2.319s | 28.848MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/26.400.graph.smt2              |    2.326s | 159.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/08.400.graph.smt2              |    2.330s | 151.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1052.smt2 |    2.332s | 22.352MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen93-1.smt2 |    2.344s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc003.smt2 |    2.345s | 50.204MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc004.smt2 |    2.345s | 51.732MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen99-1.smt2 |    2.351s | 122.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-39.cvc.smt2             |    2.362s | 32.048MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-16.smt2          |    2.385s | 29.076MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/22.600.graph.smt2              |    2.385s | 300.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen87-1.smt2 |    2.402s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-40.cvc.smt2             |    2.414s | 32.192MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/22.400.graph.smt2              |    2.414s | 160.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/07.400.graph.smt2              |    2.418s | 148.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-10.base.cvc.smt2     |    2.419s | 27.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_15/ckt_PROP1_tf_15.smt2   |    2.433s | 30.084MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop30-2-15-15-4-4-16.smt2 |    2.434s | 31.064MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.16.3.i.a.u.smt2     |    2.441s | 25.116MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/01.400.graph.smt2              |    2.442s | 153.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_blmc000.smt2 |    2.444s | 40.332MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-15-ninc.smt2 |    2.445s | 48.744MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen89-1.smt2 |    2.466s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.7.schur.lp.smt2   |    2.471s | 86.58MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/dimitri_yorick.55.steps.9.asp.smt2 |    2.473s | 44.088MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-9-ninc.smt2 |    2.481s | 31.156MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/11.400.graph.smt2              |    2.492s | 157.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen86-1.smt2 |    2.494s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_live_bgmc003.smt2 |    2.497s | 25.98MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc002.smt2 |    2.516s | 24.972MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.74.steps.13.asp.smt2 |    2.519s | 46.424MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-11.induction.cvc.smt2 |    2.532s | 28.924MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/14.400.graph.smt2              |    2.538s | 151.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-42.cvc.smt2             |    2.546s | 32.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.17.schur.lp.smt2  |    2.566s | 87.384MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-41.cvc.smt2             |    2.585s | 32.908MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-17.smt2          |    2.594s | 29.72MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.5.schur.lp.smt2   |    2.595s | 86.492MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc003.smt2 |    2.599s | 41.368MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-9-PO4.smt2    |    2.600s | 49.552MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen86-1.smt2   |    2.607s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/10.400.graph.smt2              |    2.616s | 157.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop46-2-23-23-4-4-12.smt2 |    2.642s | 33.264MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_blmc004.smt2 |    2.660s | 24.988MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/20.400.graph.smt2              |    2.667s | 159.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc000.smt2 |    2.670s | 27.04MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/25.400.graph.smt2              |    2.670s | 150.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.60.asp.smt2 |    2.681s | 77.364MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.13.schur.lp.smt2  |    2.695s | 88.216MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-12.induction.cvc.smt2 |    2.703s | 29.624MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_live_blmc000.smt2 |    2.716s | 25.708MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen54-1.smt2 |    2.717s | 40.88MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/09.400.graph.smt2              |    2.722s | 168.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-11.base.cvc.smt2     |    2.725s | 28.772MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.44.asp.smt2 |    2.733s | 77.1MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/12.400.graph.smt2              |    2.760s | 155.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-44.cvc.smt2             |    2.768s | 34.704MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1054.smt2 |    2.772s | 23.032MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.11.asp.smt2 |    2.780s | 78.188MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1330.smt2 |    2.792s | 104.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1054.smt2 |    2.794s | 22.196MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/29.400.graph.smt2              |    2.803s | 162.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan938.smt2 |    2.806s | 38.224MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/15.8.schur.lp.smt2   |    2.813s | 80.24MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1053.smt2 |    2.827s | 23.072MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-48.cvc.smt2             |    2.832s | 36.588MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_0_mkspan1012.smt2 |    2.839s | 22.696MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.40.steps.14.asp.smt2 |    2.855s | 49.588MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-19.smt2          |    2.870s | 29.952MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.36.steps.10.asp.smt2 |    2.881s | 46.316MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-45.cvc.smt2             |    2.886s | 35.6MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1057.smt2 |    2.896s | 23.26MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-9-ninc.smt2  |    2.897s | 31.12MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-18.smt2          |    2.899s | 29.62MiB| unsat | 0 |  |
|non-incremental/QF_IDL/cellar/scen07.smt2                    |    2.914s | 54.684MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.45.asp.smt2 |    2.916s | 77.116MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.12.x.12.r.3.274440616.806497.data_k=4_l=3_unsat.gph.smt2 |    2.922s | 79.704MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-9-ninc.smt2 |    2.927s | 31.728MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc000.smt2 |    2.944s | 41.04MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-10-PO4.smt2   |    2.953s | 51.676MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop10-4-5-5-4-4-32.smt2 |    2.955s | 25.592MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1289.smt2 |    2.966s | 103.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1268.smt2 |    2.980s | 100.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan919.smt2 |    3.001s | 38.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc004.smt2 |    3.005s | 27.112MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.29.steps.11.asp.smt2 |    3.005s | 44.24MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen87-1.smt2   |    3.012s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-13.induction.cvc.smt2 |    3.012s | 30.012MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-43.cvc.smt2             |    3.014s | 34.32MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen95-1.smt2 |    3.017s | 122.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop30-2-15-15-2-4-9.smt2 |    3.038s | 26.892MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-47.cvc.smt2             |    3.049s | 36.676MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-46.cvc.smt2             |    3.063s | 35.896MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-20.smt2          |    3.071s | 30.4MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc002.smt2 |    3.074s | 36.448MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc001.smt2 |    3.096s | 55.592MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.31.asp.smt2 |    3.111s | 77.256MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen98-1.smt2 |    3.129s | 122.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_15/ckt_PROP3_tf_15.smt2   |    3.129s | 31.988MiB| unsat | 0 |  |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling143.smt2   |    3.149s | 26.784MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc005.smt2 |    3.153s | 61.82MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-9-ninc.smt2 |    3.158s | 32.968MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-14.induction.cvc.smt2 |    3.161s | 31.08MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1412.smt2 |    3.164s | 103.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc004.smt2 |    3.177s | 25.54MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1045.smt2 |    3.184s | 22.488MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen45-1.smt2 |    3.203s | 40.192MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop44-2-22-22-4-4-12.smt2 |    3.242s | 32.7MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-11-PO4.smt2   |    3.280s | 53.764MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/10.500.graph.smt2              |    3.289s | 178.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan906.smt2 |    3.305s | 37.804MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.12.asp.smt2 |    3.318s | 80.036MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc005.smt2 |    3.321s | 26.072MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1296.smt2 |    3.328s | 99.388MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/23.500.graph.smt2              |    3.330s | 172.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=7.smt2 |    3.332s | 47.128MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.3.schur.lp.smt2   |    3.338s | 88.268MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/22.500.graph.smt2              |    3.347s | 174.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.17.2.i.a.u.smt2     |    3.350s | 27.004MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i15.smt2      |    3.352s | 52.672MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-15.induction.cvc.smt2 |    3.372s | 33.068MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.57.steps.15.asp.smt2 |    3.386s | 50.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.14.schur.lp.smt2  |    3.396s | 86.58MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/02.500.graph.smt2              |    3.416s | 175.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-12.base.cvc.smt2     |    3.425s | 30.14MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_15/ckt_PROP8_tf_15.smt2   |    3.426s | 30.516MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop26-2-13-13-2-4-9.smt2 |    3.439s | 25.732MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=16-height=16-density=0.01-run=5.smt2 |    3.488s | 34.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/21.500.graph.smt2              |    3.492s | 173.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_19.lp.smt2 |    3.496s | 30.944MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc003.smt2 |    3.508s | 25.68MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/03.500.graph.smt2              |    3.525s | 181.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.10.x.10.r.2.565627391.127944.data_k=4_l=6_unsat.gph.smt2 |    3.525s | 81.372MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc000.smt2 |    3.528s | 25.528MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/20.500.graph.smt2              |    3.529s | 174.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop24-2-12-12-4-4-16.smt2 |    3.548s | 28.088MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=15-height=15-density=0.01-run=4.smt2 |    3.552s | 34.488MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1253.smt2 |    3.560s | 93.828MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.12.schur.lp.smt2  |    3.561s | 87.3MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_15/ckt_PROP5_tf_15.smt2   |    3.570s | 35.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan891.smt2 |    3.579s | 37.984MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-49.cvc.smt2             |    3.581s | 37.72MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721345259.dat.smt2 |    3.592s | 50.88MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc004.smt2 |    3.603s | 62.832MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/15.500.graph.smt2              |    3.606s | 173.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1258.smt2 |    3.618s | 102.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-16.induction.cvc.smt2 |    3.662s | 32.596MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=3.smt2 |    3.690s | 46.792MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1401.smt2 |    3.692s | 95.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.12.x.12.r.4.274529373.784913.data_k=4_l=4_sat.gph.smt2 |    3.694s | 140.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=16-height=16-density=0.01-run=1.smt2 |    3.708s | 34.188MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/11.500.graph.smt2              |    3.716s | 176.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1588.smt2 |    3.724s | 111.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1447.smt2 |    3.771s | 100.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1352.smt2 |    3.785s | 90.272MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1600.smt2 |    3.785s | 109.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop10-4-5-5-2-4-24.smt2 |    3.795s | 26.668MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/16.700.graph.smt2              |    3.800s | 358.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1562.smt2 |    3.830s | 104.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-17.induction.cvc.smt2 |    3.831s | 33.308MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen92-1.smt2 |    3.842s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/14.500.graph.smt2              |    3.846s | 179.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1335.smt2 |    3.860s | 97.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan900.smt2 |    3.866s | 37.484MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/27.500.graph.smt2              |    3.867s | 181.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_20_100_1235851242_0_k=3_v=15_e=25_sat.gph.smt2 |    3.886s | 35.088MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1013.smt2 |    3.891s | 23.644MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721325133.dat.smt2 |    3.891s | 47.876MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_blmc001.smt2 |    3.902s | 51.996MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1247.smt2 |    3.915s | 90.412MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc002.smt2 |    3.924s | 26.676MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1260.smt2 |    3.939s | 97.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc006.smt2 |    3.945s | 26.876MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1339.smt2 |    3.959s | 91.76MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/16.500.graph.smt2              |    3.966s | 182.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.6.schur.lp.smt2   |    3.967s | 88.5MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/12.500.graph.smt2              |    3.969s | 173.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1576.smt2 |    3.976s | 115.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1214.smt2 |    3.981s | 81.528MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1536.smt2 |    3.986s | 107.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1321.smt2 |    3.992s | 97.556MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/04.500.graph.smt2              |    4.000s | 185.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-13.base.cvc.smt2     |    4.013s | 31.348MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1375.smt2 |    4.016s | 114.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1413.smt2 |    4.032s | 108.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1570.smt2 |    4.036s | 113.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-18.induction.cvc.smt2 |    4.042s | 34.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1266.smt2 |    4.044s | 87.516MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc006.smt2 |    4.048s | 72.476MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc004.smt2 |    4.050s | 51.204MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/19.500.graph.smt2              |    4.084s | 190.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1422.smt2 |    4.094s | 92.52MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/18.500.graph.smt2              |    4.109s | 188.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.14.10.i.a.u.smt2    |    4.119s | 27.324MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1525.smt2 |    4.126s | 111.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_65_500_1235857888_0_k=6_sat.gph.smt2 |    4.132s | 32.184MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1547.smt2 |    4.145s | 117.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1405.smt2 |    4.154s | 106.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1258.smt2 |    4.171s | 98.5MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b01_tf_20/ckt_PROP0_tf_20.smt2   |    4.181s | 32.712MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1297.smt2 |    4.244s | 93.92MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.3.tweaked.3.asp.smt2 |    4.248s | 249.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc005.smt2 |    4.253s | 68.832MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc005.smt2 |    4.279s | 30.064MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=19-height=19-density=0.01-run=4.smt2 |    4.286s | 48.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-14.base.cvc.smt2     |    4.308s | 32.38MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-19.induction.cvc.smt2 |    4.319s | 34.532MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen76-1.smt2 |    4.339s | 69.86MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1570.smt2 |    4.345s | 113.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/26.500.graph.smt2              |    4.386s | 189.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/16.400.graph.smt2              |    4.392s | 167.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/07.500.graph.smt2              |    4.397s | 183.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/30.500.graph.smt2              |    4.417s | 191.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.1.tweaked.5.asp.smt2 |    4.426s | 301.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1340.smt2 |    4.440s | 102.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_10_mkspan902.smt2 |    4.449s | 38.912MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1289.smt2 |    4.456s | 106.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.0.tweaked.3.asp.smt2 |    4.495s | 308.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-20.induction.cvc.smt2 |    4.498s | 35.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.18.schur.lp.smt2  |    4.501s | 88.248MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen91-1.smt2 |    4.503s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen100-1.smt2 |    4.535s | 122.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/28.500.graph.smt2              |    4.554s | 189.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen67-1.smt2   |    4.562s | 68.576MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/05.500.graph.smt2              |    4.564s | 194.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1246.smt2 |    4.577s | 94.992MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop18-2-9-9-2-4-9.smt2   |    4.600s | 24.796MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/24.500.graph.smt2              |    4.604s | 192.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1370.smt2 |    4.609s | 98.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1009.smt2 |    4.609s | 23.404MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/29.500.graph.smt2              |    4.611s | 186.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/26.800.graph.smt2              |    4.631s | 520.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1266.smt2 |    4.643s | 91.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/scen09.smt2                    |    4.660s | 67.012MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1259.smt2 |    4.661s | 89.268MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc002.smt2 |    4.662s | 76.172MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-9-ninc.smt2 |    4.670s | 35.572MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/01.500.graph.smt2              |    4.676s | 187.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/17.500.graph.smt2              |    4.678s | 188.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-15.base.cvc.smt2     |    4.680s | 33.344MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/14.800.graph.smt2              |    4.703s | 527.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-21.induction.cvc.smt2 |    4.712s | 37.072MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen79-1.smt2 |    4.715s | 70.224MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc004.smt2 |    4.719s | 26.252MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc007.smt2 |    4.724s | 27.452MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.30_7.smt2  |    4.734s | 133.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.41.asp.smt2 |    4.734s | 88.98MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.12.x.12.r.4.274529373.784913.data_k=3_l=3_unsat.gph.smt2 |    4.752s | 134.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1276.smt2 |    4.763s | 90.076MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/08.500.graph.smt2              |    4.770s | 201.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/06.500.graph.smt2              |    4.783s | 189.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.35.asp.smt2 |    4.786s | 91.576MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen77-1.smt2   |    4.814s | 70.032MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/09.500.graph.smt2              |    4.816s | 192.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1323.smt2 |    4.833s | 90.676MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc007.smt2 |    4.865s | 82.148MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.5.tweaked.4.asp.smt2 |    4.910s | 305.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/15.4.schur.lp.smt2   |    4.919s | 80.788MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1261.smt2 |    4.928s | 95.888MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-22.induction.cvc.smt2 |    4.934s | 38.048MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_21_150_1235870252_0_k=6_v=5_e=25_sat.gph.smt2 |    4.936s | 103.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.16.5.i.a.u.smt2     |    4.937s | 26.676MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.2.schur.lp.smt2   |    4.938s | 88.28MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/25.500.graph.smt2              |    4.964s | 200.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.47.asp.smt2 |    4.976s | 87.956MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1249.smt2 |    4.980s | 93.54MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1251.smt2 |    4.982s | 97.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/13.500.graph.smt2              |    4.984s | 191.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-9-ninc.smt2 |    4.994s | 34.344MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc001.smt2 |    4.997s | 55.596MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1057.smt2 |    5.004s | 23.812MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.17.3.i.a.u.smt2     |    5.004s | 26.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen26-1.smt2 |    5.004s | 21.316MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen24-1.smt2 |    5.004s | 21.276MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen20-1.smt2 |    5.004s | 20.812MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop38-2-19-19-4-4-11.smt2 |    5.004s | 29.148MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1054.smt2 |    5.005s | 23.816MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1038.smt2 |    5.005s | 23.56MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1054.smt2 |    5.005s | 23.408MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1006.smt2 |    5.005s | 24.304MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1055.smt2 |    5.005s | 24.968MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1002.smt2 |    5.005s | 24.02MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1011.smt2 |    5.005s | 23.764MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1051.smt2 |    5.005s | 23.696MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1003.smt2 |    5.005s | 23.704MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1024.smt2 |    5.005s | 24.092MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1048.smt2 |    5.005s | 23.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1045.smt2 |    5.005s | 23.676MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1010.smt2 |    5.005s | 23.86MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1052.smt2 |    5.005s | 23.552MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.13.2.i.a.u.smt2     |    5.005s | 25.832MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.17.5.i.a.u.smt2     |    5.005s | 27.432MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.18.3.i.a.u.smt2     |    5.005s | 27.308MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.18.5.i.a.u.smt2     |    5.005s | 27.26MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.15.2.i.a.u.smt2     |    5.005s | 26.252MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc004.smt2 |    5.005s | 31.552MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc007.smt2 |    5.005s | 30.004MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc005.smt2 |    5.005s | 29.504MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc004.smt2 |    5.005s | 29.964MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc000.smt2 |    5.005s | 27.824MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc009.smt2 |    5.005s | 31.156MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc006.smt2 |    5.005s | 30.184MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc007.smt2 |    5.005s | 27.136MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc008.smt2 |    5.005s | 27.424MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc011.smt2 |    5.005s | 28.068MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc009.smt2 |    5.005s | 27.888MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc010.smt2 |    5.005s | 28.004MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc002.smt2 |    5.005s | 26.94MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc003.smt2 |    5.005s | 28.032MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc006.smt2 |    5.005s | 32.2MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc005.smt2 |    5.005s | 26.56MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc005.smt2 |    5.005s | 30.892MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/min_max/MinMax_live_blmc002.smt2 |    5.005s | 28.148MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop18-2-9-9-2-4-12.smt2 |    5.005s | 27.044MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop24-2-12-12-2-4-12.smt2 |    5.005s | 29.028MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop28-2-14-14-2-4-12.smt2 |    5.005s | 29.672MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop16-2-8-8-2-4-12.smt2 |    5.005s | 26.264MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop12-4-6-6-4-4-32.smt2 |    5.005s | 28.512MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop16-4-8-8-2-4-24.smt2 |    5.005s | 31.824MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop12-4-6-6-2-4-24.smt2 |    5.005s | 28.312MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop30-2-15-15-2-4-12.smt2 |    5.005s | 31.924MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop8-2-4-4-2-4-12.smt2 |    5.005s | 25.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop16-4-8-8-4-4-32.smt2 |    5.005s | 32.164MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen33-1.smt2 |    5.005s | 39.432MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen42-1.smt2 |    5.005s | 40.368MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen27-1.smt2 |    5.005s | 25.656MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen21-1.smt2 |    5.005s | 20.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen18-1.smt2 |    5.005s | 20.68MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen29-1.smt2 |    5.005s | 26.476MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen22-1.smt2 |    5.005s | 21.132MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen39-1.smt2   |    5.005s | 27.64MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c96.smt2      |    5.005s | 30.332MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c48.smt2      |    5.005s | 30.828MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c65.smt2      |    5.005s | 30.792MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-30.base.cvc.smt2     |    5.005s | 34.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-24.induction.cvc.smt2 |    5.005s | 33.564MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-23.base.cvc.smt2     |    5.005s | 33.084MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_25/ckt_PROP1_tf_25.smt2   |    5.005s | 36.284MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling140.smt2   |    5.005s | 27.28MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling141.smt2   |    5.005s | 27.068MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling120.smt2   |    5.005s | 26.78MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_65_500_1235857888_0_k=5_unsat.gph.smt2 |    5.005s | 30.688MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_90_600_1235859689_0_k=6_unsat.gph.smt2 |    5.005s | 32.144MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_150_500_1235354638_0_k=15_unsat.gph.smt2 |    5.005s | 37.256MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_55_250_1235855873_0_k=8_sat.gph.smt2 |    5.005s | 27.812MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_60_400_1235843083_0_k=5_unsat.gph.smt2 |    5.005s | 29.956MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_80_500_1235848939_0_k=9_sat.gph.smt2 |    5.005s | 31.556MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_15_75_1235849326_0_k=3_v=7_e=20_unsat.gph.smt2 |    5.005s | 32.524MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_3.lp.smt2 |    5.005s | 30.992MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_9.lp.smt2 |    5.005s | 30.328MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_17.lp.smt2 |    5.005s | 36.204MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_8.lp.smt2 |    5.005s | 36.844MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_8.lp.smt2 |    5.005s | 30.964MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_6.lp.smt2 |    5.005s | 30.68MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_2.lp.smt2 |    5.005s | 30.736MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_13.lp.smt2 |    5.005s | 30.316MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_14.lp.smt2 |    5.005s | 36.932MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop42-2-21-21-4-4-12.smt2 |    5.005s | 32.556MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop20-2-10-10-4-4-11.smt2 |    5.005s | 27.036MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop42-2-21-21-2-4-9.smt2 |    5.005s | 32.592MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop52-2-26-26-4-4-11.smt2 |    5.005s | 35.768MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop32-2-16-16-4-4-11.smt2 |    5.005s | 27.132MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop30-2-15-15-4-4-11.smt2 |    5.005s | 26.984MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1012.smt2 |    5.006s | 23.628MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1016.smt2 |    5.006s | 23.792MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1008.smt2 |    5.006s | 24.364MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1055.smt2 |    5.006s | 23.732MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1053.smt2 |    5.006s | 23.648MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1041.smt2 |    5.006s | 23.524MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1018.smt2 |    5.006s | 23.344MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1051.smt2 |    5.006s | 23.984MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1015.smt2 |    5.006s | 23.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1010.smt2 |    5.006s | 23.924MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1051.smt2 |    5.006s | 23.716MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1004.smt2 |    5.006s | 23.832MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1048.smt2 |    5.006s | 23.816MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.16.10.i.a.u.smt2    |    5.006s | 30.424MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.18.10.i.a.u.smt2    |    5.006s | 32.74MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.18.2.i.a.u.smt2     |    5.006s | 28.26MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.14.2.i.a.u.smt2     |    5.006s | 25.788MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc008.smt2 |    5.006s | 29.444MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc003.smt2 |    5.006s | 30.4MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc003.smt2 |    5.006s | 28.944MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc002.smt2 |    5.006s | 28.192MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc005.smt2 |    5.006s | 36.1MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc002.smt2 |    5.006s | 28.932MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc006.smt2 |    5.006s | 31.276MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc005.smt2 |    5.006s | 30.448MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc004.smt2 |    5.006s | 29.296MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc006.smt2 |    5.006s | 27.1MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc009.smt2 |    5.006s | 28.148MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc006.smt2 |    5.006s | 33.188MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc008.smt2 |    5.006s | 28.152MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc004.smt2 |    5.006s | 29.688MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop38-2-19-19-2-4-12.smt2 |    5.006s | 36.628MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop32-2-16-16-4-4-16.smt2 |    5.006s | 32.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop40-2-20-20-2-4-12.smt2 |    5.006s | 37.828MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop14-4-7-7-2-4-24.smt2 |    5.006s | 29.94MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop14-4-7-7-4-4-32.smt2 |    5.006s | 29.564MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop20-2-10-10-2-4-12.smt2 |    5.006s | 26.984MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop4-4-2-2-2-4-24.smt2 |    5.006s | 30.56MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop38-2-19-19-4-4-16.smt2 |    5.006s | 36.708MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop8-4-4-4-2-4-24.smt2 |    5.006s | 26.7MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop18-4-9-9-2-4-24.smt2 |    5.006s | 34.004MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop14-2-7-7-2-4-12.smt2 |    5.006s | 27.384MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop18-4-9-9-4-4-32.smt2 |    5.006s | 34.504MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop26-2-13-13-4-4-16.smt2 |    5.006s | 30.112MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop32-2-16-16-2-4-12.smt2 |    5.006s | 32.744MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop20-4-10-10-2-4-24.smt2 |    5.006s | 36.932MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop36-2-18-18-4-4-16.smt2 |    5.006s | 35.232MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop28-2-14-14-4-4-16.smt2 |    5.006s | 30.236MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop26-2-13-13-2-4-12.smt2 |    5.006s | 29.372MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop36-2-18-18-2-4-12.smt2 |    5.006s | 35.232MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen38-1.smt2 |    5.006s | 40.028MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen31-1.smt2 |    5.006s | 39.448MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen30-1.smt2 |    5.006s | 26.484MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen32-1.smt2 |    5.006s | 39.464MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen40-1.smt2 |    5.006s | 40.592MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen35-1.smt2 |    5.006s | 39.632MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen37-1.smt2 |    5.006s | 40.2MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen41-1.smt2 |    5.006s | 40.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen36-1.smt2 |    5.006s | 39.936MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen16-1.smt2 |    5.006s | 20.556MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c75.smt2      |    5.006s | 48.016MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c98.smt2      |    5.006s | 32.756MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c89.smt2      |    5.006s | 34.692MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c60.smt2      |    5.006s | 30.204MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c64.smt2      |    5.006s | 30.22MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c90.smt2      |    5.006s | 35.06MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c92.smt2      |    5.006s | 30.84MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c95.smt2      |    5.006s | 30.172MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c56.smt2      |    5.006s | 30.268MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-26.base.cvc.smt2     |    5.006s | 34.232MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-30.induction.cvc.smt2 |    5.006s | 35.156MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-25.induction.cvc.smt2 |    5.006s | 33.868MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-18.base.cvc.smt2     |    5.006s | 36.6MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-35.base.cvc.smt2     |    5.006s | 51.28MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-22.base.cvc.smt2     |    5.006s | 32.828MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-21.base.cvc.smt2     |    5.006s | 37.44MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-24.base.cvc.smt2     |    5.006s | 33.46MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-28.induction.cvc.smt2 |    5.006s | 34.624MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-31.base.cvc.smt2     |    5.006s | 35.008MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-29.base.cvc.smt2     |    5.006s | 34.8MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-25.base.cvc.smt2     |    5.006s | 33.988MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-29.induction.cvc.smt2 |    5.006s | 34.768MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-27.base.cvc.smt2     |    5.006s | 34.44MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-26.induction.cvc.smt2 |    5.006s | 34.432MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-17.base.cvc.smt2     |    5.006s | 35.304MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-23.induction.cvc.smt2 |    5.006s | 37.364MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-28.base.cvc.smt2     |    5.006s | 34.656MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling110.smt2   |    5.006s | 26.68MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling138.smt2   |    5.006s | 27.228MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling105.smt2   |    5.006s | 26.98MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling130.smt2   |    5.006s | 27.056MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-13-ninc.smt2 |    5.006s | 38.3MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-12-ninc.smt2 |    5.006s | 37.668MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-11-ninc.smt2 |    5.006s | 35.192MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-11-ninc.smt2 |    5.006s | 37.472MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-10-ninc.smt2 |    5.006s | 35.348MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-10-ninc.smt2 |    5.006s | 35.28MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-11-ninc.smt2 |    5.006s | 35.432MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-10-ninc.smt2 |    5.006s | 36.34MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_50_250_1235842610_0_k=6_unsat.gph.smt2 |    5.006s | 27.2MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_80_500_1235848939_0_k=6_unsat.gph.smt2 |    5.006s | 31.068MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_70_250_1235844252_0_k=10_unsat.gph.smt2 |    5.006s | 29.012MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_50_250_1235345753_0_k=6_unsat.gph.smt2 |    5.006s | 27.876MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_70_250_1235844252_0_k=13_sat.gph.smt2 |    5.006s | 29.136MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=16-height=16-density=0.01-run=4.smt2 |    5.006s | 39.148MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=16-height=16-density=0.01-run=3.smt2 |    5.006s | 38.288MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721315836.dat.smt2 |    5.006s | 50.364MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=4.smt2 |    5.006s | 46.904MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=10.smt2 |    5.006s | 47.896MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_21_150_1235870252_0_k=3_v=10_e=20_unsat.gph.smt2 |    5.006s | 49.904MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_6.lp.smt2 |    5.006s | 37.02MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_1.lp.smt2 |    5.006s | 31.52MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_15.lp.smt2 |    5.006s | 36.048MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_11.lp.smt2 |    5.006s | 36.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_7.lp.smt2 |    5.006s | 31.056MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop40-2-20-20-4-4-11.smt2 |    5.006s | 29.836MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop40-2-20-20-2-4-9.smt2 |    5.006s | 30.984MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop12-2-6-6-2-4-9.smt2   |    5.006s | 26.22MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop56-2-28-28-4-4-12.smt2 |    5.006s | 39.892MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop22-2-11-11-4-4-11.smt2 |    5.006s | 26.56MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop16-2-8-8-4-4-11.smt2  |    5.006s | 29.42MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop48-2-24-24-2-4-9.smt2 |    5.006s | 35.344MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop54-2-27-27-4-4-12.smt2 |    5.006s | 38.34MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan918.smt2 |    5.007s | 37.292MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.15.10.i.a.u.smt2    |    5.007s | 29.364MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/diamonds/diamonds.17.10.i.a.u.smt2    |    5.007s | 31.096MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc003.smt2 |    5.007s | 48.796MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc006.smt2 |    5.007s | 47.856MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc004.smt2 |    5.007s | 50.388MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc011.smt2 |    5.007s | 32.616MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc000.smt2 |    5.007s | 49.036MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc010.smt2 |    5.007s | 32.136MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc009.smt2 |    5.007s | 47.276MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc007.smt2 |    5.007s | 34.328MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc010.smt2 |    5.007s | 49.64MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc008.smt2 |    5.007s | 44.284MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc008.smt2 |    5.007s | 45.192MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc010.smt2 |    5.007s | 28.368MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc003.smt2 |    5.007s | 28.404MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_blmc002.smt2 |    5.007s | 66.684MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop22-4-11-11-4-4-32.smt2 |    5.007s | 49.04MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop50-2-25-25-2-4-12.smt2 |    5.007s | 55.152MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop42-2-21-21-2-4-12.smt2 |    5.007s | 40.152MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop24-4-12-12-4-4-32.smt2 |    5.007s | 52.012MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop46-2-23-23-4-4-16.smt2 |    5.007s | 51.616MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop40-2-20-20-4-4-16.smt2 |    5.007s | 38.008MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop22-4-11-11-2-4-24.smt2 |    5.007s | 48.936MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop34-2-17-17-2-4-12.smt2 |    5.007s | 33.84MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop46-2-23-23-2-4-12.smt2 |    5.007s | 51.94MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop42-2-21-21-4-4-16.smt2 |    5.007s | 40.528MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop24-4-12-12-2-4-24.smt2 |    5.007s | 52.1MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen28-1.smt2 |    5.007s | 25.764MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen52-1.smt2 |    5.007s | 67.784MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen39-1.smt2 |    5.007s | 40.176MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen53-1.smt2   |    5.007s | 40.888MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c37.smt2      |    5.007s | 50.748MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c52.smt2      |    5.007s | 33.968MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c74.smt2      |    5.007s | 34.372MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c79.smt2      |    5.007s | 32.664MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c08.smt2      |    5.007s | 52.34MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c83.smt2      |    5.007s | 32.92MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c00.smt2      |    5.007s | 51.496MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-35.induction.cvc.smt2 |    5.007s | 51.524MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-34.induction.cvc.smt2 |    5.007s | 51.368MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-36.induction.cvc.smt2 |    5.007s | 51.22MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-32.induction.cvc.smt2 |    5.007s | 51.64MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-33.induction.cvc.smt2 |    5.007s | 51.716MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-40.base.cvc.smt2     |    5.007s | 50.808MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-36.base.cvc.smt2     |    5.007s | 51.124MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-19.base.cvc.smt2     |    5.007s | 35.996MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-32.base.cvc.smt2     |    5.007s | 35.308MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-33.base.cvc.smt2     |    5.007s | 51.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-16.base.cvc.smt2     |    5.007s | 33.82MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-37.base.cvc.smt2     |    5.007s | 51.036MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-37.induction.cvc.smt2 |    5.007s | 51.468MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-31.induction.cvc.smt2 |    5.007s | 35.116MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-34.base.cvc.smt2     |    5.007s | 51.456MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-27.induction.cvc.smt2 |    5.007s | 34.536MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_20/ckt_PROP2_tf_20.smt2   |    5.007s | 33.392MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_30/ckt_PROP1_tf_30.smt2   |    5.007s | 38.3MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_25/ckt_PROP2_tf_25.smt2   |    5.007s | 34.876MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_25/ckt_PROP3_tf_25.smt2   |    5.007s | 34.66MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling139.smt2   |    5.007s | 27.5MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling142.smt2   |    5.007s | 27.276MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-10-ninc.smt2 |    5.007s | 36.104MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-10-ninc.smt2 |    5.007s | 34.92MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-12-ninc.smt2 |    5.007s | 39.156MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-12-ninc.smt2 |    5.007s | 36.2MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-11-ninc.smt2 |    5.007s | 36.52MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-13-ninc.smt2 |    5.007s | 38.336MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_55_250_1235855873_0_k=7_unsat.gph.smt2 |    5.007s | 28.176MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=19-height=19-density=0.01-run=1.smt2 |    5.007s | 48.088MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721301641.dat.smt2 |    5.007s | 50.416MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721259656.dat.smt2 |    5.007s | 50.744MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721332568.dat.smt2 |    5.007s | 49.372MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721326070.dat.smt2 |    5.007s | 50.248MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721303981.dat.smt2 |    5.007s | 50.516MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721329185.dat.smt2 |    5.007s | 49.948MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721325287.dat.smt2 |    5.007s | 50.516MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721262093.dat.smt2 |    5.007s | 49.492MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721347806.dat.smt2 |    5.007s | 50.744MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721326970.dat.smt2 |    5.007s | 50.792MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721327521.dat.smt2 |    5.007s | 50.588MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721325949.dat.smt2 |    5.007s | 48.916MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721343626.dat.smt2 |    5.007s | 50.74MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721310593.dat.smt2 |    5.007s | 50.524MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.37.steps.10.asp.smt2 |    5.007s | 45.252MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.63.steps.14.asp.smt2 |    5.007s | 50.52MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_20_100_1235851242_0_k=3_v=10_e=20_unsat.gph.smt2 |    5.007s | 35.052MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_10.lp.smt2 |    5.007s | 50.872MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_12.lp.smt2 |    5.007s | 36.912MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_5.lp.smt2 |    5.007s | 37.476MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_7.lp.smt2 |    5.007s | 37.324MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_7.lp.smt2 |    5.007s | 49.488MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_4.lp.smt2 |    5.007s | 48.836MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_8.lp.smt2 |    5.007s | 49.076MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_3.lp.smt2 |    5.007s | 36.504MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_2.lp.smt2 |    5.007s | 49.34MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_11.lp.smt2 |    5.007s | 49.756MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_9.lp.smt2 |    5.007s | 50.332MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_6.lp.smt2 |    5.007s | 49.968MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop28-2-14-14-4-4-11.smt2 |    5.007s | 26.044MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop26-2-13-13-4-4-11.smt2 |    5.007s | 26.14MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop58-2-29-29-4-4-12.smt2 |    5.007s | 42.132MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop50-2-25-25-4-4-11.smt2 |    5.007s | 34.852MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop52-2-26-26-2-4-9.smt2 |    5.007s | 36.628MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop50-2-25-25-2-4-9.smt2 |    5.007s | 35.724MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop50-2-25-25-4-4-12.smt2 |    5.007s | 36.376MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop60-2-30-30-2-4-9.smt2 |    5.007s | 50.268MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop42-2-21-21-4-4-11.smt2 |    5.007s | 31.16MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop46-2-23-23-2-4-9.smt2 |    5.007s | 33.764MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop36-2-18-18-2-4-9.smt2 |    5.007s | 29.124MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop54-2-27-27-2-4-9.smt2 |    5.007s | 38.228MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop46-2-23-23-4-4-11.smt2 |    5.007s | 33.044MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop48-2-24-24-4-4-11.smt2 |    5.007s | 33.792MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc005.smt2 |    5.008s | 52.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc007.smt2 |    5.008s | 53.648MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc008.smt2 |    5.008s | 57.576MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc003.smt2 |    5.008s | 58.424MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc007.smt2 |    5.008s | 92.728MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc002.smt2 |    5.008s | 60.332MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc005.smt2 |    5.008s | 58.824MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc009.smt2 |    5.008s | 64.576MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc007.smt2 |    5.008s | 49.364MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop52-2-26-26-2-4-12.smt2 |    5.008s | 58.228MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop34-2-17-17-4-4-16.smt2 |    5.008s | 33.916MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop48-2-24-24-4-4-16.smt2 |    5.008s | 53.532MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop28-4-14-14-4-4-32.smt2 |    5.008s | 59.332MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop50-2-25-25-4-4-16.smt2 |    5.008s | 56.988MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop54-2-27-27-2-4-12.smt2 |    5.008s | 58.104MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop20-4-10-10-4-4-32.smt2 |    5.008s | 36.8MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop54-2-27-27-4-4-16.smt2 |    5.008s | 59.732MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen58-1.smt2 |    5.008s | 68.884MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen45-1.smt2 |    5.008s | 66.868MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen43-1.smt2 |    5.008s | 66.824MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen46-1.smt2 |    5.008s | 66.884MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen47-1.smt2 |    5.008s | 67.012MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen49-1.smt2 |    5.008s | 67.4MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen34-1.smt2 |    5.008s | 39.52MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen56-1.smt2 |    5.008s | 68.288MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen57-1.smt2   |    5.008s | 41.7MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen65-1.smt2   |    5.008s | 68.152MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen50-1.smt2   |    5.008s | 40.504MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen60-1.smt2   |    5.008s | 67.636MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen56-1.smt2   |    5.008s | 41.232MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c57.smt2      |    5.008s | 47.108MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c73.smt2      |    5.008s | 30.18MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c78.smt2      |    5.008s | 36.952MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i16.smt2      |    5.008s | 53.504MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c68.smt2      |    5.008s | 55.292MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c04.smt2      |    5.008s | 53.968MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-38.induction.cvc.smt2 |    5.008s | 50.88MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-40.induction.cvc.smt2 |    5.008s | 50.636MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-39.induction.cvc.smt2 |    5.008s | 51.032MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-39.base.cvc.smt2     |    5.008s | 50.748MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-38.base.cvc.smt2     |    5.008s | 50.84MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_20/ckt_PROP8_tf_20.smt2   |    5.008s | 33.192MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_20/ckt_PROP5_tf_20.smt2   |    5.008s | 41.912MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_25/ckt_PROP5_tf_25.smt2   |    5.008s | 48.044MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-14-ninc.smt2 |    5.008s | 51.3MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_90_600_1235859689_0_k=10_sat.gph.smt2 |    5.008s | 32.344MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=18-height=18-density=0.01-run=3.smt2 |    5.008s | 47.264MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721284464.dat.smt2 |    5.008s | 50.576MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721277539.dat.smt2 |    5.008s | 50.608MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721349794.dat.smt2 |    5.008s | 49.472MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721310106.dat.smt2 |    5.008s | 50.612MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721350404.dat.smt2 |    5.008s | 50.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721246615.dat.smt2 |    5.008s | 50.568MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721328612.dat.smt2 |    5.008s | 49.712MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_25_300_1235843609_0_k=3_v=8_e=15_unsat.gph.smt2 |    5.008s | 72.236MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_14.lp.smt2 |    5.008s | 51.596MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop44-2-22-22-4-4-11.smt2 |    5.008s | 31.776MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop52-2-26-26-4-4-12.smt2 |    5.008s | 37.484MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop18-2-9-9-4-4-11.smt2  |    5.008s | 25.852MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop58-2-29-29-2-4-9.smt2 |    5.008s | 42.552MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop58-2-29-29-4-4-11.smt2 |    5.008s | 42.52MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1169.smt2 |    5.009s | 74.632MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc002.smt2 |    5.009s | 56.116MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc001.smt2 |    5.009s | 52.448MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc006.smt2 |    5.009s | 86.68MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc010.smt2 |    5.009s | 65.812MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc005.smt2 |    5.009s | 68.212MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc008.smt2 |    5.009s | 62.252MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc006.smt2 |    5.009s | 59.248MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc007.smt2 |    5.009s | 61.284MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc009.smt2 |    5.009s | 47.96MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop30-4-15-15-2-4-24.smt2 |    5.009s | 67.444MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop60-2-30-30-4-4-16.smt2 |    5.009s | 71.576MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop58-2-29-29-2-4-12.smt2 |    5.009s | 64.904MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop44-2-22-22-2-4-12.smt2 |    5.009s | 49.924MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop44-2-22-22-4-4-16.smt2 |    5.009s | 50.624MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop26-4-13-13-2-4-24.smt2 |    5.009s | 55.512MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop28-4-14-14-2-4-24.smt2 |    5.009s | 61.284MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop26-4-13-13-4-4-32.smt2 |    5.009s | 55.448MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop52-2-26-26-4-4-16.smt2 |    5.009s | 58.04MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop56-2-28-28-4-4-16.smt2 |    5.009s | 62.672MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop48-2-24-24-2-4-12.smt2 |    5.009s | 53.876MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen50-1.smt2 |    5.009s | 67.776MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen48-1.smt2 |    5.009s | 67.168MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen51-1.smt2 |    5.009s | 67.772MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen55-1.smt2 |    5.009s | 68.216MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen59-1.smt2 |    5.009s | 69.04MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen53-1.smt2 |    5.009s | 68.124MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen57-1.smt2 |    5.009s | 68.6MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen44-1.smt2 |    5.009s | 66.96MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen54-1.smt2 |    5.009s | 68.004MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen68-1.smt2   |    5.009s | 68.888MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen61-1.smt2   |    5.009s | 67.884MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen64-1.smt2   |    5.009s | 68.056MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen74-1.smt2   |    5.009s | 69.468MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen69-1.smt2   |    5.009s | 68.804MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen59-1.smt2   |    5.009s | 67.608MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c30.smt2      |    5.009s | 78.02MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c31.smt2      |    5.009s | 78.052MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c61.smt2      |    5.009s | 54.164MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c19.smt2      |    5.009s | 77.796MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c17.smt2      |    5.009s | 52.712MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i90.smt2      |    5.009s | 76.548MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i61.smt2      |    5.009s | 84.712MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c16.smt2      |    5.009s | 51.46MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c80.smt2      |    5.009s | 66.868MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c12.smt2      |    5.009s | 53.848MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c28.smt2      |    5.009s | 50.644MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c32.smt2      |    5.009s | 70.588MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c54.smt2      |    5.009s | 53.208MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/qlock/qlock-4-10-20.base.cvc.smt2     |    5.009s | 36.632MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_20/ckt_PROP1_tf_20.smt2   |    5.009s | 34.248MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_20/ckt_PROP3_tf_20.smt2   |    5.009s | 33.124MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_30/ckt_PROP2_tf_30.smt2   |    5.009s | 37.208MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_30/ckt_PROP3_tf_30.smt2   |    5.009s | 36.14MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_25/ckt_PROP8_tf_25.smt2   |    5.009s | 34.48MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=18-height=18-density=0.01-run=4.smt2 |    5.009s | 46.576MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721286911.dat.smt2 |    5.009s | 50.408MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721330060.dat.smt2 |    5.009s | 50.756MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721351180.dat.smt2 |    5.009s | 50.744MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_8.lp.smt2 |    5.009s | 82.46MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=8.smt2 |    5.009s | 80.232MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=150-density=0.1-instance=5.smt2 |    5.009s | 79.464MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=140-density=0.1-instance=4.smt2 |    5.009s | 77.88MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=2.smt2 |    5.009s | 47.488MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.37.steps.13.asp.smt2 |    5.009s | 74.492MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.76.steps.13.asp.smt2 |    5.009s | 74.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_24_250_1235873539_0_k=3_v=9_e=15_unsat.gph.smt2 |    5.009s | 65.592MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_25_300_1235843609_0_k=5_v=7_e=40_sat.gph.smt2 |    5.009s | 77.428MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/20.8.schur.lp.smt2   |    5.009s | 87.656MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop56-2-28-28-2-4-9.smt2 |    5.009s | 39.68MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop24-2-12-12-2-4-9.smt2 |    5.009s | 25.868MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop48-2-24-24-4-4-12.smt2 |    5.009s | 35.044MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop22-2-11-11-2-4-9.smt2 |    5.009s | 28.608MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop44-2-22-22-2-4-9.smt2 |    5.009s | 32.68MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop20-2-10-10-2-4-9.smt2 |    5.009s | 25.42MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1206.smt2 |    5.010s | 96.976MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1174.smt2 |    5.010s | 74.576MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1251.smt2 |    5.010s | 85.012MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1282.smt2 |    5.010s | 87.572MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1257.smt2 |    5.010s | 87.768MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1261.smt2 |    5.010s | 92.228MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1256.smt2 |    5.010s | 87.004MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1261.smt2 |    5.010s | 85.988MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc010.smt2 |    5.010s | 77.512MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc009.smt2 |    5.010s | 75.312MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc004.smt2 |    5.010s | 65.572MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc006.smt2 |    5.010s | 75.628MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc005.smt2 |    5.010s | 67.916MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc006.smt2 |    5.010s | 75.148MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc011.smt2 |    5.010s | 66.948MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc004.smt2 |    5.010s | 67.216MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc003.smt2 |    5.010s | 62.16MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc008.smt2 |    5.010s | 82.276MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc009.smt2 |    5.010s | 88.408MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/cellar/scen08.smt2                    |    5.010s | 84.776MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop32-4-16-16-4-4-32.smt2 |    5.010s | 86.62MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop30-4-15-15-4-4-32.smt2 |    5.010s | 66.044MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop60-2-30-30-2-4-12.smt2 |    5.010s | 68.94MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop36-4-18-18-2-4-24.smt2 |    5.010s | 94.212MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop42-4-21-21-2-4-24.smt2 |    5.010s | 81.248MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop56-2-28-28-2-4-12.smt2 |    5.010s | 65.668MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop40-4-20-20-2-4-24.smt2 |    5.010s | 80.404MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop58-2-29-29-4-4-16.smt2 |    5.010s | 64.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen76-1.smt2   |    5.010s | 69.868MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen62-1.smt2   |    5.010s | 67.964MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen72-1.smt2   |    5.010s | 68.992MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen73-1.smt2   |    5.010s | 69.188MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen78-1.smt2   |    5.010s | 70.128MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen81-1.smt2 |    5.010s | 70.3MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i53.smt2      |    5.010s | 80.96MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i05.smt2      |    5.010s | 80.32MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i25.smt2      |    5.010s | 78.696MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c85.smt2      |    5.010s | 78.38MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c21.smt2      |    5.010s | 66.832MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i31.smt2      |    5.010s | 79.64MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c20.smt2      |    5.010s | 52.648MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i17.smt2      |    5.010s | 94.024MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i13.smt2      |    5.010s | 81.268MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c09.smt2      |    5.010s | 65.392MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c03.smt2      |    5.010s | 88.948MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c49.smt2      |    5.010s | 84.744MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i10.smt2      |    5.010s | 89.244MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c77.smt2      |    5.010s | 78.116MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i83.smt2      |    5.010s | 79.292MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c88.smt2      |    5.010s | 70.956MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c86.smt2      |    5.010s | 78.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i06.smt2      |    5.010s | 77.144MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_30/ckt_PROP8_tf_30.smt2   |    5.010s | 36.028MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in03.smt2   |    5.010s | 86.424MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in02.smt2   |    5.010s | 55.944MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721297189.dat.smt2 |    5.010s | 50.84MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721319768.dat.smt2 |    5.010s | 50.504MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_9.lp.smt2 |    5.010s | 80.292MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_5.lp.smt2 |    5.010s | 79.54MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_0.lp.smt2 |    5.010s | 82.364MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_10.lp.smt2 |    5.010s | 85.804MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_11.lp.smt2 |    5.010s | 88.328MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_8.lp.smt2 |    5.010s | 83.46MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_12.lp.smt2 |    5.010s | 79.54MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_7.lp.smt2 |    5.010s | 80.32MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_4.lp.smt2 |    5.010s | 85.908MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_14.lp.smt2 |    5.010s | 81.36MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=7.smt2 |    5.010s | 76.128MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=140-density=0.1-instance=9.smt2 |    5.010s | 79.312MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sokoban/dimitri_yorick.51.steps.11.asp.smt2 |    5.010s | 73.62MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.37.steps.14.asp.smt2 |    5.010s | 74.168MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.48.asp.smt2 |    5.010s | 76.168MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.16.asp.smt2 |    5.010s | 77.248MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_20_100_1235402004_0_k=6_v=4_e=4_sat.gph.smt2 |    5.010s | 86.232MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/20.11.schur.lp.smt2  |    5.010s | 88.244MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.16.schur.lp.smt2  |    5.010s | 77.968MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.5.schur.lp.smt2   |    5.010s | 80.472MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop38-2-19-19-2-4-9.smt2 |    5.010s | 30.848MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop34-2-17-17-2-4-9.smt2 |    5.010s | 28.708MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop54-2-27-27-4-4-11.smt2 |    5.010s | 37.244MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop56-2-28-28-4-4-11.smt2 |    5.010s | 38.432MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop60-2-30-30-4-4-12.smt2 |    5.010s | 54.176MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop40-2-20-20-4-4-12.smt2 |    5.010s | 31.244MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop60-2-30-30-4-4-11.smt2 |    5.010s | 51.124MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1298.smt2 |    5.011s | 85.932MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1204.smt2 |    5.011s | 88.68MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1281.smt2 |    5.011s | 91.476MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1246.smt2 |    5.011s | 93.2MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1261.smt2 |    5.011s | 92.988MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1225.smt2 |    5.011s | 85.208MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1191.smt2 |    5.011s | 84.2MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1241.smt2 |    5.011s | 95.048MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1054.smt2 |    5.011s | 24.564MiB| timeout | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1303.smt2 |    5.011s | 98.252MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1250.smt2 |    5.011s | 86.96MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc007.smt2 |    5.011s | 75.652MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc009.smt2 |    5.011s | 83.78MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc006.smt2 |    5.011s | 99.6MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc005.smt2 |    5.011s | 93.608MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc010.smt2 |    5.011s | 93.132MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc003.smt2 |    5.011s | 86.008MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop44-4-22-22-4-4-32.smt2 |    5.011s | 82.62MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop34-4-17-17-2-4-24.smt2 |    5.011s | 94.716MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop40-4-20-20-4-4-32.smt2 |    5.011s | 80.424MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop46-4-23-23-2-4-24.smt2 |    5.011s | 86.824MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop48-4-24-24-2-4-24.smt2 |    5.011s | 94.164MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop44-4-22-22-2-4-24.smt2 |    5.011s | 82.78MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop42-4-21-21-4-4-32.smt2 |    5.011s | 81.252MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop46-4-23-23-4-4-32.smt2 |    5.011s | 87.004MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop48-4-24-24-4-4-32.smt2 |    5.011s | 94.296MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen73-1.smt2 |    5.011s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen72-1.smt2 |    5.011s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen79-1.smt2   |    5.011s | 70.172MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen63-1.smt2   |    5.011s | 67.964MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen58-1.smt2   |    5.011s | 41.424MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen81-1.smt2   |    5.011s | 70.308MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen75-1.smt2   |    5.011s | 69.804MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen66-1.smt2   |    5.011s | 68.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c05.smt2      |    5.011s | 62.264MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c01.smt2      |    5.011s | 67.64MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c82.smt2      |    5.011s | 100.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c91.smt2      |    5.011s | 74.908MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i04.smt2      |    5.011s | 88.52MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c18.smt2      |    5.011s | 77.948MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i11.smt2      |    5.011s | 81.188MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i09.smt2      |    5.011s | 87.912MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c06.smt2      |    5.011s | 69.704MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i36.smt2      |    5.011s | 82.152MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i30.smt2      |    5.011s | 79.656MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i37.smt2      |    5.011s | 79.14MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c70.smt2      |    5.011s | 86.636MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i95.smt2      |    5.011s | 87.884MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c07.smt2      |    5.011s | 91.792MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/RTCL/b13_tf_30/ckt_PROP5_tf_30.smt2   |    5.011s | 55.732MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z051.srs_slice-5_constraint-206813.smt2 |    5.011s | 93.52MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.12.x.12.r.3.274440616.806497.data_k=3_l=4_sat.gph.smt2 |    5.011s | 92.092MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=18-height=18-density=0.01-run=2.smt2 |    5.011s | 46.456MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/HamiltonianPath/random.5.lp.smt2  |    5.011s | 83.9MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_18.lp.smt2 |    5.011s | 86.548MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_11.lp.smt2 |    5.011s | 87.064MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_0.lp.smt2 |    5.011s | 85.156MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_16.lp.smt2 |    5.011s | 85.78MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_13.lp.smt2 |    5.011s | 89.5MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_12.lp.smt2 |    5.011s | 80.54MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_11.lp.smt2 |    5.011s | 85.276MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_7.lp.smt2 |    5.011s | 80.912MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_15.lp.smt2 |    5.011s | 85.776MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.42.asp.smt2 |    5.011s | 76.1MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.10.asp.smt2 |    5.011s | 93.12MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.49.asp.smt2 |    5.011s | 84.984MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.37.asp.smt2 |    5.011s | 92.596MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.59.asp.smt2 |    5.011s | 86.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.10.schur.lp.smt2  |    5.011s | 80.48MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.3.schur.lp.smt2   |    5.011s | 80.924MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.14.schur.lp.smt2  |    5.011s | 80.42MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.17.schur.lp.smt2  |    5.011s | 80.628MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.1.schur.lp.smt2   |    5.011s | 78.74MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.20.schur.lp.smt2  |    5.011s | 80.084MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop36-2-18-18-4-4-11.smt2 |    5.011s | 28.144MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop24-2-12-12-4-4-11.smt2 |    5.011s | 26.22MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1296.smt2 |    5.012s | 97.324MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1246.smt2 |    5.012s | 95.272MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1243.smt2 |    5.012s | 86.096MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1276.smt2 |    5.012s | 90.84MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1155.smt2 |    5.012s | 97.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1170.smt2 |    5.012s | 94.22MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1248.smt2 |    5.012s | 95.86MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1242.smt2 |    5.012s | 87.62MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1243.smt2 |    5.012s | 98.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1157.smt2 |    5.012s | 96.82MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1180.smt2 |    5.012s | 88.828MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1178.smt2 |    5.012s | 95.388MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1171.smt2 |    5.012s | 90.528MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop32-4-16-16-2-4-24.smt2 |    5.012s | 90.736MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop38-4-19-19-2-4-24.smt2 |    5.012s | 100.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop38-4-19-19-4-4-32.smt2 |    5.012s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen78-1.smt2 |    5.012s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen70-1.smt2 |    5.012s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen75-1.smt2 |    5.012s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen68-1.smt2 |    5.012s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen71-1.smt2 |    5.012s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen67-1.smt2 |    5.012s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen61-1.smt2 |    5.012s | 118.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen62-1.smt2 |    5.012s | 118.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen84-1.smt2 |    5.012s | 123.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen64-1.smt2 |    5.012s | 118.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen66-1.smt2 |    5.012s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen69-1.smt2 |    5.012s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen84-1.smt2   |    5.012s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen89-1.smt2   |    5.012s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen71-1.smt2   |    5.012s | 69.1MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i64.smt2      |    5.012s | 80.632MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c26.smt2      |    5.012s | 100.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c24.smt2      |    5.012s | 95.748MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i88.smt2      |    5.012s | 86.944MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i18.smt2      |    5.012s | 79.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c11.smt2      |    5.012s | 91.516MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c99.smt2      |    5.012s | 102.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i14.smt2      |    5.012s | 77.308MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Waldmann_r6.srs_slice-4_constraint-151140.smt2 |    5.012s | 76.688MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z064.srs_slice-6_constraint-209485.smt2 |    5.012s | 96.056MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z047.srs_slice-7_constraint-251639.smt2 |    5.012s | 100.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.32_7.smt2  |    5.012s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/HamiltonianPath/random.2.lp.smt2  |    5.012s | 82.864MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/HamiltonianPath/random.8.lp.smt2  |    5.012s | 82.856MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a5.8.80.asp.smt2         |    5.012s | 97.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init8.smt2     |    5.012s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_9.lp.smt2 |    5.012s | 83.364MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_6.lp.smt2 |    5.012s | 89.32MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_4.lp.smt2 |    5.012s | 80.404MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_3.lp.smt2 |    5.012s | 81.9MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_14.lp.smt2 |    5.012s | 79.976MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_4.lp.smt2 |    5.012s | 84.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_5.lp.smt2 |    5.012s | 81.424MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/dom_rand_70_300_1155482584_3.lp.smt2 |    5.012s | 83.696MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.40.asp.smt2 |    5.012s | 87.648MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.54.asp.smt2 |    5.012s | 89.676MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.11.asp.smt2 |    5.012s | 86.664MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.43.asp.smt2 |    5.012s | 85.948MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.19.asp.smt2 |    5.012s | 88.264MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.54.asp.smt2 |    5.012s | 82.972MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.20.asp.smt2 |    5.012s | 91.688MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_25_200_1235404333_0_k=5_v=5_e=4_unsat.gph.smt2 |    5.012s | 100.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.13.schur.lp.smt2  |    5.012s | 80.34MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.6.schur.lp.smt2   |    5.012s | 80.532MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/job_shop/jobshop34-2-17-17-4-4-11.smt2 |    5.012s | 27.52MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1241.smt2 |    5.013s | 85.748MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1294.smt2 |    5.013s | 97.032MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1205.smt2 |    5.013s | 94.212MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1209.smt2 |    5.013s | 96.096MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1214.smt2 |    5.013s | 89.692MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1242.smt2 |    5.013s | 98.284MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1332.smt2 |    5.013s | 97.512MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1166.smt2 |    5.013s | 97.092MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1156.smt2 |    5.013s | 98.756MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1257.smt2 |    5.013s | 95.488MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1258.smt2 |    5.013s | 92.048MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc012.smt2 |    5.013s | 102.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc010.smt2 |    5.013s | 91.208MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc011.smt2 |    5.013s | 94.56MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc008.smt2 |    5.013s | 83.816MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop36-4-18-18-4-4-32.smt2 |    5.013s | 98.812MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop50-4-25-25-4-4-32.smt2 |    5.013s | 97.616MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen60-1.smt2 |    5.013s | 118.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen77-1.smt2 |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen76-1.smt2 |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen65-1.smt2 |    5.013s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen82-1.smt2 |    5.013s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen85-1.smt2   |    5.013s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen99-1.smt2   |    5.013s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen83-1.smt2   |    5.013s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen80-1.smt2   |    5.013s | 70.296MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen95-1.smt2   |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen94-1.smt2   |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i19.smt2      |    5.013s | 144.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c45.smt2      |    5.013s | 100.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i48.smt2      |    5.013s | 94.668MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i46.smt2      |    5.013s | 143.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c13.smt2      |    5.013s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c10.smt2      |    5.013s | 98.188MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z024.srs_slice-7_constraint-250889.smt2 |    5.013s | 98.652MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z058.srs_slice-8_constraint-227540.smt2 |    5.013s | 91.364MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z053.srs_slice-8_constraint-227740.smt2 |    5.013s | 93.892MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.10.x.10.b.5.a.25_sat.data.smt2 |    5.013s | 131.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a2.9.38.asp.smt2         |    5.013s | 96.908MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init13.smt2    |    5.013s | 128.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init4.smt2     |    5.013s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init7.smt2     |    5.013s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init2.smt2     |    5.013s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init15.smt2    |    5.013s | 126.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init11.smt2    |    5.013s | 128.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init12.smt2    |    5.013s | 128.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_17.lp.smt2 |    5.013s | 88.284MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=7.smt2 |    5.013s | 79.404MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.9.asp.smt2 |    5.013s | 76.112MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_24_250_1235873539_0_k=6_v=9_e=25_sat.gph.smt2 |    5.013s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/SchurNumbers/15.19.schur.lp.smt2  |    5.013s | 80.444MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1160.smt2 |    5.014s | 93.448MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1295.smt2 |    5.014s | 99.224MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1313.smt2 |    5.014s | 99.424MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc009.smt2 |    5.014s | 101.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc013.smt2 |    5.014s | 103.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc004.smt2 |    5.014s | 91.22MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc010.smt2 |    5.014s | 117.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc007.smt2 |    5.014s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop50-4-25-25-2-4-24.smt2 |    5.014s | 97.54MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop58-4-29-29-2-4-24.smt2 |    5.014s | 128.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen74-1.smt2 |    5.014s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen79-1.smt2 |    5.014s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen83-1.smt2 |    5.014s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen81-1.smt2 |    5.014s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen88-1.smt2   |    5.014s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen92-1.smt2   |    5.014s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen91-1.smt2   |    5.014s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen96-1.smt2   |    5.014s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen97-1.smt2 |    5.014s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen83-1.smt2 |    5.014s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen94-1.smt2 |    5.014s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c84.smt2      |    5.014s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c15.smt2      |    5.014s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c40.smt2      |    5.014s | 131.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i85.smt2      |    5.014s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c38.smt2      |    5.014s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i23.smt2      |    5.014s | 141.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c39.smt2      |    5.014s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c47.smt2      |    5.014s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i39.smt2      |    5.014s | 146.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i22.smt2      |    5.014s | 145.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c58.smt2      |    5.014s | 151.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z033.srs_slice-7_constraint-311148.smt2 |    5.014s | 117.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.10.x.10.r.3.1268203948.99614.data_k=2_l=5_sat.gph.smt2 |    5.014s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in04.smt2   |    5.014s | 96.732MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=32.smt2 |    5.014s | 140.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.10.x.10.b.5.a.35_sat.data.smt2 |    5.014s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.10.x.10.b.5.a.20_unsat.data.smt2 |    5.014s | 139.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init5.smt2     |    5.014s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init10.smt2    |    5.014s | 126.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=140-density=0.1-instance=7.smt2 |    5.014s | 78.14MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=140-density=0.1-instance=8.smt2 |    5.014s | 78.648MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc010.smt2 |    5.015s | 108.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc015.smt2 |    5.015s | 124.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc009.smt2 |    5.015s | 105.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc008.smt2 |    5.015s | 106.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop34-4-17-17-4-4-32.smt2 |    5.015s | 93.4MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop60-4-30-30-4-4-32.smt2 |    5.015s | 130.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen80-1.smt2 |    5.015s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen90-1.smt2   |    5.015s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen97-1.smt2   |    5.015s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c66.smt2      |    5.015s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i27.smt2      |    5.015s | 144.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i74.smt2      |    5.015s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c35.smt2      |    5.015s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i40.smt2      |    5.015s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i38.smt2      |    5.015s | 146.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c50.smt2      |    5.015s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i92.smt2      |    5.015s | 144.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i26.smt2      |    5.015s | 144.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c36.smt2      |    5.015s | 151.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i47.smt2      |    5.015s | 146.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c34.smt2      |    5.015s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c63.smt2      |    5.015s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c71.smt2      |    5.015s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c97.smt2      |    5.015s | 117.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i20.smt2      |    5.015s | 146.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c81.smt2      |    5.015s | 154.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c41.smt2      |    5.015s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i43.smt2      |    5.015s | 146.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i21.smt2      |    5.015s | 144.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c55.smt2      |    5.015s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c53.smt2      |    5.015s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c93.smt2      |    5.015s | 141.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i28.smt2      |    5.015s | 144.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i32.smt2      |    5.015s | 146.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i33.smt2      |    5.015s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i24.smt2      |    5.015s | 151.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/HofWald_3.srs_slice-7_constraint-402641.smt2 |    5.015s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/relative_zr10.srs_slice-5_constraint-295501.smt2 |    5.015s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/secret06_torpa_secr5.srs_slice-8_constraint-389123.smt2 |    5.015s | 127.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=32.smt2 |    5.015s | 140.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=26.smt2 |    5.015s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=27.smt2 |    5.015s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=26.smt2 |    5.015s | 135.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=30.smt2 |    5.015s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=28.smt2 |    5.015s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init9.smt2     |    5.015s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init3.smt2     |    5.015s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15puzzle_ins.lp.smt2     |    5.015s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init6.smt2     |    5.015s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=3.smt2 |    5.015s | 76.408MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ChannelRouting/channrlRoute.in6.smt2 |    5.015s | 123.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc008.smt2 |    5.016s | 102.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc016.smt2 |    5.016s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc014.smt2 |    5.016s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc011.smt2 |    5.016s | 114.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop54-4-27-27-4-4-32.smt2 |    5.016s | 148.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop52-4-26-26-4-4-32.smt2 |    5.016s | 153.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop54-4-27-27-2-4-24.smt2 |    5.016s | 146.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop56-4-28-28-2-4-24.smt2 |    5.016s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop58-4-29-29-4-4-32.smt2 |    5.016s | 129.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop56-4-28-28-4-4-32.smt2 |    5.016s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop60-4-30-30-2-4-24.smt2 |    5.016s | 130.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop52-4-26-26-2-4-24.smt2 |    5.016s | 153.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen100-1.smt2  |    5.016s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c62.smt2      |    5.016s | 131.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i02.smt2      |    5.016s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c29.smt2      |    5.016s | 131.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c69.smt2      |    5.016s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i65.smt2      |    5.016s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i07.smt2      |    5.016s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i69.smt2      |    5.016s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c02.smt2      |    5.016s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c46.smt2      |    5.016s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c42.smt2      |    5.016s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i58.smt2      |    5.016s | 151.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i76.smt2      |    5.016s | 141.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i03.smt2      |    5.016s | 139.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i41.smt2      |    5.016s | 142.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i00.smt2      |    5.016s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c25.smt2      |    5.016s | 150.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i42.smt2      |    5.016s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c14.smt2      |    5.016s | 154.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i01.smt2      |    5.016s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c22.smt2      |    5.016s | 154.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i44.smt2      |    5.016s | 147.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Marche_turing_copy.srs_slice-7_constraint-442642.smt2 |    5.016s | 130.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Marche_turing_copy.srs_slice-6_constraint-467782.smt2 |    5.016s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/secret05_aprove3.srs_slice-7_constraint-468811.smt2 |    5.016s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=29.smt2 |    5.016s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=28.smt2 |    5.016s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=24.smt2 |    5.016s | 135.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=24.smt2 |    5.016s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=31.smt2 |    5.016s | 142.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=2.smt2 |    5.016s | 79.6MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=5.smt2 |    5.016s | 46.952MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=4.smt2 |    5.016s | 79.604MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc015.smt2 |    5.017s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen93-1.smt2   |    5.017s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/n_queen/queen98-1.smt2   |    5.017s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i75.smt2      |    5.017s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c59.smt2      |    5.017s | 154.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c94.smt2      |    5.017s | 142.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i29.smt2      |    5.017s | 146.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i08.smt2      |    5.017s | 140.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i35.smt2      |    5.017s | 139.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c23.smt2      |    5.017s | 98.672MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i34.smt2      |    5.017s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c43.smt2      |    5.017s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i45.smt2      |    5.017s | 147.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c51.smt2      |    5.017s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=27.smt2 |    5.017s | 135.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=25.smt2 |    5.017s | 135.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=29.smt2 |    5.017s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=31.smt2 |    5.017s | 142.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=31.smt2 |    5.017s | 140.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=32.smt2 |    5.017s | 142.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=26.smt2 |    5.017s | 135.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=25.smt2 |    5.017s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=140-density=0.1-instance=2.smt2 |    5.017s | 78.604MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=5.smt2 |    5.017s | 76.564MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in9.smt2 |    5.017s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in8.smt2 |    5.017s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in10.smt2 |    5.017s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1201.smt2 |    5.018s | 93.288MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc017.smt2 |    5.018s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc014.smt2 |    5.018s | 145.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc012.smt2 |    5.018s | 127.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c44.smt2      |    5.018s | 153.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i89.smt2      |    5.018s | 155.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c33.smt2      |    5.018s | 170.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c72.smt2      |    5.018s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i60.smt2      |    5.018s | 163.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i54.smt2      |    5.018s | 140.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c67.smt2      |    5.018s | 167.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=28.smt2 |    5.018s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=29.smt2 |    5.018s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=30.smt2 |    5.018s | 140.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=27.smt2 |    5.018s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in4.smt2            |    5.018s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=150-density=0.1-instance=2.smt2 |    5.018s | 80.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=10.smt2 |    5.018s | 79.4MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen96-1.smt2 |    5.019s | 227.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen94-1.smt2 |    5.019s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen93-1.smt2 |    5.019s | 227.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen88-1.smt2 |    5.019s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen85-1.smt2 |    5.019s | 225.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c87.smt2      |    5.019s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i94.smt2      |    5.019s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i80.smt2      |    5.019s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i49.smt2      |    5.019s | 163.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i78.smt2      |    5.019s | 139.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in05.smt2   |    5.019s | 139.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=24.smt2 |    5.019s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=30.smt2 |    5.019s | 140.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init14.smt2    |    5.019s | 128.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in7.smt2            |    5.019s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc018.smt2 |    5.020s | 153.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc016.smt2 |    5.020s | 163.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen98-1.smt2 |    5.020s | 228.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen91-1.smt2 |    5.020s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen90-1.smt2 |    5.020s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen92-1.smt2 |    5.020s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen63-1.smt2 |    5.020s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i98.smt2      |    5.020s | 147.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/fuzzy-matrix/Marche_turing_mult.srs_slice-8_constraint-726108.smt2 |    5.020s | 171.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=25.smt2 |    5.020s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=135-density=0.1-instance=7.smt2 |    5.020s | 76.652MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_30_300_1235855358_0_k=6_v=6_e=30_sat.gph.smt2 |    5.020s | 193.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc013.smt2 |    5.021s | 127.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen86-1.smt2 |    5.021s | 225.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen89-1.smt2 |    5.021s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen99-1.smt2 |    5.021s | 228.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen100-1.smt2 |    5.021s | 229.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i59.smt2      |    5.021s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in9.smt2            |    5.021s | 166.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in5.smt2            |    5.021s | 163.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=135-density=0.1-instance=2.smt2 |    5.021s | 76.532MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen87-1.smt2 |    5.022s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen95-1.smt2 |    5.022s | 227.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.13.x.13.r.3.541669225.993881.data_k=2_l=6_sat.gph.smt2 |    5.022s | 150.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.10.x.10.r.3.1268203948.99614.data_k=4_l=7_sat.gph.smt2 |    5.022s | 150.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen97-1.smt2 |    5.023s | 228.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in06.smt2   |    5.023s | 175.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in8.smt2            |    5.023s | 164.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=150-density=0.1-instance=10.smt2 |    5.023s | 79.8MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in7.smt2 |    5.023s | 247.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i68.smt2      |    5.024s | 253.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i55.smt2      |    5.024s | 271.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i50.smt2      |    5.025s | 249.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i66.smt2      |    5.025s | 250.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i91.smt2      |    5.025s | 253.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c76.smt2      |    5.025s | 249.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i87.smt2      |    5.025s | 143.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i67.smt2      |    5.025s | 258.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.12.x.12.b.5.a.20_unsat.data.smt2 |    5.025s | 243.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in10.smt2           |    5.025s | 167.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in4.smt2 |    5.025s | 233.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i79.smt2      |    5.026s | 273.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i70.smt2      |    5.026s | 249.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i93.smt2      |    5.026s | 249.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i62.smt2      |    5.026s | 262.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/31.500.graph.smt2              |    5.026s | 196.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.73_7.smt2  |    5.026s | 245.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.70_7.smt2  |    5.026s | 245.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.80_7.smt2  |    5.026s | 255.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.90_7.smt2  |    5.026s | 266.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=5.smt2 |    5.026s | 80.168MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in5.smt2 |    5.026s | 245.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i84.smt2      |    5.027s | 255.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i56.smt2      |    5.027s | 260.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c27.smt2      |    5.027s | 249.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i81.smt2      |    5.027s | 270.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i52.smt2      |    5.027s | 265.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.14.x.14.r.3.886831626.391915.data_k=3_l=5_sat.gph.smt2 |    5.027s | 253.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.87_7.smt2  |    5.027s | 264.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.77_7.smt2  |    5.027s | 248.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i82.smt2      |    5.028s | 268.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i57.smt2      |    5.028s | 280.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i71.smt2      |    5.028s | 257.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/28.600.graph.smt2              |    5.028s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.83_7.smt2  |    5.028s | 258.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.97_7.smt2  |    5.028s | 275.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.113_7.smt2 |    5.028s | 293.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.12.x.12.b.5.a.15_unsat.data.smt2 |    5.028s | 244.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=7-height=7-colours=11.smt2 |    5.028s | 266.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i12.smt2      |    5.029s | 258.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/03.600.graph.smt2              |    5.029s | 286.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/14.600.graph.smt2              |    5.029s | 287.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a3.3.2.asp.smt2          |    5.029s | 286.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a3.3.0.asp.smt2          |    5.029s | 269.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=7-height=7-colours=14.smt2 |    5.029s | 275.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=7-height=7-colours=12.smt2 |    5.029s | 265.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i51.smt2      |    5.030s | 258.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i96.smt2      |    5.030s | 261.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/25.600.graph.smt2              |    5.030s | 285.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/27.600.graph.smt2              |    5.030s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.14.x.14.r.3.886831626.391915.data_k=2_l=6_sat.gph.smt2 |    5.030s | 269.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.93_7.smt2  |    5.030s | 269.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.13.x.13.b.5.a.15_sat.data.smt2 |    5.030s | 260.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.13.x.13.b.7.a.30_sat.data.smt2 |    5.030s | 253.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.13.x.13.b.7.a.10_unsat.data.smt2 |    5.030s | 255.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i63.smt2      |    5.031s | 268.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i86.smt2      |    5.031s | 275.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/15.600.graph.smt2              |    5.031s | 303.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/06.600.graph.smt2              |    5.031s | 283.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/13.600.graph.smt2              |    5.031s | 284.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/30.600.graph.smt2              |    5.031s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/26.600.graph.smt2              |    5.031s | 303.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/31.600.graph.smt2              |    5.031s | 285.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.127_7.smt2 |    5.031s | 314.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.110_7.smt2 |    5.031s | 293.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.13.x.13.b.7.a.15_sat.data.smt2 |    5.031s | 253.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in3.smt2 |    5.031s | 234.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i72.smt2      |    5.032s | 269.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/09.600.graph.smt2              |    5.032s | 283.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/07.600.graph.smt2              |    5.032s | 286.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/02.600.graph.smt2              |    5.032s | 285.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.15.x.15.r.4.10790636.1242605.data_k=4_l=4_sat.gph.smt2 |    5.032s | 263.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.120_7.smt2 |    5.032s | 307.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.0.tweaked.5.asp.smt2 |    5.032s | 318.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=4.smt2 |    5.032s | 76.412MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=7-height=7-colours=13.smt2 |    5.032s | 269.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i77.smt2      |    5.033s | 277.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/19.600.graph.smt2              |    5.033s | 277.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/17.600.graph.smt2              |    5.033s | 282.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/10.600.graph.smt2              |    5.033s | 300.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.14.x.14.b.8.a.40_unsat.data.smt2 |    5.033s | 289.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.13.x.13.b.5.a.30_sat.data.smt2 |    5.033s | 261.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=7-height=7-colours=15.smt2 |    5.033s | 278.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/04.600.graph.smt2              |    5.034s | 287.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/23.600.graph.smt2              |    5.034s | 289.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/11.600.graph.smt2              |    5.034s | 297.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.8.tweaked.1.asp.smt2 |    5.034s | 321.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.5.tweaked.2.asp.smt2 |    5.034s | 314.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/16.600.graph.smt2              |    5.035s | 299.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/15.700.graph.smt2              |    5.035s | 324.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/12.600.graph.smt2              |    5.035s | 304.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/13.700.graph.smt2              |    5.035s | 357.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/20.600.graph.smt2              |    5.035s | 310.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.14.x.14.b.8.a.20_unsat.data.smt2 |    5.035s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.4.tweaked.4.asp.smt2 |    5.035s | 326.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.5.tweaked.5.asp.smt2 |    5.035s | 317.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/08.600.graph.smt2              |    5.036s | 283.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/21.600.graph.smt2              |    5.036s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/19.700.graph.smt2              |    5.036s | 345.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/29.600.graph.smt2              |    5.036s | 285.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/27.700.graph.smt2              |    5.036s | 344.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.15.x.15.b.10.a.30_sat.data.smt2 |    5.036s | 304.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.15.x.15.b.10.a.20_sat.data.smt2 |    5.036s | 301.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.3.asp.smt2          |    5.036s | 327.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=150-density=0.1-instance=3.smt2 |    5.036s | 80.432MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/18.800.graph.smt2              |    5.037s | 361.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/22.700.graph.smt2              |    5.037s | 348.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/30.700.graph.smt2              |    5.037s | 347.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/12.700.graph.smt2              |    5.037s | 345.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.15.x.15.b.10.a.10_unsat.data.smt2 |    5.037s | 304.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.14.x.14.b.8.a.30_unsat.data.smt2 |    5.037s | 286.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.4.tweaked.5.asp.smt2 |    5.037s | 347.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/05.600.graph.smt2              |    5.038s | 300.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/09.700.graph.smt2              |    5.038s | 356.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/11.700.graph.smt2              |    5.038s | 346.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/01.600.graph.smt2              |    5.038s | 299.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i73.smt2      |    5.039s | 260.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/05.700.graph.smt2              |    5.039s | 347.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/07.700.graph.smt2              |    5.039s | 334.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/02.700.graph.smt2              |    5.039s | 345.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/21.700.graph.smt2              |    5.039s | 343.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/01.700.graph.smt2              |    5.039s | 346.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/29.700.graph.smt2              |    5.040s | 375.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/17.700.graph.smt2              |    5.040s | 349.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/08.700.graph.smt2              |    5.040s | 356.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/18.600.graph.smt2              |    5.041s | 298.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/24.600.graph.smt2              |    5.041s | 299.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/25.700.graph.smt2              |    5.042s | 359.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/20.700.graph.smt2              |    5.042s | 355.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/04.700.graph.smt2              |    5.042s | 375.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/10.700.graph.smt2              |    5.043s | 355.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/06.700.graph.smt2              |    5.045s | 325.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/03.700.graph.smt2              |    5.045s | 324.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i99.smt2      |    5.046s | 535.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i97.smt2      |    5.046s | 500.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in08.smt2   |    5.047s | 445.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/24.700.graph.smt2              |    5.048s | 357.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/14.700.graph.smt2              |    5.049s | 345.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in07.smt2   |    5.049s | 492.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=8-height=8-colours=13.smt2 |    5.049s | 475.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=15.smt2 |    5.050s | 468.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/23.800.graph.smt2              |    5.051s | 525.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.16.x.16.b.10.a.25_unsat.data.smt2 |    5.052s | 491.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/26.700.graph.smt2              |    5.053s | 335.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.16.x.16.b.10.a.20_unsat.data.smt2 |    5.053s | 490.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/16.800.graph.smt2              |    5.054s | 533.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.17.x.17.b.10.a.25_unsat.data.smt2 |    5.054s | 525.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/24.800.graph.smt2              |    5.055s | 555.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/15.800.graph.smt2              |    5.055s | 514.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.16.x.16.b.5.a.30_sat.data.smt2 |    5.055s | 528.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=10.smt2 |    5.055s | 533.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=8-height=8-colours=12.smt2 |    5.055s | 473.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=7.smt2 |    5.055s | 558.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/31.800.graph.smt2              |    5.056s | 545.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/30.800.graph.smt2              |    5.056s | 548.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/18.700.graph.smt2              |    5.057s | 346.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/10.800.graph.smt2              |    5.057s | 546.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.15.x.15.b.11.25.a.45_sat.data.smt2 |    5.057s | 475.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=8.smt2 |    5.057s | 554.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/19.800.graph.smt2              |    5.058s | 552.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/31.700.graph.smt2              |    5.058s | 357.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/27.800.graph.smt2              |    5.058s | 551.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/09.800.graph.smt2              |    5.059s | 541.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/13.800.graph.smt2              |    5.059s | 550.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/12.800.graph.smt2              |    5.059s | 550.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.16.x.16.b.5.a.25_sat.data.smt2 |    5.059s | 526.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=14.smt2 |    5.059s | 444.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/11.800.graph.smt2              |    5.061s | 555.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/03.800.graph.smt2              |    5.061s | 525.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/23.700.graph.smt2              |    5.064s | 356.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/17.800.graph.smt2              |    5.064s | 548.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/02.800.graph.smt2              |    5.064s | 539.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/20.800.graph.smt2              |    5.064s | 552.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=12.smt2 |    5.065s | 543.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/29.800.graph.smt2              |    5.066s | 546.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=8-height=8-colours=15.smt2 |    5.066s | 489.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/08.800.graph.smt2              |    5.067s | 556.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/01.800.graph.smt2              |    5.067s | 526.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/WireRouting/wire.15.x.15.b.2.a.25_sat.data.smt2 |    5.067s | 483.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=11.smt2 |    5.067s | 533.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/06.800.graph.smt2              |    5.069s | 532.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=13.smt2 |    5.070s | 867.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/07.800.graph.smt2              |    5.072s | 548.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/04.800.graph.smt2              |    5.072s | 547.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in10.smt2   |    5.072s | 873.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/DisjunctiveScheduling/disjunctiveScheduling.in1.smt2 |    5.072s | 900.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=7.smt2 |    5.072s | 942.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=9.smt2 |    5.072s | 562.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/05.800.graph.smt2              |    5.073s | 545.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=13.smt2 |    5.073s | 557.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=8.smt2 |    5.073s | 941.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=9.smt2 |    5.073s | 921.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=6.smt2 |    5.074s | 546.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=8-height=8-colours=11.smt2 |    5.074s | 474.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/21.800.graph.smt2              |    5.075s | 512.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_18_18_04.lp.smt2   |    5.076s | 871.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=8-height=8-colours=14.smt2 |    5.076s | 479.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/25.800.graph.smt2              |    5.077s | 547.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in09.smt2   |    5.077s | 926.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/28.800.graph.smt2              |    5.078s | 549.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=5.smt2 |    5.078s | 943.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=12.smt2 |    5.078s | 875.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/22.800.graph.smt2              |    5.080s | 548.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_20_20_04.lp.smt2   |    5.080s | 900.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/parity/28.700.graph.smt2              |    5.082s | 512.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_20_20_16.lp.smt2   |    5.082s | 900.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=11.smt2 |    5.091s | 879.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=15.smt2 |    5.092s | 868.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=10.smt2 |    5.100s | 882.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/DisjunctiveScheduling/disjunctiveScheduling.in8.smt2 |    5.116s | 1729.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_19_19_14.lp.smt2   |    5.123s | 875.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/DisjunctiveScheduling/disjunctiveScheduling.in9.smt2 |    5.124s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/DisjunctiveScheduling/disjunctiveScheduling.in7.smt2 |    5.127s | 1732.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_20_20_15.lp.smt2   |    5.136s | 881.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_18_18_14.lp.smt2   |    5.138s | 871.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_18_18_11.lp.smt2   |    5.140s | 871.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_9.smt2 |    5.149s | 1460.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_8.smt2 |    5.150s | 1478.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_5.smt2 |    5.150s | 1435.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_7.smt2 |    5.150s | 1440.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_1.smt2 |    5.151s | 1509.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_15.lp.smt2   |    5.152s | 1742.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_12.lp.smt2   |    5.153s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_6.smt2 |    5.154s | 1460.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_2.smt2 |    5.156s | 1468.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_3.smt2 |    5.156s | 1478.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_4.smt2 |    5.160s | 1446.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_13.lp.smt2   |    5.160s | 1728.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_18.lp.smt2   |    5.172s | 903.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_17_17_09.lp.smt2   |    5.173s | 870.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_17_17_07.lp.smt2   |    5.178s | 870.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_10.smt2 |    5.179s | 1440.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_17_17_02.lp.smt2   |    5.179s | 870.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_19_19_15.lp.smt2   |    5.184s | 874.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_19_19_16.lp.smt2   |    5.184s | 875.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_19_19_17.lp.smt2   |    5.184s | 875.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_18_18_13.lp.smt2   |    5.185s | 871.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_19_19_19.lp.smt2   |    5.186s | 875.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_19.lp.smt2   |    5.198s | 1743.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_05.lp.smt2   |    5.204s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_08.lp.smt2   |    5.205s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_17.lp.smt2   |    5.206s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_07.lp.smt2   |    5.212s | 1747.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_11.lp.smt2   |    5.243s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_09.lp.smt2   |    5.247s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_19.lp.smt2   |    5.250s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_01.lp.smt2   |    5.271s | 1751.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_16.lp.smt2   |    5.292s | 1752.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969971978-1-run-all-qjbqfe |
