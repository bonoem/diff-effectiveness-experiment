"""Statistical analysis and visualization pipeline for Assignment 2.

Usage:
    python analysis/analyze.py --input path/to/experiment_trials.csv --outdir analysis/output
    # Or combine individual participant CSVs placed in a folder:
    python analysis/analyze.py --input-dir path/to/csv_folder --outdir analysis/output
"""

from __future__ import annotations

import argparse
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import seaborn as sns
from scipy import stats

MIN_RT_MS = 500
MAX_RT_MS = 120_000


def load_trials(input_file: Path | None, input_dir: Path | None) -> pd.DataFrame:
    if input_file:
        df = pd.read_csv(input_file)
    elif input_dir:
        csv_files = sorted(input_dir.glob("*.csv"))
        if not csv_files:
            raise FileNotFoundError(f"No CSV files found in {input_dir}")
        df = pd.concat((pd.read_csv(p) for p in csv_files), ignore_index=True)
    else:
        raise ValueError("Provide either --input or --input-dir")

    required_cols = {
        "participant_id",
        "track",
        "scenario_id",
        "diff_layout",
        "is_correct",
        "response_time_ms",
    }
    missing = required_cols - set(df.columns)
    if missing:
        raise ValueError(f"Missing required columns in CSV: {sorted(missing)}")

    # Exclude pilot rows if present
    if "is_pilot" in df.columns:
        df = df[df["is_pilot"] == 0].copy()

    # Keep only participants who finished all 16 trials
    counts = df.groupby("participant_id")["scenario_id"].nunique()
    complete_ids = counts[counts == 16].index
    df = df[df["participant_id"].isin(complete_ids)].copy()

    df["is_correct"] = df["is_correct"].astype(int)
    df["response_time_ms"] = pd.to_numeric(df["response_time_ms"], errors="coerce")
    df["response_time_s"] = df["response_time_ms"] / 1000.0
    df["layout_label"] = df["diff_layout"].map(
        {"unified": "Unified", "side_by_side": "Side-by-side"}
    )
    df["track_label"] = df["track"].map({"code": "Code Track", "text": "Text Track"})
    return df


def five_num_and_moments(series: pd.Series) -> dict:
    s = series.dropna()
    if len(s) == 0:
        return {k: np.nan for k in ["n", "min", "q1", "median", "q3", "max", "mean", "sd"]}
    return {
        "n": int(len(s)),
        "min": float(s.min()),
        "q1": float(s.quantile(0.25)),
        "median": float(s.median()),
        "q3": float(s.quantile(0.75)),
        "max": float(s.max()),
        "mean": float(s.mean()),
        "sd": float(s.std(ddof=1)) if len(s) > 1 else 0.0,
    }


def paired_tests(wide_df: pd.DataFrame, col_a: str, col_b: str) -> dict:
    """Run paired comparisons for (col_b - col_a), i.e. (Side-by-side - Unified)."""
    sub = wide_df[[col_a, col_b]].dropna()
    n = len(sub)
    if n < 3:
        return {"n": n, "note": "Insufficient paired observations (need >= 3)"}

    a = sub[col_a].to_numpy(dtype=float)
    b = sub[col_b].to_numpy(dtype=float)
    diff = b - a

    sd_diff = float(np.std(diff, ddof=1))
    if np.ptp(diff) == 0 or sd_diff == 0:
        shapiro_stat, shapiro_p = np.nan, np.nan
        t_stat, t_p = 0.0, 1.0
        cohens_dz = 0.0
    else:
        shapiro_stat, shapiro_p = stats.shapiro(diff)
        t_stat, t_p = stats.ttest_rel(b, a)
        cohens_dz = float(np.mean(diff) / sd_diff)

    # Wilcoxon signed-rank (handles all-zero diffs gracefully)
    nonzero = diff[diff != 0]
    if len(nonzero) >= 1:
        w_stat, w_p = stats.wilcoxon(b, a, zero_method="wilcox")
    else:
        w_stat, w_p = 0.0, 1.0

    return {
        "n": n,
        "mean_unified": float(np.mean(a)),
        "mean_side_by_side": float(np.mean(b)),
        "mean_diff_sbs_minus_uni": float(np.mean(diff)),
        "median_unified": float(np.median(a)),
        "median_side_by_side": float(np.median(b)),
        "median_diff_sbs_minus_uni": float(np.median(diff)),
        "shapiro_W": float(shapiro_stat),
        "shapiro_p": float(shapiro_p),
        "paired_t_stat": float(t_stat),
        "paired_t_p": float(t_p),
        "cohens_dz": cohens_dz,
        "wilcoxon_W": float(w_stat),
        "wilcoxon_p": float(w_p),
    }


def make_plots(
    part_acc: pd.DataFrame,
    part_rt_clean: pd.DataFrame,
    outdir: Path,
) -> None:
    sns.set_theme(style="whitegrid", context="notebook")

    # 1. Accuracy boxplot by track and layout
    fig, axes = plt.subplots(1, 2, figsize=(10.5, 4.5), sharey=True)
    sns.boxplot(
        data=part_acc,
        x="layout_label",
        y="accuracy_pct",
        hue="layout_label",
        palette=["#64748b", "#2563eb"],
        legend=False,
        width=0.5,
        ax=axes[0],
    )
    sns.stripplot(
        data=part_acc,
        x="layout_label",
        y="accuracy_pct",
        color="#0f172a",
        alpha=0.55,
        size=5,
        ax=axes[0],
    )
    axes[0].set_title("Overall Accuracy")
    axes[0].set_xlabel("Diff Visualization")
    axes[0].set_ylabel("Accuracy (%)")
    axes[0].set_ylim(-5, 108)

    sns.boxplot(
        data=part_acc,
        x="track_label",
        y="accuracy_pct",
        hue="layout_label",
        palette=["#64748b", "#2563eb"],
        width=0.55,
        ax=axes[1],
    )
    axes[1].set_title("Accuracy by Track")
    axes[1].set_xlabel("Participant Track")
    axes[1].set_ylabel("")
    axes[1].legend(title="Layout", loc="lower right")

    fig.tight_layout()
    fig.savefig(outdir / "fig1_accuracy_boxplot.png", dpi=300)
    plt.close(fig)

    # 2. Response Time boxplot (participant median RT on correct, non-outlier trials)
    fig, axes = plt.subplots(1, 2, figsize=(10.5, 4.5), sharey=True)
    sns.boxplot(
        data=part_rt_clean,
        x="layout_label",
        y="median_rt_s",
        hue="layout_label",
        palette=["#64748b", "#2563eb"],
        legend=False,
        width=0.5,
        ax=axes[0],
    )
    sns.stripplot(
        data=part_rt_clean,
        x="layout_label",
        y="median_rt_s",
        color="#0f172a",
        alpha=0.55,
        size=5,
        ax=axes[0],
    )
    axes[0].set_title("Overall Response Time (Correct Trials)")
    axes[0].set_xlabel("Diff Visualization")
    axes[0].set_ylabel("Participant Median Time (s)")

    sns.boxplot(
        data=part_rt_clean,
        x="track_label",
        y="median_rt_s",
        hue="layout_label",
        palette=["#64748b", "#2563eb"],
        width=0.55,
        ax=axes[1],
    )
    axes[1].set_title("Response Time by Track")
    axes[1].set_xlabel("Participant Track")
    axes[1].set_ylabel("")
    axes[1].legend(title="Layout", loc="upper right")

    fig.tight_layout()
    fig.savefig(outdir / "fig2_rt_boxplot.png", dpi=300)
    plt.close(fig)

    # 3. Speed-Accuracy Tradeoff scatter
    merged = part_acc.merge(
        part_rt_clean[["participant_id", "diff_layout", "median_rt_s"]],
        on=["participant_id", "diff_layout"],
        how="inner",
    )
    fig, ax = plt.subplots(figsize=(7.2, 4.8))
    sns.scatterplot(
        data=merged,
        x="median_rt_s",
        y="accuracy_pct",
        hue="layout_label",
        style="track_label",
        palette=["#64748b", "#2563eb"],
        s=75,
        alpha=0.85,
        ax=ax,
    )
    ax.set_title("Speed–Accuracy Tradeoff (Participant Condition Summaries)")
    ax.set_xlabel("Median Response Time on Correct Trials (s)")
    ax.set_ylabel("Accuracy (%)")
    ax.set_ylim(-5, 108)
    ax.legend(title="Condition / Track")
    fig.tight_layout()
    fig.savefig(outdir / "fig3_speed_accuracy_tradeoff.png", dpi=300)
    plt.close(fig)

    # 4. Within-subject paired difference distributions (Side-by-side - Unified)
    acc_wide = part_acc.pivot(index=["participant_id", "track_label"], columns="diff_layout", values="accuracy_pct").reset_index()
    rt_wide = part_rt_clean.pivot(index=["participant_id", "track_label"], columns="diff_layout", values="median_rt_s").reset_index()
    acc_wide["diff_acc"] = acc_wide["side_by_side"] - acc_wide["unified"]
    rt_wide["diff_rt"] = rt_wide["side_by_side"] - rt_wide["unified"]

    fig, axes = plt.subplots(1, 2, figsize=(10.5, 4.2))
    acc_has_var = acc_wide.groupby("track_label")["diff_acc"].nunique().min() > 1 and len(acc_wide) >= 4
    rt_has_var = rt_wide.groupby("track_label")["diff_rt"].nunique().min() > 1 and len(rt_wide) >= 4
    sns.histplot(data=acc_wide, x="diff_acc", hue="track_label", kde=acc_has_var, ax=axes[0])
    axes[0].axvline(0, color="#dc2626", linestyle="--", linewidth=1.2)
    axes[0].set_title("Paired Accuracy Diff (Side-by-side − Unified)")
    axes[0].set_xlabel("Accuracy Difference (percentage points)")

    sns.histplot(data=rt_wide, x="diff_rt", hue="track_label", kde=rt_has_var, ax=axes[1])
    axes[1].axvline(0, color="#dc2626", linestyle="--", linewidth=1.2)
    axes[1].set_title("Paired RT Diff (Side-by-side − Unified)")
    axes[1].set_xlabel("Median Time Difference (s)")

    fig.tight_layout()
    fig.savefig(outdir / "fig4_paired_differences.png", dpi=300)
    plt.close(fig)


def run_analysis(df: pd.DataFrame, outdir: Path) -> None:
    outdir.mkdir(parents=True, exist_ok=True)

    n_participants = df["participant_id"].nunique()
    n_code = df[df["track"] == "code"]["participant_id"].nunique()
    n_text = df[df["track"] == "text"]["participant_id"].nunique()

    # Participant-level Accuracy (% correct per layout)
    part_acc = (
        df.groupby(["participant_id", "track", "track_label", "diff_layout", "layout_label"], as_index=False)
        .agg(accuracy=("is_correct", "mean"), n_trials=("is_correct", "count"))
    )
    part_acc["accuracy_pct"] = part_acc["accuracy"] * 100.0

    # Response Time filtering
    total_trials = len(df)
    incorrect_mask = df["is_correct"] == 0
    fast_mask = df["response_time_ms"] < MIN_RT_MS
    slow_mask = df["response_time_ms"] > MAX_RT_MS

    df_rt_all_trimmed = df[~fast_mask & ~slow_mask].copy()
    df_rt_correct_trimmed = df[(~incorrect_mask) & (~fast_mask) & (~slow_mask)].copy()

    part_rt_clean = (
        df_rt_correct_trimmed.groupby(
            ["participant_id", "track", "track_label", "diff_layout", "layout_label"],
            as_index=False,
        )
        .agg(median_rt_s=("response_time_s", "median"), mean_rt_s=("response_time_s", "mean"))
    )
    part_rt_all = (
        df_rt_all_trimmed.groupby(
            ["participant_id", "track", "track_label", "diff_layout", "layout_label"],
            as_index=False,
        )
        .agg(median_rt_s=("response_time_s", "median"), mean_rt_s=("response_time_s", "mean"))
    )

    # Descriptive stats table
    desc_rows = []
    for scope_name, acc_sub, rt_sub in [
        ("Overall", part_acc, part_rt_clean),
        ("Code Track", part_acc[part_acc["track"] == "code"], part_rt_clean[part_rt_clean["track"] == "code"]),
        ("Text Track", part_acc[part_acc["track"] == "text"], part_rt_clean[part_rt_clean["track"] == "text"]),
    ]:
        for layout in ("unified", "side_by_side"):
            acc_stats = five_num_and_moments(acc_sub[acc_sub["diff_layout"] == layout]["accuracy_pct"])
            rt_stats = five_num_and_moments(rt_sub[rt_sub["diff_layout"] == layout]["median_rt_s"])
            desc_rows.append({"scope": scope_name, "metric": "Accuracy (%)", "layout": layout, **acc_stats})
            desc_rows.append({"scope": scope_name, "metric": "Median RT (s, correct)", "layout": layout, **rt_stats})

    desc_df = pd.DataFrame(desc_rows)
    desc_df.to_csv(outdir / "summary_stats.csv", index=False)

    # Inferential stats
    acc_wide = part_acc.pivot(index=["participant_id", "track"], columns="diff_layout", values="accuracy_pct").reset_index()
    rt_wide_clean = part_rt_clean.pivot(index=["participant_id", "track"], columns="diff_layout", values="median_rt_s").reset_index()
    rt_wide_all = part_rt_all.pivot(index=["participant_id", "track"], columns="diff_layout", values="median_rt_s").reset_index()

    inferential = {
        "Accuracy (%) — Overall": paired_tests(acc_wide, "unified", "side_by_side"),
        "Accuracy (%) — Code Track": paired_tests(acc_wide[acc_wide["track"] == "code"], "unified", "side_by_side"),
        "Accuracy (%) — Text Track": paired_tests(acc_wide[acc_wide["track"] == "text"], "unified", "side_by_side"),
        "Median RT (s, correct) — Overall": paired_tests(rt_wide_clean, "unified", "side_by_side"),
        "Median RT (s, correct) — Code Track": paired_tests(rt_wide_clean[rt_wide_clean["track"] == "code"], "unified", "side_by_side"),
        "Median RT (s, correct) — Text Track": paired_tests(rt_wide_clean[rt_wide_clean["track"] == "text"], "unified", "side_by_side"),
        "Median RT (s, all trials sensitivity) — Overall": paired_tests(rt_wide_all, "unified", "side_by_side"),
    }

    # Check whether track moderates the within-subject diff (Mann-Whitney U on delta = SBS - Unified)
    track_mod = {}
    for label, wide in [("Accuracy (%)", acc_wide), ("Median RT (s, correct)", rt_wide_clean)]:
        c_diff = (wide[wide["track"] == "code"]["side_by_side"] - wide[wide["track"] == "code"]["unified"]).dropna()
        t_diff = (wide[wide["track"] == "text"]["side_by_side"] - wide[wide["track"] == "text"]["unified"]).dropna()
        if len(c_diff) >= 2 and len(t_diff) >= 2:
            u_stat, u_p = stats.mannwhitneyu(c_diff, t_diff, alternative="two-sided")
            track_mod[label] = {"U": float(u_stat), "p": float(u_p), "n_code": len(c_diff), "n_text": len(t_diff)}

    make_plots(part_acc, part_rt_clean, outdir)

    # Write Markdown summary
    lines = [
        "# Statistical Analysis Output",
        "",
        "## Sample Summary",
        f"- Completed participants: **{n_participants}** (Code track: **{n_code}**, Text track: **{n_text}**)",
        f"- Total valid trials: **{total_trials}**",
        "",
        "## Response-Time Filtering Rules",
        f"- Incorrect trials excluded from primary RT analysis: **{int(incorrect_mask.sum())}** / {total_trials} ({incorrect_mask.mean()*100:.1f}%)",
        f"- Ultra-fast trials (< {MIN_RT_MS} ms): **{int(fast_mask.sum())}**",
        f"- Unusually long trials (> {MAX_RT_MS/1000:.0f} s): **{int(slow_mask.sum())}**",
        "- Participant-level RT summary uses each participant's **median** RT per layout to reduce skewness.",
        "",
        "## Descriptive Statistics (Five-Number Summary, Mean, SD)",
        "",
        desc_df.to_markdown(index=False, floatfmt=".2f"),
        "",
        "## Inferential Tests (Paired: Side-by-side minus Unified)",
        "",
    ]

    for name, res in inferential.items():
        lines.append(f"### {name}")
        for k, v in res.items():
            if isinstance(v, float):
                lines.append(f"- `{k}`: {v:.4f}")
            else:
                lines.append(f"- `{k}`: {v}")
        lines.append("")

    if track_mod:
        lines.append("## Track Moderation Check (Code vs. Text on Paired Differences)")
        for label, res in track_mod.items():
            lines.append(f"- **{label}**: Mann–Whitney U = {res['U']:.2f}, p = {res['p']:.4f} (n_code={res['n_code']}, n_text={res['n_text']})")
        lines.append("")

    (outdir / "analysis_report.md").write_text("\n".join(lines), encoding="utf-8")
    print(f"Analysis complete. Results written to {outdir}")


def main():
    parser = argparse.ArgumentParser(description="Analyze experiment CSV data.")
    parser.add_argument("--input", type=Path, help="Path to consolidated experiment_trials.csv")
    parser.add_argument("--input-dir", type=Path, help="Directory of individual participant CSV files")
    parser.add_argument("--outdir", type=Path, default=Path("analysis/output"), help="Output directory")
    args = parser.parse_args()

    df = load_trials(args.input, args.input_dir)
    run_analysis(df, args.outdir)


if __name__ == "__main__":
    main()
