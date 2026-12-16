# Assignment 2: Diff Visualization Controlled Experiment

A complete web application, paired experimental materials (Code & Text tracks), automated test suite, statistical analysis pipeline, and report draft for **Experimentation & Evaluation 2026 — Assignment 2**.

## Quick Start (Local)

```bash
cd /Users/emanuelebono/.gemini/antigravity/scratch/diff-effectiveness-experiment
python3 app.py
```

Open:
- **Participant study:** http://127.0.0.1:5050/
- **Pilot test mode** (excluded from clean CSV exports): http://127.0.0.1:5050/?pilot=1
- **Admin dashboard & CSV export:** http://127.0.0.1:5050/admin (default key: `ee2026-admin`, configurable via `ADMIN_KEY` env var)

## Deploying Online

### Option A: GitHub Pages + Google Sheets (Free, 24/7 Static Hosting)
The `docs/` folder contains a 100% static version (`index.html`, `app.js`, `scenarios.js`, `styles.css`, `config.js`) ready for GitHub Pages.
- By default (`submitEndpoint: ""`), sessions save to browser `localStorage` (`?admin=1` exports all local sessions as CSV) and participants see a CSV download fallback at the end.
- **For automatic zero-click cloud collection** (recommended when emailing TAs/remote participants), paste a free Google Apps Script Web App URL into `docs/config.js` (`submitEndpoint`) using the instructions in `google_apps_script.js`, then commit and push.
- Anytime you edit `scenarios.py` or `static/styles.css`, run `python3 build_pages.py` to refresh `docs/`.

### Option B: Render.com / Flask Server (Blueprint included)
1. Push this directory to a GitHub repository.
2. Create a new **Blueprint** on Render pointing to `render.yaml`.
3. Change `ADMIN_KEY` in the Render environment settings.
4. Share the public URL (`https://your-app.onrender.com`) with participants, Gabriele, and Giuseppe.

### Option 2: Quick Tunnel from Your Laptop (`cloudflared` / `ngrok`)
If you prefer running the server on your laptop during live collection:
```bash
ADMIN_KEY=choose-a-strong-key python3 app.py
# In another terminal:
cloudflared tunnel --url http://localhost:5050
```

## Experimental Design Summary

- **Tracks:**
  - **Code track** (`can_read_code = yes`): 16 short Python snippets (4–6 lines each).
  - **Text track** (`can_read_code = no`): 16 conceptually matched everyday natural-language rules.
- **Practice:** 1 unscored warm-up trial (`P01`, Museum Ticket Fares) with explanatory feedback.
- **Measured Trials (16):** 8 `unified` + 8 `side_by_side` per participant, with 4 clean (`yes`) and 4 unintended-change (`no`) scenarios in each layout.
- **Counterbalancing:** Alternating `AB` / `BA` assignment within each track + per-participant randomized presentation order.
- **Timing:** Measured via `performance.now()` from task render to submission, with an interstitial pause screen between tasks so breaks do not inflate task times.

## Running Tests

```bash
python3 -m unittest discover -s tests -v
```

## Running the Statistical Analysis

1. Download **Trials CSV (Clean)** (`experiment_trials.csv`) from `/admin`.
2. Run:
   ```bash
   python3 analysis/analyze.py --input path/to/experiment_trials.csv --outdir analysis/output
   ```
   *(If participants returned individual CSVs from local runs, put them in one folder and run `--input-dir path/to/folder` instead.)*
3. Inspect `analysis/output/analysis_report.md`, `summary_stats.csv`, and the 4 generated PNG plots (`fig1_...png` to `fig4_...png`), then fill in the `[TODO]` sections of `report/report_draft.md` (and copy into your Google Docs template).
