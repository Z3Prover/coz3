# CoZ3 run miner report (2026-12-01 20:38 UTC)
**Workflow run ID:** `46739845753` ([link](https://github.com/Z3Prover/bench/actions/runs/46739845753))

Analyzed downloaded `*-stats.md` files with `Z3 branch: master` from the last **24h**.
Scanned up to **500** stats markdown files for anomaly baseline.

- Master runs in window: **1**
- Runs with errors (bugs): **0**
- Runs with unknown results: **0**
- Runs with sat/unsat near the time limit: **1**

## Runs analyzed
- [qfnia-master](https://z3prover.github.io/coz3/run-0990-qfnia-master-stats.md) — inputs `https://zenodo.org/records/16740866/files/QF_NIA.tar.zst?download=1` — benchmarks `25452` — ERRORS `0` — UNKNOWN `0`

## Bugs (ERRORS > 0)
- None detected in this window.

## Benchmarks returning unknown
- None detected in this window.

## Benchmarks close to the time limit (sat/unsat)
- [qfnia-master](https://z3prover.github.io/coz3/run-0990-qfnia-master-stats.md) — inputs `https://zenodo.org/records/16740866/files/QF_NIA.tar.zst?download=1` — limit `200s` — near-limit `132`
  - Near-limit queries: `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__Prim_4.t2__p7986_terminationG_0.smt2` (160.102s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__n-12.t2__p3472_edge_closing_0.smt2` (160.138s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__fun7.t2_fixed__p1117_terminationG_0.smt2` (160.332s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__apchildlive-succeed.t2__p16436_terminationG_0.smt2` (160.378s), `non-incremental/QF_NIA/20210219-Dartagnan/ConcurrencySafety-Main/25_stack_longest-2-O0.smt2` (160.47s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__fun1b.t2__p602_terminationG_0.smt2` (160.565s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__Prim_4.t2__p7951_terminationG_0.smt2` (160.774s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__slayer-n1.t2_fixed__p23137_edge_closing_0.smt2` (160.832s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__fun9.t2__p1384_edge_closing_0.smt2` (160.908s), `non-incremental/QF_NIA/20210219-Dartagnan/ConcurrencySafety-Main/26_stack_cas_longest-2-O0.smt2` (161.418s), `non-incremental/QF_NIA/20170427-VeryMax/CInteger/Stroeder_15__Narrowing.c__p24535_terminationG_0.smt2` (161.62s), `non-incremental/QF_NIA/AProVE/aproveSMT7147365513888471442.smt2` (161.671s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__tqli.t2__p25272_edge_closing_0.smt2` (162.131s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__ex1.t2__p22352_terminationG_0.smt2` (162.217s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_AProVE_2014__TriTas.jar-obl-12__p13040_terminationG_0.smt2` (162.34s), `non-incremental/QF_NIA/20210219-Dartagnan/ConcurrencySafety-Main/26_stack_cas_longest-1-O0.smt2` (162.999s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__fun1b.t2__p672_terminationG_0.smt2` (163.478s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_AProVE_2014__complxStruc_rec.jar-obl-8__p27950_edge_closing_0.smt2` (164.175s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__ruslan-benchmarks_misc_n-38.t2__p9195_terminationG_0.smt2` (164.44s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__afagp-fail.t2__p15496_terminationG_0.smt2` (164.687s) (+112 more)

## Notes
- This report is based on `*-stats.md` files downloaded from `https://z3prover.github.io/coz3/`.
- Differential checks are aggregate-based and intended as lightweight anomaly signals.
