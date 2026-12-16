# Does Diff Visualization Affect Change Review Effectiveness?

**Experiment 2, Experimentation & Evaluation 2026**

> **Note:** Sections 1–2 and Appendix A–C are pre-populated to match the exact implemented experiment. Fill in the `[TODO]` blocks in Abstract, Section 2.3 (Participants), Section 3 (Results), and Section 4 (Discussion) after collecting real participant data and running `python analysis/analyze.py`.

---

## Abstract

`[TODO: 120–130 words summarizing the goal, within-subject design across Code and Text tracks, N participants, key accuracy and response-time findings, and main conclusion.]`

---

## 1. Introduction

Software developers routinely review proposed modifications to source code (for example, in pull requests), and non-technical stakeholders similarly review edits to policies, rules, and specifications. Version-control and document-review platforms commonly display identical changes using either a **unified diff** (removed and added lines interleaved in a single column) or a **side-by-side diff** (original and modified versions placed in adjacent columns).

Although both visualizations present the exact same information, their spatial organization may influence cognitive load and visual scanning. In a unified diff, closely spaced `-` and `+` lines reduce eye-movement distance, whereas a side-by-side diff separates the "Before" and "After" states cleanly at the cost of scanning horizontally between columns. Understanding which layout helps reviewers spot unintended modifications—both accurately and quickly—can inform tool defaults and review workflows across both technical and non-technical populations.

In this controlled experiment, participants across two tracks (**Code** and **Text**) reviewed 16 short, domain-matched modification tasks—8 presented as unified diffs and 8 as side-by-side diffs—and judged whether each change implemented a natural-language request without introducing unintended edits.

### Hypotheses

* **$H_{1,\text{acc}}$ (Accuracy):** Diff visualization (`unified` vs. `side_by_side`) affects review accuracy (percentage of correctly judged tasks).
  * *Null hypothesis ($H_{0,\text{acc}}$):* Mean/median review accuracy does not differ between unified diff and side-by-side diff.
* **$H_{1,\text{time}}$ (Speed):** Diff visualization (`unified` vs. `side_by_side`) affects review response time (time in seconds to submit a correct judgment).
  * *Null hypothesis ($H_{0,\text{time}}$):* Mean/median response time does not differ between unified diff and side-by-side diff.

*(Two-tailed hypotheses are used because prior intuition supports plausible advantages for both layouts, and the welcome instructions avoid biasing participants toward either layout.)*

---

## 2. Method

### 2.1 Variables

**Independent variable(s):**

| Independent variable | Levels |
| --- | --- |
| Diff visualization (`diff_layout`) | `unified`, `side_by_side` |

**Dependent variable(s):**

| Dependent variable | Measurement Scale |
| --- | --- |
| Review accuracy (`accuracy_pct` per participant × layout; `is_correct` per trial) | Ratio (`0%–100%` participant summary) / Dichotomous (`0`/`1` per trial) |
| Response time (`response_time_ms`, aggregated via participant median on correct trials) | Ratio (milliseconds / seconds) |

**Control variable(s):**

| Control variable | Fixed Value |
| --- | --- |
| Scenario length & structure | 10 lines per snippet/rule set (6 lines in warm-up), matched 1-to-1 across tracks |
| Number of tasks per layout | 8 tasks per layout (4 clean `"yes"`, 4 with unintended change `"no"`) |
| Task question wording | Identical prompt: *"Does this modification implement the request without introducing any unintended changes?"* |
| Correctness feedback during measured tasks | Disabled (shown only on the 1 practice task) |
| Timing boundaries | Measured from task render (`requestAnimationFrame`) to answer click; inter-task breaks isolated on an interstitial screen |

**Blocking / Grouping variable(s):**

| Blocking variable | Levels |
| --- | --- |
| Participant track (`track`) | `code` (can comfortably read simple Python), `text` (everyday natural-language rules) |
| Counterbalancing form (`form_id`) | `AB` (Half A unified / Half B side-by-side), `BA` (Half A side-by-side / Half B unified) |

### 2.2 Design

* **Type of Study:** Experiment (Controlled Experiment)
* **Number of Factors:** Single-Factor Design on the manipulated factor (`diff_layout`), with `track` (`code` vs. `text`) acting as a blocking/cohort factor across two populations.
* **Between vs. Within:** Within-Subject Design (repeated measures) for `diff_layout`.

Every participant completes 16 measured tasks: 8 in `unified` and 8 in `side_by_side`. To prevent scenario difficulty from confounding the layout comparison, the 16 scenarios are split into two balanced halves (Half A: `S01–S08`, 4 clean + 4 faulty; Half B: `S09–S16`, 4 clean + 4 faulty), and participants within each track are alternately assigned to **Form AB** or **Form BA** (2-group crossover counterbalancing). Task presentation order is randomized per participant so that `unified` and `side_by_side` trials are interleaved, mitigating fatigue and learning effects.

```text
Participant ─▶ Self-assessed Track (Code / Text)
                  ├─▶ Form AB (50%): Half A [Unified] + Half B [Side-by-side] ──▶ Randomized Order (16 trials)
                  └─▶ Form BA (50%): Half A [Side-by-side] + Half B [Unified] ──▶ Randomized Order (16 trials)
```

### 2.3 Participants

`[TODO: Report total N completed participants (overall and per track: Code vs. Text), demographics (age_group, gender, background_field, programming_experience, diff_familiarity from experiment_participants.csv), recruitment method (e.g., classmates, friends, family, Prof. Bavota & Giuseppe Crupi), pilot testing with >=1 participant per track, and any exclusions (incomplete sessions, pilot runs).]`

### 2.4 Apparatus and Materials

* **Web Application:** Custom Flask + SQLite web application (`app.py`, `static/app.js`, `templates/index.html`) hosted at `[TODO: URL or local setup]` and backed by 16 paired scenarios (`scenarios.py`) plus 1 practice task (`P01`).
* **Diff Rendering:** Both layouts share identical color coding (soft red `#fcebea` for removed lines, soft green `#e7f6ec` for added lines, neutral white for unchanged lines). Code track uses monospace typography; Text track uses sans-serif typography for readability without programming familiarity.
* **Timing:** Client-side high-resolution timer (`performance.now()`) started on the first painted animation frame of each task and stopped upon button click or keyboard shortcut (`Y`/`N`).

### 2.5 Procedure

1. Participants open the study link, read neutral instructions, and provide informed consent.
2. They complete a brief anonymous background form and answer whether they can comfortably read simple Python code, which routes them to the `code` or `text` track under an anonymous ID (`P-XXXXXXXX`).
3. They complete 1 unscored practice task (`P01`, Museum Ticket Fares) with immediate explanatory feedback.
4. They complete all 16 measured tasks (`S01–S16`) in randomized order without feedback. Between tasks, an interstitial screen pauses timing until the participant clicks *Show Next Task*.
5. Upon finishing task 16, results are persisted server-side in SQLite and exportable to CSV for analysis (`analysis/analyze.py`).

---

## 3. Results

### 3.1 Visual Overview

`[TODO: Insert figures generated by analysis/analyze.py:]`
* `fig1_accuracy_boxplot.png` (Accuracy overall and by track)
* `fig2_rt_boxplot.png` (Participant median response time on correct trials, overall and by track)
* `fig3_speed_accuracy_tradeoff.png` (Speed–accuracy scatter plot)
* `fig4_paired_differences.png` (Distributions of within-subject paired differences)

### 3.2 Descriptive Statistics

`[TODO: Paste the table from analysis/output/summary_stats.csv / analysis_report.md reporting n, min, Q1, median, Q3, max, mean, and SD for each condition and track, and describe the numbers in plain English without interpretation.]`

*Response-time handling rule:* Accuracy is computed across all 16 valid trials per participant. For response time, incorrect answers are excluded from the primary speed metric (so fast errors do not artificially improve speed), trials `< 500 ms` or `> 120,000 ms` (2 minutes) are excluded as accidental taps or off-task interruptions, and participant-level speed is summarized using each participant's **median** response time per layout to limit right-skewness. `[TODO: Report exact counts of excluded incorrect and outlier trials from analysis_report.md.]`

### 3.3 Inferential Statistics

`[TODO: Report Shapiro–Wilk normality test on paired differences, Wilcoxon signed-rank test (and paired t-test where normality holds), effect size (Cohen's dz), and Mann–Whitney U track-moderation check from analysis_report.md, explaining each result in plain English.]`

---

## 4. Discussion

### 4.1 Compare Hypothesis to Results

`[TODO: Restate whether results support H1,acc and H1,time overall and within Code vs. Text tracks, and discuss potential reasons.]`

### 4.2 Limitations and Threats to Validity

* **Construct validity:** Short 10-line snippets isolate visual comparison but simplify real-world pull requests that span multiple files or complex control flow.
* **Internal validity:** Self-selection into `code` vs. `text` tracks reflects participant confidence rather than random assignment across tracks (though `diff_layout` is strictly within-subject and counterbalanced).
* **External validity:** Sample size (`N >= 20`) and convenience sampling limit broad generalization; `[TODO: add any session environment observations.]`

### 4.3 Conclusions

`[TODO: Concise takeaway summarizing the observed effect (or lack thereof) of unified vs. side-by-side diffs on review accuracy and speed.]`

---

## Appendix

### A. Materials & GenAI Usage Disclosure

* **Experimental Scenarios:** All 1 practice + 16 paired scenarios are stored in `scenarios.py`.
* **Consent & Instructions:** Shown verbatim in `templates/index.html`.
* **Use of GenAI Tools:** Generative AI (Antigravity / Gemini 4 Hydrogen) was used to assist in designing the 16 paired scenarios, implementing the Flask/SQLite web application (`app.py`, `static/app.js`, `templates/index.html`), writing the automated test suite (`tests/test_experiment.py`), building the Python statistical analysis pipeline (`analysis/analyze.py`), and structuring this report draft from the official template. All scenarios, counterbalancing logic, statistical test choices (paired t-test, Wilcoxon signed-rank, Shapiro–Wilk, Mann–Whitney U), and reported results were reviewed and verified by the group, and all participant data collection and interpretation remain our own responsibility.

### B. Reproduction Package / Raw Data

* Source code, scenarios, tests, and analysis script: included in the submitted reproduction package (`diff-effectiveness-experiment/`).
* Raw anonymized data files: `experiment_participants.csv` and `experiment_trials.csv` (exported from `/admin`).
* Re-run analysis: `python analysis/analyze.py --input experiment_trials.csv --outdir analysis/output`.
