"""Command-line workflows for private local data."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

import joblib
import pandas as pd

from summittime.features import summarize_activity
from summittime.ingestion import read_activity
from summittime.modeling import FEATURE_COLUMNS, evaluate, select_model, split_activities


def build_dataset(input_dir: Path, output: Path) -> pd.DataFrame:
    rows = []
    for path in sorted(input_dir.iterdir()):
        if path.suffix.lower() not in {".fit", ".gpx"}:
            continue
        points = read_activity(path)
        rows.append(summarize_activity(points, activity_id=path.stem))
    if not rows:
        raise ValueError(f"No FIT or GPX files found in {input_dir}.")
    data = pd.DataFrame(rows)
    output.parent.mkdir(parents=True, exist_ok=True)
    data.to_csv(output, index=False)
    return data


def build_dataset_main() -> None:
    parser = argparse.ArgumentParser(description="Create private activity-level features.")
    parser.add_argument("input_dir", type=Path)
    parser.add_argument("--output", type=Path, default=Path("data/processed/activities.csv"))
    args = parser.parse_args()
    data = build_dataset(args.input_dir, args.output)
    print(f"Wrote {len(data)} activity rows to {args.output}")


def train_main() -> None:
    parser = argparse.ArgumentParser(description="Train and evaluate SummitTime models.")
    parser.add_argument("dataset", type=Path)
    parser.add_argument("--split", choices=["chronological", "grouped"], default="chronological")
    parser.add_argument("--test-size", type=float, default=0.2)
    parser.add_argument("--output", type=Path, default=Path("models/summittime.joblib"))
    args = parser.parse_args()

    data = pd.read_csv(args.dataset)
    split = split_activities(data, strategy=args.split, test_size=args.test_size)
    name, model, cv_scores = select_model(split.train)
    metrics = evaluate(model, split.test)
    artifact = {
        "model": model,
        "model_name": name,
        "feature_columns": FEATURE_COLUMNS,
        "target": "elapsed_time_minutes",
        "split_strategy": args.split,
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(artifact, args.output)
    results = {
        "selected_model": name,
        "training_cv_mae": cv_scores,
        "holdout": metrics,
    }
    print(json.dumps(results, indent=2))
    print(f"Saved local artifact to {args.output}")

