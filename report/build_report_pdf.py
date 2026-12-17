"""Build a concise, jargon-free, template-aligned PDF report from the verified data & plots."""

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
    margin-bottom: 14px;
  }}
  .doc-title {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    font-size: 18.5pt;
    font-weight: 700;
    color: #0f172a;
    margin: 0 0 4px 0;
    line-height: 1.2;
  }}
  .doc-subtitle {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    font-size: 10.2pt;
    color: #475569;
    margin: 0;
  }}
  .doc-author {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    font-size: 10pt;
    color: #1e293b;
    margin: 5px 0 0 0;
    font-weight: 600;
  }}
  h1, h2 {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    color: #0f172a;
    page-break-after: avoid;
  }}
  h1 {{
    font-size: 13pt;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 3px;
    margin: 16px 0 8px 0;
  }}
  h2 {{
    font-size: 11pt;
    margin: 12px 0 6px 0;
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
    font-size: 11.2pt;
  }}
  .hyp-box {{
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    padding: 9px 14px;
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
  .fig-card {{
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 8px;
    background: #fff;
    page-break-inside: avoid;
    text-align: center;
    margin-bottom: 11px;
  }}
  .fig-card img {{
    width: 100%;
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
      When reviewing edits to code or written rules, tools typically show changes either as a <strong>unified diff</strong>
      (removed and added lines stacked in one column) or a <strong>side-by-side diff</strong> (original and modified
      versions in two columns). We ran a within-subject controlled experiment with 9 participants (3 in a Code track
      and 6 in a non-programmer Text track; 144 tasks total) to test whether layout affects how accurately and quickly
      people spot unintended edits. Each participant reviewed 16 short scenarios (8 unified, 8 side-by-side). Accuracy
      was high in both layouts (unified: mean 94.44%, median 100%; side-by-side: mean 97.22%, median 100%), while median
      response times on correct answers were slightly faster in unified (mean 2.57 s) than side-by-side (mean 3.05 s).
      Neither difference was statistically significant (Wilcoxon <em>p</em> = 0.50 for accuracy; paired <em>t</em>-test
      <em>p</em> = 0.25 for time). With 9 participants, we found no reliable difference between the two layouts.
    </p>
  </section>

  <h1>1. Introduction</h1>
  <p>
    Reviewing proposed edits is an everyday task in software development (for example, checking a pull request) as well
    as in non-technical work (such as verifying updates to pricing policies or rules). Tools like GitHub can display the
    exact same change in two common ways: a <strong>unified diff</strong>, where removed (<code>-</code>) and added
    (<code>+</code>) lines appear in a single column, or a <strong>side-by-side diff</strong>, where the original
    (<em>Before</em>) and modified (<em>After</em>) versions sit next to each other.
  </p>
  <p>
    Even though both views contain the exact same information, their layout may change how easily a reviewer spots an
    unwanted modification. Unified diffs keep old and new lines right next to each other vertically, whereas side-by-side
    diffs separate the original and updated text cleanly into two columns.
  </p>
  <p>
    To compare these two visualizations across both programmers and non-programmers, we built an online controlled
    experiment with two matched tracks (Code and Text). Each participant reviewed 16 short modifications&mdash;8 in
    unified layout and 8 in side-by-side layout&mdash;and decided whether each change fulfilled a written request without
    introducing unintended edits.
  </p>

  <div class="hyp-box">
    <strong>Hypotheses (defined before collecting data):</strong>
    <ul style="margin-bottom: 0;">
      <li><strong>H<sub>1,acc</sub>:</strong> The diff visualization (unified vs. side-by-side) affects review accuracy (percentage of correct answers). <em>Null hypothesis (H<sub>0,acc</sub>):</em> Accuracy does not differ between unified and side-by-side diffs.</li>
      <li><strong>H<sub>1,time</sub>:</strong> The diff visualization (unified vs. side-by-side) affects review speed (median response time on correct answers). <em>Null hypothesis (H<sub>0,time</sub>):</em> Response time does not differ between unified and side-by-side diffs.</li>
    </ul>
  </div>

  <h1>2. Method</h1>

  <h2>2.1 Variables</h2>
  <table>
    <thead><tr><th style="width: 38%;">Independent variable</th><th>Levels</th></tr></thead>
    <tbody><tr><td>Diff visualization (<code>diff_layout</code>)</td><td>Unified diff, Side-by-side diff</td></tr></tbody>
  </table>

  <table>
    <thead><tr><th style="width: 38%;">Dependent variable</th><th>Measurement Scale</th></tr></thead>
    <tbody>
      <tr><td>Review accuracy</td><td>Ratio (0%&ndash;100% per participant per layout; Yes/No correctness on each task)</td></tr>
      <tr><td>Response time</td><td>Ratio (seconds per task, summarized as each participant&rsquo;s median on correct tasks)</td></tr>
    </tbody>
  </table>

  <table>
    <thead><tr><th style="width: 38%;">Control variable</th><th>Fixed Value</th></tr></thead>
    <tbody>
      <tr><td>Scenario length &amp; difficulty</td><td>10 lines per task (matching Code and Text versions)</td></tr>
      <tr><td>Balance of tasks per layout</td><td>8 tasks per layout (4 with only the requested change, 4 with an unintended change)</td></tr>
      <tr><td>Review question</td><td><em>&ldquo;Does this modification implement the request without introducing any unintended changes?&rdquo;</em></td></tr>
      <tr><td>Feedback during measured tasks</td><td>None (shown only on the 1 practice example)</td></tr>
    </tbody>
  </table>

  <table>
    <thead><tr><th style="width: 38%;">Blocking variable</th><th>Levels</th></tr></thead>
    <tbody>
      <tr><td>Participant track</td><td>Code (comfortable reading simple Python), Text (everyday rules)</td></tr>
      <tr><td>Scenario-to-layout assignment</td><td>Form AB (tasks 1&ndash;8 unified, 9&ndash;16 side-by-side) vs. Form BA (reversed)</td></tr>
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
      &#9745; <strong>Single-Factor Design</strong><br/>
      &#9744; Multi-Factor Design
    </div>
    <div class="check-card">
      <strong>Between vs. Within</strong>
      &#9744; Between Group Design<br/>
      &#9745; <strong>Within Subject Design</strong> (repeated measures)
    </div>
  </div>
  <p>
    This is a single-factor within-subject experiment: every participant tested both treatments (8 unified tasks and 8
    side-by-side tasks), while participant track (Code vs. Text) served as a blocking variable to separate the two
    populations. To make sure scenario difficulty did not favor one layout, the 16 scenarios were split into two
    balanced sets of 8 (Half A and Half B, each with 4 correct edits and 4 edits with an unintended change) and
    counterbalanced across two groups (Form AB and Form BA). The 16 tasks were then shuffled into a random order for
    each participant so fatigue or practice would not bias either layout.
  </p>

  <div class="diagram-wrap">
    <svg width="610" height="104" viewBox="0 0 610 104" xmlns="http://www.w3.org/2000/svg" style="max-width: 100%; height: auto;">
      <rect x="6" y="32" width="114" height="40" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="1.3"/>
      <text x="63" y="50" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0f172a">Participant</text>
      <text x="63" y="64" font-family="Arial, sans-serif" font-size="9" text-anchor="middle" fill="#475569">(Code or Text track)</text>

      <line x1="120" y1="52" x2="164" y2="27" stroke="#475569" stroke-width="1.3"/>
      <line x1="120" y1="52" x2="164" y2="77" stroke="#475569" stroke-width="1.3"/>

      <rect x="164" y="8" width="256" height="38" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
      <text x="292" y="25" font-family="Arial, sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#1e3a8a">Form AB (half of participants)</text>
      <text x="292" y="38" font-family="Arial, sans-serif" font-size="9" text-anchor="middle" fill="#1e40af">Half A: Unified (8) + Half B: Side-by-side (8)</text>

      <rect x="164" y="58" width="256" height="38" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.3"/>
      <text x="292" y="75" font-family="Arial, sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">Form BA (other half)</text>
      <text x="292" y="88" font-family="Arial, sans-serif" font-size="9" text-anchor="middle" fill="#334155">Half A: Side-by-side (8) + Half B: Unified (8)</text>

      <line x1="420" y1="27" x2="458" y2="52" stroke="#475569" stroke-width="1.3"/>
      <line x1="420" y1="77" x2="458" y2="52" stroke="#475569" stroke-width="1.3"/>

      <rect x="458" y="29" width="146" height="46" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.3"/>
      <text x="531" y="49" font-family="Arial, sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#14532d">Random Task Order</text>
      <text x="531" y="63" font-family="Arial, sans-serif" font-size="9" text-anchor="middle" fill="#166534">16 tasks &rarr; Accuracy &amp; Time</text>
    </svg>
  </div>

  <h2>2.3 Participants</h2>
  <p>
    In total, <strong>9 participants</strong> completed the full study (144 tasks). One earlier pilot run
    (<code>P-8A429321</code>) was excluded because it was only used to test the system. Prof. Gabriele Bavota and
    Giuseppe Crupi were also invited via email with the study link.
  </p>
  <ul>
    <li><strong>Tracks &amp; counterbalancing:</strong> 3 participants chose the <strong>Code track</strong> (1 Form AB, 2 Form BA) and 6 chose the <strong>Text track</strong> (3 Form AB, 3 Form BA).</li>
    <li><strong>Demographics:</strong> 6 men and 3 women; 8 aged 18&ndash;24 and 1 aged 45&ndash;54. Five were from Business/Economics/Finance, 3 from Computer Science/Software Engineering, and 1 from Humanities/Social Sciences/Law.</li>
    <li><strong>Experience:</strong> Programming experience ranged from none (3) and &lt; 1 year (2) to 1&ndash;3 years (2) and &gt; 3 years (2). Five participants had never used diff tools before, 1 rarely, 2 occasionally, and 1 regularly. All 9 completed the study in English.</li>
    <li><strong>Recruitment:</strong> Volunteers (university students and personal contacts) accessed the study through the shared web link and selected their track based on whether they felt comfortable reading simple Python code.</li>
  </ul>

  <h2>2.4 Apparatus and Materials</h2>
  <p>
    We built a custom web application hosted on GitHub Pages
    (<code>https://bonoem.github.io/diff-effectiveness-experiment/</code>) that automatically saved anonymous
    responses and completion times to a Google Sheet. Both layouts used matching red/green highlighting for removed
    and added lines. Each participant saw 1 warm-up example (ticket fares) and 16 ten-line scenarios across everyday
    topics (such as library loan limits, shipping fees, parking rates, hotel rules, and grading scales), written in both
    simple Python and plain-English/Italian rules. Unintended changes included modified numbers on distant lines,
    changed comparison boundaries (<code>&gt;=</code> to <code>&gt;</code>), or altered policy limits. Time was measured
    in milliseconds from when each task appeared on screen until the participant clicked Yes or No (or pressed Y/N).
  </p>

  <h2>2.5 Procedure</h2>
  <p>
    Participants opened the link on their own device, chose English or Italian, read the neutral instructions, and
    confirmed consent. They filled out a short anonymous background form, which assigned them to the Code or Text track,
    and then completed 1 unscored practice example with a neutral walkthrough. Next, they answered all 16 tasks in
    random order without feedback on correctness. Each session took roughly 3&ndash;5 minutes.
  </p>

  <div class="page-break"></div>

  <h1>3. Results</h1>

  <h2>3.1 Visual Overview</h2>
  <div class="fig-card">
    <img src="{fig1}" alt="Accuracy Boxplot" />
    <div class="fig-cap">Figure 1: Participant accuracy (%) overall (left) and split by Code vs. Text track (right).</div>
  </div>
  <div class="fig-card">
    <img src="{fig2}" alt="Response Time Boxplot" />
    <div class="fig-cap">Figure 2: Participant median response time (s) on correct answers, overall (left) and by track (right).</div>
  </div>
  <div class="fig-card" style="max-width: 78%; margin: 0 auto 12px auto;">
    <img src="{fig3}" alt="Speed-Accuracy Tradeoff" />
    <div class="fig-cap">Figure 3: Median response time vs. accuracy for each participant and layout.</div>
  </div>

  <h2>3.2 Descriptive Statistics</h2>
  <p>
    Accuracy was measured across all 144 answers. For response time, we excluded the 6 incorrect answers (4.2%) so
    that quick guesses would not count as &ldquo;fast&rdquo; performance. We also checked for accidental fast clicks
    (&lt; 0.5 s: 0 cases) and unusually long pauses (&gt; 120 s: 0 cases). Because response times are typically skewed,
    we took each participant&rsquo;s <strong>median</strong> time per layout before computing group summaries.
  </p>

  <table>
    <thead>
      <tr>
        <th>Group</th><th>Metric</th><th>Layout</th>
        <th class="num">n</th><th class="num">Min</th><th class="num">Q1</th><th class="num">Median</th>
        <th class="num">Q3</th><th class="num">Max</th><th class="num">Mean</th><th class="num">SD</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Overall</td><td>Accuracy (%)</td><td>Unified</td><td class="num">9</td><td class="num">87.50</td><td class="num">87.50</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">94.44</td><td class="num">6.59</td></tr>
      <tr><td>Overall</td><td>Accuracy (%)</td><td>Side-by-side</td><td class="num">9</td><td class="num">87.50</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">97.22</td><td class="num">5.51</td></tr>
      <tr><td>Overall</td><td>Median RT (s)</td><td>Unified</td><td class="num">9</td><td class="num">1.55</td><td class="num">1.83</td><td class="num">2.48</td><td class="num">2.65</td><td class="num">5.36</td><td class="num">2.57</td><td class="num">1.15</td></tr>
      <tr><td>Overall</td><td>Median RT (s)</td><td>Side-by-side</td><td class="num">9</td><td class="num">2.39</td><td class="num">2.50</td><td class="num">2.69</td><td class="num">3.07</td><td class="num">5.37</td><td class="num">3.05</td><td class="num">0.97</td></tr>
      <tr><td>Code Track</td><td>Accuracy (%)</td><td>Unified</td><td class="num">3</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">0.00</td></tr>
      <tr><td>Code Track</td><td>Accuracy (%)</td><td>Side-by-side</td><td class="num">3</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">0.00</td></tr>
      <tr><td>Code Track</td><td>Median RT (s)</td><td>Unified</td><td class="num">3</td><td class="num">1.73</td><td class="num">2.10</td><td class="num">2.48</td><td class="num">2.57</td><td class="num">2.65</td><td class="num">2.29</td><td class="num">0.49</td></tr>
      <tr><td>Code Track</td><td>Median RT (s)</td><td>Side-by-side</td><td class="num">3</td><td class="num">2.44</td><td class="num">2.47</td><td class="num">2.50</td><td class="num">2.63</td><td class="num">2.76</td><td class="num">2.57</td><td class="num">0.17</td></tr>
      <tr><td>Text Track</td><td>Accuracy (%)</td><td>Unified</td><td class="num">6</td><td class="num">87.50</td><td class="num">87.50</td><td class="num">87.50</td><td class="num">96.88</td><td class="num">100.00</td><td class="num">91.67</td><td class="num">6.45</td></tr>
      <tr><td>Text Track</td><td>Accuracy (%)</td><td>Side-by-side</td><td class="num">6</td><td class="num">87.50</td><td class="num">90.62</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">100.00</td><td class="num">95.83</td><td class="num">6.45</td></tr>
      <tr><td>Text Track</td><td>Median RT (s)</td><td>Unified</td><td class="num">6</td><td class="num">1.55</td><td class="num">1.86</td><td class="num">2.30</td><td class="num">2.85</td><td class="num">5.36</td><td class="num">2.71</td><td class="num">1.40</td></tr>
      <tr><td>Text Track</td><td>Median RT (s)</td><td>Side-by-side</td><td class="num">6</td><td class="num">2.39</td><td class="num">2.55</td><td class="num">2.88</td><td class="num">3.59</td><td class="num">5.37</td><td class="num">3.30</td><td class="num">1.13</td></tr>
    </tbody>
  </table>

  <p>
    In plain English, participants were very accurate with both layouts: at least half scored 100% on both unified and
    side-by-side diffs, and nobody scored lower than 87.5% (7 out of 8). In the Text track, average accuracy was
    slightly higher for side-by-side (95.83%) than unified (91.67%), while all 3 Code-track participants got 100% in
    both layouts. For speed, participants were slightly faster on average with unified diffs (median 2.48 s, mean
    2.57 s) than with side-by-side diffs (median 2.69 s, mean 3.05 s).
  </p>

  <h2>3.3 Inferential Statistics</h2>
  <p>
    Because the same 9 participants completed both layouts, we used paired tests comparing each person&rsquo;s
    side-by-side score against their unified score:
  </p>
  <ul>
    <li>
      <strong>Accuracy:</strong> We used the non-parametric <strong>Wilcoxon signed-rank test</strong> because accuracy
      values were skewed and heavily tied (7 of 9 participants had the exact same accuracy in both layouts, failing the
      Shapiro&ndash;Wilk normality check, <em>p</em> &lt; 0.001). There was no significant difference overall
      (<em>W</em> = 0.0, <em>p</em> = 0.500), nor within the Text track (<em>n</em> = 6, <em>p</em> = 0.500) or Code
      track (<em>n</em> = 3, both 100%, <em>p</em> = 1.000).
    </li>
    <li>
      <strong>Response Time (correct tasks):</strong> The paired time differences were consistent with a normal
      distribution (Shapiro&ndash;Wilk <em>W</em> = 0.952, <em>p</em> = 0.709), so we ran a <strong>paired
      <em>t</em>-test</strong>. The difference was not statistically significant overall (<em>t</em> = 1.24,
      <em>p</em> = 0.249), nor in the Text track (<em>n</em> = 6, <em>t</em> = 1.02, <em>p</em> = 0.353) or Code track
      (<em>n</em> = 3, <em>t</em> = 0.74, <em>p</em> = 0.539). A non-parametric Wilcoxon check gave the same result
      overall (<em>p</em> = 0.203).
    </li>
  </ul>
  <p>
    In plain English, all <em>p</em>-values are well above 0.05, so the small differences we observed in accuracy and
    speed could easily be due to chance in a group of 9 people.
  </p>

  <h1>4. Discussion</h1>

  <h2>4.1 Compare Hypothesis to Results</h2>
  <p>
    The results do not support either <strong>H<sub>1,acc</sub></strong> or <strong>H<sub>1,time</sub></strong>: we
    cannot reject the null hypotheses for accuracy or speed. Looking at the raw averages, non-programmers in the Text
    track were slightly more accurate with side-by-side diffs (95.83% vs. 91.67%) while answering slightly faster with
    unified diffs (2.71 s vs. 3.30 s). Interestingly, all 6 mistakes happened in the Text track and every single one was
    a false alarm (answering &ldquo;No&rdquo; when the edit was actually clean), mostly on scenarios asking for two
    changes at once (<code>S03</code>, <code>S05</code>, <code>S11</code>, <code>S13</code>).
  </p>

  <h2>4.2 Limitations and Threats to Validity</h2>
  <ul>
    <li><strong>Small sample size:</strong> With 9 participants (3 Code, 6 Text) instead of the suggested 20 (10 per track), the study has low statistical power and can miss real but modest differences.</li>
    <li><strong>Tasks were still fairly easy (ceiling effect):</strong> Even with 10-line scenarios, almost everyone scored 87.5%&ndash;100%, leaving little room to separate the two layouts. Longer edits across multiple sections would be a tougher test.</li>
    <li><strong>Self-selected tracks:</strong> Participants chose their own track rather than being assigned by a coding test (one CS student with 1&ndash;3 years of experience picked the Text track), so Code vs. Text comparisons should be read cautiously.</li>
    <li><strong>Participant pool:</strong> Most participants were 18&ndash;24 university students taking the test remotely in English, which limits how broadly the results apply to professional developers or older readers.</li>
  </ul>

  <h2>4.3 Conclusions</h2>
  <p>
    Across 9 participants and 144 counterbalanced tasks, unified and side-by-side diffs produced very similar accuracy
    (94.44% vs. 97.22%) and response times (2.57 s vs. 3.05 s), with no statistically significant difference between
    them. Repeating the experiment with at least 20&ndash;30 participants and longer, multi-part changes would give a
    clearer test of whether one layout truly outperforms the other.
  </p>

  <h1>Appendix</h1>

  <h2>A. Materials &amp; GenAI Usage Disclosure</h2>
  <ul>
    <li><strong>Code, Tasks &amp; Consent Form:</strong> All source files, the 16 paired scenarios (<code>scenarios.py</code>), consent text (<code>docs/index.html</code>), and analysis script (<code>analysis/analyze.py</code>) are available at <code>https://github.com/bonoem/diff-effectiveness-experiment</code> (live site: <code>https://bonoem.github.io/diff-effectiveness-experiment/</code>).</li>
    <li><strong>Use of GenAI Tools:</strong> Generative AI (Antigravity / Gemini 4 Hydrogen) was used to help create the 16 paired Code/Text scenarios, build the web app and automated unit tests, write the Python analysis and plotting script, and format this report from the course template. I reviewed and verified the scenarios, statistical choices (Wilcoxon signed-rank test, paired <em>t</em>-test, and Shapiro&ndash;Wilk check), and all interpretations of the collected data.</li>
  </ul>

  <h2>B. Raw Data Summary &amp; Reproduction</h2>
  <p>
    The full anonymized dataset (9 non-pilot participants, 144 rows) is stored in <code>analysis/clean_trials.csv</code>
    in the GitHub repository and can be re-run with <code>python3 analysis/analyze.py --input analysis/clean_trials.csv</code>.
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
