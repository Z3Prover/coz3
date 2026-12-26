# CoZ3 run miner report (2026-12-26 06:37 UTC)
**Workflow run ID:** `51910192786` ([link](https://github.com/Z3Prover/bench/actions/runs/51910192786))

Analyzed downloaded `*-stats.md` files with `Z3 branch: master` from the last **24h**.
Scanned up to **500** stats markdown files for anomaly baseline.

- Master runs in window: **1**
- Runs with errors (bugs): **0**
- Runs with unknown results: **0**
- Runs with sat/unsat near the time limit: **1**

## Runs analyzed
- [nla-fc-continue-base-QF_NIA](https://z3prover.github.io/coz3/run-1566-nla-fc-continue-base-QF_NIA-stats.md) — inputs `https://zenodo.org/records/16740866/files/QF_NIA.tar.zst?download=1` — benchmarks `25452` — ERRORS `0` — UNKNOWN `0`

## Bugs (ERRORS > 0)
- None detected in this window.

## Benchmarks returning unknown
- None detected in this window.

## Benchmarks close to the time limit (sat/unsat)
- [nla-fc-continue-base-QF_NIA](https://z3prover.github.io/coz3/run-1566-nla-fc-continue-base-QF_NIA-stats.md) — inputs `https://zenodo.org/records/16740866/files/QF_NIA.tar.zst?download=1` — limit `200s` — near-limit `116`
  - Near-limit queries: `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_AProVE_2014__juHashMapCreateSize.jar-obl-10__p7211_terminationG_0.smt2` (160.007s), `non-incremental/QF_NIA/leipzig/term-zUp1s3.smt2` (160.034s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__apchild-accepted-fail.t2__p15947_terminationG_0.smt2` (160.118s), `non-incremental/QF_NIA/20170427-VeryMax/CInteger/Stroeder_15__Gauss.c__p23056_terminationG_0.smt2` (161.449s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__apchild-accepted.t2_fixed__p16118_terminationG_0.smt2` (161.853s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7916_safety_0.smt2` (161.958s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__fun9.t2__p1482_edge_closing_0.smt2` (162.338s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__janne_complex.t2__p2166_terminationG_0.smt2` (162.368s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__fun1.t2__p810_terminationG_0.smt2` (162.58s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_AProVE_2014__juHashMapCreate.jar-obl-10__p4807_safety_0.smt2` (162.782s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_AProVE_2014__juHashMapCreateContainsKey.jar-obl-11__p31816_safety_0.smt2` (162.963s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_AProVE_2014__juHashMapCreateClear.jar-obl-11__p30639_safety_0.smt2` (163.37s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_AProVE_2014__juLinkedListCreateAddAllAt.jar-obl-17__p7872_safety_0.smt2` (163.402s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__ruslan-benchmarks_misc_n-38.t2__p9250_edge_closing_0.smt2` (163.553s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_AProVE_2014__juHashMapCreatePut.jar-obl-10__p6077_safety_0.smt2` (163.653s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__tqli.t2_fixed__p25165_terminationG_0.smt2` (163.793s), `non-incremental/QF_NIA/20170427-VeryMax/CInteger/Stroeder_15__Pure3Phase_true-termination.c__p25547_terminationG_0.smt2` (164.523s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__mc91test.t2__p3190_terminationG_0.smt2` (164.563s), `non-incremental/QF_NIA/20170427-VeryMax/ITS/From_T2__pgarch.t2__p7296_terminationG_0.smt2` (164.586s), `non-incremental/QF_NIA/AProVE/aproveSMT1493211122690909738.smt2` (165.571s) (+96 more)

## Notes
- This report is based on `*-stats.md` files downloaded from `https://z3prover.github.io/coz3/`.
- Differential checks are aggregate-based and intended as lightweight anomaly signals.
