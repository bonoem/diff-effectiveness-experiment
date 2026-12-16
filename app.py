"""Flask web application for the Diff Visualization Controlled Experiment."""

from __future__ import annotations

import csv
import io
import json
import os
import random
import secrets
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path

from flask import (
    Flask,
    Response,
    abort,
    jsonify,
    render_template,
    request,
    session,
)

from scenarios import PRACTICE_SCENARIO, SCENARIOS, build_participant_plan

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_DB_PATH = BASE_DIR / "data" / "experiment.db"

app = Flask(__name__)
app.secret_key = os.environ.get("FLASK_SECRET_KEY", "dev-secret-change-in-prod")
ADMIN_KEY = os.environ.get("ADMIN_KEY", "ee2026-admin")


def get_db_path() -> Path:
    custom = os.environ.get("EXPERIMENT_DB_PATH")
    return Path(custom) if custom else DEFAULT_DB_PATH


@contextmanager
def get_db():
    db_path = get_db_path()
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_db() -> None:
    with get_db() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS participants (
                participant_id TEXT PRIMARY KEY,
                track TEXT NOT NULL CHECK (track IN ('code', 'text')),
                form_id TEXT NOT NULL CHECK (form_id IN ('AB', 'BA')),
                can_read_code TEXT NOT NULL,
                programming_experience TEXT NOT NULL,
                diff_familiarity TEXT NOT NULL,
                age_group TEXT NOT NULL,
                gender TEXT NOT NULL,
                background_field TEXT NOT NULL,
                is_pilot INTEGER NOT NULL DEFAULT 0,
                language TEXT NOT NULL DEFAULT 'en',
                plan_json TEXT NOT NULL,
                user_agent TEXT,
                created_at TEXT NOT NULL,
                completed_at TEXT
            );

            CREATE TABLE IF NOT EXISTS trials (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                participant_id TEXT NOT NULL REFERENCES participants(participant_id) ON DELETE CASCADE,
                track TEXT NOT NULL,
                form_id TEXT NOT NULL,
                scenario_id TEXT NOT NULL,
                half TEXT NOT NULL,
                task_order INTEGER NOT NULL,
                diff_layout TEXT NOT NULL CHECK (diff_layout IN ('unified', 'side_by_side')),
                expected_answer TEXT NOT NULL CHECK (expected_answer IN ('yes', 'no')),
                participant_answer TEXT NOT NULL CHECK (participant_answer IN ('yes', 'no')),
                is_correct INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
                response_time_ms INTEGER NOT NULL CHECK (response_time_ms >= 0),
                submitted_at TEXT NOT NULL,
                UNIQUE (participant_id, scenario_id)
            );
            """
        )
        cols = {
            row["name"]
            for row in conn.execute("PRAGMA table_info(participants)").fetchall()
        }
        if "language" not in cols:
            conn.execute(
                "ALTER TABLE participants ADD COLUMN language TEXT NOT NULL DEFAULT 'en';"
            )


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def next_form_for_track(conn: sqlite3.Connection, track: str, is_pilot: int) -> str:
    """Assign 'AB' or 'BA' by balancing completed/started counts within each track."""
    row = conn.execute(
        """
        SELECT
            SUM(CASE WHEN form_id = 'AB' THEN 1 ELSE 0 END) AS ab_count,
            SUM(CASE WHEN form_id = 'BA' THEN 1 ELSE 0 END) AS ba_count
        FROM participants
        WHERE track = ? AND is_pilot = ?
        """,
        (track, is_pilot),
    ).fetchone()
    ab_count = row["ab_count"] or 0
    ba_count = row["ba_count"] or 0
    return "AB" if ab_count <= ba_count else "BA"


def sanitize_trial_for_client(trial: dict) -> dict:
    """Remove ground-truth expected_answer before sending measured trials to the browser."""
    return {
        "scenario_id": trial["scenario_id"],
        "domain": trial["domain"],
        "task_order": trial["task_order"],
        "diff_layout": trial["diff_layout"],
        "request": trial["request"],
        "before_lines": trial["before_lines"],
        "after_lines": trial["after_lines"],
    }


def is_admin_authorized() -> bool:
    provided = (
        request.args.get("key")
        or request.headers.get("X-Admin-Key")
        or session.get("admin_key")
    )
    if provided and secrets.compare_digest(str(provided), str(ADMIN_KEY)):
        session["admin_key"] = provided
        return True
    return False


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "scenarios": len(SCENARIOS)})


@app.route("/api/practice", methods=["GET"])
def get_practice():
    track = request.args.get("track", "text")
    lang = request.args.get("lang", "en")
    if track not in ("code", "text"):
        track = "text"
    if lang not in ("en", "it"):
        lang = "en"

    if track == "code":
        material = PRACTICE_SCENARIO["code"]
    else:
        material = PRACTICE_SCENARIO["text_it"] if lang == "it" else PRACTICE_SCENARIO["text"]

    req_text = PRACTICE_SCENARIO["request_it"] if lang == "it" else PRACTICE_SCENARIO["request"]
    explanation = (
        PRACTICE_SCENARIO["practice_explanation_it"]
        if lang == "it"
        else PRACTICE_SCENARIO["practice_explanation"]
    )
    return jsonify(
        {
            "scenario_id": PRACTICE_SCENARIO["id"],
            "domain": PRACTICE_SCENARIO["domain"],
            "request": req_text,
            "before_lines": material["before_lines"],
            "after_lines": material["after_lines"],
            "expected_answer": PRACTICE_SCENARIO["expected_answer"],
            "explanation": explanation,
        }
    )


@app.route("/api/participants", methods=["POST"])
def create_participant():
    data = request.get_json(silent=True) or {}

    can_read_code = str(data.get("can_read_code", "")).strip().lower()
    if can_read_code not in ("yes", "no"):
        return jsonify({"error": "can_read_code must be 'yes' or 'no'"}), 400

    track_override = str(data.get("track_override", "")).strip().lower()
    if track_override in ("code", "text"):
        track = track_override
    else:
        track = "code" if can_read_code == "yes" else "text"

    required_fields = [
        "programming_experience",
        "diff_familiarity",
        "age_group",
        "gender",
        "background_field",
    ]
    cleaned = {}
    for field in required_fields:
        val = str(data.get(field, "")).strip()
        if not val:
            return jsonify({"error": f"Missing required field: {field}"}), 400
        cleaned[field] = val[:100]

    is_pilot = 1 if data.get("is_pilot") else 0
    language = str(data.get("language", "en")).strip().lower()
    if language not in ("en", "it"):
        language = "en"

    participant_id = f"P-{secrets.token_hex(4).upper()}"
    rng = random.SystemRandom()

    with get_db() as conn:
        form_id = next_form_for_track(conn, track, is_pilot)
        plan = build_participant_plan(
            track=track, form_id=form_id, rng=rng, language=language
        )
        conn.execute(
            """
            INSERT INTO participants (
                participant_id, track, form_id, can_read_code,
                programming_experience, diff_familiarity, age_group,
                gender, background_field, is_pilot, language, plan_json,
                user_agent, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                participant_id,
                track,
                form_id,
                can_read_code,
                cleaned["programming_experience"],
                cleaned["diff_familiarity"],
                cleaned["age_group"],
                cleaned["gender"],
                cleaned["background_field"],
                is_pilot,
                language,
                json.dumps(plan),
                (request.headers.get("User-Agent") or "")[:300],
                utc_now_iso(),
            ),
        )

    return (
        jsonify(
            {
                "participant_id": participant_id,
                "track": track,
                "form_id": form_id,
                "total_tasks": len(plan),
                "tasks": [sanitize_trial_for_client(t) for t in plan],
            }
        ),
        201,
    )


@app.route("/api/trials", methods=["POST"])
def submit_trial():
    data = request.get_json(silent=True) or {}
    participant_id = str(data.get("participant_id", "")).strip()
    scenario_id = str(data.get("scenario_id", "")).strip()
    answer = str(data.get("participant_answer", "")).strip().lower()

    if not participant_id or not scenario_id:
        return jsonify({"error": "participant_id and scenario_id are required"}), 400
    if answer not in ("yes", "no"):
        return jsonify({"error": "participant_answer must be 'yes' or 'no'"}), 400

    try:
        rt_ms = int(round(float(data.get("response_time_ms", -1))))
    except (TypeError, ValueError):
        return jsonify({"error": "Invalid response_time_ms"}), 400
    if rt_ms < 0:
        return jsonify({"error": "response_time_ms must be non-negative"}), 400

    with get_db() as conn:
        participant = conn.execute(
            "SELECT * FROM participants WHERE participant_id = ?",
            (participant_id,),
        ).fetchone()
        if not participant:
            return jsonify({"error": "Unknown participant_id"}), 404

        plan = json.loads(participant["plan_json"])
        trial_spec = next((t for t in plan if t["scenario_id"] == scenario_id), None)
        if not trial_spec:
            return jsonify({"error": "Scenario not in participant plan"}), 400

        is_correct = 1 if answer == trial_spec["expected_answer"] else 0
        now_iso = utc_now_iso()

        conn.execute(
            """
            INSERT OR IGNORE INTO trials (
                participant_id, track, form_id, scenario_id, half,
                task_order, diff_layout, expected_answer,
                participant_answer, is_correct, response_time_ms, submitted_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                participant_id,
                participant["track"],
                participant["form_id"],
                scenario_id,
                trial_spec["half"],
                trial_spec["task_order"],
                trial_spec["diff_layout"],
                trial_spec["expected_answer"],
                answer,
                is_correct,
                rt_ms,
                now_iso,
            ),
        )

        completed_count = conn.execute(
            "SELECT COUNT(*) AS c FROM trials WHERE participant_id = ?",
            (participant_id,),
        ).fetchone()["c"]

        session_complete = completed_count >= len(plan)
        if session_complete and participant["completed_at"] is None:
            conn.execute(
                "UPDATE participants SET completed_at = ? WHERE participant_id = ?",
                (now_iso, participant_id),
            )

    return jsonify(
        {
            "saved": True,
            "completed_tasks": completed_count,
            "total_tasks": len(plan),
            "session_complete": session_complete,
        }
    )


@app.route("/api/participants/<participant_id>/csv", methods=["GET"])
def download_own_csv(participant_id: str):
    """Allow a participant (or local runner) to download their own session CSV after completion."""
    with get_db() as conn:
        participant = conn.execute(
            "SELECT * FROM participants WHERE participant_id = ?",
            (participant_id,),
        ).fetchone()
        if not participant:
            abort(404)
        if participant["completed_at"] is None:
            return jsonify({"error": "Session is not completed yet"}), 400

        rows = conn.execute(
            """
            SELECT t.*, p.can_read_code, p.programming_experience, p.diff_familiarity,
                   p.age_group, p.gender, p.background_field, p.is_pilot
            FROM trials t
            JOIN participants p ON p.participant_id = t.participant_id
            WHERE t.participant_id = ?
            ORDER BY t.task_order ASC
            """,
            (participant_id,),
        ).fetchall()

    return rows_to_csv_response(rows, filename=f"{participant_id}_results.csv")


@app.route("/admin", methods=["GET", "POST"])
def admin_dashboard():
    if request.method == "POST":
        key = request.form.get("key", "")
        if secrets.compare_digest(key, ADMIN_KEY):
            session["admin_key"] = key
        else:
            return render_template("admin.html", authorized=False, error="Invalid admin key."), 403

    if not is_admin_authorized():
        return render_template("admin.html", authorized=False, error=None)

    with get_db() as conn:
        summary = conn.execute(
            """
            SELECT
                track,
                form_id,
                is_pilot,
                COUNT(*) AS started,
                SUM(CASE WHEN completed_at IS NOT NULL THEN 1 ELSE 0 END) AS completed
            FROM participants
            GROUP BY track, form_id, is_pilot
            ORDER BY is_pilot ASC, track ASC, form_id ASC
            """
        ).fetchall()

        totals = conn.execute(
            """
            SELECT
                COUNT(*) AS total_started,
                SUM(CASE WHEN completed_at IS NOT NULL AND is_pilot = 0 THEN 1 ELSE 0 END) AS completed_real,
                SUM(CASE WHEN completed_at IS NOT NULL AND is_pilot = 0 AND track = 'code' THEN 1 ELSE 0 END) AS completed_code,
                SUM(CASE WHEN completed_at IS NOT NULL AND is_pilot = 0 AND track = 'text' THEN 1 ELSE 0 END) AS completed_text
            FROM participants
            """
        ).fetchone()

        recent = conn.execute(
            """
            SELECT p.participant_id, p.track, p.form_id, p.is_pilot, p.programming_experience,
                   p.diff_familiarity, p.created_at, p.completed_at,
                   COUNT(t.id) AS trials_done,
                   ROUND(AVG(t.is_correct) * 100.0, 1) AS accuracy_pct,
                   ROUND(AVG(t.response_time_ms) / 1000.0, 2) AS mean_rt_s
            FROM participants p
            LEFT JOIN trials t ON t.participant_id = p.participant_id
            GROUP BY p.participant_id
            ORDER BY p.created_at DESC
            LIMIT 50
            """
        ).fetchall()

    return render_template(
        "admin.html",
        authorized=True,
        summary=summary,
        totals=totals,
        recent=recent,
    )


@app.route("/api/export/trials.csv", methods=["GET"])
def export_trials_csv():
    if not is_admin_authorized():
        abort(403)

    include_incomplete = request.args.get("include_incomplete") == "1"
    include_pilot = request.args.get("include_pilot") == "1"

    clauses = []
    if not include_incomplete:
        clauses.append("p.completed_at IS NOT NULL")
    if not include_pilot:
        clauses.append("p.is_pilot = 0")
    where_sql = f"WHERE {' AND '.join(clauses)}" if clauses else ""

    with get_db() as conn:
        rows = conn.execute(
            f"""
            SELECT
                t.participant_id,
                t.track,
                t.form_id,
                t.scenario_id,
                t.half,
                t.task_order,
                t.diff_layout,
                t.expected_answer,
                t.participant_answer,
                t.is_correct,
                t.response_time_ms,
                t.submitted_at,
                p.can_read_code,
                p.programming_experience,
                p.diff_familiarity,
                p.age_group,
                p.gender,
                p.background_field,
                p.language,
                p.is_pilot,
                p.created_at AS session_started_at,
                p.completed_at AS session_completed_at
            FROM trials t
            JOIN participants p ON p.participant_id = t.participant_id
            {where_sql}
            ORDER BY p.created_at ASC, t.task_order ASC
            """
        ).fetchall()

    return rows_to_csv_response(rows, filename="experiment_trials.csv")


@app.route("/api/export/participants.csv", methods=["GET"])
def export_participants_csv():
    if not is_admin_authorized():
        abort(403)

    include_incomplete = request.args.get("include_incomplete") == "1"
    include_pilot = request.args.get("include_pilot") == "1"

    clauses = []
    if not include_incomplete:
        clauses.append("p.completed_at IS NOT NULL")
    if not include_pilot:
        clauses.append("p.is_pilot = 0")
    where_sql = f"WHERE {' AND '.join(clauses)}" if clauses else ""

    with get_db() as conn:
        rows = conn.execute(
            f"""
            SELECT
                p.participant_id,
                p.track,
                p.form_id,
                p.can_read_code,
                p.programming_experience,
                p.diff_familiarity,
                p.age_group,
                p.gender,
                p.background_field,
                p.language,
                p.is_pilot,
                p.created_at,
                p.completed_at,
                COUNT(t.id) AS trials_completed,
                SUM(t.is_correct) AS total_correct,
                ROUND(AVG(t.response_time_ms), 2) AS mean_rt_ms
            FROM participants p
            LEFT JOIN trials t ON t.participant_id = p.participant_id
            {where_sql}
            GROUP BY p.participant_id
            ORDER BY p.created_at ASC
            """
        ).fetchall()

    return rows_to_csv_response(rows, filename="experiment_participants.csv")


def rows_to_csv_response(rows: list[sqlite3.Row], filename: str) -> Response:
    output = io.StringIO()
    if rows:
        fieldnames = list(rows[0].keys())
        writer = csv.DictWriter(output, fieldnames=fieldnames)
        writer.writeheader()
        for row in rows:
            writer.writerow(dict(row))
    else:
        output.write("")

    return Response(
        output.getvalue(),
        mimetype="text/csv",
        headers={"Content-Disposition": f"attachment; filename={filename}"},
    )


init_db()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5050"))
    app.run(host="0.0.0.0", port=port, debug=os.environ.get("FLASK_DEBUG") == "1")
