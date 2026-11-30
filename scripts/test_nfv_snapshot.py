"""Focused snapshot checks: python -B -m unittest discover -s scripts."""

import json
from pathlib import Path
import unittest

from build_nfv_snapshot import COLUMNS, compact


def snapshot(run):
    return {
        "repository": "Z3Prover/z3", "start": "2026-09-01",
        "collected_at": "2026-11-30T07:53:44Z",
        "stats": {"collection_errors": 0}, "workflows": [], "runs": [run],
    }


def run_record():
    return {
        "id": 123, "created_at": "2026-11-20T00:00:00Z", "run_attempt": 1,
        "display_title": "Example", "head_branch": "example", "head_sha": "abc",
        "release": "Unknown", "release_basis": "unavailable",
        "conclusion": "success", "status": "completed",
        "audit_status": "No retained audit result", "aic": None,
        "report_urls": [], "artifact_count": 0, "aic_basis": [],
    }


class CompactSnapshotTests(unittest.TestCase):
    def test_latest_attempt_does_not_reuse_previous_audit_or_billing(self):
        earlier = run_record()
        earlier.update(aic=8, audit_status="completed", summary={
            "run_id": 123, "run_attempt": 1, "analysis_completed": True,
            "counts": {"verified": 2, "refuted": 1, "resources exhausted": 0,
                       "type-check/audit failure": 0},
        })
        latest = run_record()
        latest["run_attempt"] = 2
        source = snapshot(earlier)
        source["runs"] += [latest]
        result = compact(source, "digest")
        self.assertEqual(len(result["runs"]), 1)
        row = dict(zip(COLUMNS, result["runs"][0]))
        self.assertEqual(row["attempt"], 2)
        self.assertIsNone(row["aic"])
        self.assertIsNone(row["counts"])
        self.assertEqual(row["audit"], "No retained audit result")

    def test_zero_credits_remain_distinct_from_unknown(self):
        run = run_record()
        run["aic"] = 0
        row = dict(zip(COLUMNS, compact(snapshot(run), "digest")["runs"][0]))
        self.assertEqual(row["aic"], 0)
        self.assertIsNone(row["counts"])

    def test_stale_summary_is_rejected(self):
        run = run_record()
        run["run_attempt"] = 2
        run["summary"] = {"run_id": 123, "run_attempt": 1}
        with self.assertRaisesRegex(ValueError, "Stale audit summary"):
            compact(snapshot(run), "digest")

    def test_completed_analysis_requires_counts(self):
        run = run_record()
        run["audit_status"] = "completed"
        with self.assertRaisesRegex(ValueError, "Missing completed-analysis counts"):
            compact(snapshot(run), "digest")

    def test_deployed_snapshot_matches_verified_cohort(self):
        asset = Path(__file__).resolve().parents[1] / "assets" / "nfv-history-data.js"
        data = json.loads(asset.read_text(encoding="utf-8").split("window.NFV_HISTORY_DATA=", 1)[1].rstrip(";\n"))
        rows = [dict(zip(data["columns"], values)) for values in data["runs"]]
        self.assertEqual(len(rows), 216)
        self.assertEqual(len({r["id"] for r in rows}), 216)
        self.assertEqual(sum(r["attempt"] > 1 for r in rows), 20)
        self.assertEqual(sum(r["action"] == "success" for r in rows), 89)
        self.assertEqual(sum(r["audit"] == "completed" for r in rows), 43)
        self.assertEqual(sum(r["audit"] == "credit-gated" for r in rows), 16)
        self.assertEqual(sum(r["audit"] == "infrastructure_failure" for r in rows), 3)
        self.assertEqual(sum(r["audit"] == "No retained audit result" for r in rows), 154)
        self.assertEqual(sum(r["artifacts"] == 0 for r in rows), 98)
        billed = [r["aic"] for r in rows if r["aic"] is not None]
        self.assertEqual(len(billed), 85)
        self.assertAlmostEqual(sum(billed), 23281.096506, places=6)
        self.assertEqual([sum(r["counts"][i] for r in rows if r["counts"] is not None)
                          for i in range(4)], [146, 14, 7, 53])
        self.assertEqual({release: sum(r["release"] == release for r in rows)
                          for release in {r["release"] for r in rows}},
                         {"v0.1.2": 74, "Unknown": 123, "d724d1dc7a": 16, "aa2cd9d44a": 3})
        self.assertEqual(sum(r["release"] == "v0.1.2" and r["release_basis"] == "runtime summary"
                             for r in rows), 30)
        self.assertLess(asset.stat().st_size, 65000)


if __name__ == "__main__":
    unittest.main()
