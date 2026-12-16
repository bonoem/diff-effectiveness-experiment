"""Sync scenarios and styles into the static GitHub Pages bundle under docs/."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

from scenarios import PRACTICE_SCENARIO, SCENARIOS

ROOT = Path(__file__).resolve().parent
DOCS = ROOT / "docs"


def main() -> None:
    DOCS.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(ROOT / "static" / "styles.css", DOCS / "styles.css")

    payload = {
        "practice": PRACTICE_SCENARIO,
        "scenarios": SCENARIOS,
    }
    js_content = (
        "// Auto-generated from scenarios.py via build_pages.py — do not edit by hand.\n"
        f"window.EXPERIMENT_DATA = {json.dumps(payload, ensure_ascii=False, indent=2)};\n"
    )
    (DOCS / "scenarios.js").write_text(js_content, encoding="utf-8")
    print(f"Synced docs/styles.css and docs/scenarios.js ({len(SCENARIOS)} scenarios).")


if __name__ == "__main__":
    main()
