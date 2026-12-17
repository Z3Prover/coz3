# .

* SAT 848
* UNSAT 492
* TIMEOUT 1
* UNKNOWN 0

* ERRORS 412 (signal-15:412)

# Meta data

<pre>
Ramon benchmark for Z3
-
Experiment date and time: 2026-12-17 05:17:29 UTC
Job description: Paired simplify/arena-simplify comparison; QF_LRA; pinned Z3; 5s; benchmarks-qf.txt categories 16-20
Job tag: arena-qf16-20-QF_LRA-arena-simplify-39274616
Runner: rise-runner-2
Z3 repo: Z3Prover/z3
Z3 commit: 392746168c5f11dde560c758f010554c40188f3c
Z3 branch: arena
Z3 options: "-T:5 -st model_validate=true tactic.arena_simplify=true"
Ramon options: "--limit-time 5"
Input preset: raw
Z3 inputs: https://zenodo.org/records/16740866/files/QF_LRA.tar.zst?download=1
Z3 commit message: Add a tactic-level arena simplifier switch for paired benchmarks

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>

Copilot-Session: 2a7d5596-871b-4e21-a198-74f60026199c
</pre>


# Statistics
|FILE                                                         |TIME     |MEM        | STATUS   | EXIT | INFO |
|------------|----------:|---------:|-------------:| ----------:|------|
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0042.smt2 |    0.022s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/1/atan-problem-1-chunk-0030.smt2 |    0.022s | 19.928MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/log/fun-ineq/log-fun-ineq-g-chunk-0038.smt2 |    0.023s | 20.14MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0029.smt2 |    0.023s | 20.152MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0147.smt2 |    0.023s | 20.136MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_3clocks.worst_case_skew.base.smt2 |    0.023s | 20.076MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/VC1/L/Chua-2-VC1-L-chunk-0082.smt2 |    0.024s | 19.992MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/VC1/L/Chua-2-VC1-L-chunk-0087.smt2 |    0.024s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0113.smt2 |    0.024s | 19.984MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0010.smt2 |    0.024s | 20.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0012.smt2 |    0.024s | 20.084MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0013.smt2 |    0.024s | 20.16MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0038.smt2 |    0.024s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0010.smt2 |    0.024s | 19.992MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0036.smt2 |    0.024s | 19.964MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0095.smt2 |    0.024s | 19.928MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0024.smt2 |    0.024s | 20.204MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0048.smt2 |    0.024s | 20.04MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0062.smt2 |    0.024s | 19.96MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0102.smt2 |    0.024s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0061.smt2 |    0.024s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0032.smt2 |    0.024s | 20.352MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_7clocks.worst_case_skew.base.smt2 |    0.024s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_LRA/keymaera/water_tank-node21443.smt2    |    0.025s | 19.888MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-safe-1.smt2 |    0.025s | 20.048MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/U/Chua-1-IL-U-chunk-0030.smt2 |    0.025s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/U/Chua-1-IL-U-chunk-0035.smt2 |    0.025s | 19.968MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0013.smt2 |    0.025s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0010.smt2 |    0.025s | 20.084MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/asin/8/asin-8-chunk-0030.smt2 |    0.025s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0061.smt2 |    0.025s | 20.072MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0020.smt2 |    0.025s | 20.144MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/CMOS/CMOS-opamp-chunk-0010.smt2 |    0.025s | 19.996MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/CMOS/CMOS-opamp-chunk-0008.smt2 |    0.025s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0097.smt2 |    0.025s | 20.24MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/344/3/sin-344-3-weak-chunk-0012.smt2 |    0.025s | 20.06MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/sin-problem-8-chunk-0042.smt2 |    0.025s | 20.096MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0021.smt2 |    0.025s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0012.smt2 |    0.025s | 20.168MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0040.smt2 |    0.025s | 19.948MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0050.smt2 |    0.025s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0040.smt2 |    0.025s | 20.18MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0090.smt2 |    0.025s | 20.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0026.smt2 |    0.025s | 20.028MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0009.smt2 |    0.025s | 20.116MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0059.smt2 |    0.025s | 19.996MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0026.smt2 |    0.025s | 20.156MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0017.smt2 |    0.025s | 20.18MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_6clocks.worst_case_skew.base.smt2 |    0.025s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_8clocks.worst_case_skew.base.smt2 |    0.025s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_10clocks.worst_case_skew.base.smt2 |    0.025s | 20.236MiB| unsat | 0 |  |
|non-incremental/QF_LRA/check/bignum_lra1.smt2                |    0.025s | 20.496MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-2.smt2  |    0.026s | 20.336MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0155.smt2 |    0.026s | 20.128MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0028.smt2 |    0.026s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/U/Chua-1-VC2-U-chunk-0155.smt2 |    0.026s | 20.048MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0010.smt2 |    0.026s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0415.smt2 |    0.026s | 20.164MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0062.smt2 |    0.026s | 20.028MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0016.smt2 |    0.026s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0126.smt2 |    0.026s | 20.044MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/problem/sqrt-problem-Melquiond2-chunk-0048.smt2 |    0.026s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/problem/sqrt-problem-Melquiond2-chunk-0027.smt2 |    0.026s | 20.344MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0006.smt2 |    0.026s | 20.172MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/CMOS/CMOS-opamp-chunk-0012.smt2 |    0.026s | 20.328MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0057.smt2 |    0.026s | 19.956MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0004.smt2 |    0.026s | 20.18MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0012.smt2 |    0.026s | 20.364MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0071.smt2 |    0.026s | 20.356MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0070.smt2 |    0.026s | 20.112MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0043.smt2 |    0.026s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0026.smt2 |    0.026s | 20.084MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0007.smt2 |    0.026s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0053.smt2 |    0.026s | 20.16MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0035.smt2 |    0.026s | 20.356MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0016.smt2 |    0.026s | 20.052MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0004.smt2 |    0.026s | 20.38MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0006.smt2 |    0.026s | 19.988MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/1/weak/atan-problem-1-weak-chunk-0019.smt2 |    0.026s | 20.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0058.smt2 |    0.026s | 20.2MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0095.smt2 |    0.026s | 20.056MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0036.smt2 |    0.026s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0047.smt2 |    0.026s | 19.976MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0097.smt2 |    0.026s | 19.96MiB| unsat | 0 |  |
|non-incremental/QF_LRA/check/bignum_lra2.smt2                |    0.026s | 20.136MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-3.smt2 |    0.026s | 20.348MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-1.smt2            |    0.027s | 20.18MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-safe2-1.smt2 |    0.027s | 20.092MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-1.smt2     |    0.027s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/VC1/L/Chua-2-VC1-L-chunk-0080.smt2 |    0.027s | 19.928MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0112.smt2 |    0.027s | 19.896MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/U/Chua-1-IL-U-chunk-0056.smt2 |    0.027s | 19.968MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0012.smt2 |    0.027s | 20.128MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/U/Chua-1-VC2-U-chunk-0128.smt2 |    0.027s | 20.384MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/U/Chua-1-VC2-U-chunk-0156.smt2 |    0.027s | 19.96MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/U/Chua-1-VC2-U-chunk-0112.smt2 |    0.027s | 20.064MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0008.smt2 |    0.027s | 19.936MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0080.smt2 |    0.027s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0108.smt2 |    0.027s | 20.152MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0011.smt2 |    0.027s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0040.smt2 |    0.027s | 20.076MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0098.smt2 |    0.027s | 20.052MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0051.smt2 |    0.027s | 20.04MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0068.smt2 |    0.027s | 19.924MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0099.smt2 |    0.027s | 20.068MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0080.smt2 |    0.027s | 20.168MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/cos/sin-cos-346-b-chunk-0137.smt2 |    0.027s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0030.smt2 |    0.027s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0009.smt2 |    0.027s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0023.smt2 |    0.027s | 20.124MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0032.smt2 |    0.027s | 20.068MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0017.smt2 |    0.027s | 20.184MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0041.smt2 |    0.027s | 19.964MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0089.smt2 |    0.027s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0047.smt2 |    0.027s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0071.smt2 |    0.027s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0021.smt2 |    0.027s | 19.952MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0107.smt2 |    0.027s | 19.94MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0014.smt2 |    0.027s | 20.188MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/2_1.smt2          |    0.027s | 20.148MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking04.smt2 |    0.027s | 20.476MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-nosafe-2.smt2          |    0.028s | 20.368MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-safe-2.smt2 |    0.028s | 20.408MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-3.smt2     |    0.028s | 20.84MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-2.smt2     |    0.028s | 20.488MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/IL/L/Chua-2-IL-L-chunk-0030.smt2 |    0.028s | 19.98MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/IL/L/Chua-2-IL-L-chunk-0066.smt2 |    0.028s | 20.052MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/VC1/L/Chua-2-VC1-L-chunk-0046.smt2 |    0.028s | 20.048MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/U/Chua-1-IL-U-chunk-0069.smt2 |    0.028s | 20.02MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/U/Chua-1-IL-U-chunk-0042.smt2 |    0.028s | 20.128MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/asin/8/vars4/asin-8-vars4-chunk-0023.smt2 |    0.028s | 20.04MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0707.smt2 |    0.028s | 19.96MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0417.smt2 |    0.028s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0015.smt2 |    0.028s | 20.052MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/problem/sqrt-problem-Melquiond2-chunk-0051.smt2 |    0.028s | 20.06MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/CMOS/CMOS-opamp-chunk-0016.smt2 |    0.028s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0039.smt2 |    0.028s | 20.188MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0047.smt2 |    0.028s | 19.944MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/cos/sin-cos-346-b-chunk-0008.smt2 |    0.028s | 20.08MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/344/3/sin-344-3-weak-chunk-0013.smt2 |    0.028s | 20.12MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0008.smt2 |    0.028s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0046.smt2 |    0.028s | 19.916MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0006.smt2 |    0.028s | 20.156MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0009.smt2 |    0.028s | 20.076MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0025.smt2 |    0.028s | 19.98MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0041.smt2 |    0.028s | 20.18MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0065.smt2 |    0.028s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0013.smt2 |    0.028s | 20.132MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0118.smt2 |    0.028s | 20.092MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0037.smt2 |    0.028s | 20.08MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0060.smt2 |    0.028s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0056.smt2 |    0.028s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0050.smt2 |    0.028s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0144.smt2 |    0.028s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/fs_not_sc_seen.base.smt2 |    0.028s | 20.688MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/pd_init_op_accs.induction.smt2 |    0.028s | 20.476MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/4_3.smt2          |    0.028s | 20.192MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/3_4.smt2          |    0.028s | 20.18MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A03.smt2 |    0.028s | 20.392MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking02.smt2 |    0.028s | 20.216MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-3.smt2  |    0.029s | 20.244MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-3.smt2            |    0.029s | 20.652MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/IL/L/Chua-2-IL-L-chunk-0071.smt2 |    0.029s | 20.156MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/VC1/L/Chua-2-VC1-L-chunk-0051.smt2 |    0.029s | 20.052MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0056.smt2 |    0.029s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/U/Chua-1-VC2-U-chunk-0108.smt2 |    0.029s | 20.092MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/U/Chua-1-VC2-U-chunk-0023.smt2 |    0.029s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0107.smt2 |    0.029s | 20.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0018.smt2 |    0.029s | 20.008MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/CMOS/CMOS-opamp-chunk-0015.smt2 |    0.029s | 19.996MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/CMOS/CMOS-opamp-chunk-0005.smt2 |    0.029s | 19.92MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0046.smt2 |    0.029s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0044.smt2 |    0.029s | 20.332MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0018.smt2 |    0.029s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0014.smt2 |    0.029s | 20.188MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0058.smt2 |    0.029s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0018.smt2 |    0.029s | 20.132MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0036.smt2 |    0.029s | 19.96MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0041.smt2 |    0.029s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Arthan/1A/Arthan1A-chunk-0016.smt2 |    0.029s | 20.032MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0004.smt2 |    0.029s | 20.064MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0030.smt2 |    0.029s | 19.888MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0099.smt2 |    0.029s | 20.124MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0044.smt2 |    0.029s | 20.056MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/pd_not_sc_seen.base.smt2 |    0.029s | 20.58MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/3_1.smt2          |    0.029s | 20.392MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_2clocks.main_invar.base.smt2 |    0.029s | 20.876MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A06.smt2 |    0.029s | 20.88MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-9.smt2 |    0.029s | 20.86MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-2.smt2 |    0.029s | 20.356MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-7.smt2  |    0.030s | 20.864MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-3.smt2 |    0.030s | 20.66MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-safe2-4.smt2 |    0.030s | 20.86MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-t1-1.smt2        |    0.030s | 20.36MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0006.smt2 |    0.030s | 20.044MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0042.smt2 |    0.030s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/U/Chua-1-VC2-U-chunk-0057.smt2 |    0.030s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/U/Chua-1-VC2-U-chunk-0142.smt2 |    0.030s | 20.08MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0009.smt2 |    0.030s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/CMOS/CMOS-opamp-chunk-0013.smt2 |    0.030s | 20.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0083.smt2 |    0.030s | 20.304MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0067.smt2 |    0.030s | 20.032MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/344/4/sin-344-4-chunk-0016.smt2 |    0.030s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/344/3/sin-344-3-chunk-0016.smt2 |    0.030s | 20.292MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0042.smt2 |    0.030s | 20.068MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0016.smt2 |    0.030s | 20.096MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0039.smt2 |    0.030s | 20.356MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0010.smt2 |    0.030s | 19.984MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0047.smt2 |    0.030s | 20.16MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0011.smt2 |    0.030s | 20.112MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0037.smt2 |    0.030s | 19.908MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0116.smt2 |    0.030s | 20.024MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0127.smt2 |    0.030s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0076.smt2 |    0.030s | 19.968MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0098.smt2 |    0.030s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0051.smt2 |    0.030s | 19.996MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0088.smt2 |    0.030s | 20.128MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/pd_not_fs_seen.base.smt2 |    0.030s | 20.5MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/mode_cntrl.base.smt2 |    0.030s | 20.644MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/1_3.smt2          |    0.030s | 20.16MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_5clocks.worst_case_skew.base.smt2 |    0.030s | 20.368MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-2.smt2 |    0.030s | 20.228MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-08.smt2 |    0.030s | 20.66MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking03.smt2 |    0.030s | 20.26MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-04.smt2 |    0.030s | 20.344MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-nosafe-1.smt2          |    0.031s | 20.144MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-safe2-2.smt2 |    0.031s | 20.488MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-safe2-3.smt2 |    0.031s | 20.804MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-ausgabe-1.smt2   |    0.031s | 20.348MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/VC2/L/Chua-2-VC2-L-chunk-0048.smt2 |    0.031s | 20.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0043.smt2 |    0.031s | 20.38MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0012.smt2 |    0.031s | 20.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0013.smt2 |    0.031s | 20.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0010.smt2 |    0.031s | 20.272MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0005.smt2 |    0.031s | 20.156MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0008.smt2 |    0.031s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0011.smt2 |    0.031s | 20.204MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0128.smt2 |    0.031s | 19.948MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0108.smt2 |    0.031s | 20.08MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/U/Chua-1-VC1-U-chunk-0035.smt2 |    0.031s | 20.116MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0006.smt2 |    0.031s | 19.948MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0011.smt2 |    0.031s | 20.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/U/Chua-1-VC2-U-chunk-0043.smt2 |    0.031s | 19.956MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0037.smt2 |    0.031s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0012.smt2 |    0.031s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0120.smt2 |    0.031s | 20.12MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0106.smt2 |    0.031s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0064.smt2 |    0.031s | 20.08MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0006.smt2 |    0.031s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0014.smt2 |    0.031s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/CMOS/CMOS-opamp-chunk-0024.smt2 |    0.031s | 20.128MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/sin-problem-8-chunk-0023.smt2 |    0.031s | 20.264MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0037.smt2 |    0.031s | 19.98MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0074.smt2 |    0.031s | 20.356MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0055.smt2 |    0.031s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0082.smt2 |    0.031s | 20.184MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0018.smt2 |    0.031s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0067.smt2 |    0.031s | 19.968MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Arthan/1A/Arthan1A-chunk-0015.smt2 |    0.031s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0119.smt2 |    0.031s | 20.184MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0038.smt2 |    0.031s | 19.98MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0109.smt2 |    0.031s | 20.016MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0005.smt2 |    0.031s | 20.076MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0126.smt2 |    0.031s | 19.952MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0016.smt2 |    0.031s | 20.216MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0103.smt2 |    0.031s | 20.056MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/frame_prop.induction.smt2 |    0.031s | 20.76MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/2_4.smt2          |    0.031s | 20.132MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-06.smt2 |    0.031s | 20.64MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-09.smt2 |    0.031s | 20.812MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking07.smt2 |    0.031s | 20.624MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking01.smt2 |    0.031s | 20.204MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-10.smt2 |    0.032s | 21.204MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-nosafe-3.smt2          |    0.032s | 20.62MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-2.smt2            |    0.032s | 20.616MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-4.smt2            |    0.032s | 20.704MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-safe-3.smt2 |    0.032s | 20.628MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-t1-2.smt2        |    0.032s | 20.848MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/IL/L/Chua-2-IL-L-chunk-0064.smt2 |    0.032s | 20.036MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0156.smt2 |    0.032s | 20.128MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0035.smt2 |    0.032s | 20.38MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0716.smt2 |    0.032s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0067.smt2 |    0.032s | 20.02MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0103.smt2 |    0.032s | 20.208MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/problem/12vars3/sqrt-problem-12vars3-chunk-0018.smt2 |    0.032s | 20.036MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0081.smt2 |    0.032s | 19.964MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0069.smt2 |    0.032s | 19.992MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0033.smt2 |    0.032s | 20.112MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0099.smt2 |    0.032s | 19.988MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0062.smt2 |    0.032s | 20.344MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0004.smt2 |    0.032s | 20.204MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0039.smt2 |    0.032s | 20.176MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0017.smt2 |    0.032s | 20.084MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0129.smt2 |    0.032s | 20.036MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0051.smt2 |    0.032s | 20.088MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0027.smt2 |    0.032s | 19.916MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0117.smt2 |    0.032s | 20.144MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0038.smt2 |    0.032s | 20.16MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0020.smt2 |    0.032s | 20.12MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/pd_finish.base.smt2 |    0.032s | 20.6MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_4nodes.abstract.base.smt2 |    0.032s | 21.368MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/4_4.smt2          |    0.032s | 20.244MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/1_4.smt2          |    0.032s | 20.236MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-6.smt2 |    0.032s | 21.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking06.smt2 |    0.032s | 20.776MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking09.smt2 |    0.032s | 21.116MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking12.smt2 |    0.032s | 21.176MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A07.smt2 |    0.032s | 20.736MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-1.smt2  |    0.033s | 20.236MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-1.smt2 |    0.033s | 20.164MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-safe-4.smt2 |    0.033s | 20.936MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-4.smt2     |    0.033s | 20.996MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0142.smt2 |    0.033s | 20.028MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0142.smt2 |    0.033s | 20.08MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0006.smt2 |    0.033s | 20.356MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0011.smt2 |    0.033s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0122.smt2 |    0.033s | 20.124MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0059.smt2 |    0.033s | 19.976MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0091.smt2 |    0.033s | 20.072MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0005.smt2 |    0.033s | 19.964MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0014.smt2 |    0.033s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0047.smt2 |    0.033s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0056.smt2 |    0.033s | 20.1MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0048.smt2 |    0.033s | 20.136MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/344/4/sin-344-4-chunk-0020.smt2 |    0.033s | 20.112MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/344/3/sin-344-3-weak-chunk-0029.smt2 |    0.033s | 20.008MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0026.smt2 |    0.033s | 20.04MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0007.smt2 |    0.033s | 20.028MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0092.smt2 |    0.033s | 20.056MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0040.smt2 |    0.033s | 20.06MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0005.smt2 |    0.033s | 20.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak/atan-problem-2-weak-chunk-0203.smt2 |    0.033s | 20.364MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0036.smt2 |    0.033s | 20.084MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0032.smt2 |    0.033s | 19.92MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0054.smt2 |    0.033s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0035.smt2 |    0.033s | 20.408MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0071.smt2 |    0.033s | 20.12MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0022.smt2 |    0.033s | 20.116MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/2_3.smt2          |    0.033s | 20.24MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-5.induction.cvc.smt2            |    0.033s | 21.452MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-5.induction2.cvc.smt2           |    0.033s | 21.372MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-1.smt2 |    0.033s | 20.28MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking05.smt2 |    0.033s | 20.408MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-5.smt2 |    0.033s | 20.824MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A09.smt2 |    0.033s | 21.056MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A05.smt2 |    0.033s | 20.684MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-10.smt2 |    0.033s | 20.56MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/water_tank-node28718.smt2    |    0.034s | 20.336MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-nosafe-4.smt2          |    0.034s | 20.668MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-5.smt2            |    0.034s | 20.92MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/U/Chua-1-VC2-U-chunk-0028.smt2 |    0.034s | 19.948MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0058.smt2 |    0.034s | 20.036MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0082.smt2 |    0.034s | 20.008MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0004.smt2 |    0.034s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0066.smt2 |    0.034s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0068.smt2 |    0.034s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0100.smt2 |    0.034s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/cos/sin-cos-346-b-chunk-0009.smt2 |    0.034s | 20.172MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0081.smt2 |    0.034s | 20.168MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0106.smt2 |    0.034s | 20.072MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0046.smt2 |    0.034s | 20.036MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0040.smt2 |    0.034s | 20.4MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0048.smt2 |    0.034s | 19.944MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/pd_no_op_accs.base.smt2 |    0.034s | 20.752MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/fs_init_no_op_accs.base.smt2 |    0.034s | 20.504MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/frame_prop.base.smt2 |    0.034s | 20.6MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/sc_init_frame_gap.induction.smt2 |    0.034s | 20.668MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/pd_init_op_accs.base.smt2 |    0.034s | 20.596MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/4_1.smt2          |    0.034s | 20.488MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_3clocks.main_invar.base.smt2 |    0.034s | 20.944MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-5.induction3.cvc.smt2           |    0.034s | 21.684MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-7.induction.cvc.smt2            |    0.034s | 21.64MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-4.smt2 |    0.034s | 20.428MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-05.smt2 |    0.034s | 20.532MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-matrix2x2.pddl.smt2 |    0.034s | 20.536MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-6.smt2 |    0.034s | 20.544MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-03.smt2 |    0.034s | 20.36MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-10.smt2 |    0.034s | 20.848MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-8.smt2  |    0.035s | 21.012MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-t1-3.smt2        |    0.035s | 20.928MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-ausgabe-4.smt2   |    0.035s | 21.468MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/IL/L/Chua-2-IL-L-chunk-0035.smt2 |    0.035s | 20.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0023.smt2 |    0.035s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/IL/L/Chua-1-IL-L-chunk-0057.smt2 |    0.035s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0023.smt2 |    0.035s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/asin/8/asin-8-chunk-0032.smt2 |    0.035s | 19.94MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0098.smt2 |    0.035s | 20.436MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0101.smt2 |    0.035s | 20.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0011.smt2 |    0.035s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0092.smt2 |    0.035s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0065.smt2 |    0.035s | 20.124MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0019.smt2 |    0.035s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0082.smt2 |    0.035s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0035.smt2 |    0.035s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0043.smt2 |    0.035s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0059.smt2 |    0.035s | 20.14MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/bad_echos_ascend.base.smt2 |    0.035s | 20.54MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/no_op_accs.induction.smt2 |    0.035s | 20.908MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/sc_init_frame_gap.base.smt2 |    0.035s | 20.912MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_3nodes.synchro.base.smt2 |    0.035s | 21.08MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-20.smt2 |    0.035s | 21.744MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-07.smt2 |    0.035s | 20.508MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking18.smt2 |    0.035s | 21.352MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking08.smt2 |    0.035s | 20.744MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-matrix1x1.pddl.smt2 |    0.035s | 20.056MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/intersection-example-simple.proof-node606.smt2 |    0.036s | 20.204MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-5.smt2  |    0.036s | 20.636MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-nosafe-7.smt2          |    0.036s | 21.476MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-5.smt2     |    0.036s | 21.224MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0105.smt2 |    0.036s | 20.092MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0016.smt2 |    0.036s | 19.916MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/CMOS/CMOS-opamp-chunk-0007.smt2 |    0.036s | 20.156MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/344/3/sin-344-3-chunk-0012.smt2 |    0.036s | 20.076MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0012.smt2 |    0.036s | 20.116MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0011.smt2 |    0.036s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0074.smt2 |    0.036s | 19.972MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0031.smt2 |    0.036s | 20.084MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/1/atan-problem-1-chunk-0014.smt2 |    0.036s | 20.12MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0021.smt2 |    0.036s | 20.168MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/bad_echos_ascend.induction.smt2 |    0.036s | 20.956MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/pd_no_op_accs.induction.smt2 |    0.036s | 20.544MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_3nodes.abstract.base.smt2 |    0.036s | 20.9MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/1_1.smt2          |    0.036s | 20.12MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_5clocks.main_invar.base.smt2 |    0.036s | 21.596MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking15.smt2 |    0.036s | 21.436MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking14.smt2 |    0.036s | 21.224MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking10.smt2 |    0.036s | 20.888MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-matrix3x3.pddl.smt2 |    0.036s | 21.168MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking17.smt2 |    0.036s | 21.388MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-6.smt2  |    0.037s | 20.608MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-11.smt2 |    0.037s | 21.288MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-2.smt2 |    0.037s | 20.42MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-7.smt2 |    0.037s | 21.364MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-6.smt2     |    0.037s | 21.728MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/U/Chua-1-VC1-U-chunk-0059.smt2 |    0.037s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/asin/8/vars4/asin-8-vars4-chunk-0022.smt2 |    0.037s | 20.036MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0063.smt2 |    0.037s | 20.556MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0064.smt2 |    0.037s | 20.116MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0104.smt2 |    0.037s | 20.172MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0039.smt2 |    0.037s | 19.904MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/1/atan-problem-1-chunk-0031.smt2 |    0.037s | 19.976MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0052.smt2 |    0.037s | 19.984MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0090.smt2 |    0.037s | 20.256MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0042.smt2 |    0.037s | 20.308MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/fs_not_sc_seen.induction.smt2 |    0.037s | 20.496MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/14.smt2           |    0.037s | 21.192MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_4clocks.main_invar.base.smt2 |    0.037s | 21.512MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-9.induction.cvc.smt2            |    0.037s | 22.548MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-7.induction2.cvc.smt2           |    0.037s | 22.4MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking13.smt2 |    0.037s | 21.296MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-4.smt2 |    0.037s | 20.632MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-7.smt2 |    0.037s | 20.524MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-3.smt2 |    0.037s | 20.56MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-4.smt2  |    0.038s | 20.452MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-5.smt2 |    0.038s | 20.864MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-ausgabe-3.smt2   |    0.038s | 20.924MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/VC2/L/Chua-2-VC2-L-chunk-0026.smt2 |    0.038s | 20.128MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0042.smt2 |    0.038s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0045.smt2 |    0.038s | 20.084MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0024.smt2 |    0.038s | 20.048MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0005.smt2 |    0.038s | 20.064MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0066.smt2 |    0.038s | 20.34MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0037.smt2 |    0.038s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0008.smt2 |    0.038s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0089.smt2 |    0.038s | 20.12MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0115.smt2 |    0.038s | 19.98MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0114.smt2 |    0.038s | 20.024MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0096.smt2 |    0.038s | 19.936MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0031.smt2 |    0.038s | 20.064MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0041.smt2 |    0.038s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_6nodes.abstract.base.smt2 |    0.038s | 22.048MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-6.induction.cvc.smt2            |    0.038s | 21.548MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-8.smt2 |    0.038s | 20.716MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-5.smt2 |    0.038s | 20.436MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-18.smt2 |    0.039s | 22.296MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-14.smt2 |    0.039s | 21.776MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-7.smt2            |    0.039s | 21.504MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-8.smt2 |    0.039s | 21.612MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-9.smt2 |    0.039s | 21.728MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-t1-4.smt2        |    0.039s | 21.452MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0005.smt2 |    0.039s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/8/sqrt-1mcosq-8-chunk-0033.smt2 |    0.039s | 20.208MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0044.smt2 |    0.039s | 20.152MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/344/3/sin-344-3-chunk-0013.smt2 |    0.039s | 19.972MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0008.smt2 |    0.039s | 20.332MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0019.smt2 |    0.039s | 20.044MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0014.smt2 |    0.039s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0046.smt2 |    0.039s | 20.332MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0051.smt2 |    0.039s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0020.smt2 |    0.039s | 20.172MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0034.smt2 |    0.039s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0022.smt2 |    0.039s | 20.396MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0131.smt2 |    0.039s | 20.072MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0034.smt2 |    0.039s | 20.128MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0060.smt2 |    0.039s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0033.smt2 |    0.039s | 20.096MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0045.smt2 |    0.039s | 20.06MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0034.smt2 |    0.039s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/op_seen_more1.induction.smt2 |    0.039s | 22.148MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/fs_init_no_op_accs.induction.smt2 |    0.039s | 20.484MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_3nodes.synchro.induct.smt2 |    0.039s | 21.64MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/23.smt2           |    0.039s | 21.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/17.smt2           |    0.039s | 21.128MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/robotics/3_3.smt2          |    0.039s | 20.256MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-5.induction.cvc.smt2        |    0.039s | 22.12MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A10.smt2 |    0.039s | 21.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking21.smt2 |    0.039s | 21.804MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking20.smt2 |    0.039s | 21.748MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A08.smt2 |    0.039s | 21.084MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-6.smt2            |    0.040s | 21.172MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-nosafe-5.smt2          |    0.040s | 20.876MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-4.smt2 |    0.040s | 20.84MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-6.smt2 |    0.040s | 21.16MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/344/4/sin-344-4-chunk-0017.smt2 |    0.040s | 20.392MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0037.smt2 |    0.040s | 20.068MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0061.smt2 |    0.040s | 20.072MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0049.smt2 |    0.040s | 19.996MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0052.smt2 |    0.040s | 20.068MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0065.smt2 |    0.040s | 20.048MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0011.smt2 |    0.040s | 19.976MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0063.smt2 |    0.040s | 19.972MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0069.smt2 |    0.040s | 19.992MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0034.smt2 |    0.040s | 20.364MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0057.smt2 |    0.040s | 20.356MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0022.smt2 |    0.040s | 20.644MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0031.smt2 |    0.040s | 20.072MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0027.smt2 |    0.040s | 20.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0069.smt2 |    0.040s | 20.128MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0018.smt2 |    0.040s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0145.smt2 |    0.040s | 19.924MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/no_op_accs.base.smt2 |    0.040s | 20.908MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/mode_cntrl.induction.smt2 |    0.040s | 20.824MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_4nodes.synchro.base.smt2 |    0.040s | 21.544MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-5.base.cvc.smt2             |    0.040s | 21.64MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-8.induction.cvc.smt2            |    0.040s | 21.904MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking16.smt2 |    0.040s | 21.5MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-20.smt2 |    0.040s | 21.6MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A04.smt2 |    0.040s | 20.528MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking11.smt2 |    0.040s | 21.004MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-15.smt2 |    0.041s | 21.884MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-8.smt2            |    0.041s | 21.448MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0012.smt2 |    0.041s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0028.smt2 |    0.041s | 20.344MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0034.smt2 |    0.041s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0025.smt2 |    0.041s | 20.016MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0053.smt2 |    0.041s | 20.18MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/344/3/sin-344-3-weak-chunk-0016.smt2 |    0.041s | 20.096MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0107.smt2 |    0.041s | 20.368MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0045.smt2 |    0.041s | 20.288MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0070.smt2 |    0.041s | 19.972MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0049.smt2 |    0.041s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0030.smt2 |    0.041s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0014.smt2 |    0.041s | 20.048MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0031.smt2 |    0.041s | 20.072MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0072.smt2 |    0.041s | 20.06MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0026.smt2 |    0.041s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/synched.base.smt2   |    0.041s | 21.744MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/fs_no_op_accs.base.smt2 |    0.041s | 22.08MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/current_frame.base.smt2 |    0.041s | 21.92MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/pd_finish.induction.smt2 |    0.041s | 20.84MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_6nodes.synchro.base.smt2 |    0.041s | 21.908MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-6.induction3.cvc.smt2           |    0.041s | 22.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking22.smt2 |    0.041s | 21.928MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/bouncing-ball-simple-node1629.smt2 |    0.042s | 20.124MiB| unsat | 0 |  |
|non-incremental/QF_LRA/keymaera/square_root_zuse-node902.smt2 |    0.042s | 19.788MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-13.smt2 |    0.042s | 21.672MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/2/VC2/L/Chua-2-VC2-L-chunk-0031.smt2 |    0.042s | 19.964MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0155.smt2 |    0.042s | 19.924MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0035.smt2 |    0.042s | 20.156MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0017.smt2 |    0.042s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0071.smt2 |    0.042s | 20.36MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0048.smt2 |    0.042s | 20.024MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0037.smt2 |    0.042s | 19.916MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0049.smt2 |    0.042s | 20.1MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0065.smt2 |    0.042s | 20.172MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0035.smt2 |    0.042s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0036.smt2 |    0.042s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0033.smt2 |    0.042s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/22.smt2           |    0.042s | 21.044MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-7.induction3.cvc.smt2           |    0.042s | 22.332MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking19.smt2 |    0.042s | 21.484MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/water_tank-node15243.smt2    |    0.043s | 20.356MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0128.smt2 |    0.043s | 20.128MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0011.smt2 |    0.043s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/U/Chua-1-VC1-U-chunk-0045.smt2 |    0.043s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0069.smt2 |    0.043s | 20.044MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sqrt/1mcosq/7/sqrt-1mcosq-7-chunk-0069.smt2 |    0.043s | 20.084MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0058.smt2 |    0.043s | 20.056MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0074.smt2 |    0.043s | 20.088MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0073.smt2 |    0.043s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0055.smt2 |    0.043s | 20.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0005.smt2 |    0.043s | 19.996MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0030.smt2 |    0.043s | 20.176MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0059.smt2 |    0.043s | 19.924MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0038.smt2 |    0.043s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0068.smt2 |    0.043s | 20.364MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0054.smt2 |    0.043s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0032.smt2 |    0.043s | 20.016MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0084.smt2 |    0.043s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0057.smt2 |    0.043s | 20.056MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0039.smt2 |    0.043s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/reint_to_least.induction.smt2 |    0.043s | 21.664MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/27.smt2           |    0.043s | 21.02MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/3.smt2            |    0.043s | 21.012MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_6clocks.main_invar.base.smt2 |    0.043s | 22.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_7clocks.main_invar.base.smt2 |    0.043s | 22.412MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-10.induction.cvc.smt2           |    0.043s | 22.624MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/simple_example_2-node2074.smt2 |    0.044s | 20.092MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-9.smt2            |    0.044s | 21.88MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0008.smt2 |    0.044s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/U/Chua-1-VC1-U-chunk-0071.smt2 |    0.044s | 20.16MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0030.smt2 |    0.044s | 20.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0035.smt2 |    0.044s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0023.smt2 |    0.044s | 20.3MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0051.smt2 |    0.044s | 19.984MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0022.smt2 |    0.044s | 20.18MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0059.smt2 |    0.044s | 19.992MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0050.smt2 |    0.044s | 20.248MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0066.smt2 |    0.044s | 20.02MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0006.smt2 |    0.044s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0043.smt2 |    0.044s | 20.052MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0012.smt2 |    0.044s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0038.smt2 |    0.044s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0121.smt2 |    0.044s | 20.156MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/pd_not_fs_seen.induction.smt2 |    0.044s | 20.656MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/reint_to_least.base.smt2 |    0.044s | 21.42MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_7nodes.synchro.base.smt2 |    0.044s | 22.524MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-6.induction2.cvc.smt2           |    0.044s | 22.004MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A20.smt2 |    0.044s | 22.24MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-7.smt2 |    0.044s | 21.168MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-9.smt2  |    0.045s | 21.156MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-nosafe-6.smt2          |    0.045s | 21.216MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-13.smt2 |    0.045s | 22.592MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-10.smt2 |    0.045s | 21.952MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0005.smt2 |    0.045s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak/atan-problem-2-weak-chunk-0200.smt2 |    0.045s | 20.032MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0052.smt2 |    0.045s | 20.18MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0132.smt2 |    0.045s | 20.116MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/1/weak/atan-problem-1-weak-chunk-0021.smt2 |    0.045s | 20.092MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/op_seen_less2.base.smt2 |    0.045s | 22.604MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/good_frame_update.induction.smt2 |    0.045s | 21.484MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/pd_not_sc_seen.induction.smt2 |    0.045s | 20.584MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-6.induction.cvc.smt2        |    0.045s | 22.46MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_8clocks.main_invar.base.smt2 |    0.045s | 22.972MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-12.induction.cvc.smt2           |    0.045s | 22.888MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-30.smt2 |    0.045s | 22.804MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-8.smt2 |    0.045s | 21.64MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-9.smt2 |    0.045s | 21.9MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-16.smt2 |    0.046s | 21.944MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-ausgabe-5.smt2   |    0.046s | 21.544MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-7.smt2     |    0.046s | 21.996MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0008.smt2 |    0.046s | 20.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0012.smt2 |    0.046s | 20.1MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0046.smt2 |    0.046s | 19.948MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0100.smt2 |    0.046s | 20.132MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0036.smt2 |    0.046s | 19.948MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0033.smt2 |    0.046s | 20.4MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/2/weak2/atan-problem-2-weak2-chunk-0054.smt2 |    0.046s | 20.088MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/polypaver/bench-exp-3d/polypaver-bench-exp-3d-chunk-0019.smt2 |    0.046s | 19.912MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/fs_frame_gap.induction.smt2 |    0.046s | 22.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/18.smt2           |    0.046s | 21.132MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-12.smt2 |    0.047s | 21.544MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-14.smt2 |    0.047s | 22.712MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-11.smt2 |    0.047s | 22.18MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-ausgabe-6.smt2   |    0.047s | 21.956MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-8.smt2     |    0.047s | 22.42MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-11.smt2    |    0.047s | 22.928MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0156.smt2 |    0.047s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/U/Chua-1-VC1-U-chunk-0037.smt2 |    0.047s | 19.924MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0010.smt2 |    0.047s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0015.smt2 |    0.047s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0036.smt2 |    0.047s | 20.168MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0043.smt2 |    0.047s | 20.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0037.smt2 |    0.047s | 20.084MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/atan/problem/1/atan-problem-1-chunk-0015.smt2 |    0.047s | 20.04MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/synched.induction.smt2 |    0.047s | 22.032MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/good_frame_update.base.smt2 |    0.047s | 21.312MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/fs_frame_gap.base.smt2 |    0.047s | 22.124MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-6.base.cvc.smt2             |    0.047s | 22.092MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-17.smt2 |    0.048s | 22.008MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-10.smt2           |    0.048s | 22.14MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-10.smt2    |    0.048s | 23.232MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0058.smt2 |    0.048s | 20.124MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0008.smt2 |    0.048s | 20.044MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0043.smt2 |    0.048s | 20.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0052.smt2 |    0.048s | 20.144MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0056.smt2 |    0.048s | 19.996MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0044.smt2 |    0.048s | 20.192MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0009.smt2 |    0.048s | 20.184MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/op_seen_more1.base.smt2 |    0.048s | 21.892MiB| unsat | 0 |  |
|non-incremental/QF_LRA/TM/p2-zenonumeric_s6.smt2             |    0.048s | 22.348MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-11.induction2.cvc.smt2          |    0.048s | 23.48MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-cooking23.smt2 |    0.048s | 22.092MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/water_tank-node28604.smt2    |    0.049s | 20.12MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/log/fun-ineq/log-fun-ineq-g-chunk-0010.smt2 |    0.049s | 20.024MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC1/L/Chua-1-VC1-L-chunk-0109.smt2 |    0.049s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0041.smt2 |    0.049s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0006.smt2 |    0.049s | 20.332MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0054.smt2 |    0.049s | 20.356MiB| unsat | 0 |  |
|non-incremental/QF_LRA/TM/p-driverlogNumeric_s7.smt2         |    0.049s | 21.792MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_9clocks.worst_case_skew.base.smt2 |    0.049s | 20.344MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-matrix4x4.pddl.smt2 |    0.049s | 22.324MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-15.smt2 |    0.050s | 22.888MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-ausgabe-7.smt2   |    0.050s | 22.384MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/Chua/1/VC2/L/Chua-1-VC2-L-chunk-0013.smt2 |    0.050s | 20.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0023.smt2 |    0.050s | 20.124MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_3nodes.bug.induct.smt2 |    0.050s | 22.24MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-19.smt2 |    0.051s | 22.592MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-ausgabe-2.smt2   |    0.051s | 21.036MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-12.smt2    |    0.051s | 23.636MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0035.smt2 |    0.051s | 20.028MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0045.smt2 |    0.051s | 20.048MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0032.smt2 |    0.051s | 20.092MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0010.smt2 |    0.051s | 20.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0013.smt2 |    0.051s | 19.964MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/fs_window.base.smt2 |    0.051s | 22.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_4nodes.missing.induct.smt2 |    0.051s | 23.048MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_2clocks.worst_case_skew.base.smt2 |    0.051s | 20.068MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-9.induction2.cvc.smt2           |    0.051s | 22.668MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/simple_example_1-node2318.smt2 |    0.052s | 20.16MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-19.smt2           |    0.052s | 23.872MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-16.smt2 |    0.052s | 22.848MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-12.smt2 |    0.052s | 22.396MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-9.smt2     |    0.052s | 22.748MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0013.smt2 |    0.052s | 19.944MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0048.smt2 |    0.052s | 19.88MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0014.smt2 |    0.052s | 20.048MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0008.smt2 |    0.052s | 20.136MiB| sat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/current_frame.induction.smt2 |    0.052s | 22.304MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/op_seen_less2.induction.smt2 |    0.052s | 22.848MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/fs_no_op_accs.induction.smt2 |    0.052s | 22.06MiB| unsat | 0 |  |
|non-incremental/QF_LRA/spider_benchmarks/fs_window.induction.smt2 |    0.052s | 22.444MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_4clocks.worst_case_skew.base.smt2 |    0.052s | 20.272MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-9.induction3.cvc.smt2           |    0.052s | 23.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-15.smt2    |    0.053s | 23.784MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0020.smt2 |    0.053s | 20.348MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0052.smt2 |    0.053s | 19.968MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_4nodes.synchro.induct.smt2 |    0.053s | 22.344MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/26.smt2           |    0.053s | 21.368MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-40.smt2 |    0.053s | 23.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-13.smt2    |    0.054s | 23.692MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0067.smt2 |    0.054s | 19.92MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0053.smt2 |    0.054s | 20.152MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0021.smt2 |    0.054s | 20.312MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0032.smt2 |    0.054s | 20.072MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0029.smt2 |    0.054s | 20.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-9.induction.cvc.smt2        |    0.054s | 23.752MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-10.induction2.cvc.smt2          |    0.054s | 23.076MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-12.induction3.cvc.smt2          |    0.054s | 24.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/gasburner/gasburner-prop3-20.smt2 |    0.055s | 22.476MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-17.smt2 |    0.055s | 23.136MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-18.smt2    |    0.055s | 24.624MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/weak/cbrt-problem-3-weak-chunk-0012.smt2 |    0.055s | 20.228MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak2/sin-problem-7-weak2-chunk-0028.smt2 |    0.055s | 20.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_5nodes.synchro.induct.smt2 |    0.055s | 22.968MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_5nodes.abstract.base.smt2 |    0.055s | 21.532MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-8.induction.cvc.smt2        |    0.055s | 23.172MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_10clocks.main_invar.base.smt2 |    0.055s | 23.88MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-matrix5x5.pddl.smt2 |    0.055s | 24.456MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/integer_cubic_root_knuth-node1362.smt2 |    0.056s | 20.452MiB| unsat | 0 |  |
|non-incremental/QF_LRA/keymaera/water_tank-node5964.smt2     |    0.056s | 20.052MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/carpark/Carpark2-ausgabe-8.smt2   |    0.056s | 22.928MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0053.smt2 |    0.056s | 20.088MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0042.smt2 |    0.056s | 19.98MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0072.smt2 |    0.056s | 20.352MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_10nodes.abstract.base.smt2 |    0.056s | 24.068MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMin/SCC_strong/d100.3.smt2 |    0.056s | 22.92MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-7.induction.cvc.smt2        |    0.056s | 22.776MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-14.induction2.cvc.smt2          |    0.056s | 24.232MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-13.induction.cvc.smt2           |    0.056s | 23.564MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/intersection-example-simple.proof-node634.smt2 |    0.057s | 20.38MiB| unsat | 0 |  |
|non-incremental/QF_LRA/keymaera/bouncing-ball-simple-node1628.smt2 |    0.057s | 20.124MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-12.smt2           |    0.057s | 22.404MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-20.smt2 |    0.057s | 23.936MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0016.smt2 |    0.057s | 20.072MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-30.smt2 |    0.057s | 22.116MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-40.smt2 |    0.057s | 24.48MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/division_dijkstra-node701.smt2 |    0.058s | 20.1MiB| unsat | 0 |  |
|non-incremental/QF_LRA/keymaera/water_tank-node4029.smt2     |    0.058s | 20.14MiB| unsat | 0 |  |
|non-incremental/QF_LRA/keymaera/simple_example_2-node2406.smt2 |    0.058s | 19.844MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/bottom-plate-mixer/bottom-plate-mixer-chunk-0024.smt2 |    0.058s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/cbrt/3/cbrt-problem-3-chunk-0060.smt2 |    0.058s | 19.964MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/sin-problem-7-chunk-0009.smt2 |    0.058s | 20.152MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_11nodes.abstract.base.smt2 |    0.058s | 24.672MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/19.smt2           |    0.058s | 21.4MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-10.induction.cvc.smt2       |    0.058s | 24.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-13.induction3.cvc.smt2          |    0.058s | 24.248MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/water_tank-node17126.smt2    |    0.059s | 20.336MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/7/weak/sin-problem-7-weak-chunk-0094.smt2 |    0.059s | 20.188MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_8nodes.abstract.base.smt2 |    0.059s | 22.996MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_9nodes.abstract.base.smt2 |    0.059s | 23.484MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/2.smt2            |    0.059s | 21.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-12.induction2.cvc.smt2          |    0.059s | 24.328MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/bouncing-ball-inv-node1935.smt2 |    0.060s | 20.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-19.smt2    |    0.060s | 24.996MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMin/SCC_strong/d70.3.smt2 |    0.060s | 22.892MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/25.smt2           |    0.060s | 21.26MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/pk1--1.smt2                    |    0.060s | 24.912MiB| unsat | 0 |  |
|non-incremental/QF_LRA/keymaera/intersection-example-onelane.proof-node846.smt2 |    0.061s | 20.1MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_9nodes.synchro.base.smt2 |    0.061s | 23.7MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-11.induction.cvc.smt2           |    0.061s | 22.884MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/water_tank-node23593.smt2    |    0.062s | 20.144MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-18.smt2 |    0.062s | 23.38MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/12.smt2           |    0.062s | 21.196MiB| sat | 0 |  |
|non-incremental/QF_LRA/keymaera/bouncing-ball-inv-node1886.smt2 |    0.063s | 20.076MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-11.smt2           |    0.063s | 22.32MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/sin-problem-8-chunk-0036.smt2 |    0.063s | 20.108MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/sin-problem-8-chunk-0032.smt2 |    0.064s | 19.92MiB| unsat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/sin-problem-8-chunk-0030.smt2 |    0.064s | 20.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p-0-bucket_s7.smt2                 |    0.064s | 23.804MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_5nodes.synchro.base.smt2 |    0.064s | 21.604MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-8.induction2.cvc.smt2           |    0.064s | 22.672MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-18.induction.cvc.smt2           |    0.064s | 24.716MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/sin-problem-8-chunk-0037.smt2 |    0.065s | 20.188MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/sin-problem-8-chunk-0011.smt2 |    0.065s | 20.02MiB| sat | 0 |  |
|non-incremental/QF_LRA/meti-tarski/sin/problem/8/weak/sin-problem-8-weak-chunk-0011.smt2 |    0.065s | 20.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_3nodes.missing.induct.smt2 |    0.065s | 22.176MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_11nodes.synchro.base.smt2 |    0.066s | 24.912MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-10.smt2 |    0.066s | 22.18MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A30.smt2 |    0.066s | 23.532MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p6-driverlogNumeric_s5.smt2        |    0.067s | 23.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-13.induction2.cvc.smt2          |    0.067s | 24.684MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-14.induction3.cvc.smt2          |    0.067s | 24.48MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A40.smt2 |    0.067s | 24.452MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-11.induction.cvc.smt2       |    0.068s | 24.608MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-15.induction3.cvc.smt2          |    0.068s | 24.912MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-16.induction.cvc.smt2           |    0.068s | 24.436MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_7nodes.abstract.base.smt2 |    0.069s | 22.348MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMin/SCC_strong/d40.5.smt2 |    0.069s | 22.976MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-7.base.cvc.smt2             |    0.070s | 22.6MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-17.induction.cvc.smt2           |    0.070s | 24.888MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-5.base.cvc.smt2                 |    0.070s | 21.644MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-13.smt2           |    0.072s | 22.708MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_2clocks.worst_case_skew.induct.smt2 |    0.072s | 20.616MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMin/SCC_strong/d120.7.smt2 |    0.073s | 22.82MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-13.induction.cvc.smt2       |    0.073s | 25.372MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-20.smt2    |    0.074s | 25.548MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-17.smt2    |    0.074s | 25.276MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_10nodes.synchro.base.smt2 |    0.074s | 24.064MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_12nodes.synchro.base.smt2 |    0.074s | 25.844MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-23.induction.cvc.smt2           |    0.074s | 26.104MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-22.induction.cvc.smt2           |    0.074s | 25.664MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_8nodes.synchro.base.smt2 |    0.075s | 23.368MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/29.smt2           |    0.075s | 21.056MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/21.smt2           |    0.075s | 21.176MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/15.smt2           |    0.075s | 21.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-19.induction.cvc.smt2           |    0.075s | 25.264MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/input01.txt.smt2  |    0.076s | 21.388MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-20.induction.cvc.smt2           |    0.076s | 26.248MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-70.smt2 |    0.076s | 25.416MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMin/SCC_strong/d90.7.smt2 |    0.077s | 22.956MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/20.smt2           |    0.077s | 21.008MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/11.smt2           |    0.077s | 21.132MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-8.induction3.cvc.smt2           |    0.077s | 22.74MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/24.smt2           |    0.078s | 21.388MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-15.induction.cvc.smt2           |    0.078s | 24.072MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-80.smt2 |    0.078s | 26.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/28.smt2           |    0.079s | 21.396MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-14.induction.cvc.smt2           |    0.079s | 23.652MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/danoint-30.smt2                |    0.080s | 27.08MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-19.induction2.cvc.smt2          |    0.080s | 26.028MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-10.induction3.cvc.smt2          |    0.080s | 23.708MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-14.smt2           |    0.081s | 23.216MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMin/SCC_strong/d50.9.smt2 |    0.081s | 23.396MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-15.smt2           |    0.082s | 23.42MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-12.induction.cvc.smt2       |    0.083s | 25.028MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-8.base.cvc.smt2             |    0.083s | 23.104MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_9clocks.main_invar.base.smt2 |    0.083s | 23.312MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-matrix6x6.pddl.smt2 |    0.083s | 26.936MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-20.smt2 |    0.084s | 27.016MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_15nodes.abstract.base.smt2 |    0.085s | 27.648MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-14.induction.cvc.smt2       |    0.085s | 25.828MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-11.induction3.cvc.smt2          |    0.085s | 23.532MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p4-zenonumeric_s5.smt2             |    0.086s | 24.336MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-17.induction2.cvc.smt2          |    0.086s | 25.912MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-60.smt2 |    0.086s | 24.932MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-14.smt2    |    0.087s | 24.296MiB| unsat | 0 |  |
|non-incremental/QF_LRA/TM/p3-zenonumeric_s5.smt2             |    0.087s | 24.46MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_5nodes.missing.induct.smt2 |    0.087s | 24.12MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-17.induction3.cvc.smt2          |    0.087s | 26.188MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-50.smt2 |    0.087s | 26.224MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/danoint-50.smt2                |    0.088s | 28.316MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-6.base.cvc.smt2                 |    0.088s | 21.856MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-17.smt2           |    0.090s | 23.716MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMin/SCC_strong/d130.1.smt2 |    0.090s | 22.988MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-21.induction.cvc.smt2           |    0.091s | 25.796MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_12nodes.abstract.base.smt2 |    0.092s | 25.416MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tms-2-3-light-90.smt2 |    0.092s | 27.024MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-19.induction3.cvc.smt2          |    0.093s | 26.268MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_6nodes.synchro.induct.smt2 |    0.094s | 23.94MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-7.base.cvc.smt2                 |    0.094s | 21.896MiB| unsat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A60.smt2 |    0.094s | 26.94MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-16.induction2.cvc.smt2          |    0.095s | 26.3MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_14nodes.synchro.base.smt2 |    0.096s | 27.072MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-30.induction.cvc.smt2           |    0.096s | 29.012MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-20.induction.cvc.smt2       |    0.097s | 28.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-19.induction.cvc.smt2       |    0.098s | 27.596MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A70.smt2 |    0.098s | 27.892MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-18.smt2           |    0.099s | 24.288MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/pursuit/pursuit-safety-16.smt2    |    0.101s | 24.676MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-26.induction.cvc.smt2           |    0.101s | 27.964MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-15.induction2.cvc.smt2          |    0.104s | 25.208MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMin/SCC_strong/d110.6.smt2 |    0.106s | 23.248MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/windowreal/windowreal-no_t_deadlock-19.smt2 |    0.107s | 23.636MiB| unsat | 0 |  |
|non-incremental/QF_LRA/TM/p-0-bucket_s10.smt2                |    0.109s | 25.26MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_6nodes.missing.induct.smt2 |    0.109s | 25.716MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-18.induction3.cvc.smt2          |    0.109s | 26.488MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-100.smt2 |    0.109s | 38.012MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-16.induction3.cvc.smt2          |    0.110s | 26.232MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-29.induction.cvc.smt2           |    0.110s | 28.496MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-15.induction.cvc.smt2       |    0.111s | 26.524MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-20.induction2.cvc.smt2          |    0.111s | 27.628MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-matrix7x7.pddl.smt2 |    0.111s | 30.752MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_14nodes.abstract.base.smt2 |    0.112s | 27.008MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-16.smt2           |    0.113s | 23.48MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-24.induction.cvc.smt2           |    0.113s | 28.12MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_6nodes.bug.induct.smt2 |    0.115s | 25.588MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/7.smt2            |    0.116s | 21.144MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMin/SCC_strong/d80.3.smt2 |    0.117s | 23.364MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-27.induction.cvc.smt2           |    0.117s | 28.76MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-temporal-machine-shop-2-3-A80.smt2 |    0.118s | 28.98MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_7nodes.synchro.induct.smt2 |    0.120s | 24.38MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/MenloPark.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    0.121s | 33.652MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-22.induction3.cvc.smt2          |    0.121s | 28.16MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_15nodes.synchro.base.smt2 |    0.125s | 28.116MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-22.induction.cvc.smt2       |    0.125s | 29.356MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-32.induction.cvc.smt2           |    0.125s | 30.064MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_8nodes.missing.induct.smt2 |    0.126s | 28.192MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMin/SCC_strong/d60.2.smt2 |    0.126s | 23.584MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-18.induction2.cvc.smt2          |    0.127s | 26.172MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-20.induction3.cvc.smt2          |    0.128s | 28.208MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_8nodes.synchro.induct.smt2 |    0.130s | 25.252MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-16.induction.cvc.smt2       |    0.131s | 26.596MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-23.induction2.cvc.smt2          |    0.131s | 28.856MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-23.induction3.cvc.smt2          |    0.132s | 28.328MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-8.base.cvc.smt2                 |    0.134s | 22.18MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-24.induction3.cvc.smt2          |    0.135s | 28.324MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-33.induction.cvc.smt2           |    0.135s | 30.308MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-25.induction2.cvc.smt2          |    0.135s | 29.836MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-21.induction.cvc.smt2       |    0.137s | 29.264MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-34.induction.cvc.smt2           |    0.140s | 31.684MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p6-zenonumeric_s5.smt2             |    0.141s | 27.928MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-17.induction.cvc.smt2       |    0.141s | 27.412MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-25.induction.cvc.smt2           |    0.141s | 28.28MiB| sat | 0 |  |
|non-incremental/QF_LRA/sal/tgc/tgc_io-safe-20.smt2           |    0.142s | 24.88MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-31.induction.cvc.smt2           |    0.143s | 30.276MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-37.induction.cvc.smt2           |    0.143s | 31.192MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-21.induction3.cvc.smt2          |    0.147s | 27.36MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-23.induction.cvc.smt2       |    0.148s | 30.052MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-27.induction3.cvc.smt2          |    0.149s | 30.516MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/CooperatingT2_consts1.bpl_Iteration1_Lasso_3-pieceTemplate.smt2 |    0.150s | 27.756MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p5-zenonumeric_s5.smt2             |    0.150s | 27.068MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_9nodes.missing.induct.smt2 |    0.151s | 30.08MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-28.induction.cvc.smt2           |    0.151s | 29.18MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-matrix8x8.pddl.smt2 |    0.151s | 36.008MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_7nodes.missing.induct.smt2 |    0.153s | 27.368MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-30.smt2 |    0.154s | 35.564MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-21.induction2.cvc.smt2          |    0.155s | 26.98MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-18.induction.cvc.smt2       |    0.156s | 27.848MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-26.induction2.cvc.smt2          |    0.157s | 30.252MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p5-driverlogNumeric_s9.smt2        |    0.161s | 27.828MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-9.base.cvc.smt2             |    0.169s | 23.324MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-29.induction.cvc.smt2       |    0.170s | 33.724MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-39.induction.cvc.smt2           |    0.171s | 33.976MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/loop3.t2.c_Iteration25_Lasso_4-pieceTemplate.smt2 |    0.172s | 32.42MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p4-driverlogNumeric_s8.smt2        |    0.172s | 25.968MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-10.base.cvc.smt2            |    0.173s | 23.968MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-25.induction.cvc.smt2       |    0.175s | 31.036MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/pk1-100.smt2                   |    0.176s | 25.96MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-40.induction.cvc.smt2           |    0.176s | 33.164MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-25.induction3.cvc.smt2          |    0.178s | 30.832MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-28.induction3.cvc.smt2          |    0.178s | 30.42MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/GulwaniResetBranchOnly.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    0.180s | 34.624MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-24.induction2.cvc.smt2          |    0.180s | 29.732MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-22.induction2.cvc.smt2          |    0.182s | 30.432MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-26.induction.cvc.smt2       |    0.184s | 31.616MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-depth-150.smt2 |    0.187s | 52.444MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-9.base.cvc.smt2                 |    0.188s | 22.788MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-32.induction3.cvc.smt2          |    0.189s | 31.548MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_3clocks.worst_case_skew.induct.smt2 |    0.192s | 20.808MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-36.induction2.cvc.smt2          |    0.192s | 33.272MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Damaskus.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    0.197s | 32.008MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p-DepotsNum_s8.msat.smt2           |    0.202s | 26.364MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-31.induction3.cvc.smt2          |    0.203s | 31.7MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-30.induction3.cvc.smt2          |    0.209s | 31.536MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/CooperatingT2_consts1.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    0.212s | 30.924MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-35.induction3.cvc.smt2          |    0.212s | 33.076MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_5nodes.bug.induct.smt2 |    0.215s | 24.744MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-29.induction3.cvc.smt2          |    0.215s | 32.464MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-27.induction2.cvc.smt2          |    0.215s | 30.368MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-28.induction2.cvc.smt2          |    0.217s | 31.42MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-24.induction.cvc.smt2       |    0.221s | 30.808MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-35.induction2.cvc.smt2          |    0.222s | 34.716MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/pp08a-11000.smt2               |    0.225s | 24.8MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-29.induction2.cvc.smt2          |    0.229s | 33.544MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p3-driverlogNumeric_s8.smt2        |    0.233s | 25.036MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_11nodes.bug.induct.smt2 |    0.234s | 34.884MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_7nodes.bug.induct.smt2 |    0.237s | 27.44MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-26.induction3.cvc.smt2          |    0.238s | 30.776MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_4nodes.bug.induct.smt2 |    0.240s | 23.748MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-36.induction3.cvc.smt2          |    0.243s | 34.524MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-35.induction.cvc.smt2           |    0.251s | 31.776MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p-0-bucket_s13.smt2                |    0.254s | 30.24MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-33.induction.cvc.smt2       |    0.255s | 36.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/SanDiego.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    0.260s | 29.592MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-30.induction2.cvc.smt2          |    0.262s | 33.324MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-11.base.cvc.smt2            |    0.267s | 24.316MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-35.induction.cvc.smt2       |    0.268s | 36.232MiB| sat | 0 |  |
|non-incremental/QF_LRA/latendresse/ecoliFBAyicesTest-750.smt2 |    0.269s | 51.308MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p-2-bucket_s11.smt2                |    0.270s | 32.868MiB| sat | 0 |  |
|non-incremental/QF_LRA/latendresse/ecoliFBAyicesTest-875.smt2 |    0.270s | 51.384MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-37.induction3.cvc.smt2          |    0.270s | 36.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/pp08a-10000.smt2               |    0.271s | 24.852MiB| sat | 0 |  |
|non-incremental/QF_LRA/latendresse/ecoliFBAyicesTest-500.smt2 |    0.273s | 51.408MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/wrong_loop.t2.c_Iteration2_Loop_4-pieceTemplate.smt2 |    0.274s | 35.44MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-34.induction3.cvc.smt2          |    0.274s | 34.724MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-40.smt2 |    0.275s | 54.524MiB| sat | 0 |  |
|non-incremental/QF_LRA/latendresse/ecoliFBAyicesTest-1875-2.smt2 |    0.276s | 51.376MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_2clocks.main_invar.induct.smt2 |    0.276s | 21.984MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-28.induction.cvc.smt2       |    0.277s | 33.456MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-32.induction2.cvc.smt2          |    0.277s | 35.06MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p5-driverlogNumeric_s8.smt2        |    0.278s | 27.892MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_9nodes.synchro.induct.smt2 |    0.278s | 27.048MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_10nodes.missing.induct.smt2 |    0.279s | 32.868MiB| sat | 0 |  |
|non-incremental/QF_LRA/latendresse/ecoliFBAyicesTest-3875-4.smt2 |    0.280s | 51.276MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/eric2.t2.c_Iteration3_Loop_7-phaseTemplate.smt2 |    0.284s | 47.692MiB| sat | 0 |  |
|non-incremental/QF_LRA/latendresse/ecoliFBAyicesTest-63875-64.smt2 |    0.284s | 51.392MiB| sat | 0 |  |
|non-incremental/QF_LRA/latendresse/ecoliFBAyicesTest-15875-16.smt2 |    0.284s | 51.412MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-33.induction3.cvc.smt2          |    0.285s | 34.972MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-30.induction.cvc.smt2       |    0.286s | 35.004MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/wrong_loop.t2.c_Iteration3_Loop_7-phaseTemplate.smt2 |    0.290s | 43.396MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-10.base.cvc.smt2                |    0.293s | 23.184MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.c.i.ludcmp.pl.t2.fixed.t2.c_Iteration8_Loop_6-phaseTemplate.smt2 |    0.303s | 41.088MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.t2.c_Iteration7_Loop_6-phaseTemplate.smt2 |    0.310s | 41.3MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_3nodes.abstract.induct.smt2 |    0.315s | 22.792MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-34.induction2.cvc.smt2          |    0.318s | 34.664MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-20-with-lemmas.induction.cvc.smt2 |    0.319s | 31.256MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-37.induction2.cvc.smt2          |    0.320s | 38.432MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p7-zenonumeric_s6.smt2             |    0.325s | 30.584MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/vpm2-0.smt2                    |    0.332s | 27.676MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-33.induction2.cvc.smt2          |    0.332s | 35.264MiB| sat | 0 |  |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_hhk2008.c.i_3_3_2.bpl_8.smt2 |    0.333s | 24.86MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/matrixsqrt.t2.c_Iteration12_Loop_7-phaseTemplate.smt2 |    0.337s | 48.692MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-39.induction3.cvc.smt2          |    0.339s | 36.3MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-34.induction.cvc.smt2       |    0.341s | 35.992MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-40.induction3.cvc.smt2          |    0.344s | 37.304MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-38.induction.cvc.smt2           |    0.344s | 32.388MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_10nodes.synchro.induct.smt2 |    0.345s | 28.456MiB| unsat | 0 |  |
|non-incremental/QF_LRA/miplib/pp08a-12000.smt2               |    0.353s | 24.872MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_14nodes.missing.induct.smt2 |    0.356s | 42.688MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Damaskus.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    0.368s | 42.792MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/selectSort.t2.c_Iteration3_Loop_7-phaseTemplate.smt2 |    0.369s | 53.544MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/smagillc-fail.t2.c_Iteration1_Loop_7-phaseTemplate.smt2 |    0.375s | 53.8MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_11nodes.missing.induct.smt2 |    0.375s | 36.728MiB| sat | 0 |  |
|non-incremental/QF_LRA/latendresse/ecoliFBAyicesTest-31875-32.smt2 |    0.381s | 51.352MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_12nodes.missing.induct.smt2 |    0.383s | 37.24MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/GulwaniResetBranchOnly.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    0.388s | 44.84MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-12.base.cvc.smt2            |    0.391s | 25.172MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-38.induction3.cvc.smt2          |    0.391s | 37.264MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-36.induction.cvc.smt2       |    0.392s | 38.188MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-31.induction2.cvc.smt2          |    0.393s | 34.14MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/bsort100.t2.c_Iteration13_Loop_4-pieceTemplate.smt2 |    0.396s | 39.516MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/pp08a-1000.smt2                |    0.396s | 24.548MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/selectSort.t2.c_Iteration3_Loop_4-pieceTemplate.smt2 |    0.409s | 45.632MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/opt1217--1.smt2                |    0.410s | 30.008MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-40.induction2.cvc.smt2          |    0.411s | 37.336MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-39.induction.cvc.smt2       |    0.413s | 38.788MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-38.induction2.cvc.smt2          |    0.414s | 39.132MiB| sat | 0 |  |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_hhk2008.c.i_3_3_2.bpl_7.smt2 |    0.415s | 25.148MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Gcd_havoc.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    0.417s | 46.04MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/opt1217--6.smt2                |    0.430s | 30.008MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-50.smt2 |    0.438s | 85.948MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex6_true-termination.c_Iteration2_Lasso_6-phaseTemplate.smt2 |    0.440s | 37.436MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-27.induction.cvc.smt2       |    0.440s | 33.68MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-37.induction.cvc.smt2       |    0.446s | 39.48MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/GulwaniResetBranchOnly.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    0.448s | 43.116MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/SyntaxSupportDisjunction1.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    0.452s | 46.296MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/vpm2-5.smt2                    |    0.452s | 28.14MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/mc91test.t2.c_Iteration6_Loop_4-pieceTemplate.smt2 |    0.453s | 39.824MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-12.base.cvc.smt2                |    0.457s | 23.852MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/toeplz.t2.c_Iteration9_Loop_7-phaseTemplate.smt2 |    0.461s | 52.232MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-39.induction2.cvc.smt2          |    0.471s | 39.304MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/toeplz.c.i.toeplz.pl.t2.fixed.t2.c_Iteration9_Loop_7-phaseTemplate.smt2 |    0.477s | 52.38MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/joey_false-termination.c_Iteration1_Loop_7-phaseTemplate.smt2 |    0.481s | 77.804MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-11.base.cvc.smt2                |    0.485s | 23.436MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-32.induction.cvc.smt2       |    0.491s | 36.392MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_11nodes.synchro.induct.smt2 |    0.518s | 30.06MiB| unsat | 0 |  |
|non-incremental/QF_LRA/TM/p2-driverlogNumeric_s10.smt2       |    0.529s | 26.948MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.c.i.ludcmp.pl.t2.fixed.t2.c_Iteration8_Loop_7-phaseTemplate.smt2 |    0.532s | 61.308MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-38.induction.cvc.smt2       |    0.542s | 39.296MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/elmhes.t2.c_Iteration2_Loop_7-phaseTemplate.smt2 |    0.543s | 57.864MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.t2.c_Iteration7_Loop_7-phaseTemplate.smt2 |    0.546s | 61.192MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-60.smt2 |    0.555s | 99.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex6_true-termination.c_Iteration2_Lasso_7-phaseTemplate.smt2 |    0.565s | 49.424MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p5-zenonumeric_s7.smt2             |    0.574s | 30.96MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p-1-bucket_s9.smt2                 |    0.576s | 48.188MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p6-zenonumeric_s7.smt2             |    0.580s | 31.816MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/matrixsqrt.t2.c_Iteration12_Loop_4-pieceTemplate.smt2 |    0.583s | 44.376MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_12nodes.synchro.induct.smt2 |    0.588s | 31.6MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005ICALP-Fig1_true-termination.c_Iteration1_Lasso_5-phaseTemplate.smt2 |    0.589s | 58.896MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/consts1.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    0.597s | 38.896MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/CooperatingT2_consts1.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    0.608s | 41.636MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/elmhes.c.i.elmhes.pl.t2.fixed.t2.c_Iteration4_Loop_7-phaseTemplate.smt2 |    0.612s | 66.796MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/NoriSharma-2013FSE-Fig7_true-termination.c_Iteration1_Loop_7-phaseTemplate.smt2 |    0.627s | 61.952MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Cairo2.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    0.635s | 42.336MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-13.base.cvc.smt2            |    0.640s | 26.152MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.c.i.ludcmp.pl.t2.fixed.t2.c_Iteration9_Loop_5-phaseTemplate.smt2 |    0.652s | 53.324MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-40.induction.cvc.smt2       |    0.654s | 41.332MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-31.induction.cvc.smt2       |    0.659s | 36.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sort.t2.c_Iteration5_Loop_7-phaseTemplate.smt2 |    0.670s | 62.044MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex6_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    0.689s | 43.5MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-36.induction.cvc.smt2           |    0.694s | 34.492MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_4clocks.worst_case_skew.induct.smt2 |    0.700s | 21.508MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex6_true-termination.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    0.706s | 51.34MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/broydn.c.i.broydn.pl.t2.fixed.t2.c_Iteration8_Loop_7-phaseTemplate.smt2 |    0.708s | 57.732MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-14.base.cvc.smt2            |    0.713s | 26.484MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_80_340_1159656267_17.lp.smt2 |    0.718s | 47.936MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/opt1217--11.smt2               |    0.718s | 30.2MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration3_Lasso_5-phaseTemplate.smt2 |    0.735s | 70.092MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/fir.t2.c_Iteration4_Loop_6-phaseTemplate.smt2 |    0.753s | 88.544MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/bubbleSort.t2.c_Iteration3_Loop_4-pieceTemplate.smt2 |    0.760s | 46.98MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/elmhes.t2.c_Iteration4_Loop_7-phaseTemplate.smt2 |    0.784s | 67.076MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/min_rf_true-termination.c_Iteration1_Loop_6-phaseTemplate.smt2 |    0.807s | 83.124MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/tsp_rand_70_300_1155482584_4.lp.smt2 |    0.813s | 45.884MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/NoriSharma-2013FSE-Fig7.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    0.829s | 61.82MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/queens.t2.c_Iteration19_Loop_7-phaseTemplate.smt2 |    0.833s | 82.944MiB| sat | 0 |  |
|non-incremental/QF_LRA/DTP-Scheduling/constraints-tempo-width-70.smt2 |    0.845s | 153.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/BradleyMannaSipma-2005ICALP-Fig1-deterministic.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    0.866s | 63.888MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration5_Loop_3-pieceTemplate.smt2 |    0.869s | 71.344MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.t2.c_Iteration8_Loop_6-phaseTemplate.smt2 |    0.869s | 84.656MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p7-driverlogNumeric_s7.smt2        |    0.872s | 29.684MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/elmhes.c.i.elmhes.pl.t2.fixed.t2.c_Iteration4_Loop_4-pieceTemplate.smt2 |    0.885s | 53.188MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-13.base.cvc.smt2                |    0.887s | 24.34MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_80_340_1159656267_11.lp.smt2 |    0.892s | 48.064MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_5-nestedTemplate.smt2 |    0.900s | 171.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_4nodes.abstract.induct.smt2 |    0.915s | 24.56MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/OpposedDisjuncts.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    0.946s | 105.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled250.bpl_Iteration1_Lasso_4-nestedTemplate.smt2 |    0.966s | 196.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex1_true-termination.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    0.972s | 54.052MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/SyntaxSupportBooleans5.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    0.982s | 56.552MiB| sat | 0 |  |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_two_index_06.i_3_2_2.bpl_7.smt2 |    0.984s | 22.432MiB| unsat | 0 |  |
|non-incremental/QF_LRA/miplib/vpm2-30.smt2                   |    0.991s | 28.836MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/magic.t2.c_Iteration23_Loop_7-phaseTemplate.smt2 |    1.009s | 85.928MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_70_300_1155482584_4.lp.smt2 |    1.010s | 46.068MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Gcd_havoc.bpl_Iteration1_Lasso_3-pieceTemplate.smt2 |    1.016s | 50.408MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_6-nestedTemplate.smt2 |    1.047s | 255.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled100.bpl_Iteration1_Lasso_5-phaseTemplate.smt2 |    1.062s | 166.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration5_Lasso_5-phaseTemplate.smt2 |    1.067s | 82.784MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-14.base.cvc.smt2                |    1.068s | 24.768MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005ICALP-Fig1_true-termination.c_Iteration1_Lasso_6-phaseTemplate.smt2 |    1.069s | 97.048MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/toeplz.t2.c_Iteration2_Loop_3-pieceTemplate.smt2 |    1.083s | 86.7MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration5_Lasso_2-pieceTemplate.smt2 |    1.094s | 71.336MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration3_Lasso_6-phaseTemplate.smt2 |    1.096s | 91.096MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_80_340_1159656267_18.lp.smt2 |    1.109s | 48.748MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-15.base.cvc.smt2            |    1.121s | 27.188MiB| unsat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_15nodes.missing.induct.smt2 |    1.125s | 48.796MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/vpm2-20.smt2                   |    1.129s | 28.948MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/tsp_rand_70_300_1155482584_7.lp.smt2 |    1.134s | 46.452MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-55.t2.c_Iteration2_Loop_7-phaseTemplate.smt2 |    1.148s | 99.788MiB| sat | 0 |  |
|non-incremental/QF_LRA/TM/p7-driverlogNumeric_s8.smt2        |    1.175s | 30.236MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled250.bpl_Iteration1_Lasso_5-nestedTemplate.smt2 |    1.190s | 282.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_3-lexTemplate.smt2 |    1.190s | 273.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_3clocks.main_invar.induct.smt2 |    1.202s | 23.332MiB| unsat | 0 |  |
|non-incremental/QF_LRA/miplib/pp08a-2000.smt2                |    1.224s | 24.66MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_80_340_1159656267_15.lp.smt2 |    1.233s | 48.556MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_70_300_1155482584_3.lp.smt2 |    1.256s | 46.488MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/16.smt2           |    1.278s | 21.712MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_7-nestedTemplate.smt2 |    1.288s | 236.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/polyrank6.t2.c_Iteration1_Loop_7-phaseTemplate.smt2 |    1.297s | 62.852MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_14nodes.synchro.induct.smt2 |    1.302s | 35.896MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/SyntaxSupportDivision1.bpl_Iteration1_Lasso_5-phaseTemplate.smt2 |    1.308s | 129.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/1.smt2            |    1.320s | 21.896MiB| unsat | 0 |  |
|non-incremental/QF_LRA/miplib/fixnet-1000.smt2               |    1.324s | 47.084MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/efegp.t2.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    1.330s | 37.176MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/polyrank4.t2.c_Iteration10_Loop_7-phaseTemplate.smt2 |    1.331s | 47.112MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_80_340_1159656267_16.lp.smt2 |    1.335s | 49.048MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-55.t2.c_Iteration3_Loop_7-phaseTemplate.smt2 |    1.341s | 104.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled250.bpl_Iteration1_Lasso_6-nestedTemplate.smt2 |    1.348s | 268.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/tsp_rand_70_300_1155482584_14.lp.smt2 |    1.353s | 46.22MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/tsp_rand_70_300_1155482584_0.lp.smt2 |    1.379s | 46.244MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_70_300_1155482584_11.lp.smt2 |    1.379s | 46.284MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/13.smt2           |    1.413s | 22.024MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/SyntaxSupportDivision1.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    1.420s | 141.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_15nodes.synchro.induct.smt2 |    1.424s | 37.344MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled250.bpl_Iteration1_Lasso_3-phaseTemplate.smt2 |    1.436s | 330.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_70_300_1155482584_12.lp.smt2 |    1.440s | 46.636MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/eric.t2.c_Iteration1_Loop_7-phaseTemplate.smt2 |    1.448s | 95.304MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/8.smt2            |    1.463s | 22.016MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_4-phaseTemplate.smt2 |    1.497s | 282.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/byron-2.t2.c_Iteration2_Loop_4-pieceTemplate.smt2 |    1.499s | 83.72MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/9.smt2            |    1.499s | 22.012MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005ICALP-Fig1_true-termination.c_Iteration1_Lasso_2-pieceTemplate.smt2 |    1.522s | 56.5MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-16.base.cvc.smt2            |    1.535s | 27.696MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/4.smt2            |    1.537s | 22.168MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/5.smt2            |    1.548s | 21.736MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled250.bpl_Iteration1_Lasso_7-nestedTemplate.smt2 |    1.553s | 285.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-43.t2.c_Iteration4_Loop_7-phaseTemplate.smt2 |    1.555s | 92.22MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.c.i.ludcmp.pl.t2.fixed.t2.c_Iteration10_Loop_6-phaseTemplate.smt2 |    1.556s | 99.5MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration1_Lasso_5-phaseTemplate.smt2 |    1.600s | 84.124MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-43.t2.c_Iteration2_Loop_4-pieceTemplate.smt2 |    1.603s | 77.64MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/tsp_rand_70_300_1155482584_12.lp.smt2 |    1.607s | 46.54MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/janne_complex.t2.c_Iteration3_Lasso_2-pieceTemplate.smt2 |    1.620s | 49.632MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_70_300_1155482584_7.lp.smt2 |    1.625s | 46.5MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/elmhes.c.i.elmhes.pl.t2.fixed.t2.c_Iteration5_Loop_6-phaseTemplate.smt2 |    1.626s | 93.96MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/tsp_rand_70_300_1155482584_9.lp.smt2 |    1.628s | 46.956MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/eric.t2.c_Iteration1_Loop_4-pieceTemplate.smt2 |    1.629s | 79.016MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-43.t2.c_Iteration2_Loop_7-phaseTemplate.smt2 |    1.637s | 93.436MiB| sat | 0 |  |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_two_index_05.i_3_2_2.bpl_7.smt2 |    1.660s | 22.284MiB| unsat | 0 |  |
|non-incremental/QF_LRA/TM/p6-zenonumeric_s9.smt2             |    1.662s | 36.48MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_70_300_1155482584_9.lp.smt2 |    1.669s | 46.596MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled75.bpl_Iteration1_Loop_4-phaseTemplate.smt2 |    1.674s | 161.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Gothenburg.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    1.675s | 61.812MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/tsp_rand_70_300_1155482584_8.lp.smt2 |    1.722s | 46.868MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Canberra.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    1.760s | 90.416MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-43.t2.c_Iteration4_Loop_4-pieceTemplate.smt2 |    1.767s | 84.12MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/10.smt2           |    1.770s | 22.044MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.t2.c_Iteration9_Loop_6-phaseTemplate.smt2 |    1.774s | 98.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/toeplz.c.i.toeplz.pl.t2.fixed.t2.c_Iteration2_Loop_7-phaseTemplate.smt2 |    1.804s | 150.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_sorting_bubblesort_ground.i_4_3_3.bpl_7.smt2 |    1.816s | 26.648MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-43.t2.c_Iteration5_Loop_4-pieceTemplate.smt2 |    1.859s | 88.38MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Gcd_havoc.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    1.870s | 85.024MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/GcdNew.bpl_Iteration1_Lasso_5-phaseTemplate.smt2 |    1.872s | 83.984MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-15.base.cvc.smt2                |    1.880s | 25.58MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-17.base.cvc.smt2                |    1.917s | 27.084MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/joey_false-termination.c_Iteration2_Loop_7-phaseTemplate.smt2 |    1.930s | 81.732MiB| unsat | 0 |  |
|non-incremental/QF_LRA/sc/sc-16.base.cvc.smt2                |    1.933s | 26.112MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-17.base.cvc.smt2            |    1.956s | 28.376MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-55.t2.c_Iteration3_Loop_4-pieceTemplate.smt2 |    1.958s | 82.568MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_70_300_1155482584_5.lp.smt2 |    1.976s | 46.468MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_5nodes.abstract.induct.smt2 |    1.988s | 26.696MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Canberra.bpl_Iteration1_Loop_6-phaseTemplate.smt2 |    2.049s | 93.048MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/toeplz.c.i.toeplz.pl.t2.fixed.t2.c_Iteration2_Loop_3-pieceTemplate.smt2 |    2.115s | 91.808MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_70_300_1155482584_0.lp.smt2 |    2.118s | 47.336MiB| sat | 0 |  |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_gj2007.c.i_4_3_3.bpl_7.smt2 |    2.126s | 26.276MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/HarrisLalNoriRajamani-2010SAS-Fig1_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    2.165s | 32.092MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration5_Lasso_4-lexTemplate.smt2 |    2.166s | 81.088MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration7_Loop_5-phaseTemplate.smt2 |    2.178s | 127.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/GulwaniJainKoskinen-2009PLDI-Fig1_true-termination.c_Iteration1_Lasso_5-nestedTemplate.smt2 |    2.188s | 148.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/collatz.t2.c_Iteration3_Lasso_7-phaseTemplate.smt2 |    2.194s | 61.92MiB| unsat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_4clocks.main_invar.induct.smt2 |    2.223s | 25.34MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/bound-scaled200.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    2.251s | 218.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-18.base.cvc.smt2            |    2.251s | 28.908MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_80_340_1159656267_0.lp.smt2 |    2.314s | 49.912MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled100.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    2.376s | 294.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_two_index_04.i_3_2_2.bpl_7.smt2 |    2.390s | 22.612MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_count_by_k.i_3_3_2.bpl_7.smt2 |    2.401s | 22.616MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sumit.t2.c_Iteration1_Lasso_6-phaseTemplate.smt2 |    2.464s | 83.824MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/pp08a-3000.smt2                |    2.467s | 25.02MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_5-phaseTemplate.smt2 |    2.486s | 333.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex2_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    2.497s | 59.584MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/blending/6.smt2            |    2.521s | 22.044MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005CAV-Fig1_true-termination.c_Iteration1_Lasso_5-phaseTemplate.smt2 |    2.533s | 92.176MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/byron-2.t2.c_Iteration2_Loop_7-phaseTemplate.smt2 |    2.534s | 99.324MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/collatz.t2.c_Iteration1_Loop_4-pieceTemplate.smt2 |    2.601s | 40.04MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/NoriSharma-2013FSE-Fig8_true-termination.c_Iteration1_Loop_5-phaseTemplate.smt2 |    2.622s | 77.92MiB| unsat | 0 |  |
|non-incremental/QF_LRA/miplib/pp08a-9000.smt2                |    2.651s | 25.108MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex5_true-termination.c_Iteration2_Loop_6-phaseTemplate.smt2 |    2.681s | 72.248MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_70_300_1155482584_8.lp.smt2 |    2.695s | 46.88MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sumit.t2.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    2.703s | 86.928MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_70_300_1155482584_14.lp.smt2 |    2.731s | 47.452MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/tsp_rand_70_300_1155482584_5.lp.smt2 |    2.755s | 47.12MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sumit.t2.c_Iteration2_Loop_5-phaseTemplate.smt2 |    2.786s | 100.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-19.base.cvc.smt2            |    2.793s | 29.688MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0003-labyrinth-11-0.smt2 |    2.823s | 250.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/routingMax/SCC_strong/p50.56.smt2 |    2.855s | 27.468MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Canberra.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    2.869s | 127.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/dom_rand_70_300_1155482584_3.lp.smt2 |    2.916s | 47.672MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled250.bpl_Iteration1_Lasso_4-phaseTemplate.smt2 |    2.942s | 555.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_80_340_1159656267_10.lp.smt2 |    2.962s | 49.6MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_5clocks.worst_case_skew.induct.smt2 |    2.966s | 22.204MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_80_340_1159656267_6.lp.smt2 |    2.998s | 50.16MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration6_Lasso_5-phaseTemplate.smt2 |    3.036s | 99.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-19.base.cvc.smt2                |    3.054s | 28.328MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/magic.t2.c_Iteration12_Loop_7-phaseTemplate.smt2 |    3.055s | 176.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.c.i.ludcmp.pl.t2.fixed.t2.c_Iteration10_Loop_7-phaseTemplate.smt2 |    3.089s | 164.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/collatz.t2.c_Iteration3_Loop_7-phaseTemplate.smt2 |    3.188s | 58.428MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/bound-scaled600.bpl_Iteration1_Loop_5-phaseTemplate.smt2 |    3.216s | 287.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/disj_nightmare.t2.c_Iteration2_Loop_7-phaseTemplate.smt2 |    3.243s | 302.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration1_Loop_4-phaseTemplate.smt2 |    3.253s | 175.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/miplib/pk1-50.smt2                    |    3.297s | 28.408MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-18.base.cvc.smt2                |    3.330s | 28.216MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/OpposedDisjuncts.bpl_Iteration1_Lasso_5-phaseTemplate.smt2 |    3.343s | 80.964MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/bound-scaled200.bpl_Iteration1_Loop_6-phaseTemplate.smt2 |    3.348s | 204.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Gcd.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    3.350s | 87.588MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex5_true-termination.c_Iteration2_Lasso_4-phaseTemplate.smt2 |    3.357s | 65.348MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/CookSeeZuleger-2013TACAS-Fig3_true-termination.c_Iteration1_Loop_7-phaseTemplate.smt2 |    3.364s | 205.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Canberra.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    3.392s | 128.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/magic.t2.c_Iteration12_Loop_4-pieceTemplate.smt2 |    3.406s | 155.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-43.t2.c_Iteration5_Loop_7-phaseTemplate.smt2 |    3.437s | 106.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/Masse_true-termination.c_Iteration1_Loop_3-pieceTemplate.smt2 |    3.459s | 59.88MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_gr2006.c.i_4_4_3.bpl_7.smt2 |    3.465s | 25.576MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/eric.t2.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    3.504s | 130.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/elmhes.t2.c_Iteration5_Loop_4-pieceTemplate.smt2 |    3.521s | 117.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sumit.t2.c_Iteration2_Loop_6-phaseTemplate.smt2 |    3.630s | 154.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration3_Loop_4-pieceTemplate.smt2 |    3.657s | 109.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-20.base.cvc.smt2            |    3.673s | 30.908MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_overflow1.i_3_8_2.bpl_7.smt2 |    3.681s | 22.008MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-55.t2.c_Iteration2_Loop_4-pieceTemplate.smt2 |    3.715s | 92.496MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/polyrank4.t2.c_Iteration8_Loop_4-pieceTemplate.smt2 |    3.782s | 33.056MiB| unsat | 0 |  |
|non-incremental/QF_LRA/TM/p-3-bucket_s10.smt2                |    3.846s | 53.548MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Lobnya-Boolean-Reordered.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    3.847s | 98.08MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_80_340_1159656267_13.lp.smt2 |    3.884s | 50.252MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/Masse_true-termination.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    3.893s | 62.472MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/bound-scaled200.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    3.917s | 397.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/GulwaniJainKoskinen-2009PLDI-Fig1_true-termination.c_Iteration1_Lasso_6-nestedTemplate.smt2 |    3.932s | 201.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/rand_80_340_1159656267_4.lp.smt2 |    3.935s | 50.472MiB| sat | 0 |  |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_5clocks.main_invar.induct.smt2 |    3.944s | 27.12MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.c.i.ludcmp.pl.t2.fixed.t2.c_Iteration10_Loop_4-pieceTemplate.smt2 |    3.952s | 118.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/sc/sc-21.base.cvc.smt2                |    3.952s | 29.528MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/eric.t2.c_Iteration1_Lasso_2-pieceTemplate.smt2 |    3.977s | 54.564MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Collatz.bpl_Iteration1_Loop_5-phaseTemplate.smt2 |    3.990s | 402.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_4-lexTemplate.smt2 |    4.061s | 790.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled100.bpl_Iteration1_Lasso_3-pieceTemplate.smt2 |    4.177s | 759.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Braverman-2006CAV-Ex1-int.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    4.220s | 27.176MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/travellingSalesperson/tsp_rand_70_300_1155482584_11.lp.smt2 |    4.236s | 48.316MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.c.i.ludcmp.pl.t2.fixed.t2.c_Iteration9_Loop_4-pieceTemplate.smt2 |    4.288s | 109.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_10nodes.bug.induct.smt2 |    4.290s | 38.776MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/NoriSharma-2013FSE-Fig8_true-termination.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    4.345s | 136.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Braverman-2006CAV-Ex1-int.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    4.354s | 27.16MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/toeplz.c.i.toeplz.pl.t2.fixed.t2.c_Iteration2_Loop_4-pieceTemplate.smt2 |    4.367s | 158.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0028-labyrinth-12-0.smt2 |    4.367s | 284.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Lobnya-Boolean-Reordered.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    4.401s | 95.96MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/min_rf_true-termination.c_Iteration1_Loop_3-pieceTemplate.smt2 |    4.451s | 102.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_3-phaseTemplate.smt2 |    4.479s | 90.668MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/elmhes.c.i.elmhes.pl.t2.nor.t2.rlgfixed.t2.c_Iteration5_Loop_7-phaseTemplate.smt2 |    4.484s | 169.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/tta_startup/simple_startup_14nodes.bug.induct.smt2 |    4.495s | 53.692MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Gulwani.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    4.499s | 118.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/uart/uart-21.base.cvc.smt2            |    4.530s | 32.064MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/disj_nightmare.t2.c_Iteration2_Loop_3-pieceTemplate.smt2 |    4.539s | 175.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0011-labyrinth-12-0.smt2 |    4.541s | 284.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/toeplz.t2.c_Iteration2_Loop_4-pieceTemplate.smt2 |    4.563s | 154.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/dropbuf.t2.c_Iteration3_Loop_4-pieceTemplate.smt2 |    4.564s | 165.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled100.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    4.607s | 973.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/uart/uart-22.base.cvc.smt2            |    4.723s | 32.228MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ex11.t2.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    4.765s | 151.0MiB| unsat | 0 |  |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0018-labyrinth-11-0.smt2 |    4.838s | 252.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/NonTerminationDifficult.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    4.855s | 43.184MiB| unsat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration3_Loop_7-phaseTemplate.smt2 |    4.932s | 149.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/elmhes.c.i.elmhes.pl.t2.fixed.t2.c_Iteration5_Loop_4-pieceTemplate.smt2 |    4.946s | 118.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Gcd.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    4.998s | 102.0MiB| sat | 0 |  |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Madrid.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.005s | 26.64MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/heidy7-simple.t2.c_Iteration2_Lasso_4-pieceTemplate.smt2 |    5.005s | 27.452MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_array1.i_3_2_2.bpl_11.smt2 |    5.005s | 24.312MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_array_monotonic.i_3_2_2.bpl_11.smt2 |    5.005s | 24.832MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_two_index_04.i_3_2_2.bpl_11.smt2 |    5.005s | 26.076MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_gj2007.c.i_4_3_3.bpl_11.smt2 |    5.005s | 33.152MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_count_by_k.i_3_3_2.bpl_11.smt2 |    5.005s | 26.476MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-27.base.cvc.smt2            |    5.005s | 37.24MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_10clocks.worst_case_skew.induct.smt2 |    5.005s | 26.232MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_7clocks.worst_case_skew.induct.smt2 |    5.005s | 23.388MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_6clocks.worst_case_skew.induct.smt2 |    5.005s | 23.128MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_8clocks.worst_case_skew.induct.smt2 |    5.005s | 24.656MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/MenloPark.bpl_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.006s | 30.224MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Braverman-2006CAV-Ex1-int.bpl_Iteration1_Loop_5-phaseTemplate.smt2 |    5.006s | 25.092MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/2013POPL-BenAmGen-Ex3.20.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.006s | 29.412MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Braverman-2006CAV-Ex1-int.bpl_Iteration1_Lasso_5-phaseTemplate.smt2 |    5.006s | 25.28MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Braverman-2006CAV-Ex1-int.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.006s | 38.172MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/agafp.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.006s | 32.94MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_compareModified_ground.i_4_2_2.bpl_11.smt2 |    5.006s | 27.624MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_init1_ground.i_3_2_2.bpl_11.smt2 |    5.006s | 24.2MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_copy1_ground.i_3_2_2.bpl_11.smt2 |    5.006s | 23.984MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_maxInArray_ground.i_3_2_2.bpl_11.smt2 |    5.006s | 25.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_init9_ground.i_3_2_2.bpl_7.smt2 |    5.006s | 42.356MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_two_index_05.i_3_2_2.bpl_11.smt2 |    5.006s | 26.584MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_7nodes.abstract.induct.smt2 |    5.006s | 31.744MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_8nodes.bug.induct.smt2 |    5.006s | 33.772MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_6nodes.abstract.induct.smt2 |    5.006s | 29.668MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_8nodes.abstract.induct.smt2 |    5.006s | 33.724MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_9nodes.bug.induct.smt2 |    5.006s | 36.812MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-28.base.cvc.smt2            |    5.006s | 37.64MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-26.base.cvc.smt2            |    5.006s | 35.688MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-23.base.cvc.smt2            |    5.006s | 33.42MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-31.base.cvc.smt2            |    5.006s | 39.188MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-33.base.cvc.smt2            |    5.006s | 39.912MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-30.base.cvc.smt2            |    5.006s | 38.16MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-35.base.cvc.smt2            |    5.006s | 40.872MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-36.base.cvc.smt2            |    5.006s | 41.688MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_7clocks.main_invar.induct.smt2 |    5.006s | 31.672MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_8clocks.main_invar.induct.smt2 |    5.006s | 33.584MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_9clocks.worst_case_skew.induct.smt2 |    5.006s | 25.384MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_9clocks.main_invar.induct.smt2 |    5.006s | 36.212MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_6clocks.main_invar.induct.smt2 |    5.006s | 29.368MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/pp08a-5000.smt2                |    5.006s | 25.544MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-29.base.cvc.smt2                |    5.006s | 32.864MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-24.base.cvc.smt2                |    5.006s | 31.508MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-32.base.cvc.smt2                |    5.006s | 35.928MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-22.base.cvc.smt2                |    5.006s | 30.796MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-31.base.cvc.smt2                |    5.006s | 33.768MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-35.base.cvc.smt2                |    5.006s | 37.016MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-28.base.cvc.smt2                |    5.006s | 32.564MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Braverman-2006CAV-Ex1-int.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    5.007s | 30.228MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/MenloPark.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.007s | 41.18MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/2013POPL-BenAmGen-Ex3.20.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    5.007s | 29.42MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/2013POPL-BenAmGen-Ex4.2.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.007s | 29.412MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ex11.t2.c_Iteration1_Lasso_2-pieceTemplate.smt2 |    5.007s | 53.448MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/afagp-fail.t2.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.007s | 39.956MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_copy3_ground.i_3_2_2.bpl_7.smt2 |    5.007s | 28.056MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_allDiff2_ground.i_4_4_3.bpl_7.smt2 |    5.007s | 38.1MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_init6_ground.i_3_2_2.bpl_7.smt2 |    5.007s | 32.048MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_avg60.i_5_5_4.bpl_5.smt2 |    5.007s | 34.8MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_two_index_01.i_3_2_2.bpl_11.smt2 |    5.007s | 26.068MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_copy4_ground.i_3_2_2.bpl_7.smt2 |    5.007s | 29.572MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_const1.i_3_6_2.bpl_11.smt2 |    5.007s | 26.892MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tropical-matrix/constraint-223827.smt2 |    5.007s | 62.748MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_12nodes.abstract.induct.smt2 |    5.007s | 48.408MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_9nodes.abstract.induct.smt2 |    5.007s | 35.972MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_10nodes.abstract.induct.smt2 |    5.007s | 39.272MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_14nodes.abstract.induct.smt2 |    5.007s | 52.384MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/latendresse/shewanella-compact2.smt2  |    5.007s | 46.352MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-29.base.cvc.smt2            |    5.007s | 37.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-24.base.cvc.smt2            |    5.007s | 33.88MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-37.base.cvc.smt2            |    5.007s | 42.16MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-34.base.cvc.smt2            |    5.007s | 40.36MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-25.base.cvc.smt2            |    5.007s | 34.712MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-39.base.cvc.smt2            |    5.007s | 43.304MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-38.base.cvc.smt2            |    5.007s | 42.192MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-40.base.cvc.smt2            |    5.007s | 44.116MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/uart/uart-32.base.cvc.smt2            |    5.007s | 39.456MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/clock_synchro/clocksynchro_10clocks.main_invar.induct.smt2 |    5.007s | 39.704MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/opt1217--27.smt2               |    5.007s | 34.632MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/vpm2-13.75.smt2                |    5.007s | 29.036MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/pk1-11.smt2                    |    5.007s | 29.132MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/opt1217--37.smt2               |    5.007s | 33.828MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-39.base.cvc.smt2                |    5.007s | 40.972MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-38.base.cvc.smt2                |    5.007s | 40.348MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-27.base.cvc.smt2                |    5.007s | 32.54MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-25.base.cvc.smt2                |    5.007s | 31.832MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-34.base.cvc.smt2                |    5.007s | 37.972MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-26.base.cvc.smt2                |    5.007s | 32.14MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-30.base.cvc.smt2                |    5.007s | 33.516MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-20.base.cvc.smt2                |    5.007s | 29.488MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-40.base.cvc.smt2                |    5.007s | 42.216MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-37.base.cvc.smt2                |    5.007s | 38.876MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Braverman-2006CAV-Ex1-int.bpl_Iteration1_Loop_6-phaseTemplate.smt2 |    5.008s | 30.08MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/2013POPL-BenAmGen-Ex4.2.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    5.008s | 29.46MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex5_true-termination.c_Iteration2_Lasso_2-pieceTemplate.smt2 |    5.008s | 69.968MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/efegp.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.008s | 60.96MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/fun4.t2.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.008s | 54.248MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/heidy7.t2.c_Iteration2_Lasso_4-pieceTemplate.smt2 |    5.008s | 37.296MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_two_index_06.i_3_2_2.bpl_11.smt2 |    5.008s | 26.832MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_strcmp_ground.i_4_2_2.bpl_11.smt2 |    5.008s | 45.192MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_copy5_ground.i_3_2_2.bpl_7.smt2 |    5.008s | 30.588MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_copy7_ground.i_3_2_2.bpl_7.smt2 |    5.008s | 36.308MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_simple1.i_3_6_2.bpl_11.smt2 |    5.008s | 23.9MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_copyInitSum2_ground.i_3_2_2.bpl_7.smt2 |    5.008s | 27.652MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tropical-matrix/constraint-199552.smt2 |    5.008s | 57.22MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_11nodes.abstract.induct.smt2 |    5.008s | 42.752MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_15nodes.bug.induct.smt2 |    5.008s | 58.492MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_12nodes.bug.induct.smt2 |    5.008s | 47.272MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/pk1-20.smt2                    |    5.008s | 29.02MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/fixnet-3983.smt2               |    5.008s | 47.32MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/vpm2-10.smt2                   |    5.008s | 29.064MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/danoint-66.smt2                |    5.008s | 47.14MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-36.base.cvc.smt2                |    5.008s | 37.996MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-33.base.cvc.smt2                |    5.008s | 36.652MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Braverman-2006CAV-Ex1-int.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    5.009s | 38.244MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_fragtest_simple.i_4_5_4.bpl_7.smt2 |    5.009s | 49.308MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_array_ptr_single_elem_init.i_4_2_2.bpl_7.smt2 |    5.009s | 27.828MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_gr2006.c.i_4_4_3.bpl_11.smt2 |    5.009s | 32.96MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_sum60.i_5_6_5.bpl_5.smt2 |    5.009s | 34.064MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tta_startup/simple_startup_15nodes.abstract.induct.smt2 |    5.009s | 56.596MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/latendresse/shewanella-compact2b.smt2 |    5.009s | 46.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/fixnet-3000.smt2               |    5.009s | 47.196MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/pk1-0.smt2                     |    5.009s | 30.072MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/danoint-266.smt2               |    5.009s | 53.392MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/opt1217--57.smt2               |    5.009s | 32.996MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/pp08a-7350.smt2                |    5.009s | 25.828MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/danoint-166.smt2               |    5.009s | 53.336MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/sc/sc-23.base.cvc.smt2                |    5.009s | 31.152MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/BradleyMannaSipma-2005ICALP-Fig1-deterministic.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.010s | 63.26MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/Masse_true-termination.c_Iteration1_Loop_4-pieceTemplate.smt2 |    5.010s | 83.216MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex5_true-termination.c_Iteration2_Lasso_5-phaseTemplate.smt2 |    5.010s | 84.004MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_count_by_2.i_3_2_2.bpl_11.smt2 |    5.010s | 23.68MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_strcpy_original.i_3_3_2.bpl_11.smt2 |    5.010s | 26.168MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_running.i_4_2_2.bpl_7.smt2 |    5.010s | 26.808MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_init7_ground.i_3_2_2.bpl_7.smt2 |    5.010s | 35.812MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_functions1.i_3_5_2.bpl_11.smt2 |    5.010s | 25.032MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_overflow1.i_3_8_2.bpl_11.smt2 |    5.010s | 24.684MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_array_single_elem_init.i_4_2_2.bpl_7.smt2 |    5.010s | 29.808MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_count_up_down.i_3_11_2.bpl_13.smt2 |    5.010s | 41.232MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_half_2.i_3_6_2.bpl_7.smt2 |    5.010s | 24.316MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_copyInitSum3_ground.i_3_2_2.bpl_7.smt2 |    5.010s | 29.512MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_partial_init_ground.i_3_2_2.bpl_11.smt2 |    5.010s | 26.972MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_copyInit_ground.i_3_2_2.bpl_7.smt2 |    5.010s | 25.244MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_init5_ground.i_3_2_2.bpl_7.smt2 |    5.010s | 30.196MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tropical-matrix/constraint-330061.smt2 |    5.010s | 88.376MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/latendresse/ecoliMILPglycerolYices3-90000.smt2 |    5.010s | 71.32MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/latendresse/ecoliMILPglycerolYices3-80000.smt2 |    5.010s | 75.696MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/latendresse/ecoliMILPglycerolYices3-5000.smt2 |    5.010s | 73.044MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/latendresse/ecoliMILPglycerolYices3-50000.smt2 |    5.010s | 68.696MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/pp08a-4000.smt2                |    5.010s | 25.54MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/fixnet-7000.smt2               |    5.010s | 47.66MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/pp08a-7349.smt2                |    5.010s | 25.688MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/opt1217--17.smt2               |    5.010s | 33.872MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/opt1217--16.smt2               |    5.010s | 35.328MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/OpposedDisjuncts.bpl_Iteration1_Lasso_2-pieceTemplate.smt2 |    5.011s | 57.412MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex2_true-termination.c_Iteration1_Loop_7-phaseTemplate.smt2 |    5.011s | 73.872MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/fun4.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.011s | 75.892MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/afagp-fail.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.011s | 60.692MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_simple4.i_3_4_2.bpl_11.smt2 |    5.011s | 24.724MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_standard_password_ground.i_4_2_2.bpl_11.smt2 |    5.011s | 27.348MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_sorting_bubblesort_ground.i_4_3_3.bpl_11.smt2 |    5.011s | 36.748MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tropical-matrix/constraint-251380.smt2 |    5.011s | 62.028MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/latendresse/ecoliMILPglycerolYices3-300000.smt2 |    5.011s | 80.696MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/latendresse/ecoliMILPglycerolYices3-100000.smt2 |    5.011s | 74.192MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/danoint-65.smt2                |    5.011s | 44.692MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/BenAmram-2010LMCS-Ex2.3.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    5.012s | 83.76MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/BenAmram-2010LMCS-Ex2.3.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.012s | 91.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005CAV-Fig1_true-termination.c_Iteration1_Lasso_6-phaseTemplate.smt2 |    5.012s | 110.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005ICALP-Fig1_true-termination.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.012s | 108.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex5_true-termination.c_Iteration2_Loop_4-pieceTemplate.smt2 |    5.012s | 97.64MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/Masse_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.012s | 81.944MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/joey_false-termination.c_Iteration2_Loop_4-pieceTemplate.smt2 |    5.012s | 82.616MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/afagp-fail.t2.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.012s | 86.86MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/curious4.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.012s | 75.952MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration3_Lasso_3-pieceTemplate.smt2 |    5.012s | 94.668MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_jain_5.i_2_4_3.bpl_7.smt2 |    5.012s | 34.816MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tropical-matrix/constraint-413064.smt2 |    5.012s | 102.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/latendresse/ecoliMILPglycerolYices3-60000.smt2 |    5.012s | 77.24MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/latendresse/ecoliMILPglycerolYices3-70000.smt2 |    5.012s | 70.484MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/miplib/fixnet-5000.smt2               |    5.012s | 47.368MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/OpposedDisjuncts.bpl_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.013s | 98.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/Ben-Amram-2010LMCS-Ex2.3_true-termination.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.013s | 103.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex5_true-termination.c_Iteration2_Lasso_3-pieceTemplate.smt2 |    5.013s | 109.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/Ben-Amram-2010LMCS-Ex2.3_true-termination.c_Iteration1_Loop_3-pieceTemplate.smt2 |    5.013s | 102.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/NoriSharma-2013FSE-Fig8_true-termination.c_Iteration1_Loop_6-phaseTemplate.smt2 |    5.013s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-46.t2.c_Iteration2_Loop_4-pieceTemplate.smt2 |    5.013s | 87.812MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/eric.t2.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.013s | 89.404MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ex11.t2.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.013s | 96.136MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_nested9.i_5_6_6.bpl_7.smt2 |    5.013s | 52.312MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Gcd_havoc.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.014s | 95.748MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/OpposedDisjuncts.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    5.014s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/NoriSharma-2013FSE-Fig8_true-termination.c_Iteration1_Lasso_5-phaseTemplate.smt2 |    5.014s | 104.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_4-phaseTemplate.smt2 |    5.014s | 112.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/janne_complex.t2.c_Iteration3_Lasso_6-phaseTemplate.smt2 |    5.014s | 101.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-46.t2.c_Iteration2_Lasso_6-phaseTemplate.smt2 |    5.014s | 99.404MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration6_Loop_4-pieceTemplate.smt2 |    5.014s | 104.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tropical-matrix/constraint-436218.smt2 |    5.014s | 99.284MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/GcdNew.bpl_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.015s | 134.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/TelAviv-AmirMinimum.bpl_Iteration1_Loop_3-pieceTemplate.smt2 |    5.015s | 102.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex5_true-termination.c_Iteration2_Loop_7-phaseTemplate.smt2 |    5.015s | 100.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.015s | 106.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/janne_complex.t2.c_Iteration3_Lasso_3-pieceTemplate.smt2 |    5.015s | 90.864MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/eric.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.015s | 126.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/fir.t2.c_Iteration4_Loop_4-pieceTemplate.smt2 |    5.015s | 118.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ex11.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.015s | 137.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_relax.i_11_7_4.bpl_11.smt2 |    5.015s | 97.612MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/GcdNew.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    5.016s | 122.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005CAV-Fig1_true-termination.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.016s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/min_rf_true-termination.c_Iteration1_Loop_4-pieceTemplate.smt2 |    5.016s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_6-nestedTemplate.smt2 |    5.016s | 121.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-46.t2.c_Iteration2_Loop_7-phaseTemplate.smt2 |    5.016s | 140.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.t2.c_Iteration8_Loop_4-pieceTemplate.smt2 |    5.016s | 117.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sumit.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.016s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration1_Lasso_6-phaseTemplate.smt2 |    5.016s | 112.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_7-nestedTemplate.smt2 |    5.016s | 126.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2017-Heizmann-UltimateInvariantSynthesis/_sanfoundry_10_ground.i_6_3_3.bpl_13.smt2 |    5.016s | 104.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tropical-matrix/constraint-343414.smt2 |    5.016s | 97.092MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex5_true-termination.c_Iteration2_Lasso_7-phaseTemplate.smt2 |    5.017s | 172.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/NoriSharma-2013FSE-Fig8_true-termination.c_Iteration1_Lasso_6-phaseTemplate.smt2 |    5.017s | 152.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/NoriSharma-2013FSE-Fig8_true-termination.c_Iteration1_Loop_4-pieceTemplate.smt2 |    5.017s | 152.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex5_true-termination.c_Iteration2_Lasso_6-phaseTemplate.smt2 |    5.017s | 114.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/janne_complex.t2.c_Iteration3_Lasso_4-pieceTemplate.smt2 |    5.017s | 143.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_3-lexTemplate.smt2 |    5.017s | 101.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration6_Loop_7-phaseTemplate.smt2 |    5.017s | 135.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_4-lexTemplate.smt2 |    5.017s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration3_Lasso_4-pieceTemplate.smt2 |    5.017s | 155.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.t2.c_Iteration9_Loop_4-pieceTemplate.smt2 |    5.017s | 120.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration5_Lasso_6-phaseTemplate.smt2 |    5.017s | 153.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Canberra.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    5.018s | 144.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/GcdNew.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.018s | 172.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/OpposedDisjuncts.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.018s | 152.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sumit.t2.c_Iteration2_Loop_3-pieceTemplate.smt2 |    5.018s | 135.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration5_Loop_4-pieceTemplate.smt2 |    5.018s | 119.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration5_Lasso_3-pieceTemplate.smt2 |    5.018s | 136.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/disj_nightmare.t2.c_Iteration1_Loop_3-pieceTemplate.smt2 |    5.018s | 141.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_2-pieceTemplate.smt2 |    5.018s | 138.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-46.t2.c_Iteration2_Lasso_7-phaseTemplate.smt2 |    5.018s | 169.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/p-46.t2.c_Iteration2_Lasso_4-pieceTemplate.smt2 |    5.018s | 129.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/SyntaxSupportDivision1.bpl_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.019s | 154.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Canberra.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.019s | 145.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/GcdNew.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.019s | 176.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005CAV-Fig1_true-termination.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.019s | 186.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/CookSeeZuleger-2013TACAS-Fig3_true-termination.c_Iteration1_Loop_3-pieceTemplate.smt2 |    5.019s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_5-phaseTemplate.smt2 |    5.019s | 154.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.t2.c_Iteration8_Loop_7-phaseTemplate.smt2 |    5.019s | 153.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration6_Lasso_6-phaseTemplate.smt2 |    5.019s | 153.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration6_Lasso_3-pieceTemplate.smt2 |    5.019s | 128.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/Ben-Amram-2010LMCS-Ex2.3_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.020s | 169.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005ICALP-Fig1_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.020s | 171.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/LeeJonesBen-Amram-2001POPL-Ex5_true-termination.c_Iteration2_Lasso_4-pieceTemplate.smt2 |    5.020s | 159.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sumit.t2.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.020s | 132.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration5_Lasso_4-pieceTemplate.smt2 |    5.020s | 195.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Gulwani.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.021s | 183.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005ICALP-Fig1_true-termination.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.021s | 182.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/NoriSharma-2013FSE-Fig8_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.021s | 194.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.c.i.ludcmp.pl.t2.fixed.t2.c_Iteration9_Loop_7-phaseTemplate.smt2 |    5.021s | 180.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.021s | 149.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ndes.t2.c_Iteration2_Loop_4-pieceTemplate.smt2 |    5.021s | 182.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration7_Loop_3-pieceTemplate.smt2 |    5.021s | 170.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/fir.t2.c_Iteration4_Loop_7-phaseTemplate.smt2 |    5.021s | 162.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/toeplz.t2.c_Iteration2_Loop_7-phaseTemplate.smt2 |    5.021s | 170.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration5_Loop_7-phaseTemplate.smt2 |    5.021s | 165.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ndes.t2.c_Iteration3_Loop_4-pieceTemplate.smt2 |    5.021s | 174.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/dropbuf.t2.c_Iteration3_Loop_7-phaseTemplate.smt2 |    5.021s | 186.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/TelAviv-AmirMinimum.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    5.022s | 155.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/Ben-Amram-2010LMCS-Ex2.3_true-termination.c_Iteration1_Loop_4-pieceTemplate.smt2 |    5.022s | 165.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ndes.t2.c_Iteration3_Loop_7-phaseTemplate.smt2 |    5.022s | 176.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ndes.t2.c_Iteration2_Loop_7-phaseTemplate.smt2 |    5.022s | 196.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sumit.t2.c_Iteration2_Loop_4-pieceTemplate.smt2 |    5.022s | 183.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/elmhes.t2.c_Iteration5_Loop_7-phaseTemplate.smt2 |    5.022s | 181.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/janne_complex.t2.c_Iteration3_Lasso_7-phaseTemplate.smt2 |    5.022s | 162.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tropical-matrix/constraint-269735.smt2 |    5.022s | 74.648MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/OpposedDisjuncts.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.023s | 174.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/BradleyMannaSipma-2005CAV-Fig1_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.023s | 186.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/CookSeeZuleger-2013TACAS-Fig7a_true-termination.c_Iteration1_Loop_3-pieceTemplate.smt2 |    5.023s | 216.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration3_Lasso_7-phaseTemplate.smt2 |    5.023s | 189.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration9_Loop_4-phaseTemplate.smt2 |    5.023s | 173.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sumit.t2.c_Iteration2_Loop_7-phaseTemplate.smt2 |    5.023s | 209.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.023s | 178.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/ludcmp.t2.c_Iteration9_Loop_7-phaseTemplate.smt2 |    5.023s | 186.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/SyntaxSupportDivision1.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.024s | 210.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/CookSeeZuleger-2013TACAS-Fig3_true-termination.c_Iteration1_Loop_4-pieceTemplate.smt2 |    5.024s | 242.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration6_Lasso_4-pieceTemplate.smt2 |    5.024s | 193.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration9_Loop_2-pieceTemplate.smt2 |    5.024s | 227.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration1_Loop_2-pieceTemplate.smt2 |    5.024s | 189.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/NoriSharma-2013FSE-Fig8_true-termination.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.025s | 228.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/GulwaniJainKoskinen-2009PLDI-Fig1_true-termination.c_Iteration1_Lasso_2-pieceTemplate.smt2 |    5.025s | 234.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration1_Loop_4-lexTemplate.smt2 |    5.025s | 231.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration1_Loop_2-pieceTemplate.smt2 |    5.025s | 198.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration7_Loop_6-phaseTemplate.smt2 |    5.025s | 207.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/GulwaniJainKoskinen-2009PLDI-Fig1_true-termination.c_Iteration1_Lasso_7-nestedTemplate.smt2 |    5.026s | 222.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.026s | 231.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_6-phaseTemplate.smt2 |    5.026s | 210.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tropical-matrix/constraint-556101.smt2 |    5.026s | 124.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration9_Loop_4-lexTemplate.smt2 |    5.027s | 230.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/disj_nightmare.t2.c_Iteration1_Loop_4-pieceTemplate.smt2 |    5.027s | 246.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration5_Lasso_7-phaseTemplate.smt2 |    5.027s | 211.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/GulwaniJainKoskinen-2009PLDI-Fig1_true-termination.c_Iteration1_Lasso_5-phaseTemplate.smt2 |    5.028s | 263.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration1_Loop_5-phaseTemplate.smt2 |    5.028s | 238.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration1_Loop_4-lexTemplate.smt2 |    5.028s | 240.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/TelAviv-Amir-Minimum_true-termination.c_Iteration1_Loop_2-pieceTemplate.smt2 |    5.029s | 252.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/TelAviv-Amir-Minimum_true-termination.c_Iteration1_Lasso_2-pieceTemplate.smt2 |    5.029s | 254.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration7_Loop_4-pieceTemplate.smt2 |    5.029s | 285.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/NoriSharma-2013FSE-Fig8_true-termination.c_Iteration1_Loop_7-phaseTemplate.smt2 |    5.030s | 207.0MiB| timeout | 0 |  |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration8_Loop_2-pieceTemplate.smt2 |    5.030s | 258.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration6_Lasso_7-phaseTemplate.smt2 |    5.030s | 245.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/disj_nightmare.t2.c_Iteration2_Loop_4-pieceTemplate.smt2 |    5.030s | 225.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration8_Loop_4-lexTemplate.smt2 |    5.030s | 277.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/tropical-matrix/constraint-1007893.smt2 |    5.030s | 225.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/SyntaxSupportDivision1.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.032s | 252.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/GulwaniJainKoskinen-2009PLDI-Fig1_true-termination.c_Iteration1_Lasso_6-phaseTemplate.smt2 |    5.032s | 314.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration9_Loop_5-phaseTemplate.smt2 |    5.032s | 278.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration1_Loop_6-phaseTemplate.smt2 |    5.032s | 320.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled50.bpl_Iteration1_Loop_3-pieceTemplate.smt2 |    5.033s | 260.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/GulwaniJainKoskinen-2009PLDI-Fig1_true-termination.c_Iteration1_Lasso_4-lexTemplate.smt2 |    5.033s | 236.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration8_Loop_4-phaseTemplate.smt2 |    5.033s | 298.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration1_Loop_6-phaseTemplate.smt2 |    5.033s | 307.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration1_Loop_5-phaseTemplate.smt2 |    5.033s | 284.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled75.bpl_Iteration1_Loop_3-pieceTemplate.smt2 |    5.034s | 251.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.034s | 311.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled50.bpl_Iteration1_Loop_5-phaseTemplate.smt2 |    5.035s | 258.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled50.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    5.035s | 312.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration8_Loop_5-phaseTemplate.smt2 |    5.036s | 301.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/disj_nightmare.t2.c_Iteration1_Loop_7-phaseTemplate.smt2 |    5.036s | 312.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/KroeningSharyginaTsitovichWintersteiger-2010CAV-Fig1_true-termination.c_Iteration1_Lasso_5-phaseTemplate.smt2 |    5.037s | 265.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/CookSeeZuleger-2013TACAS-Fig7a_true-termination.c_Iteration1_Loop_4-pieceTemplate.smt2 |    5.037s | 289.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/firewire.t2.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.037s | 319.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration9_Loop_3-pieceTemplate.smt2 |    5.037s | 342.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_3-nestedTemplate.smt2 |    5.038s | 352.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration1_Loop_3-pieceTemplate.smt2 |    5.038s | 344.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/sas2.t2.c_Iteration7_Loop_7-phaseTemplate.smt2 |    5.038s | 346.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_3-phaseTemplate.smt2 |    5.039s | 356.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0132-labyrinth-12-0.smt2 |    5.039s | 277.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_2-lexTemplate.smt2 |    5.040s | 355.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled50.bpl_Iteration1_Loop_6-phaseTemplate.smt2 |    5.041s | 337.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration9_Loop_6-phaseTemplate.smt2 |    5.041s | 359.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration1_Loop_3-pieceTemplate.smt2 |    5.042s | 325.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Collatz.bpl_Iteration1_Loop_2-pieceTemplate.smt2 |    5.044s | 419.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/bound-scaled400.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    5.045s | 376.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/KroeningSharyginaTsitovichWintersteiger-2010CAV-Fig1_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.045s | 472.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_4-nestedTemplate.smt2 |    5.045s | 398.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/GulwaniJainKoskinen-2009PLDI-Fig1_true-termination.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.046s | 409.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.047s | 509.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled75.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    5.047s | 417.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/TelAviv-Amir-Minimum_true-termination.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.047s | 453.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration8_Loop_6-phaseTemplate.smt2 |    5.047s | 437.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/KroeningSharyginaTsitovichWintersteiger-2010CAV-Fig1_true-termination.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.048s | 472.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_3-lexTemplate.smt2 |    5.048s | 467.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/TelAviv-Amir-Minimum_true-termination.c_Iteration1_Loop_3-pieceTemplate.smt2 |    5.049s | 461.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_4-phaseTemplate.smt2 |    5.049s | 411.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/KroeningSharyginaTsitovichWintersteiger-2010CAV-Fig1_true-termination.c_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.049s | 479.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled100.bpl_Iteration1_Loop_5-phaseTemplate.smt2 |    5.051s | 517.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_5-phaseTemplate.smt2 |    5.051s | 491.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled100.bpl_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.053s | 519.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_5-nestedTemplate.smt2 |    5.053s | 468.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0051-labyrinth-12-0.smt2 |    5.053s | 285.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/bound-scaled600.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    5.055s | 524.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration9_Loop_4-pieceTemplate.smt2 |    5.055s | 536.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0043-labyrinth-13-0.smt2 |    5.055s | 471.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/GulwaniJainKoskinen-2009PLDI-Fig1_true-termination.c_Iteration1_Lasso_7-phaseTemplate.smt2 |    5.056s | 520.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled50.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    5.058s | 523.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_6-nestedTemplate.smt2 |    5.059s | 503.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration1_Loop_7-phaseTemplate.smt2 |    5.059s | 517.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration1_Loop_7-phaseTemplate.smt2 |    5.060s | 467.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0175-labyrinth-15-0.smt2 |    5.060s | 480.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/bound-scaled600.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    5.061s | 511.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Collatz.bpl_Iteration1_Loop_6-phaseTemplate.smt2 |    5.061s | 479.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Collatz.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    5.061s | 579.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    5.061s | 542.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled100.bpl_Iteration1_Loop_3-pieceTemplate.smt2 |    5.062s | 559.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration9_Loop_7-phaseTemplate.smt2 |    5.062s | 589.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/hongyi1.t2.c_Iteration1_Loop_4-pieceTemplate.smt2 |    5.062s | 543.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/GulwaniJainKoskinen-2009PLDI-Fig1_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.063s | 567.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled75.bpl_Iteration1_Loop_6-phaseTemplate.smt2 |    5.065s | 514.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/TelAviv-Amir-Minimum_true-termination.c_Iteration1_Loop_7-phaseTemplate.smt2 |    5.065s | 565.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration8_Loop_7-phaseTemplate.smt2 |    5.065s | 610.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/bound-scaled400.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    5.066s | 638.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/TelAviv-Amir-Minimum_true-termination.c_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.066s | 658.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration8_Loop_4-pieceTemplate.smt2 |    5.066s | 615.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration1_Loop_4-pieceTemplate.smt2 |    5.066s | 526.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_2-pieceTemplate.smt2 |    5.068s | 509.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled250.bpl_Iteration1_Lasso_6-phaseTemplate.smt2 |    5.070s | 601.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled100.bpl_Iteration1_Loop_6-phaseTemplate.smt2 |    5.070s | 640.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_6-phaseTemplate.smt2 |    5.070s | 707.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/CooperatingT2/brp_withassume.t2.c_Iteration8_Loop_3-pieceTemplate.smt2 |    5.072s | 453.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0165-labyrinth-13-0.smt2 |    5.072s | 471.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_4-lexTemplate.smt2 |    5.073s | 679.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/Collatz.bpl_Iteration1_Loop_3-pieceTemplate.smt2 |    5.074s | 671.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_7-nestedTemplate.smt2 |    5.074s | 672.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0143-labyrinth-14-0.smt2 |    5.075s | 474.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0059-labyrinth-13-0.smt2 |    5.077s | 471.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0075-labyrinth-13-0.smt2 |    5.081s | 471.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/aviad_true-termination.c_Iteration1_Loop_7-phaseTemplate.smt2 |    5.083s | 710.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled100.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    5.084s | 751.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/CookSeeZuleger-2013TACAS-Fig7b_true-termination.c_Iteration1_Loop_3-nestedTemplate.smt2 |    5.086s | 936.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled100.bpl_Iteration1_Loop_4-pieceTemplate.smt2 |    5.087s | 752.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/yPositive-SIscaled75.bpl_Iteration1_Loop_7-phaseTemplate.smt2 |    5.088s | 836.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/SV-COMP/TelAviv-Amir-Minimum_true-termination.c_Iteration1_Loop_4-pieceTemplate.smt2 |    5.089s | 757.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0067-labyrinth-18-0.smt2 |    5.093s | 904.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0036-labyrinth-17-0.smt2 |    5.096s | 936.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0100-labyrinth-17-0.smt2 |    5.100s | 936.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0110-labyrinth-16-0.smt2 |    5.102s | 935.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0159-labyrinth-20-0.smt2 |    5.109s | 914.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0198-labyrinth-19-0.smt2 |    5.114s | 889.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0092-labyrinth-17-0.smt2 |    5.115s | 936.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled250.bpl_Iteration1_Lasso_5-phaseTemplate.smt2 |    5.116s | 951.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0084-labyrinth-17-0.smt2 |    5.119s | 936.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_4-pieceTemplate.smt2 |    5.123s | 1038.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0150-labyrinth-16-0.smt2 |    5.123s | 935.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/2019-ezsmt/Labyrinth/SCC_Strong/0206-labyrinth-20-0.smt2 |    5.125s | 914.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_2-pieceTemplate.smt2 |    5.145s | 1327.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
|non-incremental/QF_LRA/LassoRanker/Ultimate/simple-scaled200.bpl_Iteration1_Lasso_3-pieceTemplate.smt2 |    5.147s | 1195.0MiB| signal-15 | 143 | ramon: cwd /home/ghrunner/actions-runner/_work/_temp/ramon-49969996711-1-run-all-UiP7ID |
