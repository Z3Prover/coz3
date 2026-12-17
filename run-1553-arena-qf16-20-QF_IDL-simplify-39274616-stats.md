# .

* SAT 904
* UNSAT 579
* TIMEOUT 0
* UNKNOWN 0

* ERRORS 1045 (signal-15:1045)

# Meta data

<pre>
Ramon benchmark for Z3
-
Experiment date and time: 2026-12-17 04:43:12 UTC
Job description: Paired simplify/arena-simplify comparison; QF_IDL; pinned Z3; 5s; benchmarks-qf.txt categories 16-20
Job tag: arena-qf16-20-QF_IDL-simplify-39274616
Runner: rise-runner-2
Z3 repo: Z3Prover/z3
Z3 commit: 392746168c5f11dde560c758f010554c40188f3c
Z3 branch: arena
Z3 options: "-T:5 -st model_validate=true tactic.arena_simplify=false"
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
|non-incremental/QF_IDL/mathsat/fischer/FISCHER1-1-ninc.smt2  |    0.023s | 20.016MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen6-1.smt2 |    0.023s | 20.02MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen4-1.smt2 |    0.023s | 20.048MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen4-1.smt2 |    0.024s | 19.852MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen5-1.smt2    |    0.024s | 19.828MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc000.smt2 |    0.024s | 20.008MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc001.smt2 |    0.024s | 19.896MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc000.smt2 |    0.024s | 19.92MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen3-1.smt2 |    0.025s | 20.008MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen5-1.smt2 |    0.025s | 19.848MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen2-1.smt2 |    0.025s | 20.024MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen5-1.smt2 |    0.025s | 19.856MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen4-1.smt2    |    0.025s | 19.924MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen8-1.smt2    |    0.025s | 20.132MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_blmc000.smt2 |    0.025s | 20.136MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_bgmc002.smt2 |    0.025s | 20.116MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc001.smt2 |    0.025s | 19.888MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop2-2-1-1-4-4-12.smt2   |    0.025s | 20.884MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-1-ninc.smt2  |    0.026s | 20.248MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen8-1.smt2 |    0.026s | 20.588MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen11-1.smt2 |    0.026s | 20.072MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen9-1.smt2 |    0.026s | 19.908MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen3-1.smt2    |    0.026s | 19.796MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen11-1.smt2   |    0.026s | 20.372MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_safe_bgmc000.smt2 |    0.026s | 20.212MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_live_blmc000.smt2 |    0.026s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_bgmc000.smt2 |    0.026s | 20.036MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_bgmc000.smt2 |    0.026s | 19.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_live_bgmc000.smt2 |    0.026s | 20.176MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_bgmc003.smt2 |    0.026s | 20.216MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc001.smt2 |    0.026s | 19.988MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc000.smt2 |    0.026s | 19.856MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop2-2-1-1-2-4-12.smt2 |    0.026s | 20.472MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in1.smt2            |    0.026s | 20.184MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-1-ninc.smt2  |    0.027s | 20.336MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER3-1-ninc.smt2  |    0.027s | 20.348MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER1-2-ninc.smt2  |    0.027s | 20.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-1.smt2  |    0.027s | 20.076MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-1.smt2    |    0.027s | 20.036MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen3-1.smt2 |    0.027s | 19.92MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen8-1.smt2 |    0.027s | 20.088MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen7-1.smt2 |    0.027s | 19.88MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen9-1.smt2 |    0.027s | 20.008MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen6-1.smt2 |    0.027s | 20.096MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen7-1.smt2    |    0.027s | 20.084MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen10-1.smt2   |    0.027s | 20.012MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen13-1.smt2   |    0.027s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_blmc000.smt2 |    0.027s | 20.224MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_bgmc002.smt2 |    0.027s | 20.16MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_bgmc001.smt2 |    0.027s | 20.404MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_live_bgmc003.smt2 |    0.027s | 20.312MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_bgmc000.smt2 |    0.027s | 20.292MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc000.smt2 |    0.027s | 19.972MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_bgmc001.smt2 |    0.027s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_safe_bgmc001.smt2 |    0.027s | 20.308MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop2-4-1-1-2-4-24.smt2 |    0.027s | 20.516MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in2.smt2            |    0.027s | 20.404MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/railroad/RailRoad_neg_0.smt2      |    0.027s | 20.86MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER2-1-ninc.smt2  |    0.028s | 20.296MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-1-ninc.smt2  |    0.028s | 20.216MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen13-1.smt2 |    0.028s | 20.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen13-1.smt2 |    0.028s | 20.332MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen12-1.smt2 |    0.028s | 20.472MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen14-1.smt2   |    0.028s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_live_bgmc002.smt2 |    0.028s | 20.148MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_bgmc005.smt2 |    0.028s | 20.316MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_live_bgmc002.smt2 |    0.028s | 20.496MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc002.smt2 |    0.028s | 20.528MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop2-4-1-1-4-4-32.smt2 |    0.028s | 20.508MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-1-ninc.smt2  |    0.029s | 20.396MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen15-1.smt2 |    0.029s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen16-1.smt2   |    0.029s | 20.256MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen15-1.smt2   |    0.029s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc002.smt2 |    0.029s | 20.64MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_safe_bgmc001.smt2 |    0.029s | 20.272MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_bgmc002.smt2 |    0.029s | 20.58MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_bgmc001.smt2 |    0.029s | 19.888MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_bgmc003.smt2 |    0.029s | 20.564MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_prefix_sum/ParallelPrefixSum_safe_bgmc001.smt2 |    0.029s | 20.164MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_bgmc000.smt2 |    0.029s | 19.952MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc001.smt2 |    0.029s | 19.86MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_bgmc001.smt2 |    0.029s | 20.008MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_bgmc000.smt2 |    0.029s | 20.032MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_live_bgmc000.smt2 |    0.029s | 20.064MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop6-2-3-3-4-4-11.smt2   |    0.029s | 20.532MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/railroad/RailRoad1_neg_3.smt2     |    0.029s | 20.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/misc/ring2-10.smt2                |    0.029s | 20.616MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-1-ninc.smt2  |    0.030s | 20.42MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER4-1-ninc.smt2  |    0.030s | 20.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-5.smt2    |    0.030s | 20.768MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-2.smt2  |    0.030s | 20.4MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-3.smt2  |    0.030s | 20.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen2-1.smt2 |    0.030s | 19.848MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen14-1.smt2 |    0.030s | 20.388MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen17-1.smt2   |    0.030s | 20.276MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen19-1.smt2   |    0.030s | 20.348MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc000.smt2 |    0.030s | 20.588MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_safe_bgmc002.smt2 |    0.030s | 20.484MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_prefix_sum/ParallelPrefixSum_safe_bgmc000.smt2 |    0.030s | 20.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_blmc000.smt2 |    0.030s | 20.704MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc000.smt2 |    0.030s | 20.64MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_safe_bgmc000.smt2 |    0.030s | 19.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_live_bgmc002.smt2 |    0.030s | 20.524MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc002.smt2 |    0.030s | 20.368MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop4-2-2-2-4-4-16.smt2 |    0.030s | 20.612MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop4-2-2-2-2-4-12.smt2 |    0.030s | 20.688MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/cache_neg.1step.smt2     |    0.030s | 20.056MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER2-3-ninc.smt2  |    0.031s | 20.716MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-1-ninc.smt2 |    0.031s | 20.512MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-1-ninc.smt2 |    0.031s | 20.6MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-2-PO3.smt2    |    0.031s | 20.94MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen17-1.smt2 |    0.031s | 20.452MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_safe_blmc000.smt2 |    0.031s | 20.756MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_bgmc004.smt2 |    0.031s | 20.44MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_bgmc002.smt2 |    0.031s | 20.212MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_live_blmc000.smt2 |    0.031s | 20.848MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc003.smt2 |    0.031s | 20.388MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_bgmc002.smt2 |    0.031s | 20.452MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc003.smt2 |    0.031s | 20.776MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/railroad/RailRoad_neg_2.smt2      |    0.031s | 20.744MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/railroad/RailRoad1_neg_4.smt2     |    0.031s | 20.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-2-ninc.smt2  |    0.032s | 21.092MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-1-ninc.smt2 |    0.032s | 20.684MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-2-PO2.smt2    |    0.032s | 20.172MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-2.smt2    |    0.032s | 20.492MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-3.smt2    |    0.032s | 20.54MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-4.smt2  |    0.032s | 20.728MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen17-1.smt2 |    0.032s | 20.412MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen18-1.smt2 |    0.032s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc003.smt2 |    0.032s | 20.748MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/fast_max/FastMax_live_bgmc000.smt2 |    0.032s | 19.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_bgmc003.smt2 |    0.032s | 20.616MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_bgmc004.smt2 |    0.032s | 20.396MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop2-2-1-1-2-4-12.smt2   |    0.032s | 20.368MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER3-2-ninc.smt2  |    0.033s | 20.58MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-6.smt2  |    0.033s | 20.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen11-1.smt2 |    0.033s | 20.004MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_bgmc003.smt2 |    0.033s | 20.908MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_bgmc000.smt2 |    0.033s | 20.164MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_bgmc002.smt2 |    0.033s | 20.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc000.smt2 |    0.033s | 20.496MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_live_blmc000.smt2 |    0.033s | 20.52MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc000.smt2 |    0.033s | 20.692MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop8-2-4-4-4-4-11.smt2   |    0.033s | 20.972MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop4-2-2-2-4-4-11.smt2   |    0.033s | 20.292MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_11.smt2 |    0.033s | 20.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER3-3-ninc.smt2  |    0.034s | 20.96MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-2-ninc.smt2  |    0.034s | 21.032MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-1.smt2           |    0.034s | 20.408MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-2.smt2           |    0.034s | 20.596MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen16-1.smt2 |    0.034s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen12-1.smt2   |    0.034s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen21-1.smt2   |    0.034s | 20.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen9-1.smt2    |    0.034s | 19.996MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc002.smt2 |    0.034s | 21.264MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc002.smt2 |    0.034s | 20.364MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_blmc003.smt2 |    0.034s | 20.516MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_safe_bgmc002.smt2 |    0.034s | 20.628MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/misc/2ba.smt2                     |    0.034s | 20.848MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-7.smt2  |    0.035s | 20.864MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-7.smt2    |    0.035s | 20.896MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen10-1.smt2 |    0.035s | 20.088MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_bgmc002.smt2 |    0.035s | 20.748MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_safe_blmc000.smt2 |    0.035s | 20.808MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_live_blmc002.smt2 |    0.035s | 20.472MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_live_bgmc000.smt2 |    0.035s | 20.76MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s4.smt2           |    0.035s | 20.932MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=12-height=12-density=0.01-run=3.smt2 |    0.035s | 19.96MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-2-ninc.smt2  |    0.036s | 21.272MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-1-ninc.smt2 |    0.036s | 20.716MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER4-2-ninc.smt2  |    0.036s | 20.924MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER4-3-ninc.smt2  |    0.036s | 21.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-5-PO2.smt2    |    0.036s | 21.172MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-8.smt2  |    0.036s | 21.044MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-6.smt2    |    0.036s | 20.788MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen23-1.smt2   |    0.036s | 20.72MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_blmc000.smt2 |    0.036s | 21.04MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_bgmc004.smt2 |    0.036s | 20.588MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-5.cvc.smt2              |    0.036s | 21.168MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s9.smt2           |    0.036s | 20.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/railroad/RailRoad1_neg_2.smt2     |    0.036s | 20.444MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER2-2-ninc.smt2  |    0.037s | 20.656MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-4-PO2.smt2    |    0.037s | 20.752MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-9.smt2  |    0.037s | 21.164MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen19-1.smt2 |    0.037s | 20.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_blmc003.smt2 |    0.037s | 20.616MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s15.smt2          |    0.037s | 20.868MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s11.smt2          |    0.037s | 20.98MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER3-4-ninc.smt2  |    0.038s | 21.196MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-1-ninc.smt2 |    0.038s | 20.62MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc002.smt2 |    0.038s | 21.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc000.smt2 |    0.038s | 21.256MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_bgmc003.smt2 |    0.038s | 20.664MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc003.smt2 |    0.038s | 21.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc002.smt2 |    0.038s | 21.388MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_live_bgmc003.smt2 |    0.038s | 20.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_live_bgmc002.smt2 |    0.038s | 21.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/OOO_neg.2steps.smt2      |    0.038s | 20.56MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-10.smt2 |    0.039s | 21.184MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-9.smt2    |    0.039s | 21.164MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_bgmc003.smt2 |    0.039s | 21.104MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_blmc001.smt2 |    0.039s | 21.028MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc004.smt2 |    0.039s | 20.908MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_bgmc003.smt2 |    0.039s | 21.108MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/parallel_search/ParallelSearch_safe_blmc000.smt2 |    0.039s | 20.924MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc003.smt2 |    0.039s | 20.912MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s3.smt2           |    0.039s | 20.944MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s10.smt2          |    0.039s | 20.868MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-2-ninc.smt2  |    0.040s | 21.388MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-3-ninc.smt2  |    0.040s | 21.364MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-4.smt2    |    0.040s | 20.604MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-invalid-5.smt2  |    0.040s | 20.752MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen18-1.smt2   |    0.040s | 20.212MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc000.smt2 |    0.040s | 21.388MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc003.smt2 |    0.040s | 21.368MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc004.smt2 |    0.040s | 20.94MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc000.smt2 |    0.040s | 20.964MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s14.smt2          |    0.040s | 20.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s17.smt2          |    0.040s | 20.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s20.smt2          |    0.040s | 20.912MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s20.smt2          |    0.040s | 20.852MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-2-ninc.smt2  |    0.041s | 21.524MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop2-2-1-1-2-4-9.smt2    |    0.041s | 20.26MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop14-2-7-7-2-4-12.smt2  |    0.041s | 21.668MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-6.cvc.smt2              |    0.041s | 21.344MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s16.smt2          |    0.041s | 20.892MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s1.smt2           |    0.041s | 20.852MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s13.smt2          |    0.041s | 20.924MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc004.smt2 |    0.042s | 21.036MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc004.smt2 |    0.042s | 21.528MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-7.cvc.smt2              |    0.042s | 21.416MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s12.smt2          |    0.042s | 20.956MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-2-ninc.smt2 |    0.043s | 21.576MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-3-ninc.smt2  |    0.043s | 21.352MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-10.smt2   |    0.043s | 21.152MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen20-1.smt2 |    0.043s | 20.388MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_blmc000.smt2 |    0.043s | 21.1MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_bgmc004.smt2 |    0.043s | 21.256MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc003.smt2 |    0.043s | 20.868MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc005.smt2 |    0.043s | 21.632MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop8-2-4-4-4-4-12.smt2   |    0.043s | 20.944MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s5.smt2           |    0.043s | 21.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s1.smt2           |    0.043s | 21.24MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s6.smt2           |    0.043s | 21.044MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-3-PO3.smt2    |    0.044s | 21.644MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen19-1.smt2 |    0.044s | 20.54MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen6-1.smt2    |    0.044s | 19.848MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc004.smt2 |    0.044s | 21.888MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_bgmc004.smt2 |    0.044s | 21.252MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc005.smt2 |    0.044s | 21.248MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_live_blmc000.smt2 |    0.044s | 21.552MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc002.smt2 |    0.044s | 20.68MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_30/ckt_PROP8_tf_30.smt2   |    0.044s | 22.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop6-2-3-3-4-4-16.smt2 |    0.044s | 21.096MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/LD_ST_neg.2step.smt2     |    0.044s | 20.668MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-2-ninc.smt2 |    0.045s | 21.836MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-3-PO2.smt2    |    0.045s | 20.352MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-3.smt2           |    0.045s | 21.344MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen25-1.smt2   |    0.045s | 20.712MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc007.smt2 |    0.045s | 21.484MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop6-2-3-3-2-4-12.smt2 |    0.045s | 21.188MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER4-4-ninc.smt2  |    0.046s | 21.32MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-2-ninc.smt2 |    0.046s | 21.732MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-7-PO2.smt2    |    0.046s | 21.516MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-6-PO2.smt2    |    0.046s | 21.132MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-11.smt2   |    0.046s | 21.324MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-12.smt2   |    0.046s | 21.276MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc005.smt2 |    0.046s | 21.688MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc005.smt2 |    0.046s | 22.088MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_blmc002.smt2 |    0.046s | 21.84MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_blmc002.smt2 |    0.046s | 21.128MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_live_blmc002.smt2 |    0.046s | 20.876MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_live_blmc002.smt2 |    0.046s | 21.684MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop8-2-4-4-2-4-12.smt2   |    0.046s | 20.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s6.smt2           |    0.046s | 20.84MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-3-ninc.smt2  |    0.047s | 21.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-4-ninc.smt2  |    0.047s | 21.628MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_safe_bgmc000.smt2 |    0.047s | 20.172MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/binary_search/BinarySearch_safe_blmc002.smt2 |    0.047s | 21.448MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/LD_ST_neg.3step.smt2     |    0.047s | 21.984MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen10-1.smt2 |    0.048s | 20.048MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc005.smt2 |    0.048s | 22.064MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop4-2-2-2-2-4-9.smt2    |    0.048s | 20.364MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s5.smt2           |    0.048s | 21.044MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s8.smt2           |    0.048s | 20.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in3.smt2            |    0.048s | 22.104MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen7-1.smt2 |    0.049s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_bgmc000.smt2 |    0.049s | 20.78MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc000.smt2 |    0.049s | 21.828MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc000.smt2 |    0.049s | 21.448MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc002.smt2 |    0.049s | 21.88MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop4-2-2-2-4-4-12.smt2   |    0.049s | 20.484MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop2-2-1-1-4-4-11.smt2   |    0.049s | 20.156MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s4.smt2           |    0.049s | 21.024MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s19.smt2          |    0.049s | 20.952MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s2.smt2           |    0.049s | 20.808MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop4-4-2-2-4-4-32.smt2 |    0.049s | 21.244MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop10-2-5-5-4-4-16.smt2 |    0.049s | 21.332MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/cache.2steps.smt2        |    0.049s | 19.848MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-4-ninc.smt2  |    0.050s | 21.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_bgmc005.smt2 |    0.050s | 21.492MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc006.smt2 |    0.050s | 21.552MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc003.smt2 |    0.050s | 22.02MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop10-2-5-5-2-4-12.smt2  |    0.050s | 21.344MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_9_PROP14/ckt_PROP14_tf_9.smt2 |    0.050s | 20.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s11.smt2          |    0.050s | 21.104MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s18.smt2          |    0.050s | 21.012MiB| sat | 0 |  |
|non-incremental/QF_IDL/check/int_incompleteness1.smt2        |    0.050s | 19.844MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-2-ninc.smt2 |    0.051s | 22.268MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc004.smt2 |    0.051s | 22.208MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop16-2-8-8-2-4-12.smt2  |    0.051s | 22.136MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-2-ninc.smt2 |    0.052s | 22.116MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-4-PO3.smt2    |    0.052s | 22.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s20.smt2          |    0.052s | 21.048MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/cache_neg.2step.smt2     |    0.052s | 20.548MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/LD_ST_neg.1step.smt2     |    0.052s | 20.556MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-13.smt2   |    0.053s | 21.54MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-15.smt2   |    0.053s | 21.684MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc006.smt2 |    0.053s | 22.408MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc000.smt2 |    0.053s | 21.744MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_bgmc006.smt2 |    0.053s | 22.388MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc006.smt2 |    0.053s | 21.636MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s1.smt2           |    0.053s | 20.908MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s5.smt2           |    0.053s | 20.956MiB| sat | 0 |  |
|non-incremental/QF_IDL/check/bignum_idl1.smt2                |    0.053s | 20.396MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-5-ninc.smt2  |    0.054s | 22.144MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen27-1.smt2 |    0.054s | 22.828MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc006.smt2 |    0.054s | 22.5MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s18.smt2          |    0.054s | 21.216MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-4-ninc.smt2  |    0.055s | 22.188MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-2-PO4.smt2    |    0.055s | 22.364MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen21-1.smt2 |    0.055s | 20.34MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_blmc000.smt2 |    0.055s | 21.504MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc005.smt2 |    0.055s | 22.12MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR7_SUB1.smt2               |    0.055s | 22.256MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s2.smt2           |    0.055s | 21.288MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.10.3.i.a.u.smt2     |    0.055s | 21.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER4-5-ninc.smt2  |    0.056s | 21.836MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-3-ninc.smt2 |    0.056s | 22.428MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO2-8-PO2.smt2    |    0.056s | 21.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-14.smt2   |    0.056s | 21.588MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc006.smt2 |    0.056s | 21.728MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_blmc000.smt2 |    0.056s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_blmc001.smt2 |    0.056s | 21.024MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop6-2-3-3-4-4-12.smt2   |    0.056s | 20.664MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR6_SUB0.smt2               |    0.056s | 21.924MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s11.smt2          |    0.056s | 20.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-3-ninc.smt2 |    0.057s | 22.096MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-10.cvc.smt2             |    0.057s | 22.384MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop6-4-3-3-2-4-24.smt2 |    0.057s | 21.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-4.smt2           |    0.058s | 21.844MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-8.smt2    |    0.058s | 20.972MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_blmc001.smt2 |    0.058s | 21.624MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc004.smt2 |    0.058s | 22.46MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc007.smt2 |    0.058s | 22.92MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop14-2-7-7-2-4-9.smt2   |    0.058s | 21.584MiB| sat | 0 |  |
|non-incremental/QF_IDL/sep/hardware/OOO_neg.3steps.smt2      |    0.058s | 21.184MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER5-6-ninc.smt2  |    0.059s | 22.468MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-4-ninc.smt2  |    0.059s | 22.476MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-3-ninc.smt2  |    0.059s | 21.936MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-5-ninc.smt2  |    0.059s | 22.476MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_blmc003.smt2 |    0.059s | 22.42MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop2-2-1-1-4-4-16.smt2 |    0.059s | 20.368MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc007.smt2 |    0.060s | 22.708MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop10-2-5-5-4-4-11.smt2  |    0.060s | 21.24MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_30/ckt_PROP3_tf_30.smt2   |    0.060s | 30.74MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s14.smt2          |    0.060s | 21.004MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen28-1.smt2 |    0.061s | 23.464MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_bgmc007.smt2 |    0.061s | 22.464MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc007.smt2 |    0.061s | 21.988MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc004.smt2 |    0.061s | 21.876MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-11.cvc.smt2             |    0.061s | 22.52MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s16.smt2          |    0.061s | 21.096MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s12.smt2          |    0.061s | 20.888MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-3-ninc.smt2 |    0.062s | 22.636MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-5-PO3.smt2    |    0.062s | 22.508MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc007.smt2 |    0.062s | 22.008MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop6-2-3-3-2-4-9.smt2    |    0.062s | 20.648MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-4-ninc.smt2  |    0.063s | 22.56MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_blmc004.smt2 |    0.063s | 21.14MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_30/ckt_PROP1_tf_30.smt2   |    0.063s | 31.484MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-5-ninc.smt2  |    0.064s | 22.552MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen27-1.smt2   |    0.064s | 22.712MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc008.smt2 |    0.064s | 23.244MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc008.smt2 |    0.064s | 22.268MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop12-2-6-6-2-4-12.smt2  |    0.064s | 21.268MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR6_SUB2.smt2               |    0.064s | 22.364MiB| unsat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR6_SUB1.smt2               |    0.064s | 22.132MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-12.cvc.smt2             |    0.064s | 22.596MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s10.smt2          |    0.064s | 20.86MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s7.smt2           |    0.064s | 20.924MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s16.smt2          |    0.064s | 20.82MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.10.5.i.a.u.smt2     |    0.064s | 21.412MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=10-height=10-density=0.01-run=2.smt2 |    0.064s | 22.708MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-3-ninc.smt2 |    0.065s | 23.032MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-16.smt2   |    0.065s | 21.652MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen31-1.smt2 |    0.065s | 23.528MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen34-1.smt2 |    0.065s | 24.264MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1079.smt2 |    0.065s | 21.608MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc003.smt2 |    0.065s | 23.224MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/11.100.graph.smt2              |    0.065s | 21.944MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s3.smt2           |    0.065s | 20.952MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-4-ninc.smt2 |    0.066s | 22.856MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/linear_search/LinearSearch_live_blmc002.smt2 |    0.066s | 20.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_blmc003.smt2 |    0.066s | 22.012MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc000.smt2 |    0.066s | 20.372MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop8-2-4-4-4-4-16.smt2 |    0.066s | 21.128MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-3-ninc.smt2 |    0.067s | 22.632MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-17.smt2   |    0.067s | 21.744MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen35-1.smt2 |    0.067s | 24.088MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen32-1.smt2 |    0.067s | 23.648MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc002.smt2 |    0.067s | 23.472MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR7_SUB3.smt2               |    0.067s | 22.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=10-height=10-density=0.01-run=4.smt2 |    0.067s | 22.64MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in2.smt2 |    0.067s | 21.388MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/misc/abz5-900.smt2                |    0.067s | 22.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc003.smt2 |    0.068s | 23.716MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc002.smt2 |    0.068s | 22.096MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR7_SUB2.smt2               |    0.068s | 22.296MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc009.smt2 |    0.069s | 22.796MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc009.smt2 |    0.069s | 23.756MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s8.smt2           |    0.069s | 21.132MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s2.smt2           |    0.069s | 20.928MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.11.3.i.a.u.smt2     |    0.069s | 20.876MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in6.smt2            |    0.069s | 22.416MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-20.smt2   |    0.070s | 22.324MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen38-1.smt2 |    0.070s | 25.056MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc008.smt2 |    0.070s | 22.164MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc010.smt2 |    0.070s | 22.812MiB| unsat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR6_SUB4.smt2               |    0.070s | 23.32MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-6.smt2           |    0.071s | 22.644MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen28-1.smt2   |    0.071s | 22.888MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc000.smt2 |    0.071s | 22.076MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop22-2-11-11-2-4-12.smt2 |    0.071s | 23.356MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-4-ninc.smt2 |    0.072s | 23.384MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc009.smt2 |    0.072s | 23.28MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop20-2-10-10-2-4-12.smt2 |    0.072s | 23.052MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-9.cvc.smt2              |    0.072s | 21.896MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-14.cvc.smt2             |    0.072s | 23.136MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s6.smt2           |    0.072s | 21.12MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s13.smt2          |    0.072s | 21.088MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-3-ninc.smt2  |    0.073s | 21.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-19.smt2   |    0.073s | 22.08MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen37-1.smt2 |    0.073s | 24.752MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc003.smt2 |    0.073s | 23.812MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR6_SUB3.smt2               |    0.073s | 22.904MiB| unsat | 0 |  |
|non-incremental/QF_IDL/cellar/CELAR7_SUB4.smt2               |    0.074s | 23.144MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s19.smt2          |    0.074s | 21.156MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in1.smt2 |    0.074s | 22.28MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-5-ninc.smt2  |    0.075s | 23.12MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-5.smt2           |    0.075s | 22.512MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/bakery/inf-bakery-mutex-18.smt2   |    0.075s | 21.968MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen20-1.smt2   |    0.075s | 20.364MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1055.smt2 |    0.075s | 21.704MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc009.smt2 |    0.075s | 22.46MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc002.smt2 |    0.075s | 22.328MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/30.100.graph.smt2              |    0.075s | 22.288MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-8.cvc.smt2              |    0.076s | 21.988MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s7.smt2           |    0.076s | 21.072MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-5.induction.cvc.smt2 |    0.077s | 23.564MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-4-ninc.smt2 |    0.077s | 23.3MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-6-PO3.smt2    |    0.077s | 23.2MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc010.smt2 |    0.077s | 23.656MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc005.smt2 |    0.077s | 23.2MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-15.cvc.smt2             |    0.077s | 23.34MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s17.smt2          |    0.077s | 21.108MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen12-1.smt2 |    0.078s | 20.036MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_blmc002.smt2 |    0.078s | 22.432MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s9.smt2           |    0.078s | 21.092MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s15.smt2          |    0.078s | 21.108MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s19.smt2          |    0.078s | 20.868MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-5-ninc.smt2 |    0.079s | 23.84MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_live_blmc004.smt2 |    0.080s | 23.468MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/02.100.graph.smt2              |    0.080s | 25.032MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop28-2-14-14-2-4-12.smt2 |    0.080s | 25.288MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s3.smt2           |    0.080s | 21.052MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-4-ninc.smt2 |    0.081s | 23.692MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen33-1.smt2 |    0.081s | 24.156MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c175_s7.smt2           |    0.081s | 20.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop6-4-3-3-4-4-32.smt2 |    0.081s | 21.712MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-6.induction.cvc.smt2 |    0.082s | 24.188MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-6.base.cvc.smt2      |    0.082s | 23.492MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-4-ninc.smt2 |    0.082s | 23.82MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_10/ckt_PROP3_tf_10.smt2   |    0.082s | 20.36MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-5-ninc.smt2 |    0.083s | 23.64MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-6-ninc.smt2  |    0.083s | 22.736MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-3-PO4.smt2    |    0.083s | 24.716MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/22.100.graph.smt2              |    0.083s | 24.396MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop10-2-5-5-2-4-12.smt2 |    0.083s | 21.46MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=10-height=10-density=0.01-run=1.smt2 |    0.083s | 22.852MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc010.smt2 |    0.084s | 23.144MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_bgmc010.smt2 |    0.084s | 23.692MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop18-2-9-9-2-4-12.smt2  |    0.084s | 22.544MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-16.cvc.smt2             |    0.084s | 23.592MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s17.smt2          |    0.084s | 21.128MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER6-7-ninc.smt2  |    0.085s | 23.28MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen36-1.smt2 |    0.085s | 24.416MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen36-1.smt2   |    0.085s | 24.428MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_bgmc005.smt2 |    0.085s | 22.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_bgmc008.smt2 |    0.085s | 23.184MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop12-2-6-6-2-4-12.smt2 |    0.085s | 21.952MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc001.smt2 |    0.086s | 22.596MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/07.100.graph.smt2              |    0.086s | 22.6MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_10/ckt_PROP8_tf_10.smt2   |    0.086s | 20.364MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_10/ckt_PROP2_tf_10.smt2   |    0.086s | 20.608MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/14.100.graph.smt2              |    0.087s | 25.44MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-7-PO3.smt2    |    0.088s | 23.956MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_15/ckt_PROP2_tf_15.smt2   |    0.088s | 20.864MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-6-ninc.smt2  |    0.089s | 23.624MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-5-ninc.smt2 |    0.089s | 24.272MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc004.smt2 |    0.089s | 24.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/23.100.graph.smt2              |    0.089s | 23.448MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop6-2-3-3-2-4-12.smt2   |    0.089s | 20.836MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc004.smt2 |    0.090s | 25.432MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc007.smt2 |    0.090s | 24.524MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-7.induction.cvc.smt2 |    0.091s | 25.06MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen23-1.smt2 |    0.091s | 20.52MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop10-2-5-5-2-4-9.smt2   |    0.091s | 21.672MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_20/ckt_PROP8_tf_20.smt2   |    0.091s | 21.408MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_10/ckt_PROP1_tf_10.smt2   |    0.092s | 20.396MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=10-height=10-density=0.01-run=3.smt2 |    0.092s | 22.724MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-5.base.cvc.smt2      |    0.093s | 22.912MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-8-ninc.smt2  |    0.093s | 24.308MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/01.100.graph.smt2              |    0.093s | 24.176MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_13_PROP40/ckt_PROP40_tf_13.smt2 |    0.093s | 20.692MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/08.100.graph.smt2              |    0.094s | 25.032MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-13.cvc.smt2             |    0.094s | 23.068MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.11.5.i.a.u.smt2     |    0.094s | 21.672MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-8-PO3.smt2    |    0.095s | 24.164MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen41-1.smt2 |    0.095s | 39.708MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop26-2-13-13-2-4-12.smt2 |    0.095s | 24.52MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-5-ninc.smt2 |    0.096s | 24.64MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen30-1.smt2 |    0.096s | 23.424MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen32-1.smt2   |    0.096s | 24.064MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_25/ckt_PROP2_tf_25.smt2   |    0.096s | 21.72MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_25/ckt_PROP3_tf_25.smt2   |    0.096s | 30.436MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.12.3.i.a.u.smt2     |    0.096s | 21.12MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-7.smt2           |    0.097s | 23.096MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b02_tf_15/ckt_PROP0_tf_15.smt2   |    0.097s | 20.372MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop24-2-12-12-2-4-12.smt2 |    0.098s | 24.02MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-18.cvc.smt2             |    0.098s | 24.216MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_bgmc011.smt2 |    0.099s | 24.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_bgmc011.smt2 |    0.099s | 23.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork4_safe_blmc004.smt2 |    0.099s | 22.464MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b02_tf_20/ckt_PROP0_tf_20.smt2   |    0.099s | 20.6MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-5-ninc.smt2  |    0.100s | 22.724MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_blmc001.smt2 |    0.100s | 22.64MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop4-2-2-2-2-4-12.smt2   |    0.100s | 20.664MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_15/ckt_PROP1_tf_15.smt2   |    0.100s | 21.16MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s18.smt2          |    0.100s | 21.164MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc001.smt2 |    0.101s | 23.04MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc006.smt2 |    0.101s | 25.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc003.smt2 |    0.101s | 25.708MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-7.base.cvc.smt2      |    0.102s | 24.356MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc001.smt2 |    0.102s | 23.032MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_12_PROP4/ckt_PROP4_tf_12.smt2 |    0.102s | 20.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b01_tf_20/ckt_PROP0_tf_20.smt2   |    0.102s | 29.26MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrosesmall.5.asp.smt2 |    0.102s | 24.92MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-8.smt2           |    0.103s | 23.46MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/09.100.graph.smt2              |    0.103s | 25.848MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/15.100.graph.smt2              |    0.103s | 26.06MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop14-2-7-7-4-4-12.smt2  |    0.103s | 21.816MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b01_tf_15/ckt_PROP0_tf_15.smt2   |    0.103s | 29.26MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_15/ckt_PROP8_tf_15.smt2   |    0.103s | 21.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_15/ckt_PROP5_tf_15.smt2   |    0.103s | 29.932MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-6-ninc.smt2 |    0.104s | 24.228MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc004.smt2 |    0.104s | 25.74MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/10.100.graph.smt2              |    0.104s | 25.724MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_10/ckt_PROP5_tf_10.smt2   |    0.105s | 29.32MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/13.100.graph.smt2              |    0.106s | 26.84MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen43-1.smt2 |    0.107s | 39.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s13.smt2          |    0.107s | 21.132MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.10.10.i.a.u.smt2    |    0.107s | 23.1MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-5-ninc.smt2 |    0.108s | 24.86MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc006.smt2 |    0.108s | 24.016MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_15/ckt_PROP3_tf_15.smt2   |    0.108s | 29.364MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_9_PROP7/ckt_PROP7_tf_9.smt2 |    0.109s | 20.66MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_20/ckt_PROP2_tf_20.smt2   |    0.109s | 21.488MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc008.smt2 |    0.110s | 25.288MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/06.100.graph.smt2              |    0.110s | 27.684MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen22-1.smt2 |    0.111s | 20.592MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-6-ninc.smt2 |    0.112s | 25.044MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_2_mkspan1009.smt2 |    0.113s | 21.472MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_20/ckt_PROP3_tf_20.smt2   |    0.113s | 29.924MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s4.smt2           |    0.113s | 21.12MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-19.cvc.smt2             |    0.114s | 24.532MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-9.smt2           |    0.115s | 23.752MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop12-2-6-6-4-4-12.smt2  |    0.115s | 21.384MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_25/ckt_PROP1_tf_25.smt2   |    0.115s | 30.748MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s14.smt2          |    0.115s | 21.14MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-6-ninc.smt2 |    0.116s | 25.152MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-4-PO4.smt2    |    0.116s | 26.608MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-9.induction.cvc.smt2 |    0.117s | 26.06MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-6-ninc.smt2  |    0.117s | 23.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_blmc003.smt2 |    0.117s | 22.988MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-17.cvc.smt2             |    0.117s | 23.812MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen29-1.smt2 |    0.118s | 23.316MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_live_blmc005.smt2 |    0.118s | 26.456MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop12-2-6-6-4-4-11.smt2  |    0.118s | 21.308MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_30/ckt_PROP2_tf_30.smt2   |    0.118s | 22.448MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sep/misc/ring2-100.smt2               |    0.119s | 22.772MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen48-1.smt2 |    0.120s | 40.384MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/04.100.graph.smt2              |    0.120s | 25.416MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/26.100.graph.smt2              |    0.120s | 27.868MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-9-ninc.smt2  |    0.121s | 25.46MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/17.100.graph.smt2              |    0.121s | 25.34MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_25/ckt_PROP8_tf_25.smt2   |    0.121s | 21.488MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1034.smt2 |    0.122s | 22.292MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc009.smt2 |    0.122s | 26.036MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc002.smt2 |    0.122s | 23.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/19.100.graph.smt2              |    0.122s | 27.216MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc005.smt2 |    0.123s | 27.6MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/03.100.graph.smt2              |    0.124s | 24.9MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-6-ninc.smt2 |    0.125s | 25.272MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc005.smt2 |    0.125s | 27.64MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s15.smt2          |    0.125s | 21.036MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen33-1.smt2   |    0.126s | 23.912MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-21.cvc.smt2             |    0.126s | 25.14MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-10.induction.cvc.smt2 |    0.127s | 27.044MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/31.100.graph.smt2              |    0.128s | 26.936MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/27.100.graph.smt2              |    0.128s | 22.364MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen26-1.smt2   |    0.129s | 20.6MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen40-1.smt2   |    0.129s | 25.836MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-6-ninc.smt2  |    0.130s | 23.228MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen24-1.smt2   |    0.130s | 20.764MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen47-1.smt2   |    0.130s | 40.168MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-20.cvc.smt2             |    0.130s | 25.256MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-6-ninc.smt2 |    0.131s | 25.584MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-10-PO3.smt2   |    0.131s | 26.256MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s12.smt2          |    0.131s | 21.492MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen44-1.smt2 |    0.132s | 39.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_20/ckt_PROP1_tf_20.smt2   |    0.132s | 29.716MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/05.100.graph.smt2              |    0.134s | 26.42MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop14-2-7-7-4-4-16.smt2 |    0.134s | 22.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/25.100.graph.smt2              |    0.136s | 28.368MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_5_mkspan644.smt2 |    0.137s | 24.38MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/28.100.graph.smt2              |    0.137s | 27.384MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/29.100.graph.smt2              |    0.137s | 27.688MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_20/ckt_PROP5_tf_20.smt2   |    0.138s | 31.916MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s8.smt2           |    0.139s | 21.176MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-11.induction.cvc.smt2 |    0.140s | 27.936MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-8.induction.cvc.smt2 |    0.141s | 25.608MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=15-height=15-density=0.01-run=1.smt2 |    0.141s | 28.028MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/18.100.graph.smt2              |    0.142s | 22.144MiB| unsat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c210_s10.smt2          |    0.142s | 21.08MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen35-1.smt2   |    0.143s | 24.128MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-7-ninc.smt2  |    0.144s | 24.16MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen55-1.smt2 |    0.146s | 40.808MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc011.smt2 |    0.146s | 27.42MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=15-height=15-density=0.01-run=5.smt2 |    0.146s | 27.324MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/16.100.graph.smt2              |    0.148s | 25.472MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop12-2-6-6-4-4-16.smt2 |    0.148s | 22.012MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc001.smt2 |    0.150s | 23.712MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-13.induction.cvc.smt2 |    0.151s | 29.304MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.12.5.i.a.u.smt2     |    0.151s | 21.84MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen42-1.smt2 |    0.152s | 39.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1019.smt2 |    0.153s | 22.28MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/partition/Partition_safe_blmc004.smt2 |    0.153s | 23.78MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen56-1.smt2 |    0.155s | 41.008MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-23.cvc.smt2             |    0.155s | 25.956MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.10.2.i.a.u.smt2     |    0.155s | 21.768MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-10.smt2          |    0.157s | 24.192MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_1_mkspan1005.smt2 |    0.157s | 21.536MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc006.smt2 |    0.157s | 29.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop18-2-9-9-4-4-12.smt2  |    0.157s | 22.356MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-10-ninc.smt2 |    0.158s | 26.76MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-7-ninc.smt2  |    0.158s | 24.776MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/min_max/MinMax_safe_blmc002.smt2 |    0.158s | 23.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-5-PO4.smt2    |    0.160s | 28.36MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_15_75_1235849326_0_k=3_v=7_e=30_sat.gph.smt2 |    0.160s | 29.06MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen49-1.smt2 |    0.163s | 40.416MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc002.smt2 |    0.164s | 23.728MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO5-2-PO5.smt2    |    0.165s | 30.272MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop16-2-8-8-2-4-9.smt2   |    0.165s | 22.076MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_1_mkspan1002.smt2 |    0.166s | 21.592MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop8-4-4-4-4-4-32.smt2 |    0.166s | 23.216MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop16-2-8-8-4-4-16.smt2 |    0.168s | 23.136MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen37-1.smt2   |    0.169s | 24.884MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc006.smt2 |    0.169s | 30.068MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1004.smt2 |    0.171s | 22.408MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_9_mkspan595.smt2 |    0.171s | 24.416MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/02.200.graph.smt2              |    0.171s | 34.732MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-15.induction.cvc.smt2 |    0.172s | 30.576MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop16-2-8-8-4-4-12.smt2  |    0.172s | 22.116MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop20-2-10-10-4-4-12.smt2 |    0.173s | 22.652MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-11.smt2          |    0.175s | 24.764MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_bgmc010.smt2 |    0.175s | 26.824MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-12.induction.cvc.smt2 |    0.176s | 28.756MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc004.smt2 |    0.176s | 28.46MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen53-1.smt2 |    0.178s | 40.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen29-1.smt2   |    0.178s | 23.128MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/20.100.graph.smt2              |    0.178s | 30.128MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.13.3.i.a.u.smt2     |    0.178s | 21.652MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-8.base.cvc.smt2      |    0.179s | 25.012MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen55-1.smt2   |    0.179s | 40.748MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER7-7-ninc.smt2  |    0.180s | 24.004MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/21.100.graph.smt2              |    0.180s | 26.972MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop34-2-17-17-2-4-12.smt2 |    0.180s | 27.368MiB| sat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_25/ckt_PROP5_tf_25.smt2   |    0.180s | 35.372MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-7-ninc.smt2 |    0.181s | 25.252MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_5_mkspan640.smt2 |    0.181s | 24.404MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/24.100.graph.smt2              |    0.181s | 26.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO3-9-PO3.smt2    |    0.182s | 24.832MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-7-ninc.smt2 |    0.183s | 25.6MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1009.smt2 |    0.183s | 22.252MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc002.smt2 |    0.183s | 23.272MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-11-ninc.smt2 |    0.184s | 28.272MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-12.smt2          |    0.185s | 25.3MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan633.smt2 |    0.186s | 24.592MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1017.smt2 |    0.187s | 22.252MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_9_mkspan597.smt2 |    0.190s | 24.304MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-25.cvc.smt2             |    0.190s | 26.408MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.11.10.i.a.u.smt2    |    0.192s | 23.672MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-13.smt2          |    0.193s | 25.672MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop30-2-15-15-2-4-12.smt2 |    0.193s | 26.312MiB| sat | 0 |  |
|non-incremental/QF_IDL/DTP/DTP_k2_n35_c245_s9.smt2           |    0.196s | 21.396MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1008.smt2 |    0.199s | 22.416MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=17-height=17-density=0.01-run=3.smt2 |    0.199s | 40.768MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan645.smt2 |    0.200s | 24.42MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen50-1.smt2 |    0.201s | 40.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc003.smt2 |    0.201s | 24.648MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=12-height=12-density=0.01-run=5.smt2 |    0.201s | 25.204MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_10_mkspan598.smt2 |    0.202s | 24.356MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-24.cvc.smt2             |    0.202s | 26.152MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-27.cvc.smt2             |    0.203s | 26.752MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-7-ninc.smt2 |    0.204s | 26.356MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1077.smt2 |    0.205s | 22.308MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-26.cvc.smt2             |    0.205s | 26.524MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1068.smt2 |    0.206s | 21.204MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan624.smt2 |    0.207s | 24.656MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop36-2-18-18-2-4-12.smt2 |    0.207s | 28.172MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-14.induction.cvc.smt2 |    0.208s | 30.724MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop22-2-11-11-4-4-12.smt2 |    0.208s | 23.408MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/12.100.graph.smt2              |    0.209s | 30.748MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1036.smt2 |    0.210s | 22.292MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-6-PO4.smt2    |    0.211s | 30.052MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=17-height=17-density=0.01-run=1.smt2 |    0.213s | 40.72MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1000.smt2 |    0.216s | 22.252MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop32-2-16-16-2-4-12.smt2 |    0.216s | 26.916MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop10-2-5-5-4-4-12.smt2  |    0.216s | 21.704MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_5_mkspan641.smt2 |    0.217s | 24.3MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc007.smt2 |    0.217s | 44.204MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/06.200.graph.smt2              |    0.217s | 36.424MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-7-ninc.smt2 |    0.218s | 26.984MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen25-1.smt2 |    0.220s | 20.596MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_10_mkspan596.smt2 |    0.220s | 24.252MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen61-1.smt2 |    0.221s | 67.612MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/17.200.graph.smt2              |    0.221s | 44.144MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-29.cvc.smt2             |    0.223s | 27.428MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc005.smt2 |    0.225s | 44.48MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen60-1.smt2 |    0.226s | 67.556MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-22.cvc.smt2             |    0.227s | 25.38MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_1_mkspan1004.smt2 |    0.228s | 21.608MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-13-ninc.smt2 |    0.232s | 31.552MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_2_mkspan589.smt2 |    0.232s | 24.46MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen52-1.smt2   |    0.233s | 40.448MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc007.smt2 |    0.233s | 43.724MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/scen06.smt2                    |    0.233s | 30.036MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-20.induction.cvc.smt2 |    0.238s | 33.604MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/18.200.graph.smt2              |    0.238s | 35.96MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/25.200.graph.smt2              |    0.238s | 44.988MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-7-ninc.smt2 |    0.239s | 26.284MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen47-1.smt2 |    0.239s | 40.272MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-18.induction.cvc.smt2 |    0.243s | 33.012MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_1_mkspan1000.smt2 |    0.244s | 21.708MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=12-height=12-density=0.01-run=1.smt2 |    0.244s | 25.324MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-16.induction.cvc.smt2 |    0.246s | 31.864MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop32-2-16-16-2-4-9.smt2 |    0.247s | 26.624MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-28.cvc.smt2             |    0.247s | 27.208MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-17.induction.cvc.smt2 |    0.248s | 33.148MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen71-1.smt2 |    0.248s | 68.852MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen23-1.smt2 |    0.252s | 20.456MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-7-PO4.smt2    |    0.253s | 32.396MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen72-1.smt2 |    0.256s | 68.94MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1068.smt2 |    0.256s | 21.712MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-31.cvc.smt2             |    0.256s | 28.264MiB| unsat | 0 |  |
|non-incremental/QF_IDL/RTCL/b13_tf_30/ckt_PROP5_tf_30.smt2   |    0.256s | 38.596MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1059.smt2 |    0.257s | 21.688MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan616.smt2 |    0.259s | 24.376MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop8-2-4-4-2-4-9.smt2    |    0.259s | 21.56MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_15.smt2 |    0.260s | 47.744MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop42-2-21-21-2-4-12.smt2 |    0.261s | 32.252MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop24-2-12-12-4-4-12.smt2 |    0.261s | 23.936MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc002.smt2 |    0.264s | 25.236MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_1_mkspan1008.smt2 |    0.265s | 21.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc008.smt2 |    0.267s | 43.804MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=19-height=19-density=0.01-run=3.smt2 |    0.267s | 41.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-14.smt2          |    0.268s | 26.132MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_2_mkspan593.smt2 |    0.268s | 24.488MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop44-2-22-22-2-4-12.smt2 |    0.271s | 32.896MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_40_200_1235844018_0_k=4_unsat.gph.smt2 |    0.272s | 24.224MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen74-1.smt2 |    0.273s | 69.252MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-19.induction.cvc.smt2 |    0.274s | 33.188MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_5_mkspan642.smt2 |    0.275s | 24.448MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-12-ninc.smt2 |    0.276s | 30.204MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-21.induction.cvc.smt2 |    0.277s | 35.68MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=19-height=19-density=0.01-run=5.smt2 |    0.277s | 42.32MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/05.200.graph.smt2              |    0.279s | 46.524MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/01.200.graph.smt2              |    0.280s | 46.8MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.12.lp.smt2 |    0.283s | 33.932MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop40-2-20-20-2-4-12.smt2 |    0.284s | 30.28MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan618.smt2 |    0.286s | 24.776MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_2_mkspan588.smt2 |    0.286s | 24.228MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc006.smt2 |    0.286s | 43.852MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/19.200.graph.smt2              |    0.286s | 47.92MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.11.2.i.a.u.smt2     |    0.287s | 22.712MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/14.200.graph.smt2              |    0.288s | 47.656MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/26.200.graph.smt2              |    0.289s | 44.336MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen39-1.smt2 |    0.291s | 26.04MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/07.200.graph.smt2              |    0.291s | 49.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen80-1.smt2 |    0.292s | 69.804MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_2_mkspan1003.smt2 |    0.292s | 21.852MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/22.200.graph.smt2              |    0.292s | 48.248MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop38-2-19-19-2-4-12.smt2 |    0.292s | 29.324MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-30.cvc.smt2             |    0.292s | 28.02MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/31.200.graph.smt2              |    0.293s | 46.52MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-8-PO4.smt2    |    0.294s | 34.272MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_14.smt2 |    0.296s | 47.624MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_13.smt2 |    0.297s | 46.94MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc008.smt2 |    0.298s | 43.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan617.smt2 |    0.299s | 24.544MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/15.200.graph.smt2              |    0.301s | 47.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen63-1.smt2 |    0.304s | 67.94MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen57-1.smt2 |    0.305s | 67.22MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen40-1.smt2 |    0.306s | 39.656MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc009.smt2 |    0.306s | 46.428MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_12.smt2 |    0.306s | 47.536MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/04.200.graph.smt2              |    0.307s | 47.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-32.cvc.smt2             |    0.310s | 28.768MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/27.200.graph.smt2              |    0.311s | 48.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen75-1.smt2 |    0.315s | 69.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/21.200.graph.smt2              |    0.315s | 47.924MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/09.200.graph.smt2              |    0.316s | 48.008MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/29.200.graph.smt2              |    0.316s | 47.416MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/16.200.graph.smt2              |    0.316s | 49.608MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen73-1.smt2 |    0.317s | 69.192MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/30.200.graph.smt2              |    0.317s | 46.94MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/20.200.graph.smt2              |    0.318s | 48.184MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop46-2-23-23-2-4-12.smt2 |    0.319s | 33.964MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_live_blmc009.smt2 |    0.320s | 43.512MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-34.cvc.smt2             |    0.321s | 29.212MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc004.smt2 |    0.323s | 25.728MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1001.smt2 |    0.324s | 22.368MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/11.200.graph.smt2              |    0.325s | 46.864MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/10.200.graph.smt2              |    0.325s | 47.72MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen30-1.smt2   |    0.326s | 23.568MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-14-ninc.smt2 |    0.330s | 33.336MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.13.5.i.a.u.smt2     |    0.331s | 22.408MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/03.200.graph.smt2              |    0.332s | 50.124MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-33.cvc.smt2             |    0.333s | 29.004MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.11.x.11.r.3.712566045.949579.data_k=3_l=3_unsat.gph.smt2 |    0.335s | 46.56MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc003.smt2 |    0.336s | 25.248MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=19-height=19-density=0.01-run=4.smt2 |    0.339s | 43.544MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-15.smt2          |    0.340s | 26.592MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan641.smt2 |    0.340s | 24.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-36.cvc.smt2             |    0.340s | 30.212MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.2.lp.smt2 |    0.340s | 34.492MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen69-1.smt2 |    0.341s | 68.748MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-35.cvc.smt2             |    0.341s | 29.524MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=21-height=21-density=0.01-run=2.smt2 |    0.342s | 46.024MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-30.induction.cvc.smt2 |    0.343s | 48.044MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-9.base.cvc.smt2      |    0.348s | 26.412MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/12.200.graph.smt2              |    0.351s | 50.436MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-22.induction.cvc.smt2 |    0.354s | 36.96MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/24.200.graph.smt2              |    0.355s | 49.056MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=21-height=21-density=0.01-run=4.smt2 |    0.355s | 44.968MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_1_mkspan1001.smt2 |    0.356s | 21.74MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-38.cvc.smt2             |    0.358s | 30.976MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_2_mkspan1004.smt2 |    0.360s | 21.64MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/23.200.graph.smt2              |    0.361s | 49.232MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-10.base.cvc.smt2     |    0.363s | 27.192MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-9-PO4.smt2    |    0.366s | 46.772MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen34-1.smt2   |    0.367s | 24.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop48-2-24-24-2-4-12.smt2 |    0.368s | 34.936MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc003.smt2 |    0.370s | 26.096MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1058.smt2 |    0.373s | 22.288MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-27.induction.cvc.smt2 |    0.379s | 48.02MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-8-ninc.smt2  |    0.380s | 26.076MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen68-1.smt2 |    0.383s | 68.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/13.200.graph.smt2              |    0.383s | 48.316MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan654.smt2 |    0.385s | 24.616MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-28.induction.cvc.smt2 |    0.386s | 49.016MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc007.smt2 |    0.392s | 48.428MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-26.induction.cvc.smt2 |    0.393s | 39.596MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_1_mkspan1002.smt2 |    0.397s | 21.62MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/08.200.graph.smt2              |    0.400s | 49.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen58-1.smt2 |    0.402s | 67.244MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop28-2-14-14-2-4-9.smt2 |    0.404s | 25.1MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_live_blmc010.smt2 |    0.405s | 76.216MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-16.smt2          |    0.408s | 27.284MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_0_mkspan1018.smt2 |    0.409s | 21.624MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.14.3.i.a.u.smt2     |    0.411s | 22.332MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_2_mkspan1002.smt2 |    0.413s | 22.416MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen65-1.smt2 |    0.414s | 68.016MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen46-1.smt2   |    0.416s | 40.248MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen82-1.smt2 |    0.417s | 119.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen66-1.smt2 |    0.418s | 68.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_45_250_1235855661_0_k=4_unsat.gph.smt2 |    0.419s | 25.164MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.10.schur.lp.smt2  |    0.420s | 71.116MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen59-1.smt2 |    0.421s | 67.424MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen22-1.smt2   |    0.422s | 20.444MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen77-1.smt2 |    0.423s | 69.54MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-19.smt2          |    0.426s | 28.54MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop26-2-13-13-4-4-12.smt2 |    0.426s | 24.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.77.steps.9.asp.smt2 |    0.428s | 43.04MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-40.cvc.smt2             |    0.430s | 31.46MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan637.smt2 |    0.431s | 24.564MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen24-1.smt2 |    0.432s | 20.54MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_7_mkspan620.smt2 |    0.432s | 24.32MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.6.lp.smt2 |    0.432s | 44.612MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen51-1.smt2   |    0.433s | 40.424MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-41.cvc.smt2             |    0.438s | 31.652MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.33.lp.smt2 |    0.439s | 44.64MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.16.lp.smt2 |    0.440s | 44.284MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-10-PO4.smt2   |    0.444s | 47.748MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-25.induction.cvc.smt2 |    0.445s | 40.548MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-24.induction.cvc.smt2 |    0.447s | 39.092MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc004.smt2 |    0.452s | 26.396MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc003.smt2 |    0.453s | 27.064MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.1.schur.lp.smt2   |    0.456s | 71.216MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc005.smt2 |    0.457s | 27.456MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.8.lp.smt2 |    0.460s | 44.216MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=2.smt2 |    0.460s | 44.852MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-37.cvc.smt2             |    0.465s | 30.62MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/post_office/PO4-11-PO4.smt2   |    0.468s | 49.152MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1009.smt2 |    0.470s | 22.336MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan1165.smt2 |    0.470s | 43.26MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1017.smt2 |    0.471s | 22.296MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan962.smt2 |    0.473s | 38.336MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.42.lp.smt2 |    0.476s | 45.572MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop18-2-9-9-4-4-16.smt2 |    0.478s | 24.128MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/17.300.graph.smt2              |    0.479s | 85.56MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-8-ninc.smt2 |    0.480s | 27.844MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.44.lp.smt2 |    0.480s | 46.544MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop58-2-29-29-2-4-12.smt2 |    0.484s | 44.128MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.34.steps.14.asp.smt2 |    0.486s | 41.536MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop54-2-27-27-2-4-12.smt2 |    0.490s | 39.608MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1013.smt2 |    0.494s | 22.32MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-11.base.cvc.smt2     |    0.496s | 27.904MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_1_mkspan1004.smt2 |    0.496s | 21.704MiB| unsat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-20.smt2          |    0.506s | 28.896MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen14-1.smt2 |    0.515s | 20.232MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan639.smt2 |    0.516s | 24.588MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-23.induction.cvc.smt2 |    0.517s | 36.036MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/scen07.smt2                    |    0.518s | 52.452MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_10_mkspan904.smt2 |    0.519s | 37.928MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop50-2-25-25-2-4-12.smt2 |    0.522s | 36.38MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop20-2-10-10-4-4-16.smt2 |    0.526s | 24.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan1174.smt2 |    0.534s | 42.184MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-17.smt2          |    0.535s | 27.576MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1004.smt2 |    0.536s | 22.472MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop28-2-14-14-4-4-12.smt2 |    0.537s | 25.28MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc008.smt2 |    0.539s | 76.272MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan954.smt2 |    0.542s | 38.74MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan923.smt2 |    0.551s | 37.928MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan1175.smt2 |    0.554s | 41.224MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-8-ninc.smt2 |    0.556s | 26.864MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen52-1.smt2 |    0.557s | 40.652MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_3_mkspan872.smt2 |    0.557s | 38.5MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.39.lp.smt2 |    0.558s | 46.884MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop34-2-17-17-4-4-12.smt2 |    0.559s | 27.164MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen78-1.smt2 |    0.560s | 69.84MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-39.cvc.smt2             |    0.561s | 31.4MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1057.smt2 |    0.564s | 21.852MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.20.schur.lp.smt2  |    0.564s | 71.264MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen54-1.smt2   |    0.566s | 40.684MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen43-1.smt2   |    0.575s | 39.82MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen82-1.smt2   |    0.576s | 70.056MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan1003.smt2 |    0.576s | 39.016MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-29.induction.cvc.smt2 |    0.578s | 52.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-42.cvc.smt2             |    0.580s | 32.532MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=9.smt2 |    0.581s | 45.872MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen44-1.smt2   |    0.582s | 39.812MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_03_mkspan1082.smt2 |    0.582s | 24.296MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan1144.smt2 |    0.583s | 43.868MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-43.cvc.smt2             |    0.588s | 33.204MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1027.smt2 |    0.590s | 22.028MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/15.8.schur.lp.smt2   |    0.600s | 70.036MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_03_mkspan1081.smt2 |    0.604s | 24.276MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-34.induction.cvc.smt2 |    0.606s | 55.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop60-2-30-30-2-4-12.smt2 |    0.608s | 56.004MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan1139.smt2 |    0.610s | 44.092MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc004.smt2 |    0.610s | 26.028MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a9.8.11.asp.smt2         |    0.611s | 41.632MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-36.induction.cvc.smt2 |    0.615s | 55.568MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_4_mkspan1176.smt2 |    0.618s | 43.836MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen41-1.smt2   |    0.619s | 26.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-8-ninc.smt2 |    0.623s | 28.28MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.32.lp.smt2 |    0.623s | 47.08MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.40.lp.smt2 |    0.623s | 46.268MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.22.lp.smt2 |    0.624s | 46.964MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_3_mkspan1120.smt2 |    0.625s | 42.736MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/12.300.graph.smt2              |    0.625s | 78.984MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1018.smt2 |    0.627s | 22.548MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_10_mkspan906.smt2 |    0.627s | 38.428MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc005.smt2 |    0.627s | 28.4MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_40_200_1235844018_0_k=5_sat.gph.smt2 |    0.628s | 25.08MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/28.200.graph.smt2              |    0.632s | 61.784MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-35.induction.cvc.smt2 |    0.636s | 56.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_3_mkspan871.smt2 |    0.639s | 38.132MiB| sat | 0 |  |
|non-incremental/QF_IDL/sal/lpsat/lpsat-goal-18.smt2          |    0.641s | 28.096MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_03_mkspan1074.smt2 |    0.641s | 23.656MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.7.lp.smt2 |    0.642s | 46.46MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-31.induction.cvc.smt2 |    0.646s | 54.132MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen70-1.smt2 |    0.652s | 68.712MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan1153.smt2 |    0.654s | 42.864MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.35.asp.smt2 |    0.661s | 53.2MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-8-ninc.smt2 |    0.662s | 28.916MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan963.smt2 |    0.663s | 38.752MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.12.x.12.r.3.274440616.806497.data_k=4_l=3_unsat.gph.smt2 |    0.664s | 77.072MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop52-2-26-26-2-4-12.smt2 |    0.665s | 36.576MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-40.induction.cvc.smt2 |    0.669s | 58.492MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc009.smt2 |    0.673s | 77.232MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan948.smt2 |    0.677s | 39.004MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen90-1.smt2 |    0.680s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc006.smt2 |    0.680s | 28.756MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1000.smt2 |    0.686s | 22.484MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/07.300.graph.smt2              |    0.686s | 78.556MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.50.asp.smt2 |    0.686s | 53.124MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/13.300.graph.smt2              |    0.688s | 80.276MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.12.10.i.a.u.smt2    |    0.688s | 25.464MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-38.induction.cvc.smt2 |    0.690s | 59.36MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_03_mkspan1080.smt2 |    0.690s | 23.62MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen84-1.smt2 |    0.694s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.48.asp.smt2 |    0.694s | 55.68MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_20_100_1235851242_0_k=3_v=15_e=25_sat.gph.smt2 |    0.699s | 33.98MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-12.base.cvc.smt2     |    0.700s | 29.256MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan1140.smt2 |    0.700s | 43.504MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan949.smt2 |    0.704s | 37.72MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/19.300.graph.smt2              |    0.710s | 82.504MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-45.cvc.smt2             |    0.711s | 33.604MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.34.asp.smt2 |    0.714s | 53.736MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan943.smt2 |    0.717s | 37.884MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop56-2-28-28-2-4-12.smt2 |    0.717s | 40.744MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/09.300.graph.smt2              |    0.722s | 78.824MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan960.smt2 |    0.727s | 38.132MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_3_mkspan878.smt2 |    0.730s | 38.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_05_mkspan1071.smt2 |    0.734s | 24.336MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen67-1.smt2 |    0.736s | 68.524MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen38-1.smt2   |    0.742s | 25.52MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen88-1.smt2 |    0.744s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan896.smt2 |    0.744s | 36.904MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.46.lp.smt2 |    0.750s | 50.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan933.smt2 |    0.751s | 37.44MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-48.cvc.smt2             |    0.751s | 35.528MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan949.smt2 |    0.752s | 37.544MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.41.lp.smt2 |    0.753s | 47.976MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.73.steps.9.asp.smt2 |    0.754s | 43.18MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.57.steps.12.asp.smt2 |    0.757s | 41.788MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-8-ninc.smt2 |    0.760s | 28.288MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc004.smt2 |    0.761s | 29.612MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.7.schur.lp.smt2   |    0.763s | 71.224MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.17.schur.lp.smt2  |    0.766s | 71.228MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/24.300.graph.smt2              |    0.768s | 82.888MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.31.lp.smt2 |    0.768s | 48.048MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-44.cvc.smt2             |    0.769s | 34.076MiB| unsat | 0 |  |
|non-incremental/QF_IDL/planning/plan-47.cvc.smt2             |    0.769s | 34.612MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.50.steps.9.asp.smt2 |    0.771s | 42.74MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.14.5.i.a.u.smt2     |    0.775s | 23.432MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.30.lp.smt2 |    0.776s | 49.332MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-46.cvc.smt2             |    0.779s | 34.24MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_10_mkspan910.smt2 |    0.782s | 38.012MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/04.400.graph.smt2              |    0.792s | 140.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.26.lp.smt2 |    0.792s | 47.824MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1039.smt2 |    0.793s | 21.78MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/29.300.graph.smt2              |    0.796s | 84.316MiB| unsat | 0 |  |
|non-incremental/QF_IDL/cellar/scen09.smt2                    |    0.799s | 64.168MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_03_mkspan1079.smt2 |    0.803s | 23.652MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-33.induction.cvc.smt2 |    0.804s | 54.608MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.21.lp.smt2 |    0.806s | 48.26MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/11.300.graph.smt2              |    0.808s | 82.32MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen96-1.smt2 |    0.809s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan900.smt2 |    0.809s | 38.112MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.13.schur.lp.smt2  |    0.810s | 70.572MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop22-2-11-11-2-4-12.smt2 |    0.811s | 26.188MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_live_blmc010.smt2 |    0.817s | 82.572MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/10.300.graph.smt2              |    0.817s | 83.088MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.20.lp.smt2 |    0.817s | 49.356MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.70.steps.13.asp.smt2 |    0.820s | 43.96MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-15-ninc.smt2 |    0.821s | 47.66MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan914.smt2 |    0.834s | 38.604MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc007.smt2 |    0.836s | 30.668MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen31-1.smt2   |    0.837s | 23.976MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/08.300.graph.smt2              |    0.837s | 87.74MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen64-1.smt2 |    0.838s | 68.12MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen26-1.smt2 |    0.839s | 20.556MiB| sat | 0 |  |
|non-incremental/QF_IDL/planning/plan-49.cvc.smt2             |    0.840s | 36.204MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/dimitri_yorick.59.steps.8.asp.smt2 |    0.844s | 40.792MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=14-height=14-density=0.01-run=3.smt2 |    0.847s | 29.292MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/18.300.graph.smt2              |    0.848s | 85.472MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen25-1.smt2 |    0.849s | 20.992MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/31.300.graph.smt2              |    0.853s | 88.912MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER8-8-ninc.smt2  |    0.855s | 27.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.45.steps.12.asp.smt2 |    0.856s | 44.06MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/05.300.graph.smt2              |    0.857s | 83.384MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/16.300.graph.smt2              |    0.857s | 90.608MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.23.lp.smt2 |    0.857s | 49.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc005.smt2 |    0.867s | 28.836MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.37.lp.smt2 |    0.869s | 49.116MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/01.300.graph.smt2              |    0.871s | 88.856MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/27.300.graph.smt2              |    0.872s | 86.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-37.induction.cvc.smt2 |    0.876s | 59.752MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/dimitri_yorick.54.steps.12.asp.smt2 |    0.876s | 44.472MiB| sat | 0 |  |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling145.smt2   |    0.879s | 24.72MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen48-1.smt2   |    0.879s | 40.228MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/20.300.graph.smt2              |    0.880s | 86.608MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.19.lp.smt2 |    0.880s | 49.94MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-32.induction.cvc.smt2 |    0.884s | 55.312MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/28.300.graph.smt2              |    0.893s | 86.568MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan948.smt2 |    0.896s | 38.18MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/06.300.graph.smt2              |    0.896s | 88.416MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop38-2-19-19-4-4-12.smt2 |    0.896s | 28.868MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan930.smt2 |    0.899s | 36.764MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/04.300.graph.smt2              |    0.900s | 91.54MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop14-2-7-7-4-4-11.smt2  |    0.907s | 23.136MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_3_mkspan874.smt2 |    0.908s | 37.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/25.300.graph.smt2              |    0.913s | 85.828MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/22.300.graph.smt2              |    0.924s | 87.54MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.69.steps.14.asp.smt2 |    0.926s | 45.62MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/14.300.graph.smt2              |    0.930s | 86.528MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/23.300.graph.smt2              |    0.936s | 86.728MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan933.smt2 |    0.942s | 37.388MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan925.smt2 |    0.942s | 37.372MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/26.300.graph.smt2              |    0.944s | 86.672MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.52.steps.15.asp.smt2 |    0.945s | 47.656MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen49-1.smt2   |    0.946s | 40.516MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/31.400.graph.smt2              |    0.950s | 136.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a8.7.5.asp.smt2          |    0.950s | 47.036MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-39.induction.cvc.smt2 |    0.951s | 61.364MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1056.smt2 |    0.952s | 21.996MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/02.300.graph.smt2              |    0.955s | 89.236MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_10_mkspan903.smt2 |    0.958s | 37.412MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.18.lp.smt2 |    0.960s | 48.712MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.31.asp.smt2 |    0.961s | 74.04MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/dimitri_yorick.57.steps.7.asp.smt2 |    0.962s | 69.976MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan906.smt2 |    0.963s | 37.44MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=15-height=15-density=0.01-run=4.smt2 |    0.965s | 30.52MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan921.smt2 |    0.967s | 38.42MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan898.smt2 |    0.975s | 37.74MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/21.300.graph.smt2              |    0.975s | 89.74MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.12.2.i.a.u.smt2     |    0.978s | 24.128MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.48.lp.smt2 |    0.980s | 51.084MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1056.smt2 |    0.984s | 22.02MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc006.smt2 |    0.989s | 30.372MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/30.300.graph.smt2              |    0.989s | 93.448MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.50.steps.10.asp.smt2 |    0.997s | 45.124MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan894.smt2 |    1.015s | 37.48MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.15.3.i.a.u.smt2     |    1.017s | 23.308MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1056.smt2 |    1.032s | 22.532MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop30-2-15-15-4-4-12.smt2 |    1.033s | 26.492MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop32-2-16-16-4-4-12.smt2 |    1.036s | 26.944MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen70-1.smt2   |    1.044s | 68.864MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_05_mkspan1070.smt2 |    1.059s | 23.632MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_4_mkspan941.smt2 |    1.060s | 38.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.5.schur.lp.smt2   |    1.060s | 71.22MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.51.steps.12.asp.smt2 |    1.062s | 42.892MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_4_mkspan937.smt2 |    1.068s | 37.652MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/gp10_05_mkspan1069.smt2 |    1.077s | 23.708MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc005.smt2 |    1.077s | 31.928MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/15.300.graph.smt2              |    1.085s | 90.868MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan892.smt2 |    1.093s | 37.18MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan946.smt2 |    1.099s | 38.184MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_45_250_1235855661_0_k=5_sat.gph.smt2 |    1.102s | 26.564MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/03.300.graph.smt2              |    1.114s | 91.66MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in01.smt2   |    1.126s | 44.272MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1037.smt2 |    1.135s | 21.884MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_10x10_1_mkspan638.smt2 |    1.136s | 24.74MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan894.smt2 |    1.157s | 37.644MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan934.smt2 |    1.158s | 38.092MiB| sat | 0 |  |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling144.smt2   |    1.162s | 25.128MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.60.asp.smt2 |    1.166s | 73.82MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan908.smt2 |    1.168s | 38.156MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_6_mkspan936.smt2 |    1.188s | 38.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HamiltonianPath/gryzzles.15.lp.smt2 |    1.192s | 51.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.10.x.10.r.2.565627391.127944.data_k=4_l=6_unsat.gph.smt2 |    1.197s | 80.676MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1330.smt2 |    1.205s | 100.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan940.smt2 |    1.206s | 37.996MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-13.base.cvc.smt2     |    1.215s | 30.552MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc008.smt2 |    1.215s | 31.612MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.12.x.12.r.4.274529373.784913.data_k=3_l=3_unsat.gph.smt2 |    1.220s | 91.788MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=15-height=15-density=0.01-run=3.smt2 |    1.241s | 31.172MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc007.smt2 |    1.265s | 32.452MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1049.smt2 |    1.266s | 22.024MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan953.smt2 |    1.270s | 37.928MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen51-1.smt2 |    1.272s | 40.64MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_7.lp.smt2 |    1.273s | 29.644MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1056.smt2 |    1.279s | 22.132MiB| sat | 0 |  |
|non-incremental/QF_IDL/cellar/scen08.smt2                    |    1.281s | 95.868MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen46-1.smt2 |    1.282s | 40.164MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_4_mkspan935.smt2 |    1.288s | 37.732MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_5_mkspan947.smt2 |    1.289s | 38.364MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen93-1.smt2 |    1.299s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_8_mkspan893.smt2 |    1.301s | 37.668MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1289.smt2 |    1.307s | 100.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=15-height=15-density=0.01-run=2.smt2 |    1.310s | 30.476MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per20_2_mkspan1002.smt2 |    1.331s | 22.032MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.13.10.i.a.u.smt2    |    1.332s | 26.008MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.49.steps.13.asp.smt2 |    1.350s | 46.14MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen89-1.smt2 |    1.389s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1055.smt2 |    1.395s | 22.552MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1268.smt2 |    1.398s | 99.988MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan902.smt2 |    1.398s | 37.516MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.67.steps.10.asp.smt2 |    1.402s | 45.624MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen85-1.smt2 |    1.410s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.11.asp.smt2 |    1.424s | 76.028MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc006.smt2 |    1.425s | 28.96MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen86-1.smt2 |    1.426s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.74.steps.13.asp.smt2 |    1.430s | 45.16MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.45.asp.smt2 |    1.444s | 73.976MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.3.schur.lp.smt2   |    1.470s | 70.524MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1017.smt2 |    1.476s | 22.932MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/dimitri_yorick.55.steps.9.asp.smt2 |    1.490s | 43.388MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan937.smt2 |    1.492s | 38.276MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_19.lp.smt2 |    1.496s | 30.092MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_65_500_1235857888_0_k=6_sat.gph.smt2 |    1.509s | 30.828MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc009.smt2 |    1.514s | 34.068MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen87-1.smt2 |    1.518s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER9-9-ninc.smt2  |    1.523s | 28.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.36.steps.10.asp.smt2 |    1.533s | 43.98MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.44.asp.smt2 |    1.541s | 74.668MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan899.smt2 |    1.579s | 37.396MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-9-ninc.smt2 |    1.586s | 29.532MiB| unsat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.16.2.i.a.u.smt2     |    1.586s | 24.924MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1054.smt2 |    1.597s | 22.024MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1412.smt2 |    1.598s | 100.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen86-1.smt2   |    1.614s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=21-height=21-density=0.01-run=1.smt2 |    1.616s | 51.512MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.75.steps.10.asp.smt2 |    1.627s | 45.268MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1012.smt2 |    1.637s | 22.552MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen42-1.smt2   |    1.641s | 39.712MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.14.schur.lp.smt2  |    1.643s | 71.288MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_21_150_1235870252_0_k=6_v=5_e=25_sat.gph.smt2 |    1.646s | 103.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen62-1.smt2 |    1.650s | 67.78MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen45-1.smt2   |    1.650s | 40.116MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/03.400.graph.smt2              |    1.651s | 105.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_2_mkspan1055.smt2 |    1.667s | 22.104MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1011.smt2 |    1.678s | 22.68MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-14.base.cvc.smt2     |    1.689s | 32.016MiB| unsat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-15.base.cvc.smt2     |    1.691s | 32.712MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop10-4-5-5-4-4-32.smt2 |    1.698s | 25.46MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1027.smt2 |    1.711s | 22.42MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen99-1.smt2 |    1.731s | 122.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1296.smt2 |    1.738s | 101.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.15.5.i.a.u.smt2     |    1.741s | 24.488MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/insertion_sort/InsertionSort_safe_blmc006.smt2 |    1.752s | 34.988MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.30_7.smt2  |    1.755s | 124.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.3.tweaked.3.asp.smt2 |    1.774s | 248.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_0_mkspan1013.smt2 |    1.787s | 22.42MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.29.steps.11.asp.smt2 |    1.792s | 43.144MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop30-2-15-15-4-4-16.smt2 |    1.807s | 31.028MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.6.schur.lp.smt2   |    1.814s | 70.576MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_0_mkspan1009.smt2 |    1.827s | 22.088MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1047.smt2 |    1.855s | 22.212MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.12.x.12.r.3.274440616.806497.data_k=3_l=4_sat.gph.smt2 |    1.868s | 93.82MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_6.lp.smt2 |    1.874s | 29.544MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen15-1.smt2 |    1.876s | 20.52MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/27.400.graph.smt2              |    1.886s | 146.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/penrose.12.asp.smt2 |    1.889s | 78.972MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc008.smt2 |    1.891s | 33.788MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop46-2-23-23-4-4-12.smt2 |    1.894s | 33.408MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen95-1.smt2 |    1.901s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop36-2-18-18-4-4-12.smt2 |    1.905s | 28.476MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/24.400.graph.smt2              |    1.909s | 140.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/15.400.graph.smt2              |    1.917s | 138.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=7.smt2 |    1.924s | 46.264MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-9-ninc.smt2 |    1.939s | 31.396MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/06.400.graph.smt2              |    1.949s | 141.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.40.steps.14.asp.smt2 |    1.951s | 49.408MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop22-2-11-11-4-4-16.smt2 |    1.961s | 26.868MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1253.smt2 |    1.965s | 95.536MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/19.400.graph.smt2              |    1.969s | 145.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1401.smt2 |    1.979s | 92.492MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/18.400.graph.smt2              |    1.979s | 140.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/30.400.graph.smt2              |    1.979s | 143.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1258.smt2 |    1.983s | 99.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.47.asp.smt2 |    1.992s | 88.332MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen98-1.smt2 |    2.018s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1576.smt2 |    2.018s | 111.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.12.schur.lp.smt2  |    2.037s | 71.212MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/17.400.graph.smt2              |    2.040s | 145.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_0_mkspan1014.smt2 |    2.051s | 22.556MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/13.400.graph.smt2              |    2.072s | 147.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1002.smt2 |    2.075s | 23.212MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.0.tweaked.3.asp.smt2 |    2.089s | 308.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1447.smt2 |    2.093s | 100.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling100.smt2   |    2.103s | 25.356MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/02.400.graph.smt2              |    2.103s | 147.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/23.400.graph.smt2              |    2.113s | 147.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen87-1.smt2   |    2.120s | 120.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/08.400.graph.smt2              |    2.126s | 151.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.32_7.smt2  |    2.142s | 125.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.1.tweaked.5.asp.smt2 |    2.149s | 299.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1600.smt2 |    2.156s | 109.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc010.smt2 |    2.184s | 46.156MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc007.smt2 |    2.197s | 33.828MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_1_mkspan938.smt2 |    2.212s | 38.048MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc009.smt2 |    2.222s | 47.548MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/07.400.graph.smt2              |    2.227s | 148.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1052.smt2 |    2.245s | 22.352MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/05.400.graph.smt2              |    2.262s | 148.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1588.smt2 |    2.266s | 111.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc011.smt2 |    2.269s | 48.116MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=3.smt2 |    2.280s | 46.136MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_13.lp.smt2 |    2.282s | 29.98MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1247.smt2 |    2.296s | 95.788MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/14.400.graph.smt2              |    2.296s | 151.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1352.smt2 |    2.305s | 95.5MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan919.smt2 |    2.313s | 38.076MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1053.smt2 |    2.315s | 22.864MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per20_0_mkspan1001.smt2 |    2.318s | 23.156MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-9-ninc.smt2 |    2.323s | 31.268MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1335.smt2 |    2.335s | 97.632MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1562.smt2 |    2.336s | 106.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/20.400.graph.smt2              |    2.340s | 159.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1321.smt2 |    2.346s | 94.26MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/21.400.graph.smt2              |    2.350s | 155.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1536.smt2 |    2.361s | 118.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/26.400.graph.smt2              |    2.363s | 159.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1525.smt2 |    2.381s | 116.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1339.smt2 |    2.384s | 96.984MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/28.400.graph.smt2              |    2.394s | 154.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1260.smt2 |    2.417s | 98.268MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.16.3.i.a.u.smt2     |    2.436s | 25.492MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/01.400.graph.smt2              |    2.449s | 154.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1214.smt2 |    2.451s | 93.212MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/22.600.graph.smt2              |    2.465s | 300.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1266.smt2 |    2.470s | 92.824MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/11.400.graph.smt2              |    2.481s | 157.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/15.4.schur.lp.smt2   |    2.487s | 72.576MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/22.400.graph.smt2              |    2.518s | 160.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1375.smt2 |    2.527s | 114.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1547.smt2 |    2.535s | 117.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.5.tweaked.4.asp.smt2 |    2.535s | 305.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.18.schur.lp.smt2  |    2.536s | 70.58MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1422.smt2 |    2.538s | 92.252MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.41.asp.smt2 |    2.540s | 85.4MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop44-2-22-22-4-4-12.smt2 |    2.558s | 32.444MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1405.smt2 |    2.559s | 103.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1570.smt2 |    2.571s | 118.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/25.400.graph.smt2              |    2.579s | 150.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/12.400.graph.smt2              |    2.595s | 155.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/10.400.graph.smt2              |    2.613s | 157.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=16-height=16-density=0.01-run=5.smt2 |    2.617s | 34.42MiB| unsat | 0 |  |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i01.smt2      |    2.619s | 308.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721345259.dat.smt2 |    2.622s | 50.568MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1258.smt2 |    2.650s | 96.148MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1413.smt2 |    2.687s | 113.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.11.asp.smt2 |    2.690s | 97.468MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1297.smt2 |    2.700s | 98.964MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_0_mkspan1012.smt2 |    2.701s | 22.368MiB| unsat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-9-ninc.smt2 |    2.733s | 33.192MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1054.smt2 |    2.747s | 23.036MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop30-2-15-15-2-4-9.smt2 |    2.760s | 26.956MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1053.smt2 |    2.763s | 23.148MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_1_mkspan1054.smt2 |    2.785s | 22.164MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc008.smt2 |    2.802s | 32.544MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1570.smt2 |    2.807s | 109.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-16.base.cvc.smt2     |    2.814s | 33.876MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/09.400.graph.smt2              |    2.816s | 168.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/29.400.graph.smt2              |    2.828s | 162.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_7_mkspan891.smt2 |    2.858s | 37.944MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/SchurNumbers/20.2.schur.lp.smt2   |    2.862s | 71.704MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1289.smt2 |    2.899s | 106.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan906.smt2 |    2.916s | 37.756MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1340.smt2 |    2.926s | 102.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1246.smt2 |    2.930s | 96.016MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.59.asp.smt2 |    2.964s | 88.96MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1057.smt2 |    2.966s | 23.216MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen92-1.smt2 |    2.975s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1266.smt2 |    3.015s | 97.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721325133.dat.smt2 |    3.023s | 47.524MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1370.smt2 |    3.027s | 98.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER10-10-ninc.smt2 |    3.042s | 31.408MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen45-1.smt2 |    3.062s | 40.012MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in10.smt2 |    3.109s | 245.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in9.smt2 |    3.120s | 239.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.0.tweaked.5.asp.smt2 |    3.139s | 320.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/22.500.graph.smt2              |    3.143s | 174.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1276.smt2 |    3.175s | 95.284MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.35.asp.smt2 |    3.190s | 91.312MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_9_mkspan900.smt2 |    3.197s | 37.328MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in7.smt2 |    3.209s | 234.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc010.smt2 |    3.215s | 47.384MiB| unsat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc012.smt2 |    3.221s | 49.524MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.54.asp.smt2 |    3.230s | 98.196MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1045.smt2 |    3.271s | 22.416MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.57.steps.15.asp.smt2 |    3.286s | 50.656MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1259.smt2 |    3.318s | 94.664MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop24-2-12-12-4-4-16.smt2 |    3.318s | 28.108MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1323.smt2 |    3.340s | 87.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.19.asp.smt2 |    3.354s | 89.636MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.4.tweaked.5.asp.smt2 |    3.365s | 355.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.49.asp.smt2 |    3.365s | 94.352MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1251.smt2 |    3.387s | 96.984MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1170.smt2 |    3.391s | 93.692MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1261.smt2 |    3.414s | 95.676MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen54-1.smt2 |    3.415s | 40.68MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.17.2.i.a.u.smt2     |    3.422s | 27.156MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/02.500.graph.smt2              |    3.442s | 175.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen100-1.smt2 |    3.444s | 122.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/10.500.graph.smt2              |    3.453s | 178.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/21.500.graph.smt2              |    3.471s | 173.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/15.500.graph.smt2              |    3.472s | 173.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop26-2-13-13-2-4-9.smt2 |    3.476s | 25.708MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc009.smt2 |    3.488s | 39.852MiB| sat | 0 |  |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop10-4-5-5-2-4-24.smt2 |    3.499s | 26.472MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc011.smt2 |    3.501s | 51.06MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.8.tweaked.1.asp.smt2 |    3.504s | 343.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_50_250_1235336870_0_k=8_sat.gph.smt2 |    3.509s | 28.476MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen76-1.smt2 |    3.514s | 69.724MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/23.500.graph.smt2              |    3.514s | 172.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-9-ninc.smt2 |    3.527s | 33.26MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.54.asp.smt2 |    3.535s | 91.028MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1249.smt2 |    3.551s | 90.08MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/20.500.graph.smt2              |    3.625s | 174.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.43.asp.smt2 |    3.633s | 93.332MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen91-1.smt2 |    3.656s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc013.smt2 |    3.657s | 52.896MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/16.700.graph.smt2              |    3.660s | 358.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/14.500.graph.smt2              |    3.688s | 179.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.12.x.12.r.4.274529373.784913.data_k=4_l=4_sat.gph.smt2 |    3.745s | 140.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1225.smt2 |    3.750s | 90.852MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1013.smt2 |    3.767s | 23.572MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/11.500.graph.smt2              |    3.785s | 176.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/03.500.graph.smt2              |    3.799s | 181.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/27.500.graph.smt2              |    3.809s | 181.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/12.500.graph.smt2              |    3.837s | 173.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/16.500.graph.smt2              |    3.844s | 182.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1171.smt2 |    3.851s | 90.812MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/07.500.graph.smt2              |    3.853s | 183.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1276.smt2 |    3.880s | 95.956MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen79-1.smt2 |    3.882s | 69.912MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/04.500.graph.smt2              |    3.941s | 184.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1256.smt2 |    4.004s | 91.848MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in5.smt2 |    4.016s | 235.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/qlock/qlock-4-10-17.base.cvc.smt2     |    4.018s | 36.964MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen67-1.smt2   |    4.028s | 68.456MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_10_mkspan902.smt2 |    4.032s | 38.832MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/19.500.graph.smt2              |    4.074s | 190.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/n_queen/queen77-1.smt2   |    4.077s | 69.532MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.14.10.i.a.u.smt2    |    4.116s | 27.28MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1178.smt2 |    4.177s | 98.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1191.smt2 |    4.195s | 96.444MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/18.500.graph.smt2              |    4.261s | 188.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1250.smt2 |    4.266s | 86.748MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/16.400.graph.smt2              |    4.267s | 167.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/trisquares.40.asp.smt2 |    4.279s | 96.908MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/30.500.graph.smt2              |    4.348s | 191.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1282.smt2 |    4.362s | 86.34MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/01.500.graph.smt2              |    4.398s | 187.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/24.500.graph.smt2              |    4.427s | 192.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.20.asp.smt2 |    4.451s | 104.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/26.800.graph.smt2              |    4.504s | 520.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/Sokoban/dimitri_yorick.51.steps.11.asp.smt2 |    4.512s | 70.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_4_mkspan1248.smt2 |    4.520s | 92.392MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_15x15_2_mkspan918.smt2 |    4.526s | 37.844MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/26.500.graph.smt2              |    4.531s | 189.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/29.500.graph.smt2              |    4.546s | 187.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1261.smt2 |    4.577s | 97.012MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_5.lp.smt2 |    4.588s | 31.144MiB| sat | 0 |  |
|non-incremental/QF_IDL/job_shop/jobshop18-2-9-9-2-4-9.smt2   |    4.595s | 24.684MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/05.500.graph.smt2              |    4.605s | 194.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1281.smt2 |    4.607s | 88.06MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/17.500.graph.smt2              |    4.630s | 188.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/28.500.graph.smt2              |    4.637s | 189.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/14.800.graph.smt2              |    4.641s | 527.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_3.lp.smt2 |    4.658s | 31.328MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=16-height=16-density=0.01-run=1.smt2 |    4.675s | 35.62MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_3_mkspan1257.smt2 |    4.683s | 95.052MiB| sat | 0 |  |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_60_400_1235843083_0_k=7_sat.gph.smt2 |    4.710s | 31.132MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/09.500.graph.smt2              |    4.714s | 192.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1332.smt2 |    4.725s | 97.16MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1261.smt2 |    4.782s | 90.696MiB| sat | 0 |  |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc012.smt2 |    4.790s | 52.276MiB| unsat | 0 |  |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.9.asp.smt2 |    4.790s | 116.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen97-1.smt2 |    4.796s | 121.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/parity/08.500.graph.smt2              |    4.821s | 201.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-10-ninc.smt2 |    4.830s | 33.928MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/06.500.graph.smt2              |    4.900s | 189.0MiB| unsat | 0 |  |
|non-incremental/QF_IDL/parity/25.500.graph.smt2              |    4.902s | 200.0MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1246.smt2 |    4.910s | 95.072MiB| sat | 0 |  |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1009.smt2 |    4.963s | 23.516MiB| sat | 0 |  |
|non-incremental/QF_IDL/diamonds/diamonds.16.5.i.a.u.smt2     |    4.983s | 26.672MiB| unsat | 0 |  |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen16-1.smt2 |    5.004s | 20.548MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen24-1.smt2 |    5.004s | 20.74MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen20-1.smt2 |    5.004s | 20.58MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen28-1.smt2 |    5.004s | 25.896MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1015.smt2 |    5.004s | 23.788MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1051.smt2 |    5.004s | 23.648MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1006.smt2 |    5.004s | 24.404MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling110.smt2   |    5.005s | 27.38MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-11-ninc.smt2 |    5.005s | 35.556MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c98.smt2      |    5.005s | 32.972MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen26-1.smt2 |    5.005s | 20.832MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen18-1.smt2 |    5.005s | 20.636MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen30-1.smt2 |    5.005s | 26.728MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen22-1.smt2 |    5.005s | 20.628MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen21-1.smt2 |    5.005s | 20.672MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen39-1.smt2   |    5.005s | 27.736MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1010.smt2 |    5.005s | 24.116MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1048.smt2 |    5.005s | 23.54MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1004.smt2 |    5.005s | 23.728MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1041.smt2 |    5.005s | 23.728MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1051.smt2 |    5.005s | 23.636MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1011.smt2 |    5.005s | 23.632MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1038.smt2 |    5.005s | 23.692MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1048.smt2 |    5.005s | 23.78MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1016.smt2 |    5.005s | 23.864MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1024.smt2 |    5.005s | 24.028MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_2_mkspan1008.smt2 |    5.005s | 24.232MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1054.smt2 |    5.005s | 23.468MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1003.smt2 |    5.005s | 23.732MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j7_per10_2_mkspan1010.smt2 |    5.005s | 24.196MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1018.smt2 |    5.005s | 23.36MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1053.smt2 |    5.005s | 23.556MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1055.smt2 |    5.005s | 24.908MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1055.smt2 |    5.005s | 23.608MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop20-2-10-10-4-4-11.smt2 |    5.005s | 27.092MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop50-2-25-25-4-4-12.smt2 |    5.005s | 36.492MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop24-2-12-12-4-4-11.smt2 |    5.005s | 26.16MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop40-2-20-20-2-4-9.smt2 |    5.005s | 31.08MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop42-2-21-21-4-4-11.smt2 |    5.005s | 30.972MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.18.2.i.a.u.smt2     |    5.005s | 28.116MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.18.10.i.a.u.smt2    |    5.005s | 32.648MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.15.2.i.a.u.smt2     |    5.005s | 26.144MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.16.10.i.a.u.smt2    |    5.005s | 30.384MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.17.3.i.a.u.smt2     |    5.005s | 26.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.14.2.i.a.u.smt2     |    5.005s | 25.696MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.18.5.i.a.u.smt2     |    5.005s | 27.18MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.17.5.i.a.u.smt2     |    5.005s | 27.392MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop18-2-9-9-2-4-12.smt2 |    5.005s | 27.14MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop20-2-10-10-2-4-12.smt2 |    5.005s | 26.968MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop32-2-16-16-2-4-12.smt2 |    5.005s | 32.772MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop18-4-9-9-4-4-32.smt2 |    5.005s | 34.6MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop36-2-18-18-2-4-12.smt2 |    5.005s | 35.12MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop26-2-13-13-2-4-12.smt2 |    5.005s | 29.664MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop16-2-8-8-2-4-12.smt2 |    5.005s | 26.472MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop8-2-4-4-2-4-12.smt2 |    5.005s | 25.464MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop16-4-8-8-2-4-24.smt2 |    5.005s | 31.88MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop14-4-7-7-2-4-24.smt2 |    5.005s | 29.932MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_1.lp.smt2 |    5.005s | 31.364MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_8.lp.smt2 |    5.005s | 31.396MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_70_250_1235844252_0_k=13_sat.gph.smt2 |    5.005s | 28.936MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_55_250_1235855873_0_k=8_sat.gph.smt2 |    5.005s | 27.772MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_50_250_1235345753_0_k=6_unsat.gph.smt2 |    5.005s | 27.888MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_50_250_1235842610_0_k=6_unsat.gph.smt2 |    5.005s | 27.524MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_80_500_1235848939_0_k=6_unsat.gph.smt2 |    5.005s | 31.116MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_65_500_1235857888_0_k=5_unsat.gph.smt2 |    5.005s | 30.756MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_80_500_1235848939_0_k=9_sat.gph.smt2 |    5.005s | 31.772MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_60_400_1235843083_0_k=5_unsat.gph.smt2 |    5.005s | 29.284MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_15_75_1235849326_0_k=3_v=7_e=20_unsat.gph.smt2 |    5.005s | 32.304MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-19.base.cvc.smt2     |    5.006s | 38.844MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling140.smt2   |    5.006s | 27.104MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling120.smt2   |    5.006s | 26.7MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling141.smt2   |    5.006s | 27.62MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling142.smt2   |    5.006s | 27.576MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-11-ninc.smt2 |    5.006s | 35.924MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-11-ninc.smt2 |    5.006s | 35.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-10-ninc.smt2 |    5.006s | 37.776MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-10-ninc.smt2 |    5.006s | 35.484MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-12-ninc.smt2 |    5.006s | 36.152MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-13-ninc.smt2 |    5.006s | 38.468MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c73.smt2      |    5.006s | 32.984MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c96.smt2      |    5.006s | 32.488MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c83.smt2      |    5.006s | 30.976MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c95.smt2      |    5.006s | 28.956MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c64.smt2      |    5.006s | 29.348MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c48.smt2      |    5.006s | 28.476MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c92.smt2      |    5.006s | 32.768MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c74.smt2      |    5.006s | 32.048MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c79.smt2      |    5.006s | 33.392MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen37-1.smt2 |    5.006s | 39.892MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen35-1.smt2 |    5.006s | 39.488MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen31-1.smt2 |    5.006s | 39.24MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen36-1.smt2 |    5.006s | 40.052MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen32-1.smt2 |    5.006s | 39.392MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen33-1.smt2 |    5.006s | 39.436MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen39-1.smt2 |    5.006s | 40.316MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen41-1.smt2 |    5.006s | 40.424MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen42-1.smt2 |    5.006s | 40.42MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen27-1.smt2 |    5.006s | 25.668MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen34-1.smt2 |    5.006s | 39.6MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen29-1.smt2 |    5.006s | 26.356MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen53-1.smt2   |    5.006s | 40.656MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1054.smt2 |    5.006s | 24.74MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1057.smt2 |    5.006s | 23.616MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_1_mkspan1002.smt2 |    5.006s | 23.976MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j6_per0_0_mkspan1051.smt2 |    5.006s | 23.764MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per10_0_mkspan1012.smt2 |    5.006s | 23.808MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_1_mkspan1054.smt2 |    5.006s | 23.78MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j7_per0_0_mkspan1045.smt2 |    5.006s | 23.748MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop16-2-8-8-4-4-11.smt2  |    5.006s | 29.08MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop58-2-29-29-4-4-11.smt2 |    5.006s | 42.352MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop26-2-13-13-4-4-11.smt2 |    5.006s | 26.252MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop32-2-16-16-4-4-11.smt2 |    5.006s | 27.388MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop28-2-14-14-4-4-11.smt2 |    5.006s | 26.048MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop54-2-27-27-4-4-12.smt2 |    5.006s | 38.488MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.17.10.i.a.u.smt2    |    5.006s | 31.312MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.15.10.i.a.u.smt2    |    5.006s | 29.176MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.18.3.i.a.u.smt2     |    5.006s | 27.196MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/diamonds/diamonds.13.2.i.a.u.smt2     |    5.006s | 25.8MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop36-2-18-18-4-4-16.smt2 |    5.006s | 35.404MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop26-2-13-13-4-4-16.smt2 |    5.006s | 30.448MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop14-4-7-7-4-4-32.smt2 |    5.006s | 29.588MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop30-2-15-15-2-4-12.smt2 |    5.006s | 31.892MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop32-2-16-16-4-4-16.smt2 |    5.006s | 33.416MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop20-4-10-10-4-4-32.smt2 |    5.006s | 36.932MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop24-2-12-12-2-4-12.smt2 |    5.006s | 29.024MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop38-2-19-19-4-4-16.smt2 |    5.006s | 36.62MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop4-4-2-2-2-4-24.smt2 |    5.006s | 30.576MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop8-4-4-4-2-4-24.smt2 |    5.006s | 26.636MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop12-4-6-6-4-4-32.smt2 |    5.006s | 28.664MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop34-2-17-17-4-4-16.smt2 |    5.006s | 33.988MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop34-2-17-17-2-4-12.smt2 |    5.006s | 33.556MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop16-4-8-8-4-4-32.smt2 |    5.006s | 32.184MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop14-2-7-7-2-4-12.smt2 |    5.006s | 27.504MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop20-4-10-10-2-4-24.smt2 |    5.006s | 36.852MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop28-2-14-14-4-4-16.smt2 |    5.006s | 30.216MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_14.lp.smt2 |    5.006s | 37.548MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_3.lp.smt2 |    5.006s | 36.348MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_11.lp.smt2 |    5.006s | 36.728MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_8.lp.smt2 |    5.006s | 37.568MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_5.lp.smt2 |    5.006s | 37.46MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_2.lp.smt2 |    5.006s | 31.056MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_17.lp.smt2 |    5.006s | 36.136MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721325949.dat.smt2 |    5.006s | 48.692MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721350404.dat.smt2 |    5.006s | 50.488MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721303981.dat.smt2 |    5.006s | 50.2MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=16-height=16-density=0.01-run=4.smt2 |    5.006s | 36.064MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_55_250_1235855873_0_k=7_unsat.gph.smt2 |    5.006s | 29.012MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_90_600_1235859689_0_k=6_unsat.gph.smt2 |    5.006s | 32.256MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_150_500_1235354638_0_k=15_unsat.gph.smt2 |    5.006s | 37.848MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_50_250_1235842610_0_k=7_sat.gph.smt2 |    5.006s | 28.416MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_90_600_1235859689_0_k=10_sat.gph.smt2 |    5.006s | 32.252MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_20_100_1235851242_0_k=3_v=10_e=20_unsat.gph.smt2 |    5.006s | 34.468MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-22.base.cvc.smt2     |    5.007s | 40.944MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-21.base.cvc.smt2     |    5.007s | 40.924MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-18.base.cvc.smt2     |    5.007s | 37.3MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-23.base.cvc.smt2     |    5.007s | 43.752MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling138.smt2   |    5.007s | 27.628MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling139.smt2   |    5.007s | 28.04MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling143.smt2   |    5.007s | 27.524MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER12-12-ninc.smt2 |    5.007s | 36.808MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-14-ninc.smt2 |    5.007s | 41.568MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER11-10-ninc.smt2 |    5.007s | 35.816MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER13-13-ninc.smt2 |    5.007s | 43.292MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c75.smt2      |    5.007s | 48.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c91.smt2      |    5.007s | 56.936MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c65.smt2      |    5.007s | 30.004MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c57.smt2      |    5.007s | 47.628MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c52.smt2      |    5.007s | 33.288MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c90.smt2      |    5.007s | 35.136MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i15.smt2      |    5.007s | 53.504MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen40-1.smt2 |    5.007s | 40.216MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen49-1.smt2 |    5.007s | 67.188MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen38-1.smt2 |    5.007s | 39.912MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen43-1.smt2 |    5.007s | 66.664MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen58-1.smt2   |    5.007s | 41.652MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen50-1.smt2   |    5.007s | 40.412MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/j8_per0_2_mkspan1052.smt2 |    5.007s | 23.692MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc013.smt2 |    5.007s | 49.164MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc015.smt2 |    5.007s | 48.86MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/Averest/sorting_network/SortingNetwork8_safe_blmc010.smt2 |    5.007s | 28.16MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop12-2-6-6-2-4-9.smt2   |    5.007s | 26.288MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop54-2-27-27-4-4-11.smt2 |    5.007s | 37.076MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop30-2-15-15-4-4-11.smt2 |    5.007s | 26.912MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop56-2-28-28-4-4-11.smt2 |    5.007s | 38.22MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop56-2-28-28-4-4-12.smt2 |    5.007s | 39.904MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop50-2-25-25-2-4-9.smt2 |    5.007s | 36.052MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop20-2-10-10-2-4-9.smt2 |    5.007s | 25.568MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop18-4-9-9-2-4-24.smt2 |    5.007s | 34.264MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop12-4-6-6-2-4-24.smt2 |    5.007s | 28.528MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop40-2-20-20-4-4-16.smt2 |    5.007s | 38.272MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop46-2-23-23-4-4-16.smt2 |    5.007s | 51.604MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop42-2-21-21-2-4-12.smt2 |    5.007s | 40.736MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop44-2-22-22-2-4-12.smt2 |    5.007s | 50.404MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop40-2-20-20-2-4-12.smt2 |    5.007s | 37.976MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop26-4-13-13-2-4-24.smt2 |    5.007s | 55.852MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_100_400_1159666138_9.lp.smt2 |    5.007s | 31.352MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_6.lp.smt2 |    5.007s | 49.948MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_7.lp.smt2 |    5.007s | 37.088MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_2.lp.smt2 |    5.007s | 49.596MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_15.lp.smt2 |    5.007s | 36.372MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_10.lp.smt2 |    5.007s | 50.384MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_6.lp.smt2 |    5.007s | 37.1MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_150_600_1159731678_12.lp.smt2 |    5.007s | 37.272MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_8.lp.smt2 |    5.007s | 49.552MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721327521.dat.smt2 |    5.007s | 50.264MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721329185.dat.smt2 |    5.007s | 49.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721349794.dat.smt2 |    5.007s | 49.464MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721284464.dat.smt2 |    5.007s | 50.368MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721332568.dat.smt2 |    5.007s | 49.012MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721310593.dat.smt2 |    5.007s | 50.304MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721310106.dat.smt2 |    5.007s | 50.588MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721328612.dat.smt2 |    5.007s | 49.464MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721343626.dat.smt2 |    5.007s | 50.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721326970.dat.smt2 |    5.007s | 50.484MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721262093.dat.smt2 |    5.007s | 49.604MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721297189.dat.smt2 |    5.007s | 50.5MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721259656.dat.smt2 |    5.007s | 50.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721319768.dat.smt2 |    5.007s | 50.264MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=18-height=18-density=0.01-run=2.smt2 |    5.007s | 46.748MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=18-height=18-density=0.01-run=3.smt2 |    5.007s | 45.78MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=19-height=19-density=0.01-run=1.smt2 |    5.007s | 48.968MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ConnectedDominatingSet/rand_70_250_1235844252_0_k=10_unsat.gph.smt2 |    5.007s | 28.64MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_21_150_1235870252_0_k=3_v=10_e=20_unsat.gph.smt2 |    5.007s | 49.076MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=140-density=0.1-instance=7.smt2 |    5.007s | 70.176MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=2.smt2 |    5.007s | 46.92MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-25.base.cvc.smt2     |    5.008s | 44.632MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-32.base.cvc.smt2     |    5.008s | 58.792MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-29.base.cvc.smt2     |    5.008s | 55.248MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-28.base.cvc.smt2     |    5.008s | 54.772MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-26.base.cvc.smt2     |    5.008s | 45.604MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-27.base.cvc.smt2     |    5.008s | 45.996MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-24.base.cvc.smt2     |    5.008s | 42.352MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling130.smt2   |    5.008s | 28.4MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-11-ninc.smt2 |    5.008s | 35.828MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c68.smt2      |    5.008s | 55.276MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c89.smt2      |    5.008s | 36.204MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c04.smt2      |    5.008s | 54.264MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c28.smt2      |    5.008s | 53.104MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c08.smt2      |    5.008s | 53.5MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c78.smt2      |    5.008s | 40.78MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c00.smt2      |    5.008s | 53.728MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen46-1.smt2 |    5.008s | 66.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen47-1.smt2 |    5.008s | 67.12MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen48-1.smt2 |    5.008s | 67.372MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen55-1.smt2 |    5.008s | 67.876MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen52-1.smt2 |    5.008s | 67.508MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen50-1.smt2 |    5.008s | 67.568MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen57-1.smt2 |    5.008s | 68.148MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen56-1.smt2   |    5.008s | 41.132MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen57-1.smt2   |    5.008s | 41.52MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen74-1.smt2   |    5.008s | 69.128MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen66-1.smt2   |    5.008s | 68.212MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen63-1.smt2   |    5.008s | 67.816MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen65-1.smt2   |    5.008s | 67.976MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen68-1.smt2   |    5.008s | 68.552MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen73-1.smt2   |    5.008s | 69.104MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen64-1.smt2   |    5.008s | 68.044MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen59-1.smt2   |    5.008s | 67.3MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc014.smt2 |    5.008s | 50.68MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc017.smt2 |    5.008s | 51.932MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc015.smt2 |    5.008s | 48.372MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop48-2-24-24-4-4-12.smt2 |    5.008s | 35.42MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop42-2-21-21-2-4-9.smt2 |    5.008s | 32.612MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop36-2-18-18-4-4-11.smt2 |    5.008s | 28.256MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop46-2-23-23-2-4-9.smt2 |    5.008s | 33.884MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop18-2-9-9-4-4-11.smt2  |    5.008s | 25.84MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop34-2-17-17-2-4-9.smt2 |    5.008s | 28.56MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop34-2-17-17-4-4-11.smt2 |    5.008s | 27.456MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop24-2-12-12-2-4-9.smt2 |    5.008s | 25.748MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop38-2-19-19-4-4-11.smt2 |    5.008s | 28.856MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop48-2-24-24-2-4-9.smt2 |    5.008s | 35.44MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop40-2-20-20-4-4-11.smt2 |    5.008s | 29.784MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop46-2-23-23-4-4-11.smt2 |    5.008s | 33.068MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop52-2-26-26-2-4-12.smt2 |    5.008s | 57.028MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop28-4-14-14-4-4-32.smt2 |    5.008s | 61.08MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop38-2-19-19-2-4-12.smt2 |    5.008s | 36.436MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop22-4-11-11-4-4-32.smt2 |    5.008s | 49.18MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop46-2-23-23-2-4-12.smt2 |    5.008s | 51.56MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop44-2-22-22-4-4-16.smt2 |    5.008s | 50.952MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop48-2-24-24-2-4-12.smt2 |    5.008s | 53.652MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop54-2-27-27-2-4-12.smt2 |    5.008s | 58.824MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop42-2-21-21-4-4-16.smt2 |    5.008s | 40.892MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop50-2-25-25-2-4-12.smt2 |    5.008s | 55.32MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop24-4-12-12-2-4-24.smt2 |    5.008s | 52.06MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop28-4-14-14-2-4-24.smt2 |    5.008s | 60.884MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop24-4-12-12-4-4-32.smt2 |    5.008s | 52.396MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_9.lp.smt2 |    5.008s | 49.392MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_11.lp.smt2 |    5.008s | 49.816MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_14.lp.smt2 |    5.008s | 49.088MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_4.lp.smt2 |    5.008s | 49.264MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721277539.dat.smt2 |    5.008s | 50.316MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721301641.dat.smt2 |    5.008s | 50.228MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721286911.dat.smt2 |    5.008s | 50.312MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721326070.dat.smt2 |    5.008s | 50.256MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=16-height=16-density=0.01-run=3.smt2 |    5.008s | 38.252MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=5.smt2 |    5.008s | 46.54MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=135-density=0.1-instance=2.smt2 |    5.008s | 71.976MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=2.smt2 |    5.008s | 70.236MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=150-density=0.1-instance=10.smt2 |    5.008s | 70.456MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=3.smt2 |    5.008s | 72.244MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=5.smt2 |    5.008s | 72.056MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=10.smt2 |    5.008s | 47.016MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=125-density=0.1-instance=4.smt2 |    5.008s | 46.688MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=7.smt2 |    5.008s | 72.032MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-39.base.cvc.smt2     |    5.009s | 64.088MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-35.base.cvc.smt2     |    5.009s | 61.344MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-36.base.cvc.smt2     |    5.009s | 63.212MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-37.base.cvc.smt2     |    5.009s | 62.516MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-34.base.cvc.smt2     |    5.009s | 60.352MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-38.base.cvc.smt2     |    5.009s | 64.244MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-30.base.cvc.smt2     |    5.009s | 57.292MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-31.base.cvc.smt2     |    5.009s | 58.044MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-20.base.cvc.smt2     |    5.009s | 39.84MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/bcnscheduling/bcnscheduling105.smt2   |    5.009s | 26.976MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c21.smt2      |    5.009s | 68.248MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c16.smt2      |    5.009s | 53.224MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c61.smt2      |    5.009s | 53.384MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c12.smt2      |    5.009s | 56.048MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c09.smt2      |    5.009s | 65.356MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c54.smt2      |    5.009s | 52.832MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c56.smt2      |    5.009s | 33.288MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i06.smt2      |    5.009s | 77.256MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen51-1.smt2 |    5.009s | 67.656MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen53-1.smt2 |    5.009s | 67.8MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen58-1.smt2 |    5.009s | 69.012MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen54-1.smt2 |    5.009s | 67.892MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen44-1.smt2 |    5.009s | 66.908MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen45-1.smt2 |    5.009s | 66.764MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen56-1.smt2 |    5.009s | 68.16MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen69-1.smt2   |    5.009s | 68.608MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen80-1.smt2   |    5.009s | 69.884MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen60-1.smt2   |    5.009s | 67.528MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen62-1.smt2   |    5.009s | 67.644MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen75-1.smt2   |    5.009s | 69.484MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen71-1.smt2   |    5.009s | 68.812MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen72-1.smt2   |    5.009s | 68.796MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen78-1.smt2   |    5.009s | 69.736MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen61-1.smt2   |    5.009s | 67.872MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc016.smt2 |    5.009s | 51.968MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc014.smt2 |    5.009s | 54.568MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/Averest/selection_sort/SelectionSort_safe_blmc016.smt2 |    5.009s | 51.484MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop52-2-26-26-4-4-11.smt2 |    5.009s | 35.656MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop60-2-30-30-4-4-11.smt2 |    5.009s | 51.22MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop60-2-30-30-2-4-9.smt2 |    5.009s | 50.236MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop38-2-19-19-2-4-9.smt2 |    5.009s | 30.804MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop42-2-21-21-4-4-12.smt2 |    5.009s | 32.692MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop54-2-27-27-2-4-9.smt2 |    5.009s | 38.308MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop58-2-29-29-2-4-9.smt2 |    5.009s | 42.296MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop44-2-22-22-4-4-11.smt2 |    5.009s | 31.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop22-2-11-11-2-4-9.smt2 |    5.009s | 29.104MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop22-2-11-11-4-4-11.smt2 |    5.009s | 26.62MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop48-2-24-24-4-4-11.smt2 |    5.009s | 33.704MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop36-2-18-18-2-4-9.smt2 |    5.009s | 29.028MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop52-2-26-26-2-4-9.smt2 |    5.009s | 36.632MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop58-2-29-29-4-4-12.smt2 |    5.009s | 41.92MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop50-2-25-25-4-4-11.smt2 |    5.009s | 34.78MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop26-4-13-13-4-4-32.smt2 |    5.009s | 55.48MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop50-2-25-25-4-4-16.smt2 |    5.009s | 54.884MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop54-2-27-27-4-4-16.smt2 |    5.009s | 58.608MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop52-2-26-26-4-4-16.smt2 |    5.009s | 56.796MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop60-2-30-30-2-4-12.smt2 |    5.009s | 68.888MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop48-2-24-24-4-4-16.smt2 |    5.009s | 55.332MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop30-4-15-15-2-4-24.smt2 |    5.009s | 65.312MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop58-2-29-29-2-4-12.smt2 |    5.009s | 69.112MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop58-2-29-29-4-4-16.smt2 |    5.009s | 65.184MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop60-2-30-30-4-4-16.smt2 |    5.009s | 67.324MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop30-4-15-15-4-4-32.smt2 |    5.009s | 66.344MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop56-2-28-28-2-4-12.smt2 |    5.009s | 62.204MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop56-2-28-28-4-4-16.smt2 |    5.009s | 62.184MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.16.schur.lp.smt2  |    5.009s | 70.452MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WeightBoundedDominatingSet/rand_200_800_1159728969_7.lp.smt2 |    5.009s | 49.684MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721325287.dat.smt2 |    5.009s | 50.16MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721347806.dat.smt2 |    5.009s | 50.368MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721315836.dat.smt2 |    5.009s | 50.364MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721330060.dat.smt2 |    5.009s | 50.552MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721246615.dat.smt2 |    5.009s | 50.48MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/BlockedNQueens/156.48.1960.36.1721351180.dat.smt2 |    5.009s | 50.484MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/MazeGeneration/maze-generation-width=18-height=18-density=0.01-run=4.smt2 |    5.009s | 46.588MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in02.smt2   |    5.009s | 55.084MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_24_250_1235873539_0_k=3_v=9_e=15_unsat.gph.smt2 |    5.009s | 65.272MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_25_300_1235843609_0_k=3_v=8_e=15_unsat.gph.smt2 |    5.009s | 71.112MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=5.smt2 |    5.009s | 70.192MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=10.smt2 |    5.009s | 70.192MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=140-density=0.1-instance=9.smt2 |    5.009s | 70.048MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=135-density=0.1-instance=7.smt2 |    5.009s | 71.988MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=140-density=0.1-instance=4.smt2 |    5.009s | 70.164MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=130-density=0.1-instance=4.smt2 |    5.009s | 72.032MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.37.steps.10.asp.smt2 |    5.009s | 45.244MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-33.base.cvc.smt2     |    5.010s | 59.688MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/qlock/qlock-4-10-40.base.cvc.smt2     |    5.010s | 66.056MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c60.smt2      |    5.010s | 30.136MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c37.smt2      |    5.010s | 51.292MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c01.smt2      |    5.010s | 70.724MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c17.smt2      |    5.010s | 53.78MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c06.smt2      |    5.010s | 70.296MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c20.smt2      |    5.010s | 53.228MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i16.smt2      |    5.010s | 54.444MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c80.smt2      |    5.010s | 71.128MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen81-1.smt2 |    5.010s | 70.136MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen76-1.smt2   |    5.010s | 69.548MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1251.smt2 |    5.010s | 81.668MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1257.smt2 |    5.010s | 93.052MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1261.smt2 |    5.010s | 85.08MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1246.smt2 |    5.010s | 89.788MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1174.smt2 |    5.010s | 82.952MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/Averest/buble_sort/BubbleSort_safe_blmc018.smt2 |    5.010s | 76.736MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop40-2-20-20-4-4-12.smt2 |    5.010s | 31.188MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop22-4-11-11-2-4-24.smt2 |    5.010s | 49.104MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.14.schur.lp.smt2  |    5.010s | 70.892MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/20.8.schur.lp.smt2   |    5.010s | 71.224MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/20.11.schur.lp.smt2  |    5.010s | 70.652MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.17.schur.lp.smt2  |    5.010s | 70.9MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.3.schur.lp.smt2   |    5.010s | 71.156MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.13.schur.lp.smt2  |    5.010s | 70.676MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/HamiltonianPath/random.5.lp.smt2  |    5.010s | 83.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/dom_rand_70_300_1155482584_3.lp.smt2 |    5.010s | 80.712MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_9.lp.smt2 |    5.010s | 83.992MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_8.lp.smt2 |    5.010s | 83.072MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_4.lp.smt2 |    5.010s | 83.888MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_4.lp.smt2 |    5.010s | 80.412MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_0.lp.smt2 |    5.010s | 81.568MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_12.lp.smt2 |    5.010s | 81.184MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_7.lp.smt2 |    5.010s | 81.38MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_10.lp.smt2 |    5.010s | 86.236MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_11.lp.smt2 |    5.010s | 83.772MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_5.lp.smt2 |    5.010s | 83.276MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_20_100_1235402004_0_k=6_v=4_e=4_sat.gph.smt2 |    5.010s | 86.596MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=4.smt2 |    5.010s | 70.2MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=150-density=0.1-instance=5.smt2 |    5.010s | 70.204MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=150-density=0.1-instance=3.smt2 |    5.010s | 70.58MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=140-density=0.1-instance=2.smt2 |    5.010s | 69.884MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=140-density=0.1-instance=8.smt2 |    5.010s | 69.844MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=8.smt2 |    5.010s | 70.444MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.63.steps.14.asp.smt2 |    5.010s | 49.772MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.37.steps.14.asp.smt2 |    5.010s | 70.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/mathsat/fischer/FISCHER14-12-ninc.smt2 |    5.011s | 37.448MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c05.smt2      |    5.011s | 66.56MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i95.smt2      |    5.011s | 87.344MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i09.smt2      |    5.011s | 86.432MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c32.smt2      |    5.011s | 70.796MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen59-1.smt2 |    5.011s | 68.788MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_5_mkspan1258.smt2 |    5.011s | 91.696MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1214.smt2 |    5.011s | 89.716MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1180.smt2 |    5.011s | 89.792MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1303.smt2 |    5.011s | 98.152MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1296.smt2 |    5.011s | 97.172MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1241.smt2 |    5.011s | 83.696MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1243.smt2 |    5.011s | 97.244MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1242.smt2 |    5.011s | 85.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_8_mkspan1169.smt2 |    5.011s | 85.548MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop44-2-22-22-2-4-9.smt2 |    5.011s | 32.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop52-2-26-26-4-4-12.smt2 |    5.011s | 37.396MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop56-2-28-28-2-4-9.smt2 |    5.011s | 39.688MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Waldmann_r6.srs_slice-4_constraint-151140.smt2 |    5.011s | 76.876MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z051.srs_slice-5_constraint-206813.smt2 |    5.011s | 91.016MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop34-4-17-17-4-4-32.smt2 |    5.011s | 93.56MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.20.schur.lp.smt2  |    5.011s | 70.776MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.6.schur.lp.smt2   |    5.011s | 70.84MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.5.schur.lp.smt2   |    5.011s | 70.96MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_3.lp.smt2 |    5.011s | 82.716MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_14.lp.smt2 |    5.011s | 81.684MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_5.lp.smt2 |    5.011s | 81.724MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_7.lp.smt2 |    5.011s | 81.944MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_14.lp.smt2 |    5.011s | 82.192MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_70_300_1155482584_9.lp.smt2 |    5.011s | 85.184MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_0.lp.smt2 |    5.011s | 85.516MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_12.lp.smt2 |    5.011s | 81.796MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_11.lp.smt2 |    5.011s | 89.112MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_17.lp.smt2 |    5.011s | 90.388MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_6.lp.smt2 |    5.011s | 89.176MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_4.lp.smt2 |    5.011s | 86.412MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_16.lp.smt2 |    5.011s | 85.564MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=145-density=0.1-instance=7.smt2 |    5.011s | 70.116MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphColouring/graph-colouring-nodes=150-density=0.1-instance=2.smt2 |    5.011s | 70.36MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.37.steps.13.asp.smt2 |    5.011s | 72.656MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i30.smt2      |    5.012s | 79.568MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c13.smt2      |    5.012s | 105.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i10.smt2      |    5.012s | 92.716MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen61-1.smt2 |    5.012s | 118.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen68-1.smt2 |    5.012s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen60-1.smt2 |    5.012s | 118.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen64-1.smt2 |    5.012s | 118.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen73-1.smt2 |    5.012s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen67-1.smt2 |    5.012s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen63-1.smt2 |    5.012s | 118.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen79-1.smt2   |    5.012s | 69.9MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1241.smt2 |    5.012s | 91.864MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1205.smt2 |    5.012s | 96.988MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1166.smt2 |    5.012s | 96.796MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1313.smt2 |    5.012s | 99.308MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1295.smt2 |    5.012s | 99.012MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1155.smt2 |    5.012s | 99.792MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_2_mkspan1243.smt2 |    5.012s | 82.7MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1206.smt2 |    5.012s | 96.932MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1157.smt2 |    5.012s | 96.512MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/job_shop/jobshop60-2-30-30-4-4-12.smt2 |    5.012s | 53.768MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z047.srs_slice-7_constraint-251639.smt2 |    5.012s | 98.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z053.srs_slice-8_constraint-227740.smt2 |    5.012s | 97.852MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop32-4-16-16-2-4-24.smt2 |    5.012s | 87.34MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop32-4-16-16-4-4-32.smt2 |    5.012s | 87.184MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop36-4-18-18-2-4-24.smt2 |    5.012s | 97.816MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.19.schur.lp.smt2  |    5.012s | 71.024MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/HamiltonianPath/random.2.lp.smt2  |    5.012s | 83.16MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/tsp_rand_70_300_1155482584_8.lp.smt2 |    5.012s | 82.872MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_11.lp.smt2 |    5.012s | 88.548MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_15.lp.smt2 |    5.012s | 85.52MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_18.lp.smt2 |    5.012s | 86.072MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.42.asp.smt2 |    5.012s | 98.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sokoban/duthen-990602.76.steps.13.asp.smt2 |    5.012s | 70.232MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i04.smt2      |    5.013s | 87.816MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c11.smt2      |    5.013s | 93.556MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c10.smt2      |    5.013s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c07.smt2      |    5.013s | 92.312MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i48.smt2      |    5.013s | 97.324MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c88.smt2      |    5.013s | 83.724MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c24.smt2      |    5.013s | 107.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen70-1.smt2 |    5.013s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen71-1.smt2 |    5.013s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen74-1.smt2 |    5.013s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen66-1.smt2 |    5.013s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen77-1.smt2 |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen69-1.smt2 |    5.013s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen78-1.smt2 |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen62-1.smt2 |    5.013s | 118.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen84-1.smt2 |    5.013s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen82-1.smt2 |    5.013s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen80-1.smt2 |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen85-1.smt2   |    5.013s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen89-1.smt2   |    5.013s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen93-1.smt2   |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen91-1.smt2   |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen99-1.smt2   |    5.013s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen94-1.smt2   |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1204.smt2 |    5.013s | 88.568MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1294.smt2 |    5.013s | 96.872MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_10_mkspan1242.smt2 |    5.013s | 95.144MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1160.smt2 |    5.013s | 94.568MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_7_mkspan1298.smt2 |    5.013s | 98.224MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_6_mkspan1209.smt2 |    5.013s | 95.924MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1201.smt2 |    5.013s | 93.172MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z024.srs_slice-7_constraint-250889.smt2 |    5.013s | 98.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z058.srs_slice-8_constraint-227540.smt2 |    5.013s | 92.268MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop40-4-20-20-2-4-24.smt2 |    5.013s | 103.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop34-4-17-17-2-4-24.smt2 |    5.013s | 94.864MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/HamiltonianPath/random.8.lp.smt2  |    5.013s | 83.484MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/TravellingSalesperson/rand_80_340_1159656267_13.lp.smt2 |    5.013s | 88.08MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in03.smt2   |    5.013s | 86.148MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_25_200_1235404333_0_k=5_v=5_e=4_unsat.gph.smt2 |    5.013s | 108.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.37.asp.smt2 |    5.013s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.16.asp.smt2 |    5.013s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.48.asp.smt2 |    5.013s | 98.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GeneralizedSlitherlink/altair1.10.asp.smt2 |    5.013s | 95.48MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i17.smt2      |    5.014s | 93.932MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c45.smt2      |    5.014s | 105.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen76-1.smt2 |    5.014s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen75-1.smt2 |    5.014s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen83-1.smt2 |    5.014s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen94-1.smt2 |    5.014s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen83-1.smt2   |    5.014s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen98-1.smt2   |    5.014s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen95-1.smt2   |    5.014s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen97-1.smt2   |    5.014s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen84-1.smt2   |    5.014s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Marche_turing_copy.srs_slice-7_constraint-442642.smt2 |    5.014s | 128.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop38-4-19-19-2-4-24.smt2 |    5.014s | 98.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop38-4-19-19-4-4-32.smt2 |    5.014s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop40-4-20-20-4-4-32.smt2 |    5.014s | 111.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop28-2-14-14-2-4-12.smt2 |    5.014s | 29.888MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c66.smt2      |    5.015s | 127.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c97.smt2      |    5.015s | 125.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen65-1.smt2 |    5.015s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen81-1.smt2 |    5.015s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen79-1.smt2 |    5.015s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/super_queen/super_queen83-1.smt2 |    5.015s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen90-1.smt2   |    5.015s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen96-1.smt2   |    5.015s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen100-1.smt2  |    5.015s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/schedulingIDL/tai_20x20_1_mkspan1156.smt2 |    5.015s | 98.596MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop42-4-21-21-4-4-32.smt2 |    5.015s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop42-4-21-21-2-4-24.smt2 |    5.015s | 114.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15puzzle_ins.lp.smt2     |    5.015s | 127.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=27.smt2 |    5.015s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=24.smt2 |    5.015s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Fastfood/a2.9.38.asp.smt2         |    5.015s | 98.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Fastfood/a5.8.80.asp.smt2         |    5.015s | 98.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.10.x.10.r.3.1268203948.99614.data_k=2_l=5_sat.gph.smt2 |    5.015s | 99.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c53.smt2      |    5.016s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i58.smt2      |    5.016s | 156.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i08.smt2      |    5.016s | 139.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i03.smt2      |    5.016s | 142.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Marche_turing_copy.srs_slice-6_constraint-467782.smt2 |    5.016s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/secret05_aprove3.srs_slice-7_constraint-468811.smt2 |    5.016s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/relative_zr10.srs_slice-5_constraint-295501.smt2 |    5.016s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z033.srs_slice-7_constraint-311148.smt2 |    5.016s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init8.smt2     |    5.016s | 128.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.1.schur.lp.smt2   |    5.016s | 71.372MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/SchurNumbers/15.10.schur.lp.smt2  |    5.016s | 70.936MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=30.smt2 |    5.016s | 141.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=29.smt2 |    5.016s | 140.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=24.smt2 |    5.016s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in04.smt2   |    5.016s | 96.156MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i24.smt2      |    5.017s | 154.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i18.smt2      |    5.017s | 153.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i83.smt2      |    5.017s | 152.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i45.smt2      |    5.017s | 145.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i85.smt2      |    5.017s | 153.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen72-1.smt2 |    5.017s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen92-1.smt2   |    5.017s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop36-4-18-18-4-4-32.smt2 |    5.017s | 98.496MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init2.smt2     |    5.017s | 127.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init13.smt2    |    5.017s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init4.smt2     |    5.017s | 127.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=27.smt2 |    5.017s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=25.smt2 |    5.017s | 135.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=26.smt2 |    5.017s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=31.smt2 |    5.017s | 146.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=28.smt2 |    5.017s | 141.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.10.x.10.b.5.a.20_unsat.data.smt2 |    5.017s | 130.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.10.x.10.b.5.a.35_sat.data.smt2 |    5.017s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in05.smt2   |    5.017s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i89.smt2      |    5.018s | 141.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i49.smt2      |    5.018s | 147.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c81.smt2      |    5.018s | 169.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i02.smt2      |    5.018s | 141.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c22.smt2      |    5.018s | 173.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c14.smt2      |    5.018s | 162.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Zantema_z064.srs_slice-6_constraint-209485.smt2 |    5.018s | 98.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop44-4-22-22-2-4-24.smt2 |    5.018s | 150.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init10.smt2    |    5.018s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init3.smt2     |    5.018s | 130.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init7.smt2     |    5.018s | 131.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=31.smt2 |    5.018s | 143.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=26.smt2 |    5.018s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=31.smt2 |    5.018s | 142.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=28.smt2 |    5.018s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=28.smt2 |    5.018s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=26.smt2 |    5.018s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=29.smt2 |    5.018s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=25.smt2 |    5.018s | 131.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=30.smt2 |    5.018s | 144.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=27.smt2 |    5.018s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=25.smt2 |    5.018s | 131.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.10.x.10.b.5.a.25_sat.data.smt2 |    5.018s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.10.x.10.r.3.1268203948.99614.data_k=4_l=7_sat.gph.smt2 |    5.018s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i64.smt2      |    5.019s | 171.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i60.smt2      |    5.019s | 147.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c99.smt2      |    5.019s | 105.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen92-1.smt2 |    5.019s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen86-1.smt2 |    5.019s | 225.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init5.smt2     |    5.019s | 130.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init12.smt2    |    5.019s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=32.smt2 |    5.019s | 150.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-edge-time=32.smt2 |    5.019s | 142.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=29.smt2 |    5.019s | 140.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_25_300_1235843609_0_k=5_v=7_e=40_sat.gph.smt2 |    5.019s | 170.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c69.smt2      |    5.020s | 182.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c44.smt2      |    5.020s | 162.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i37.smt2      |    5.020s | 156.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c67.smt2      |    5.020s | 177.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c49.smt2      |    5.020s | 189.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i05.smt2      |    5.020s | 156.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen87-1.smt2 |    5.020s | 225.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen81-1.smt2   |    5.020s | 71.756MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/HofWald_3.srs_slice-7_constraint-402641.smt2 |    5.020s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/Marche_turing_mult.srs_slice-8_constraint-726108.smt2 |    5.020s | 170.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop50-4-25-25-2-4-24.smt2 |    5.020s | 169.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop50-4-25-25-4-4-32.smt2 |    5.020s | 168.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop48-4-24-24-2-4-24.smt2 |    5.020s | 166.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop46-4-23-23-4-4-32.smt2 |    5.020s | 160.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop46-4-23-23-2-4-24.smt2 |    5.020s | 159.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init11.smt2    |    5.020s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init6.smt2     |    5.020s | 130.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init9.smt2     |    5.020s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init15.smt2    |    5.020s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=24.smt2 |    5.020s | 133.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-center-time=32.smt2 |    5.020s | 146.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Solitaire/solitaire-asymmetric-time=30.smt2 |    5.020s | 145.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_24_250_1235873539_0_k=6_v=9_e=25_sat.gph.smt2 |    5.020s | 171.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/GraphPartitioning/rand_30_300_1235855358_0_k=6_v=6_e=30_sat.gph.smt2 |    5.020s | 185.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i33.smt2      |    5.021s | 156.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c23.smt2      |    5.021s | 183.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen97-1.smt2 |    5.021s | 227.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen95-1.smt2 |    5.021s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen93-1.smt2 |    5.021s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen85-1.smt2 |    5.021s | 225.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen96-1.smt2 |    5.021s | 227.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen89-1.smt2 |    5.021s | 225.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/n_queen/queen88-1.smt2   |    5.021s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/15Puzzle/15-puzzle.init14.smt2    |    5.021s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in7.smt2            |    5.021s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in4.smt2            |    5.021s | 148.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c33.smt2      |    5.022s | 177.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c94.smt2      |    5.022s | 265.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i35.smt2      |    5.022s | 260.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i53.smt2      |    5.022s | 177.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c26.smt2      |    5.022s | 192.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i75.smt2      |    5.022s | 258.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen90-1.smt2 |    5.022s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen100-1.smt2 |    5.022s | 228.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen88-1.smt2 |    5.022s | 225.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop54-4-27-27-2-4-24.smt2 |    5.022s | 188.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop44-4-22-22-4-4-32.smt2 |    5.022s | 151.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop48-4-24-24-4-4-32.smt2 |    5.022s | 165.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop52-4-26-26-2-4-24.smt2 |    5.022s | 187.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in06.smt2   |    5.022s | 174.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.13.x.13.r.3.541669225.993881.data_k=2_l=6_sat.gph.smt2 |    5.022s | 150.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i98.smt2      |    5.023s | 265.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i59.smt2      |    5.023s | 260.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen99-1.smt2 |    5.023s | 227.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen91-1.smt2 |    5.023s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen98-1.smt2 |    5.023s | 227.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop56-4-28-28-4-4-32.smt2 |    5.023s | 199.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop52-4-26-26-4-4-32.smt2 |    5.023s | 185.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in5.smt2            |    5.023s | 163.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i11.smt2      |    5.024s | 177.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i74.smt2      |    5.024s | 260.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i41.smt2      |    5.024s | 265.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i79.smt2      |    5.024s | 253.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c70.smt2      |    5.024s | 192.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i54.smt2      |    5.024s | 262.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i40.smt2      |    5.024s | 257.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c15.smt2      |    5.024s | 189.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/fuzzy-matrix/secret06_torpa_secr5.srs_slice-8_constraint-389123.smt2 |    5.024s | 135.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop54-4-27-27-4-4-32.smt2 |    5.024s | 191.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in10.smt2           |    5.024s | 167.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in8.smt2            |    5.024s | 164.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Sudoku/sudoku.in9.smt2            |    5.024s | 166.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i34.smt2      |    5.025s | 257.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i56.smt2      |    5.025s | 252.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i78.smt2      |    5.025s | 261.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i76.smt2      |    5.025s | 263.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i70.smt2      |    5.025s | 249.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c82.smt2      |    5.025s | 195.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i94.smt2      |    5.025s | 256.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i50.smt2      |    5.025s | 249.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/queens_bench/toroidal_bench/toroidal_queen94-1.smt2 |    5.025s | 226.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/13.500.graph.smt2              |    5.025s | 191.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop58-4-29-29-4-4-32.smt2 |    5.025s | 210.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop58-4-29-29-2-4-24.smt2 |    5.025s | 211.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop60-4-30-30-4-4-32.smt2 |    5.025s | 218.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ChannelRouting/channrlRoute.in6.smt2 |    5.025s | 239.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i67.smt2      |    5.026s | 251.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i86.smt2      |    5.026s | 248.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i82.smt2      |    5.026s | 252.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i77.smt2      |    5.026s | 248.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i66.smt2      |    5.026s | 250.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i96.smt2      |    5.026s | 251.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i81.smt2      |    5.026s | 253.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i31.smt2      |    5.026s | 256.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/31.500.graph.smt2              |    5.026s | 196.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop60-4-30-30-2-4-24.smt2 |    5.026s | 215.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-jobshop-BohanLi/jobshop56-4-28-28-2-4-24.smt2 |    5.026s | 198.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.90_7.smt2  |    5.026s | 266.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=7-height=7-colours=11.smt2 |    5.026s | 266.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i62.smt2      |    5.027s | 252.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i55.smt2      |    5.027s | 263.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i87.smt2      |    5.027s | 262.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i57.smt2      |    5.027s | 259.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=7-height=7-colours=14.smt2 |    5.027s | 275.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i93.smt2      |    5.028s | 249.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c41.smt2      |    5.028s | 270.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i52.smt2      |    5.028s | 251.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i84.smt2      |    5.028s | 251.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i71.smt2      |    5.028s | 252.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i72.smt2      |    5.028s | 253.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i73.smt2      |    5.028s | 257.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i99.smt2      |    5.028s | 255.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i63.smt2      |    5.028s | 251.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c03.smt2      |    5.028s | 165.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.77_7.smt2  |    5.028s | 247.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.73_7.smt2  |    5.028s | 245.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c36.smt2      |    5.029s | 270.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i14.smt2      |    5.029s | 287.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c58.smt2      |    5.029s | 274.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Fastfood/a3.3.0.asp.smt2          |    5.029s | 273.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Fastfood/a3.3.2.asp.smt2          |    5.029s | 284.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.70_7.smt2  |    5.029s | 245.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=7-height=7-colours=12.smt2 |    5.029s | 264.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i61.smt2      |    5.030s | 257.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i51.smt2      |    5.030s | 250.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i36.smt2      |    5.030s | 257.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.13.x.13.b.7.a.15_sat.data.smt2 |    5.030s | 253.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.83_7.smt2  |    5.030s | 258.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c59.smt2      |    5.031s | 239.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i13.smt2      |    5.031s | 281.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/08.600.graph.smt2              |    5.031s | 283.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/13.600.graph.smt2              |    5.031s | 284.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.12.x.12.b.5.a.20_unsat.data.smt2 |    5.031s | 244.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.80_7.smt2  |    5.031s | 254.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.87_7.smt2  |    5.031s | 263.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.93_7.smt2  |    5.031s | 268.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in8.smt2 |    5.031s | 243.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c25.smt2      |    5.032s | 274.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/06.600.graph.smt2              |    5.032s | 284.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/18.600.graph.smt2              |    5.032s | 298.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/04.600.graph.smt2              |    5.032s | 287.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/24.600.graph.smt2              |    5.032s | 299.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/28.600.graph.smt2              |    5.032s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/14.600.graph.smt2              |    5.032s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/27.600.graph.smt2              |    5.032s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.13.x.13.b.7.a.30_sat.data.smt2 |    5.032s | 253.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.97_7.smt2  |    5.032s | 273.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.14.x.14.r.3.886831626.391915.data_k=3_l=5_sat.gph.smt2 |    5.032s | 252.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i46.smt2      |    5.033s | 309.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i25.smt2      |    5.033s | 294.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/01.600.graph.smt2              |    5.033s | 299.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/31.600.graph.smt2              |    5.033s | 285.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/05.600.graph.smt2              |    5.033s | 300.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/21.600.graph.smt2              |    5.033s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.13.x.13.b.7.a.10_unsat.data.smt2 |    5.033s | 255.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.5.tweaked.2.asp.smt2 |    5.033s | 320.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c62.smt2      |    5.034s | 318.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c55.smt2      |    5.034s | 320.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i27.smt2      |    5.034s | 334.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/07.600.graph.smt2              |    5.034s | 286.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/10.600.graph.smt2              |    5.034s | 300.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/19.600.graph.smt2              |    5.034s | 277.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/02.600.graph.smt2              |    5.034s | 285.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.13.x.13.b.5.a.30_sat.data.smt2 |    5.034s | 260.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.120_7.smt2 |    5.034s | 306.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=7-height=7-colours=15.smt2 |    5.034s | 278.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=7-height=7-colours=13.smt2 |    5.034s | 268.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.14.x.14.r.3.886831626.391915.data_k=2_l=6_sat.gph.smt2 |    5.034s | 268.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c40.smt2      |    5.035s | 324.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i90.smt2      |    5.035s | 281.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/26.600.graph.smt2              |    5.035s | 303.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/25.600.graph.smt2              |    5.035s | 285.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/15.700.graph.smt2              |    5.035s | 324.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/09.600.graph.smt2              |    5.035s | 283.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.14.x.14.b.8.a.40_unsat.data.smt2 |    5.035s | 289.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.4.tweaked.4.asp.smt2 |    5.035s | 332.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.113_7.smt2 |    5.035s | 293.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/HierarchicalClustering/xy.15.x.15.r.4.10790636.1242605.data_k=4_l=4_sat.gph.smt2 |    5.035s | 262.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i92.smt2      |    5.036s | 332.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i21.smt2      |    5.036s | 345.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c35.smt2      |    5.036s | 342.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/11.600.graph.smt2              |    5.036s | 297.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/30.600.graph.smt2              |    5.036s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/15.600.graph.smt2              |    5.036s | 304.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/29.600.graph.smt2              |    5.036s | 285.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/12.600.graph.smt2              |    5.036s | 304.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/17.600.graph.smt2              |    5.036s | 282.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/23.600.graph.smt2              |    5.036s | 289.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/03.700.graph.smt2              |    5.036s | 325.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/03.600.graph.smt2              |    5.036s | 286.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.3.asp.smt2          |    5.036s | 331.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i28.smt2      |    5.037s | 335.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i26.smt2      |    5.037s | 341.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/11.700.graph.smt2              |    5.037s | 346.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.15.x.15.b.10.a.20_sat.data.smt2 |    5.037s | 301.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.12.x.12.b.5.a.15_unsat.data.smt2 |    5.037s | 244.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.14.x.14.b.8.a.30_unsat.data.smt2 |    5.037s | 286.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.15.x.15.b.10.a.30_sat.data.smt2 |    5.037s | 304.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Fastfood/a7.3.5.tweaked.5.asp.smt2 |    5.037s | 329.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c02.smt2      |    5.038s | 382.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c71.smt2      |    5.038s | 363.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c84.smt2      |    5.038s | 362.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c39.smt2      |    5.038s | 343.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/12.700.graph.smt2              |    5.038s | 345.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/07.700.graph.smt2              |    5.038s | 335.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/14.700.graph.smt2              |    5.038s | 345.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/01.700.graph.smt2              |    5.038s | 347.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.15.x.15.b.10.a.10_unsat.data.smt2 |    5.038s | 304.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.127_7.smt2 |    5.038s | 313.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c29.smt2      |    5.039s | 354.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i22.smt2      |    5.039s | 358.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/24.700.graph.smt2              |    5.039s | 357.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/18.800.graph.smt2              |    5.039s | 361.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/25.700.graph.smt2              |    5.039s | 359.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/20.600.graph.smt2              |    5.039s | 310.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/13.700.graph.smt2              |    5.039s | 357.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/17.700.graph.smt2              |    5.039s | 348.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/27.700.graph.smt2              |    5.039s | 344.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.13.x.13.b.5.a.15_sat.data.smt2 |    5.039s | 260.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i68.smt2      |    5.040s | 485.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i19.smt2      |    5.040s | 337.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c46.smt2      |    5.040s | 367.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c50.smt2      |    5.040s | 362.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/05.700.graph.smt2              |    5.040s | 347.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.14.x.14.b.8.a.20_unsat.data.smt2 |    5.040s | 288.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i65.smt2      |    5.041s | 501.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/16.600.graph.smt2              |    5.041s | 299.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/19.700.graph.smt2              |    5.041s | 345.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i91.smt2      |    5.042s | 485.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/09.700.graph.smt2              |    5.042s | 356.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/23.700.graph.smt2              |    5.042s | 356.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/08.700.graph.smt2              |    5.042s | 356.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c77.smt2      |    5.043s | 487.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c47.smt2      |    5.043s | 391.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c19.smt2      |    5.043s | 429.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/20.700.graph.smt2              |    5.043s | 355.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/06.700.graph.smt2              |    5.043s | 325.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/26.700.graph.smt2              |    5.043s | 335.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/31.700.graph.smt2              |    5.043s | 357.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=15.smt2 |    5.043s | 445.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c38.smt2      |    5.044s | 386.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i42.smt2      |    5.044s | 497.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c72.smt2      |    5.044s | 407.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/29.700.graph.smt2              |    5.044s | 375.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=12.smt2 |    5.044s | 444.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=14.smt2 |    5.044s | 444.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i80.smt2      |    5.045s | 501.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c34.smt2      |    5.045s | 405.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c42.smt2      |    5.045s | 395.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=8-height=8-colours=14.smt2 |    5.045s | 479.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=11.smt2 |    5.045s | 443.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c51.smt2      |    5.046s | 436.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c85.smt2      |    5.046s | 487.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Hanoi/mgs_towers-hanoi.110_7.smt2 |    5.046s | 290.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=9.smt2 |    5.046s | 470.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=7.smt2 |    5.046s | 466.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i69.smt2      |    5.047s | 498.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c93.smt2      |    5.047s | 489.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i44.smt2      |    5.047s | 502.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c63.smt2      |    5.047s | 434.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i88.smt2      |    5.048s | 315.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i97.smt2      |    5.048s | 500.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i07.smt2      |    5.048s | 451.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/02.700.graph.smt2              |    5.048s | 345.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=10.smt2 |    5.048s | 479.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=13.smt2 |    5.048s | 444.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i00.smt2      |    5.049s | 438.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/21.700.graph.smt2              |    5.049s | 343.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=8-height=8-colours=11.smt2 |    5.049s | 474.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in3.smt2 |    5.049s | 456.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c43.smt2      |    5.050s | 389.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i43.smt2      |    5.050s | 502.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in08.smt2   |    5.050s | 444.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c31.smt2      |    5.051s | 428.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=8-height=8-colours=15.smt2 |    5.051s | 489.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=8-height=8-colours=13.smt2 |    5.051s | 475.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in07.smt2   |    5.051s | 492.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=8-height=8-colours=12.smt2 |    5.052s | 473.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/ChannelRouting/channelRoute.in4.smt2 |    5.052s | 469.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c18.smt2      |    5.053s | 550.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i47.smt2      |    5.053s | 515.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/30.700.graph.smt2              |    5.053s | 347.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=6.smt2 |    5.053s | 528.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i38.smt2      |    5.054s | 512.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i20.smt2      |    5.054s | 540.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/22.700.graph.smt2              |    5.054s | 348.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.15.x.15.b.11.25.a.45_sat.data.smt2 |    5.054s | 475.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.16.x.16.b.10.a.20_unsat.data.smt2 |    5.054s | 487.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i32.smt2      |    5.055s | 537.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c76.smt2      |    5.056s | 584.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i29.smt2      |    5.056s | 531.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/10.700.graph.smt2              |    5.056s | 355.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/17.800.graph.smt2              |    5.056s | 548.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i39.smt2      |    5.057s | 528.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/12.800.graph.smt2              |    5.057s | 473.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.16.x.16.b.5.a.30_sat.data.smt2 |    5.057s | 528.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.15.x.15.b.2.a.25_sat.data.smt2 |    5.057s | 481.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c87.smt2      |    5.058s | 500.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/16.800.graph.smt2              |    5.058s | 559.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/01.800.graph.smt2              |    5.058s | 526.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.17.x.17.b.10.a.25_unsat.data.smt2 |    5.058s | 525.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.16.x.16.b.10.a.25_unsat.data.smt2 |    5.058s | 487.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=9-height=9-colours=8.smt2 |    5.058s | 517.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c86.smt2      |    5.059s | 559.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/15.800.graph.smt2              |    5.059s | 514.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/06.800.graph.smt2              |    5.059s | 532.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/02.800.graph.smt2              |    5.059s | 540.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c30.smt2      |    5.060s | 551.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/19.800.graph.smt2              |    5.060s | 552.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/20.800.graph.smt2              |    5.060s | 552.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/WireRouting/wire.16.x.16.b.5.a.25_sat.data.smt2 |    5.060s | 526.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/30.800.graph.smt2              |    5.062s | 548.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/09.800.graph.smt2              |    5.062s | 541.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/31.800.graph.smt2              |    5.062s | 545.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/11.800.graph.smt2              |    5.062s | 555.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/24.800.graph.smt2              |    5.064s | 555.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/27.800.graph.smt2              |    5.065s | 551.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/10.800.graph.smt2              |    5.065s | 546.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/29.800.graph.smt2              |    5.066s | 546.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=13.smt2 |    5.066s | 867.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/18.700.graph.smt2              |    5.067s | 346.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=10.smt2 |    5.067s | 882.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i12.smt2      |    5.068s | 648.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/05.800.graph.smt2              |    5.068s | 545.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/23.800.graph.smt2              |    5.068s | 526.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/08.800.graph.smt2              |    5.068s | 556.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/04.800.graph.smt2              |    5.069s | 547.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/13.800.graph.smt2              |    5.069s | 550.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/22.800.graph.smt2              |    5.070s | 548.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=9.smt2 |    5.070s | 920.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_17_17_09.lp.smt2   |    5.070s | 870.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_c27.smt2      |    5.071s | 687.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/03.800.graph.smt2              |    5.071s | 525.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=11.smt2 |    5.071s | 878.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_19_19_14.lp.smt2   |    5.071s | 875.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/04.700.graph.smt2              |    5.072s | 374.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_18_18_13.lp.smt2   |    5.073s | 871.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=12.smt2 |    5.074s | 875.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_18_18_11.lp.smt2   |    5.074s | 871.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_18_18_14.lp.smt2   |    5.074s | 871.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in09.smt2   |    5.075s | 926.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/KnightTour/knightTour.in10.smt2   |    5.076s | 873.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/25.800.graph.smt2              |    5.077s | 547.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/21.800.graph.smt2              |    5.077s | 512.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/07.800.graph.smt2              |    5.077s | 548.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_19_19_19.lp.smt2   |    5.077s | 875.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_19_19_17.lp.smt2   |    5.078s | 874.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/28.700.graph.smt2              |    5.079s | 512.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/parity/28.800.graph.smt2              |    5.079s | 549.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=15.smt2 |    5.080s | 868.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_20_20_15.lp.smt2   |    5.081s | 881.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20210312-Bouvier/vlsat3_i23.smt2      |    5.083s | 962.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/DisjunctiveScheduling/disjunctiveScheduling.in1.smt2 |    5.084s | 900.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_19_19_16.lp.smt2   |    5.090s | 875.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_17_17_07.lp.smt2   |    5.092s | 870.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_18_18_04.lp.smt2   |    5.092s | 871.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_19_19_15.lp.smt2   |    5.095s | 874.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_17_17_02.lp.smt2   |    5.096s | 870.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=7.smt2 |    5.098s | 943.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_20_20_04.lp.smt2   |    5.104s | 900.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=8.smt2 |    5.106s | 941.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_20_20_16.lp.smt2   |    5.106s | 900.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/EdgeMatching/edge-matching-width=10-height=10-colours=5.smt2 |    5.110s | 943.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/DisjunctiveScheduling/disjunctiveScheduling.in9.smt2 |    5.124s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_19.lp.smt2   |    5.126s | 1743.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/DisjunctiveScheduling/disjunctiveScheduling.in8.smt2 |    5.127s | 1729.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/DisjunctiveScheduling/disjunctiveScheduling.in7.smt2 |    5.131s | 1731.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_19.lp.smt2   |    5.132s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_09.lp.smt2   |    5.133s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_13.lp.smt2   |    5.134s | 1728.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_8.smt2 |    5.144s | 1316.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_08.lp.smt2   |    5.146s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_15.lp.smt2   |    5.147s | 1742.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_17.lp.smt2   |    5.148s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_05.lp.smt2   |    5.148s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_3.smt2 |    5.150s | 1358.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_22_22_11.lp.smt2   |    5.150s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_18.lp.smt2   |    5.150s | 1742.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_5.smt2 |    5.152s | 1366.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_16.lp.smt2   |    5.153s | 1365.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_12.lp.smt2   |    5.153s | 1730.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_2.smt2 |    5.156s | 1408.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_6.smt2 |    5.156s | 1422.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_1.smt2 |    5.158s | 1411.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_7.smt2 |    5.158s | 1398.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_9.smt2 |    5.159s | 1435.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_10.smt2 |    5.162s | 1422.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/20220214-RVpredict-BohanLi/RVpredict_4.smt2 |    5.165s | 1434.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_07.lp.smt2   |    5.186s | 1747.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
|non-incremental/QF_IDL/asp/Labyrinth/laby_21_21_01.lp.smt2   |    5.218s | 1751.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969967953-1-run-all-ugIr4e |
