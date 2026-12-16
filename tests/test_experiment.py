"""Automated tests for scenarios, counterbalancing, Flask API, and CSV export."""

from __future__ import annotations

import csv
import io
import os
import random
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from scenarios import PRACTICE_SCENARIO, SCENARIOS, build_participant_plan  # noqa: E402


class TestScenariosAndDesign(unittest.TestCase):
    def test_scenario_counts_and_balance(self):
        self.assertEqual(len(SCENARIOS), 16)
        half_a = [s for s in SCENARIOS if s["half"] == "A"]
        half_b = [s for s in SCENARIOS if s["half"] == "B"]
        self.assertEqual(len(half_a), 8)
        self.assertEqual(len(half_b), 8)

        for half_name, subset in [("A", half_a), ("B", half_b)]:
            yes_count = sum(1 for s in subset if s["expected_answer"] == "yes")
            no_count = sum(1 for s in subset if s["expected_answer"] == "no")
            self.assertEqual(yes_count, 4, f"Half {half_name} must have 4 yes")
            self.assertEqual(no_count, 4, f"Half {half_name} must have 4 no")

    def test_all_scenarios_have_valid_code_and_text_diffs(self):
        all_items = [PRACTICE_SCENARIO] + SCENARIOS
        for item in all_items:
            self.assertIn(item["expected_answer"], ("yes", "no"))
            self.assertTrue(item["request"].strip())
            self.assertTrue(item["request_it"].strip())
            for track in ("code", "text", "text_it"):
                before = item[track]["before_lines"]
                after = item[track]["after_lines"]
                self.assertEqual(
                    len(before),
                    len(after),
                    f"{item['id']} ({track}) before/after line counts must match",
                )
                self.assertGreaterEqual(len(before), 4)
                diffs = sum(1 for b, a in zip(before, after) if b != a)
                self.assertGreaterEqual(
                    diffs,
                    1,
                    f"{item['id']} ({track}) must have at least 1 changed line",
                )

    def test_counterbalancing_ab_vs_ba(self):
        rng = random.Random(42)
        plan_ab = build_participant_plan("code", "AB", rng)
        plan_ba = build_participant_plan("code", "BA", rng)

        self.assertEqual(len(plan_ab), 16)
        self.assertEqual(len(plan_ba), 16)

        for plan in (plan_ab, plan_ba):
            u = [t for t in plan if t["diff_layout"] == "unified"]
            s = [t for t in plan if t["diff_layout"] == "side_by_side"]
            self.assertEqual(len(u), 8)
            self.assertEqual(len(s), 8)
            self.assertEqual(sum(1 for t in u if t["expected_answer"] == "yes"), 4)
            self.assertEqual(sum(1 for t in s if t["expected_answer"] == "yes"), 4)

        map_ab = {t["scenario_id"]: t["diff_layout"] for t in plan_ab}
        map_ba = {t["scenario_id"]: t["diff_layout"] for t in plan_ba}
        for sid in map_ab:
            self.assertNotEqual(map_ab[sid], map_ba[sid])


class TestFlaskAppEndToEnd(unittest.TestCase):
    def setUp(self):
        self.tmpdir = tempfile.TemporaryDirectory()
        self.db_path = Path(self.tmpdir.name) / "test_exp.db"
        os.environ["EXPERIMENT_DB_PATH"] = str(self.db_path)
        os.environ["ADMIN_KEY"] = "test-admin-secret"

        import importlib
        import app as app_module

        importlib.reload(app_module)
        self.app_module = app_module
        self.client = app_module.app.test_client()

    def tearDown(self):
        self.tmpdir.cleanup()

    def _create_participant(self, can_read_code="yes", is_pilot=False, language="en"):
        resp = self.client.post(
            "/api/participants",
            json={
                "age_group": "25-34",
                "gender": "prefer_not_to_say",
                "background_field": "cs_se",
                "programming_experience": "1_3yr" if can_read_code == "yes" else "none",
                "diff_familiarity": "occasionally" if can_read_code == "yes" else "never",
                "can_read_code": can_read_code,
                "language": language,
                "is_pilot": is_pilot,
            },
        )
        self.assertEqual(resp.status_code, 201)
        return resp.get_json()

    def test_full_session_and_csv_exports(self):
        # 1. Create two code-track participants: forms should alternate AB -> BA
        p1 = self._create_participant(can_read_code="yes")
        p2 = self._create_participant(can_read_code="yes")
        self.assertEqual(p1["track"], "code")
        self.assertEqual(p1["form_id"], "AB")
        self.assertEqual(p2["form_id"], "BA")
        self.assertEqual(len(p1["tasks"]), 16)
        # Ensure ground truth is stripped from client payload
        self.assertNotIn("expected_answer", p1["tasks"][0])

        # 2. Create one text-track pilot participant in Italian (excluded from clean export)
        p_pilot = self._create_participant(can_read_code="no", is_pilot=True, language="it")
        self.assertEqual(p_pilot["track"], "text")
        prac_it = self.client.get("/api/practice?track=text&lang=it")
        self.assertEqual(prac_it.status_code, 200)
        self.assertIn("bambini", prac_it.get_json()["request"])

        # 3. Complete all 16 tasks for p1
        expected_by_id = {s["id"]: s["expected_answer"] for s in SCENARIOS}
        for idx, task in enumerate(p1["tasks"], start=1):
            ans = expected_by_id[task["scenario_id"]]
            r = self.client.post(
                "/api/trials",
                json={
                    "participant_id": p1["participant_id"],
                    "scenario_id": task["scenario_id"],
                    "participant_answer": ans,
                    "response_time_ms": 4200 + idx * 100,
                },
            )
            self.assertEqual(r.status_code, 200)
            body = r.get_json()
            self.assertEqual(body["completed_tasks"], idx)
            self.assertEqual(body["session_complete"], idx == 16)

        # 4. Individual CSV download works after completion
        own_csv = self.client.get(f"/api/participants/{p1['participant_id']}/csv")
        self.assertEqual(own_csv.status_code, 200)
        rows = list(csv.DictReader(io.StringIO(own_csv.data.decode("utf-8"))))
        self.assertEqual(len(rows), 16)
        self.assertTrue(all(row["is_correct"] == "1" for row in rows))

        # 5. Admin export rejects unauthorized requests
        unauth = self.client.get("/api/export/trials.csv")
        self.assertEqual(unauth.status_code, 403)

        # 6. Admin export with key returns only completed non-pilot p1 (not incomplete p2 or pilot)
        auth = self.client.get("/api/export/trials.csv?key=test-admin-secret")
        self.assertEqual(auth.status_code, 200)
        exported_rows = list(csv.DictReader(io.StringIO(auth.data.decode("utf-8"))))
        self.assertEqual(len(exported_rows), 16)
        self.assertEqual({r["participant_id"] for r in exported_rows}, {p1["participant_id"]})

    def test_analysis_pipeline_runs_cleanly(self):
        from analysis.analyze import load_trials, run_analysis

        rng = random.Random(123)
        rows = []
        for idx in range(6):
            track = "code" if idx < 3 else "text"
            form = "AB" if idx % 2 == 0 else "BA"
            plan = build_participant_plan(track, form, random.Random(100 + idx))
            pid = f"P-TEST{idx}"
            for t in plan:
                is_corr = 1 if rng.random() > 0.15 else 0
                ans = t["expected_answer"] if is_corr else ("no" if t["expected_answer"] == "yes" else "yes")
                rows.append(
                    {
                        "participant_id": pid,
                        "track": track,
                        "form_id": form,
                        "scenario_id": t["scenario_id"],
                        "half": t["half"],
                        "task_order": t["task_order"],
                        "diff_layout": t["diff_layout"],
                        "expected_answer": t["expected_answer"],
                        "participant_answer": ans,
                        "is_correct": is_corr,
                        "response_time_ms": int(rng.uniform(3500, 18000)),
                        "is_pilot": 0,
                    }
                )

        csv_path = Path(self.tmpdir.name) / "synthetic_trials.csv"
        with csv_path.open("w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
            writer.writeheader()
            writer.writerows(rows)

        outdir = Path(self.tmpdir.name) / "analysis_out"
        df = load_trials(csv_path, None)
        run_analysis(df, outdir)

        for expected_file in [
            "summary_stats.csv",
            "analysis_report.md",
            "fig1_accuracy_boxplot.png",
            "fig2_rt_boxplot.png",
            "fig3_speed_accuracy_tradeoff.png",
            "fig4_paired_differences.png",
        ]:
            self.assertTrue((outdir / expected_file).exists(), f"Missing {expected_file}")


if __name__ == "__main__":
    unittest.main()
