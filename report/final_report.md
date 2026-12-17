# Does Diff Visualization Affect Change Review Effectiveness?

**Experiment 2, Experimentation & Evaluation 2026**

---

## Abstract

Software developers and non-technical reviewers frequently inspect proposed modifications using either a **unified diff** (interleaved `-`/`+` lines in one column) or a **side-by-side diff** (Before and After in adjacent columns). We conducted a counterbalanced, within-subject controlled experiment across two tracks—**Code** (short Python snippets) and **Text** (everyday rules)—to evaluate whether diff layout affects review accuracy and speed. Nine participants ($n = 3$ Code, $n = 6$ Text; $144$ trials) each judged 16 paired 10-line scenarios (8 unified, 8 side-by-side). Overall accuracy was high in both layouts (unified: mean $94.44\%$, median $100.00\%$; side-by-side: mean $97.22\%$, median $100.00\%$), while correct-trial median response time was slightly faster in unified ($2.57\text{ s}$) than side-by-side ($3.05\text{ s}$). Neither difference was statistically significant (Wilcoxon $p = 0.50$ for accuracy; paired $t$-test $p = 0.25$, Wilcoxon $p = 0.20$ for speed). With $N = 9$, the study lacks statistical power to reject either null hypothesis.

---

## 1. Introduction

Inspecting proposed changes to source code or structured rules is a routine verification task. Tools such as GitHub display identical edits either as a **unified diff**, where removed (`-`) and added (`+`) lines are stacked in a single column, or as a **side-by-side diff**, where the original and modified versions appear in adjacent *Before* and *After* columns.

Because the two visualizations present identical information in different spatial arrangements, they may affect how accurately and quickly reviewers detect unintended modifications. Unified diffs keep old and new lines vertically close, reducing horizontal eye movement, whereas side-by-side diffs preserve the unbroken structure of both versions at the cost of scanning across two columns.

To test whether visualization layout affects review effectiveness across both technical and non-technical populations, we designed and ran a within-subject controlled experiment supporting two matched tracks (**Code** and **Text**). Each participant reviewed 16 short 10-line scenarios—8 in unified layout and 8 in side-by-side layout—and judged whether each edit satisfied a natural-language change request without introducing unintended modifications.

### Hypotheses

* **$H_{1,\text{acc}}$ (Accuracy):** Diff visualization (`unified` vs. `side_by_side`) affects review accuracy (percentage of correctly judged tasks).
  * *Null hypothesis ($H_{0,\text{acc}}$):* Review accuracy does not differ between unified diff and side-by-side diff.
* **$H_{1,\text{time}}$ (Speed):** Diff visualization (`unified` vs. `side_by_side`) affects review response time (participant median time in seconds on correctly answered tasks).
  * *Null hypothesis ($H_{0,\text{time}}$):* Response time does not differ between unified diff and side-by-side diff.

*(Two-tailed hypotheses were formulated ahead of data collection, and participant instructions avoided suggesting that either layout should perform better.)*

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
| Review accuracy (`accuracy_pct` per participant $\times$ layout; `is_correct` per trial) | Ratio (`0%–100%`) / Dichotomous (`0`/`1` per trial) |
| Response time (`response_time_ms`, summarized via participant median on correct trials) | Ratio (milliseconds / seconds) |

**Control variable(s):**

| Control variable | Fixed Value |
| --- | --- |
| Scenario length & structure | 10 lines per measured scenario (8 lines Code / 6 lines Text in warm-up), matched line-for-line across tracks |
| Tasks per layout | 8 per layout (4 clean `"yes"`, 4 with unintended change `"no"`) |
| Question wording | *"Does this modification implement the request without introducing any unintended changes?"* |
| Correctness feedback during measured tasks | Disabled (neutral walkthrough shown only on the 1 unscored warm-up) |
| Timing boundaries | Measured via `performance.now()` from task render (`requestAnimationFrame`) to answer click/keypress |

**Blocking / Grouping variable(s):**

| Blocking variable | Levels |
| --- | --- |
| Participant track (`track`) | `code` (comfortable reading simple Python), `text` (everyday rules) |
| Counterbalancing form (`form_id`) | `AB` (Half A unified / Half B side-by-side), `BA` (Half A side-by-side / Half B unified) |

### 2.2 Design

* **Type of Study:** Experiment (Controlled Experiment)
* **Number of Factors:** Single-Factor Design on `diff_layout`, with `track` (`code` vs. `text`) as a blocking/cohort variable.
* **Between vs. Within:** Within-Subject Design (repeated measures) on `diff_layout`.

Every participant completed 16 measured tasks: 8 with `unified` and 8 with `side_by_side`. The 16 scenarios were partitioned into two balanced halves (Half A: `S01–S08`, 4 clean + 4 faulty; Half B: `S09–S16`, 4 clean + 4 faulty) and counterbalanced via two crossover forms (**AB** vs. **BA**) so every scenario appeared equally often in both layouts across participants. Trial presentation order was randomized independently for each participant to interleave both layouts and mitigate learning or fatigue effects.

```text
Participant ─▶ Self-assessed Track (Code / Text)
                  ├─▶ Form AB (~50%): Half A [Unified] + Half B [Side-by-side] ──▶ Randomized Order (16 trials)
                  └─▶ Form BA (~50%): Half A [Side-by-side] + Half B [Unified] ──▶ Randomized Order (16 trials)
```

### 2.3 Participants

We recruited **$N = 9$ non-pilot participants** who completed all 16 tasks ($144$ measured trials in total), alongside $1$ pilot session (`P-8A429321`, excluded from all analyses) used to verify end-to-end data collection on both tracks. Prof. Gabriele Bavota and Giuseppe Crupi were invited via email with the live study link.

* **Track allocation:** $3$ participants in the **Code track** (`AB`: $1$, `BA`: $2$) and $6$ participants in the **Text track** (`AB`: $3$, `BA`: $3$).
* **Demographics:** $6$ men, $3$ women; $8$ aged `18–24`, $1$ aged `45–54`. Academic/professional backgrounds comprised $5$ Business/Economics/Finance, $3$ Computer Science/Software Engineering, and $1$ Humanities/Social Sciences/Law.
* **Experience:** Programming experience was `none` ($3$), `< 1 year` ($2$), `1–3 years` ($2$), and `> 3 years` ($2$). Diff-tool familiarity was `never` ($5$), `rarely` ($1$), `occasionally` ($2$), and `regularly` ($1$). All $9$ participants completed the study in English.
* **Recruitment:** Convenience sampling among university peers and contacts via the shared web link; participants chose between the everyday-rules and Python-code versions on the background screen.

### 2.4 Apparatus and Materials

* **Web Application:** Static HTML/CSS/JavaScript web application hosted on GitHub Pages (`https://bonoem.github.io/diff-effectiveness-experiment/`, source repository: `https://github.com/bonoem/diff-effectiveness-experiment`), persisting completed 16-trial sessions to a Google Sheet via a Google Apps Script web endpoint and saving intermediate progress in `localStorage`.
* **Materials:** 1 warm-up scenario (`P01`, Museum Ticket Fares) and 16 measured 10-line scenarios (`S01–S16`) covering everyday domains (library loans, shipping, parking, conference tickets, gym terms, restaurant fees, airline baggage, grading, hotel booking, mobile plans, café rewards, warehouse stock, rail extras, cloud storage, pool hours, car rental). Each faulty (`no`) scenario injected one unintended edit—either on a distant line, a boundary flip (`>=` to `>`), or a policy limit—while clean (`yes`) scenarios mixed 1-line and requested 2-line modifications so participants could not rely on counting changed lines.
* **Visual Styling & Timing:** Both layouts used identical color cues (soft red `#fef2f2` for removed/before-changed lines, soft green `#ecfdf5` for added/after-changed lines). Client-side timing used `performance.now()` starting on the painted animation frame of each task and stopping on button click or keyboard input (`Y`/`N`), ignoring accidental double-taps `< 250 ms`.

### 2.5 Procedure

1. Participants opened the study link, selected English or Italian, read the neutral overview, and checked informed consent.
2. They filled in the anonymous background form and chose either *Everyday rules* (`text`) or *Simple Python code* (`code`).
3. They completed 1 unscored warm-up example (`P01`) followed by a neutral walkthrough explanation without right/wrong grading.
4. They completed all 16 measured tasks in randomized order without correctness feedback, transitioning immediately from each answer to the next task.
5. Upon completing task 16, their anonymized trial records were uploaded automatically.

---

## 3. Results

### 3.1 Visual Overview

The four figures below (generated by `analysis/analyze.py` in `analysis/output/`) summarize participant-level accuracy, correct-trial median response time, the speed–accuracy relationship, and within-subject paired differences (`Side-by-side − Unified`):

* **Figure 1 (`analysis/output/fig1_accuracy_boxplot.png`):** Boxplots of accuracy (%) overall and split by track.
* **Figure 2 (`analysis/output/fig2_rt_boxplot.png`):** Boxplots of participant median response time (s) on correct trials overall and split by track.
* **Figure 3 (`analysis/output/fig3_speed_accuracy_tradeoff.png`):** Scatter plot of median response time vs. accuracy per participant and layout.
* **Figure 4 (`analysis/output/fig4_paired_differences.png`):** Histograms of within-subject paired differences (`Side-by-side − Unified`).

### 3.2 Descriptive Statistics

For **accuracy**, all $144$ valid trials were included. For **response time**, we excluded incorrect trials ($6 / 144 = 4.2\%$) from the primary speed metric so fast errors do not inflate speed, checked for ultra-fast (`< 0.5 s`, $0$ trials) or unusually long (`> 120 s`, $0$ trials) outliers, and summarized each participant's speed per layout using their **median** response time to limit skewness.

| Scope | Metric | Layout | $n$ | Min | Q1 | Median | Q3 | Max | Mean | SD |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Overall | Accuracy (%) | `unified` | 9 | 87.50 | 87.50 | 100.00 | 100.00 | 100.00 | 94.44 | 6.59 |
| Overall | Accuracy (%) | `side_by_side` | 9 | 87.50 | 100.00 | 100.00 | 100.00 | 100.00 | 97.22 | 5.51 |
| Overall | Median RT (s, correct) | `unified` | 9 | 1.55 | 1.83 | 2.48 | 2.65 | 5.36 | 2.57 | 1.15 |
| Overall | Median RT (s, correct) | `side_by_side` | 9 | 2.39 | 2.50 | 2.69 | 3.07 | 5.37 | 3.05 | 0.97 |
| Code Track | Accuracy (%) | `unified` | 3 | 100.00 | 100.00 | 100.00 | 100.00 | 100.00 | 100.00 | 0.00 |
| Code Track | Accuracy (%) | `side_by_side` | 3 | 100.00 | 100.00 | 100.00 | 100.00 | 100.00 | 100.00 | 0.00 |
| Code Track | Median RT (s, correct) | `unified` | 3 | 1.73 | 2.10 | 2.48 | 2.57 | 2.65 | 2.29 | 0.49 |
| Code Track | Median RT (s, correct) | `side_by_side` | 3 | 2.44 | 2.47 | 2.50 | 2.63 | 2.76 | 2.57 | 0.17 |
| Text Track | Accuracy (%) | `unified` | 6 | 87.50 | 87.50 | 87.50 | 96.88 | 100.00 | 91.67 | 6.45 |
| Text Track | Accuracy (%) | `side_by_side` | 6 | 87.50 | 90.62 | 100.00 | 100.00 | 100.00 | 95.83 | 6.45 |
| Text Track | Median RT (s, correct) | `unified` | 6 | 1.55 | 1.86 | 2.30 | 2.85 | 5.36 | 2.71 | 1.40 |
| Text Track | Median RT (s, correct) | `side_by_side` | 6 | 2.39 | 2.55 | 2.88 | 3.59 | 5.37 | 3.30 | 1.13 |

In plain English, participants answered very accurately in both layouts: at least half of the participants achieved $100\%$ accuracy on both `unified` and `side_by_side`, and no participant scored below $87.5\%$ ($7/8$ correct). In the Text track, average accuracy was slightly higher in `side_by_side` ($95.83\%$) than `unified` ($91.67\%$), while all $3$ Code-track participants scored $100\%$ in both layouts. Conversely, typical response times were slightly shorter in `unified` (overall median $2.48\text{ s}$, mean $2.57\text{ s}$) than in `side_by_side` (overall median $2.69\text{ s}$, mean $3.05\text{ s}$).

### 3.3 Inferential Statistics

Because `diff_layout` is a within-subject factor, we tested the paired differences (`side_by_side − unified`) per participant. We checked normality of the paired differences with the Shapiro–Wilk test, and computed both a **paired $t$-test** (with Cohen's $d_z$) and the non-parametric **Wilcoxon signed-rank test** (appropriate for small samples and skewed or tied discrete accuracy scores).

* **Accuracy (Overall, $n = 9$):** Paired differences strongly violated normality (Shapiro–Wilk $W = 0.5358$, $p < 0.0001$, due to $7$ of $9$ participants having $0$ difference). The Wilcoxon signed-rank test showed no statistically significant difference ($W = 0.0$, $p = 0.5000$; paired $t = 1.5119$, $p = 0.1690$, $d_z = 0.5040$). Within-track tests were likewise non-significant (Code $n = 3$: $p = 1.0000$; Text $n = 6$: Wilcoxon $p = 0.5000$, paired $t = 1.5811$, $p = 0.1747$).
* **Response Time on Correct Trials (Overall, $n = 9$):** Paired RT differences did not significantly depart from normality (Shapiro–Wilk $W = 0.9517$, $p = 0.7087$). Neither the paired $t$-test ($t = 1.2438$, $p = 0.2488$, $d_z = 0.4146$) nor the Wilcoxon signed-rank test ($W = 11.0$, $p = 0.2031$) detected a statistically significant difference. Subgroup tests were also non-significant (Code $n = 3$: paired $t = 0.7354$, $p = 0.5386$, Wilcoxon $p = 0.7500$; Text $n = 6$: paired $t = 1.0236$, $p = 0.3530$, Wilcoxon $p = 0.3125$). Including all trials regardless of correctness yielded the same conclusion (Overall $n = 9$: paired $t = 0.9998$, $p = 0.3467$, Wilcoxon $p = 0.2031$).
* **Track Moderation (Code vs. Text):** A two-sided Mann–Whitney $U$ test on the paired differences showed no significant difference between tracks for accuracy ($U = 6.00$, $p = 0.3730$) or response time ($U = 6.00$, $p = 0.5476$).

In plain English, none of the observed differences in accuracy or speed are large or consistent enough across our $9$ participants to rule out random variation ($p > 0.05$ across all tests).

---

## 4. Discussion

### 4.1 Compare Hypothesis to Results

Neither **$H_{1,\text{acc}}$** nor **$H_{1,\text{time}}$** is supported by our data: we fail to reject both $H_{0,\text{acc}}$ and $H_{0,\text{time}}$. Numerically, participants in the Text track were slightly more accurate with `side_by_side` ($95.83\%$ vs. $91.67\%$) but slightly faster with `unified` ($2.71\text{ s}$ vs. $3.30\text{ s}$), hinting at a mild speed–accuracy tradeoff where unified diffs allow faster vertical scanning of adjacent `-`/`+` lines while side-by-side diffs make it marginally easier to verify unchanged lines. Notably, all $6$ errors occurred in the Text track and every single one was a false alarm (`expected_answer = yes`, `participant_answer = no`), with $5$ of $6$ occurring on scenarios that requested two changes (`S03`, `S05`, `S11`, `S13`).

### 4.2 Limitations and Threats to Validity

* **Statistical power / Sample size (Conclusion validity):** Our sample ($N = 9$: $3$ Code, $6$ Text) is below the suggested target of $20$ participants ($10$ per cohort), leaving the study underpowered to detect small-to-medium effects.
* **Ceiling effect (Construct validity):** Even at 10 lines per scenario, accuracy clustered at $87.5\%–100\%$, compressing differences between layouts. Larger multi-hunk diffs or multi-file changes would likely produce stronger separation.
* **Self-selection across tracks (Internal validity):** Participants self-selected into Code vs. Text tracks (e.g., one `cs_se` participant with 1–3 years of experience opted into Text). While this does not confound the within-subject `diff_layout` comparison, it limits direct between-track generalizations.
* **External validity:** Convenience sampling yielded mostly 18–24 university students and all sessions were run remotely/unsupervised in English, which limits generalization to broader populations or industrial code reviews.

Future work should recruit at least $20–30$ participants per track and include longer, multi-hunk diffs to avoid ceiling effects.

### 4.3 Conclusions

In this controlled within-subject study ($N = 9$, $144$ trials), unified and side-by-side diffs yielded comparable review accuracy ($94.44\%$ vs. $97.22\%$) and response times ($2.57\text{ s}$ vs. $3.05\text{ s}$), with no statistically significant advantage for either visualization. While small sample size limits definitive claims, the experimental platform, counterbalanced design, and open reproduction package provide a reusable foundation for larger follow-up runs.

---

## Appendix

### A. Materials & GenAI Usage Disclosure

* **Apparatus & Scenarios:** Full source code, 16 paired scenarios (`scenarios.py`), consent wording (`docs/index.html`), and analysis script (`analysis/analyze.py`) are available at `https://github.com/bonoem/diff-effectiveness-experiment`.
* **Use of GenAI Tools:** Generative AI (Antigravity / Gemini 4 Hydrogen) was used to assist in drafting the 16 paired Code/Text scenarios (`scenarios.py`), implementing the Flask and GitHub Pages web applications (`app.py`, `docs/`), writing the automated unit test suite (`tests/test_experiment.py`), building the Python analysis and plotting pipeline (`analysis/analyze.py`), and structuring this report from the official template. All experimental design choices, scenario checks, statistical test selections (paired $t$-test, Wilcoxon signed-rank, Shapiro–Wilk, Mann–Whitney $U$), and interpretation of the real participant data remain our own responsibility.

### B. Reproduction Package & Raw Data Summary

Clean non-pilot trial data ($N = 9$ participants, $144$ rows) is stored in `analysis/clean_trials.csv` (and can be re-analyzed via `python3 analysis/analyze.py --input analysis/clean_trials.csv --outdir analysis/output`). Participant-level summary:

| Participant | Track | Form | Gender | Age | Field | Prog. Exp. | Diff Fam. | Correct / 16 | Acc. (%) | Median RT (s) |
| --- | --- | --- | --- | --- | --- | --- | --- | ---: | ---: | ---: |
| `P-AB3647B8` | `text` | `BA` | `woman` | `18-24` | `business_econ` | `lt_1yr` | `never` | 16 / 16 | 100.00 | 5.13 |
| `P-144573B6` | `code` | `BA` | `man` | `18-24` | `cs_se` | `gt_3yr` | `regularly` | 16 / 16 | 100.00 | 2.50 |
| `P-4AEAC152` | `text` | `AB` | `man` | `18-24` | `cs_se` | `1_3yr` | `occasionally` | 14 / 16 | 87.50 | 2.32 |
| `P-627626DB` | `text` | `BA` | `man` | `18-24` | `business_econ` | `1_3yr` | `rarely` | 15 / 16 | 93.75 | 3.34 |
| `P-1C72271D` | `code` | `AB` | `woman` | `18-24` | `cs_se` | `gt_3yr` | `occasionally` | 16 / 16 | 100.00 | 2.02 |
| `P-DB55F2E8` | `text` | `AB` | `woman` | `18-24` | `business_econ` | `none` | `never` | 15 / 16 | 93.75 | 2.04 |
| `P-1FAB4B04` | `text` | `BA` | `man` | `18-24` | `business_econ` | `none` | `never` | 14 / 16 | 87.50 | 2.24 |
| `P-75A7BD72` | `text` | `AB` | `man` | `45-54` | `humanities_social` | `none` | `never` | 16 / 16 | 100.00 | 2.97 |
| `P-A2F7592E` | `code` | `BA` | `man` | `18-24` | `business_econ` | `lt_1yr` | `never` | 16 / 16 | 100.00 | 2.48 |
