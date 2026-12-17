"""Build a clean, template-aligned PDF report directly from the verified data & plots."""

from __future__ import annotations

import base64
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "analysis" / "output"
REPORT_DIR = ROOT / "report"


def img_data_uri(path: Path) -> str:
    b64 = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:image/png;base64,{b64}"


def main() -> None:
    fig1 = img_data_uri(OUT_DIR / "fig1_accuracy_boxplot.png")
    fig2 = img_data_uri(OUT_DIR / "fig2_rt_boxplot.png")
    fig3 = img_data_uri(OUT_DIR / "fig3_speed_accuracy_tradeoff.png")
    fig4 = img_data_uri(OUT_DIR / "fig4_paired_differences.png")

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Does Diff Visualization Affect Change Review Effectiveness?</title>
<style>
  @page {{
    size: A4;
    margin: 18mm 18mm 18mm 18mm;
  }}
  body {{
    font-family: "Georgia", "Times New Roman", serif;
    color: #111827;
    font-size: 10.5pt;
    line-height: 1.48;
    margin: 0;
    padding: 0;
  }}
  .doc-header {{
    border-bottom: 2px solid #1e293b;
    padding-bottom: 10px;
    margin-bottom: 16px;
  }}
  .doc-title {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    font-size: 19pt;
    font-weight: 700;
    color: #0f172a;
    margin: 0 0 4px 0;
    line-height: 1.2;
  }}
  .doc-subtitle {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    font-size: 10.5pt;
    color: #475569;
    margin: 0;
  }}
  .doc-author {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    font-size: 10pt;
    color: #1e293b;
    margin: 6px 0 0 0;
    font-weight: 600;
  }}
  h1, h2, h3 {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    color: #0f172a;
    page-break-after: avoid;
  }}
  h1 {{
    font-size: 13.5pt;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 3px;
    margin: 18px 0 8px 0;
  }}
  h2 {{
    font-size: 11.2pt;
    margin: 13px 0 6px 0;
  }}
  p {{
    margin: 0 0 8px 0;
    text-align: justify;
  }}
  ul {{
    margin: 4px 0 10px 0;
    padding-left: 18px;
  }}
  li {{
    margin-bottom: 4px;
  }}
  code {{
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 9pt;
    background: #f1f5f9;
    padding: 1px 4px;
    border-radius: 3px;
  }}
  .abstract-box {{
    background: #f8fafc;
    border-left: 3px solid #2563eb;
    padding: 10px 14px;
    margin-bottom: 14px;
  }}
  .abstract-box h1 {{
    border: none;
    margin: 0 0 4px 0;
    padding: 0;
    font-size: 11.5pt;
  }}
  .hyp-box {{
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    padding: 10px 14px;
    margin: 10px 0;
    page-break-inside: avoid;
  }}
  table {{
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0 12px 0;
    font-size: 9pt;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    page-break-inside: avoid;
  }}
  th, td {{
    border: 1px solid #cbd5e1;
    padding: 5px 7px;
    text-align: left;
  }}
  th {{
    background: #f1f5f9;
    font-weight: 600;
    color: #1e293b;
  }}
  .num {{
    text-align: right;
  }}
  .nowrap {{
    white-space: nowrap;
  }}
  .check-grid {{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin: 8px 0 12px 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    font-size: 9pt;
    page-break-inside: avoid;
  }}
  .check-card {{
    border: 1px solid #cbd5e1;
    border-radius: 5px;
    padding: 8px 10px;
    background: #f8fafc;
  }}
  .check-card strong {{
    display: block;
    margin-bottom: 4px;
    color: #0f172a;
  }}
  .diagram-wrap {{
    text-align: center;
    margin: 10px 0 14px 0;
    page-break-inside: avoid;
  }}
  .fig-grid {{
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
    margin: 8px 0 12px 0;
  }}
  .fig-card {{
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 8px;
    background: #fff;
    page-break-inside: avoid;
    text-align: center;
  }}
  .fig-card img {{
    width: 100%;
    max-width: 100%;
    height: auto;
    display: block;
    margin: 0 auto;
  }}
  .fig-cap {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    font-size: 8.8pt;
    color: #475569;
    margin-top: 5px;
  }}
  .page-break {{
    page-break-before: always;
  }}
</style>
</head>
<body>

  <header class="doc-header">
    <div class="doc-title">Does Diff Visualization Affect Change Review Effectiveness?</div>
    <div class="doc-subtitle">Experiment 2, Experimentation &amp; Evaluation 2026 &mdash; Università della Svizzera italiana (USI)</div>
    <div class="doc-author">Emanuele Bono (<code>bonoe@usi.ch</code>)</div>
  </header>

  <section class="abstract-box">
    <h1>Abstract</h1>
    <p style="margin-bottom: 0;">
      Software developers and non-technical reviewers frequently inspect proposed modifications using either a
      <strong>unified diff</strong> (interleaved <code>-</code>/<code>+</code> lines in one column) or a
      <strong>side-by-side diff</strong> (Before and After in adjacent columns). We conducted a counterbalanced,
      within-subject controlled experiment across two tracks&mdash;<strong>Code</strong> (short Python snippets) and
      <strong>Text</strong> (everyday rules)&mdash;to evaluate whether diff layout affects review accuracy and speed.
      Nine participants (<em>n</em> = 3 Code, <em>n</em> = 6 Text; 144 trials) each judged 16 paired 10-line scenarios
      (8 unified, 8 side-by-side). Overall accuracy was high in both layouts (unified: mean 94.44%, median 100.00%;
      side-by-side: mean 97.22%, median 100.00%), while correct-trial median response time was slightly faster in
      unified (2.57 s) than side-by-side (3.05 s). Neither difference was statistically significant (Wilcoxon
      <em>p</em> = 0.50 for accuracy; paired <em>t</em>-test <em>p</em> = 0.25, Wilcoxon <em>p</em> = 0.20 for speed).
      With <em>N</em> = 9, the study lacks statistical power to reject either null hypothesis.
    </p>
  </section>

  <h1>1. Introduction</h1>
  <p>
    Inspecting proposed changes to source code or structured rules is a routine verification task. Tools such as
    GitHub display identical edits either as a <strong>unified diff</strong>, where removed (<code>-</code>) and added
    (<code>+</code>) lines are stacked in a single column, or as a <strong>side-by-side diff</strong>, where the
    original and modified versions appear in adjacent <em>Before</em> and <em>After</em> columns.
  </p>
  <p>
    Because the two visualizations present identical information in different spatial arrangements, they may affect
    how accurately and quickly reviewers detect unintended modifications. Unified diffs keep old and new lines vertically
    close, reducing horizontal eye movement, whereas side-by-side diffs preserve the unbroken structure of both versions
    at the cost of scanning across two columns.
  </p>
  <p>
    To investigate whether visualization layout affects review effectiveness across both technical and non-technical
    populations, we designed and ran a within-subject controlled experiment supporting two matched tracks
    (<strong>Code</strong> and <strong>Text</strong>). Each participant reviewed 16 short 10-line scenarios&mdash;8 in
    unified layout and 8 in side-by-side layout&mdash;and judged whether each edit implemented a natural-language change
    request without introducing unintended modifications.
  </p>

  <div class="hyp-box">
    <strong>Hypotheses (formulated prior to data collection):</strong>
    <ul style="margin-bottom: 0;">
      <li><strong>H<sub>1,acc</sub> (Accuracy):</strong> Diff visualization (<code>unified</code> vs. <code>side_by_side</code>) affects review accuracy (percentage of correctly judged tasks). <em>Null hypothesis (H<sub>0,acc</sub>):</em> Review accuracy does not differ between unified diff and side-by-side diff.</li>
      <li><strong>H<sub>1,time</sub> (Speed):</strong> Diff visualization (<code>unified</code> vs. <code>side_by_side</code>) affects review response time (participant median time in seconds on correctly answered tasks). <em>Null hypothesis (H<sub>0,time</sub>):</em> Response time does not differ between unified diff and side-by-side diff.</li>
    </ul>
  </div>

  <h1>2. Method</h1>

  <h2>2.1 Variables</h2>
  <table>
    <thead><tr><th style="width: 38%;">Independent variable</th><th>Levels</th></tr></thead>
    <tbody><tr><td>Diff visualization (<code>diff_layout</code>)</td><td><code>unified</code>, <code>side_by_side</code></td></tr></tbody>
  </table>

  <table>
    <thead><tr><th style="width: 38%;">Dependent variable</th><th>Measurement Scale</th></tr></thead>
    <tbody>
      <tr><td>Review accuracy (<code>accuracy_pct</code> per participant &times; layout; <code>is_correct</code> per trial)</td><td>Ratio (0%&ndash;100% participant summary) / Dichotomous (0/1 per trial)</td></tr>
      <tr><td>Response time (<code>response_time_ms</code>, participant median on correct trials)</td><td>Ratio (milliseconds / seconds)</td></tr>
    </tbody>
  </table>

  <table>
    <thead><tr><th style="width: 38%;">Control variable</th><th>Fixed Value</th></tr></thead>
    <tbody>
      <tr><td>Scenario length &amp; structure</td><td>10 lines per measured scenario (8 Code / 6 Text in warm-up), matched 1-to-1 across tracks</td></tr>
      <tr><td>Tasks per layout</td><td>8 per layout (4 clean <code>yes</code>, 4 with unintended change <code>no</code>)</td></tr>
      <tr><td>Question wording</td><td><em>&ldquo;Does this modification implement the request without introducing any unintended changes?&rdquo;</em></td></tr>
      <tr><td>Feedback during measured tasks</td><td>Disabled (neutral walkthrough shown only on the 1 unscored warm-up)</td></tr>
      <tr><td>Timing boundaries</td><td><code>performance.now()</code> from task render (<code>requestAnimationFrame</code>) to answer click/keypress</td></tr>
    </tbody>
  </table>

  <table>
    <thead><tr><th style="width: 38%;">Blocking / Grouping variable</th><th>Levels</th></tr></thead>
    <tbody>
      <tr><td>Participant track (<code>track</code>)</td><td><code>code</code> (comfortable reading simple Python), <code>text</code> (everyday rules)</td></tr>
      <tr><td>Counterbalancing form (<code>form_id</code>)</td><td><code>AB</code> (Half A unified / Half B side-by-side), <code>BA</code> (Half A side-by-side / Half B unified)</td></tr>
    </tbody>
  </table>

  <h2>2.2 Design</h2>
  <div class="check-grid">
    <div class="check-card">
      <strong>Type of Study</strong>
      &#9744; Observational Study<br/>
      &#9744; Quasi-Experiment<br/>
      &#9745; <strong>Experiment</strong>
    </div>
    <div class="check-card">
      <strong>Number of Factors</strong>
      &#9745; <strong>Single-Factor Design</strong> (<code>diff_layout</code>; blocked by <code>track</code>)<br/>
      &#9744; Multi-Factor Design
    </div>
    <div class="check-card">
      <strong>Between vs. Within</strong>
      &#9744; Between Group Design<br/>
      &#9745; <strong>Within Subject Design</strong> (repeated measures)
    </div>
  </div>
  <p>
    Every participant completed 16 measured tasks: 8 in <code>unified</code> and 8 in <code>side_by_side</code>. To avoid
    scenario-difficulty confounding, the 16 scenarios were partitioned into two balanced halves (Half A: <code>S01&ndash;S08</code>,
    4 clean + 4 faulty; Half B: <code>S09&ndash;S16</code>, 4 clean + 4 faulty) and counterbalanced across two crossover
    forms (<strong>AB</strong> vs. <strong>BA</strong>). Within each participant, the 16 tasks were presented in an
    independently randomized order so both layouts were interleaved, mitigating learning and fatigue effects.
  </p>

  <div class="diagram-wrap">
    <svg width="620" height="106" viewBox="0 0 620 106" xmlns="http://www.w3.org/2000/svg" style="max-width: 100%; height: auto;">
      <rect x="6" y="33" width="112" height="40" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="1.3"/>
      <text x="62" y="51" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">Participant</text>
      <text x="62" y="65" font-family="Arial, sans-serif" font-size="9" text-anchor="middle" fill="#475569">(Code / Text track)</text>

      <line x1="118" y1="53" x2="162" y2="27" stroke="#475569" stroke-width="1.3"/>
      <line x1="118" y1="53" x2="162" y2="79" stroke="#475569" stroke-width="1.3"/>

      <rect x="162" y="8" width="262" height="38" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
      <text x="293" y="25" font-family="Arial, sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#1e3a8a">Form AB (~50% within each track)</text>
      <text x="293" y="38" font-family="Arial, sans-serif" font-size="9" text-anchor="middle" fill="#1e40af">Half A: Unified (8) + Half B: Side-by-side (8)</text>

      <rect x="162" y="60" width="262" height="38" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.3"/>
      <text x="293" y="77" font-family="Arial, sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">Form BA (~50% within each track)</text>
      <text x="293" y="90" font-family="Arial, sans-serif" font-size="9" text-anchor="middle" fill="#334155">Half A: Side-by-side (8) + Half B: Unified (8)</text>

      <line x1="424" y1="27" x2="464" y2="53" stroke="#475569" stroke-width="1.3"/>
      <line x1="424" y1="79" x2="464" y2="53" stroke="#475569" stroke-width="1.3"/>

      <rect x="464" y="30" width="150" height="46" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.3"/>
      <text x="539" y="50" font-family="Arial, sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#14532d">Randomized Order</text>
      <text x="539" y="64" font-family="Arial, sans-serif" font-size="9" text-anchor="middle" fill="#166534">16 tasks &rarr; Acc. &amp; RT</text>
    </svg>
  </div>

  <h2>2.3 Participants</h2>
  <p>
    We collected <strong><em>N</em> = 9 non-pilot participants</strong> who completed all 16 trials (144 trials total),
    excluding 1 pilot session (<code>P-8A429321</code>) used to verify end-to-end logging. Prof. Gabriele Bavota
    and Giuseppe Crupi were invited via email with the live study link.
  </p>
  <ul>
    <li><strong>Tracks &amp; counterbalancing:</strong> 3 in the <strong>Code track</strong> (<code>AB</code>: 1, <code>BA</code>: 2) and 6 in the <strong>Text track</strong> (<code>AB</code>: 3, <code>BA</code>: 3).</li>
    <li><strong>Demographics:</strong> 6 men, 3 women; 8 aged 18&ndash;24, 1 aged 45&ndash;54; backgrounds in Business/Economics/Finance (5), Computer Science/Software Engineering (3), and Humanities/Social Sciences/Law (1).</li>
    <li><strong>Experience:</strong> Programming experience was <code>none</code> (3), <code>&lt; 1 year</code> (2), <code>1&ndash;3 years</code> (2), and <code>&gt; 3 years</code> (2). Diff-tool familiarity was <code>never</code> (5), <code>rarely</code> (1), <code>occasionally</code> (2), and <code>regularly</code> (1). All 9 completed the session in English.</li>
    <li><strong>Recruitment:</strong> Convenience sampling among university students and contacts via the shared web link; participants chose their track based on comfort reading simple Python code.</li>
  </ul>

  <h2>2.4 Apparatus and Materials</h2>
  <p>
    The study ran as a bilingual (English/Italian) static HTML/CSS/JavaScript web application hosted on GitHub Pages
    (<code>https://bonoem.github.io/diff-effectiveness-experiment/</code>; source:
    <code>https://github.com/bonoem/diff-effectiveness-experiment</code>), posting completed 16-trial sessions to a
    Google Sheet via Google Apps Script and persisting in-progress state in <code>localStorage</code>. Scenarios
    comprised 1 warm-up (<code>P01</code>) and 16 10-line scenarios (<code>S01&ndash;S16</code>) across everyday domains
    (library loans, shipping, parking, conference tickets, gym, restaurant, airline, grading, hotel, mobile, caf&eacute;,
    warehouse, rail, cloud storage, pool, car rental). Faulty (<code>no</code>) scenarios injected one unintended change
    (distant line edit, boundary flip <code>&gt;=</code> to <code>&gt;</code>, or altered rule), while clean (<code>yes</code>)
    scenarios mixed 1-line and requested 2-line edits. Both layouts used identical color highlights (soft red
    <code>#fef2f2</code> removed/before, soft green <code>#ecfdf5</code> added/after). Response time was recorded
    client-side via <code>performance.now()</code> from painted task render to click/keypress (<code>Y</code>/<code>N</code>),
    ignoring accidental taps &lt; 250 ms.
  </p>

  <h2>2.5 Procedure</h2>
  <p>
    Participants opened the link, selected EN or IT, read neutral instructions, and checked informed consent. After a
    short anonymous background form (assigning <code>code</code> or <code>text</code>), they completed 1 unscored warm-up
    with a neutral explanation (no right/wrong label), followed immediately by 16 randomized measured tasks with no
    correctness feedback.
  </p>

  <div class="page-break"></div>

  <h1>3. Results</h1>

  <h2>3.1 Visual Overview</h2>
  <div class="fig-grid">
    <div class="fig-card">
      <img src="{fig1}" alt="Accuracy Boxplot" />
      <div class="fig-cap">Figure 1: Participant-level accuracy (%) overall and split by Code vs. Text track (<em>N</em> = 9).</div>
    </div>
    <div class="fig-card">
      <img src="{fig2}" alt="Response Time Boxplot" />
      <div class="fig-cap">Figure 2: Participant median response time (s) on correct trials overall and split by track.</div>
    </div>
    <div class="fig-card" style="max-width: 78%; margin: 0 auto;">
      <img src="{fig3}" alt="Speed-Accuracy Tradeoff" />
      <div class="fig-cap">Figure 3: Speed&ndash;accuracy relationship across participant condition summaries.</div>
    </div>
    <div class="fig-card">
      <img src="{fig4}" alt="Paired Differences" />
      <div class="fig-cap">Figure 4: Within-subject paired difference distributions (Side-by-side &minus; Unified).</div>
    </div>
  </div>

  <h2>3.2 Descriptive Statistics</h2>
  <p>
    Accuracy is computed across all 144 valid trials. For response time, incorrect trials (6 / 144 = 4.2%) were excluded
    from the primary speed metric so fast errors do not artificially improve speed; we checked for ultra-fast (&lt; 0.5 s:
    0 trials) and unusually long (&gt; 120 s: 0 trials) outliers, and summarized each participant&rsquo;s speed per
    layout using their <strong>median</strong> response time to reduce right-skewness.
  </p>

  <table>
    <thead>
      <tr>
        <th>Scope</th><th>Metric</th><th>Layout</th>
        <th class="num">n</th><th class="num">Min</th><th class="num">Q1</th><th class="num">Median</th>
        <th class="num">Q3</th><th class="num">Max</th><th class="num">Mean</th><th class="num">SD</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Overall</td><td>Accuracy (%)</td><td><code>unified</code></td><td class="num">9</td><td class="num">87.50</td><td class="num">87.50</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">94.44</td><td class="num">6.59</td></tr>
      <tr><td>Overall</td><td>Accuracy (%)</td><td><code>side_by_side</code></td><td class="num">9</td><td class="num">87.50</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">97.22</td><td class="num">5.51</td></tr>
      <tr><td>Overall</td><td>Median RT (s)</td><td><code>unified</code></td><td class="num">9</td><td class="num">1.55</td><td class="num">1.83</td><td class="num">2.48</td><td class="num">2.65</td><td class="num">5.36</td><td class="num">2.57</td><td class="num">1.15</td></tr>
      <tr><td>Overall</td><td>Median RT (s)</td><td><code>side_by_side</code></td><td class="num">9</td><td class="num">2.39</td><td class="num">2.50</td><td class="num">2.69</td><td class="num">3.07</td><td class="num">5.37</td><td class="num">3.05</td><td class="num">0.97</td></tr>
      <tr><td>Code Track</td><td>Accuracy (%)</td><td><code>unified</code></td><td class="num">3</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">0.00</td></tr>
      <tr><td>Code Track</td><td>Accuracy (%)</td><td><code>side_by_side</code></td><td class="num">3</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">0.00</td></tr>
      <tr><td>Code Track</td><td>Median RT (s)</td><td><code>unified</code></td><td class="num">3</td><td class="num">1.73</td><td class="num">2.10</td><td class="num">2.48</td><td class="num">2.57</td><td class="num">2.65</td><td class="num">2.29</td><td class="num">0.49</td></tr>
      <tr><td>Code Track</td><td>Median RT (s)</td><td><code>side_by_side</code></td><td class="num">3</td><td class="num">2.44</td><td class="num">2.47</td><td class="num">2.50</td><td class="num">2.63</td><td class="num">2.76</td><td class="num">2.57</td><td class="num">0.17</td></tr>
      <tr><td>Text Track</td><td>Accuracy (%)</td><td><code>unified</code></td><td class="num">6</td><td class="num">87.50</td><td class="num">87.50</td><td class="num">87.50</td><td class="num">96.88</td><td class="num">100.00</td><td class="num">91.67</td><td class="num">6.45</td></tr>
      <tr><td>Text Track</td><td>Accuracy (%)</td><td><code>side_by_side</code></td><td class="num">6</td><td class="num">87.50</td><td class="num">90.62</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">95.83</td><td class="num">6.45</td></tr>
      <tr><td>Text Track</td><td>Median RT (s)</td><td><code>unified</code></td><td class="num">6</td><td class="num">1.55</td><td class="num">1.86</td><td class="num">2.30</td><td class="num">2.85</td><td class="num">5.36</td><td class="num">2.71</td><td class="num">1.40</td></tr>
      <tr><td>Text Track</td><td>Median RT (s)</td><td><code>side_by_side</code></td><td class="num">6</td><td class="num">2.39</td><td class="num">2.55</td><td class="num">2.88</td><td class="num">3.59</td><td class="num">5.37</td><td class="num">3.30</td><td class="num">1.13</td></tr>
    </tbody>
  </table>

  <p>
    In plain English, accuracy was high in both layouts: at least half of the participants scored 100% in both conditions,
    and no participant scored below 87.5% (7/8 correct). In the Text track, average accuracy was slightly higher in
    <code>side_by_side</code> (95.83%) than <code>unified</code> (91.67%), whereas all 3 Code-track participants scored
    100% in both layouts. Conversely, typical response times were slightly faster in <code>unified</code> (overall median
    2.48 s, mean 2.57 s) than in <code>side_by_side</code> (overall median 2.69 s, mean 3.05 s).
  </p>

  <h2>3.3 Inferential Statistics</h2>
  <p>
    We analyzed paired within-subject differences (<code>side_by_side &minus; unified</code>). Normality of paired
    differences was tested with Shapiro&ndash;Wilk; we report both the parametric <strong>paired <em>t</em>-test</strong>
    (with Cohen&rsquo;s <em>d<sub>z</sub></em>) and the non-parametric <strong>Wilcoxon signed-rank test</strong>
    (suitable for small samples and tied discrete accuracy values).
  </p>
  <ul>
    <li><strong>Accuracy (Overall, <em>n</em> = 9):</strong> Paired differences violated normality (Shapiro&ndash;Wilk <em>W</em> = 0.5358, <em>p</em> &lt; 0.0001; 7/9 participants had zero difference). Wilcoxon signed-rank found no significant difference (<em>W</em> = 0.0, <em>p</em> = 0.5000; paired <em>t</em> = 1.5119, <em>p</em> = 0.1690, <em>d<sub>z</sub></em> = 0.5040). Within-track tests were likewise non-significant (Code <em>n</em> = 3: <em>p</em> = 1.0000; Text <em>n</em> = 6: Wilcoxon <em>p</em> = 0.5000, paired <em>t</em> = 1.5811, <em>p</em> = 0.1747).</li>
    <li><strong>Response Time on Correct Trials (Overall, <em>n</em> = 9):</strong> Paired differences were consistent with normality (Shapiro&ndash;Wilk <em>W</em> = 0.9517, <em>p</em> = 0.7087). Neither the paired <em>t</em>-test (<em>t</em> = 1.2438, <em>p</em> = 0.2488, <em>d<sub>z</sub></em> = 0.4146) nor Wilcoxon (<em>W</em> = 11.0, <em>p</em> = 0.2031) was significant. Subgroup tests were also non-significant (Code <em>n</em> = 3: <em>t</em> = 0.7354, <em>p</em> = 0.5386, Wilcoxon <em>p</em> = 0.7500; Text <em>n</em> = 6: <em>t</em> = 1.0236, <em>p</em> = 0.3530, Wilcoxon <em>p</em> = 0.3125). Including all trials regardless of correctness gave the same conclusion (Overall: <em>t</em> = 0.9998, <em>p</em> = 0.3467, Wilcoxon <em>p</em> = 0.2031).</li>
    <li><strong>Track Moderation (Code vs. Text):</strong> Two-sided Mann&ndash;Whitney <em>U</em> tests on paired differences showed no significant difference between tracks for accuracy (<em>U</em> = 6.00, <em>p</em> = 0.3730) or response time (<em>U</em> = 6.00, <em>p</em> = 0.5476).</li>
  </ul>
  <p>
    In plain English, all inferential <em>p</em>-values exceed 0.05, meaning the small observed differences between
    layouts could easily arise by chance in a sample of 9 participants.
  </p>

  <h1>4. Discussion</h1>

  <h2>4.1 Compare Hypothesis to Results</h2>
  <p>
    Neither <strong>H<sub>1,acc</sub></strong> nor <strong>H<sub>1,time</sub></strong> is supported: we fail to reject
    both null hypotheses. Numerically, Text-track participants were slightly more accurate in <code>side_by_side</code>
    (95.83% vs. 91.67%) while answering slightly faster in <code>unified</code> (2.71 s vs. 3.30 s), suggesting a
    mild speed&ndash;accuracy tradeoff. Notably, all 6 errors occurred in the Text track and every one was a false alarm
    (<code>expected_answer = yes</code>, <code>participant_answer = no</code>), with 5 of 6 occurring on tasks requesting
    two simultaneous changes (<code>S03</code>, <code>S05</code>, <code>S11</code>, <code>S13</code>).
  </p>

  <h2>4.2 Limitations and Threats to Validity</h2>
  <ul>
    <li><strong>Sample size &amp; statistical power (Conclusion validity):</strong> With <em>N</em> = 9 (3 Code, 6 Text), the study is below the recommended 20-participant target (10 per cohort) and underpowered to detect small or moderate effects.</li>
    <li><strong>Ceiling effect (Construct validity):</strong> Accuracy clustered at 87.5%&ndash;100%, compressing differences between treatments. Longer, multi-hunk diffs would likely increase sensitivity.</li>
    <li><strong>Self-selection across tracks (Internal validity):</strong> Track assignment followed participant preference (one CS participant with 1&ndash;3 years of experience chose Text), limiting direct Code-vs.-Text comparisons while leaving the within-subject layout comparison unconfounded.</li>
    <li><strong>External validity:</strong> Convenience sampling yielded mainly 18&ndash;24 students running remotely in English, limiting generalization to broader populations or industrial code reviews.</li>
  </ul>

  <h2>4.3 Conclusions</h2>
  <p>
    Across 9 participants and 144 counterbalanced review trials, unified and side-by-side diffs achieved comparable
    accuracy (94.44% vs. 97.22%) and speed (2.57 s vs. 3.05 s), with no statistically significant difference on either
    metric. Recruiting a larger sample across both tracks and introducing multi-hunk scenarios remain key steps for
    future iterations.
  </p>

  <h1>Appendix</h1>

  <h2>A. Materials &amp; GenAI Usage Disclosure</h2>
  <ul>
    <li><strong>Reproduction Repository &amp; Live Tool:</strong> Source code, 16 paired scenarios (<code>scenarios.py</code>), consent text (<code>docs/index.html</code>), and analysis script (<code>analysis/analyze.py</code>) are published at <code>https://github.com/bonoem/diff-effectiveness-experiment</code> (live app: <code>https://bonoem.github.io/diff-effectiveness-experiment/</code>).</li>
    <li><strong>Use of GenAI Tools:</strong> Generative AI (Antigravity / Gemini 4 Hydrogen) was used to assist in drafting the 16 paired Code/Text scenarios (<code>scenarios.py</code>), implementing the Flask and GitHub Pages web applications (<code>app.py</code>, <code>docs/</code>), writing automated unit tests (<code>tests/test_experiment.py</code>), building the Python analysis and plotting script (<code>analysis/analyze.py</code>), and formatting this report from the official template. All design decisions, scenario checks, statistical test choices (paired <em>t</em>-test, Wilcoxon signed-rank, Shapiro&ndash;Wilk, Mann&ndash;Whitney <em>U</em>), and interpretation of the real data remain my own responsibility.</li>
  </ul>

  <h2>B. Reproduction Package &amp; Participant Summary</h2>
  <p>
    The complete anonymized trial dataset (<em>N</em> = 9 non-pilot participants, 144 rows) is stored in
    <code>analysis/clean_trials.csv</code> in the repository and can be reproduced with
    <code>python3 analysis/analyze.py --input analysis/clean_trials.csv --outdir analysis/output</code>.
  </p>

  <table>
    <thead>
      <tr>
        <th>Participant</th><th>Track</th><th>Form</th><th>Gender</th><th>Age</th><th>Field</th>
        <th>Prog. Exp.</th><th>Diff Fam.</th><th class="num">Correct</th><th class="num">Acc. (%)</th><th class="num">Median RT (s)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="nowrap"><code>P-AB3647B8</code></td><td><code>text</code></td><td><code>BA</code></td><td>woman</td><td class="nowrap">18-24</td><td>business_econ</td><td>lt_1yr</td><td>never</td><td class="num nowrap">16 / 16</td><td class="num">100.00</td><td class="num">5.13</td></tr>
      <tr><td class="nowrap"><code>P-144573B6</code></td><td><code>code</code></td><td><code>BA</code></td><td>man</td><td class="nowrap">18-24</td><td>cs_se</td><td>gt_3yr</td><td>regularly</td><td class="num nowrap">16 / 16</td><td class="num">100.00</td><td class="num">2.50</td></tr>
      <tr><td class="nowrap"><code>P-4AEAC152</code></td><td><code>text</code></td><td><code>AB</code></td><td>man</td><td class="nowrap">18-24</td><td>cs_se</td><td>1_3yr</td><td>occasionally</td><td class="num nowrap">14 / 16</td><td class="num">87.50</td><td class="num">2.32</td></tr>
      <tr><td class="nowrap"><code>P-627626DB</code></td><td><code>text</code></td><td><code>BA</code></td><td>man</td><td class="nowrap">18-24</td><td>business_econ</td><td>1_3yr</td><td>rarely</td><td class="num nowrap">15 / 16</td><td class="num">93.75</td><td class="num">3.34</td></tr>
      <tr><td class="nowrap"><code>P-1C72271D</code></td><td><code>code</code></td><td><code>AB</code></td><td>woman</td><td class="nowrap">18-24</td><td>cs_se</td><td>gt_3yr</td><td>occasionally</td><td class="num nowrap">16 / 16</td><td class="num">100.00</td><td class="num">2.02</td></tr>
      <tr><td class="nowrap"><code>P-DB55F2E8</code></td><td><code>text</code></td><td><code>AB</code></td><td>woman</td><td class="nowrap">18-24</td><td>business_econ</td><td>none</td><td>never</td><td class="num nowrap">15 / 16</td><td class="num">93.75</td><td class="num">2.04</td></tr>
      <tr><td class="nowrap"><code>P-1FAB4B04</code></td><td><code>text</code></td><td><code>BA</code></td><td>man</td><td class="nowrap">18-24</td><td>business_econ</td><td>none</td><td>never</td><td class="num nowrap">14 / 16</td><td class="num">87.50</td><td class="num">2.24</td></tr>
      <tr><td class="nowrap"><code>P-75A7BD72</code></td><td><code>text</code></td><td><code>AB</code></td><td>man</td><td class="nowrap">45-54</td><td>humanities_social</td><td>none</td><td>never</td><td class="num nowrap">16 / 16</td><td class="num">100.00</td><td class="num">2.97</td></tr>
      <tr><td class="nowrap"><code>P-A2F7592E</code></td><td><code>code</code></td><td><code>BA</code></td><td>man</td><td class="nowrap">18-24</td><td>business_econ</td><td>lt_1yr</td><td>never</td><td class="num nowrap">16 / 16</td><td class="num">100.00</td><td class="num">2.48</td></tr>
    </tbody>
  </table>

</body>
</html>
"""

    html_path = REPORT_DIR / "final_report.html"
    pdf_path = REPORT_DIR / "Assignment2_Report.pdf"
    html_path.write_text(html, encoding="utf-8")

    chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    subprocess.run(
        [
            chrome,
            "--headless=new",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={pdf_path}",
            html_path.as_uri(),
        ],
        check=True,
    )
    print(f"Generated {pdf_path}")


if __name__ == "__main__":
    main()
