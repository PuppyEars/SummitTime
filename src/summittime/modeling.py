"""Leakage-aware splitting, training, and evaluation scaffolding."""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np
import pandas as pd
from sklearn.base import clone
from sklearn.compose import TransformedTargetRegressor
from sklearn.ensemble import HistGradientBoostingRegressor, RandomForestRegressor
from sklearn.impute import SimpleImputer
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_absolute_error, mean_squared_error
from sklearn.model_selection import GroupKFold, GroupShuffleSplit, KFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

from summittime.baseline import naismith_minutes

FEATURE_COLUMNS = [
    "distance_km",
    "elevation_gain_m",
    "elevation_loss_m",
    "start_elevation_m",
    "max_elevation_m",
    "mean_grade",
    "p90_abs_grade",
]
TARGET_COLUMN = "elapsed_time_minutes"


@dataclass(frozen=True)
class SplitData:
    train: pd.DataFrame
    test: pd.DataFrame


def split_activities(
    data: pd.DataFrame,
    *,
    strategy: str = "chronological",
    test_size: float = 0.2,
    random_state: int = 42,
) -> SplitData:
    """Create an untouched holdout split without sharing activity IDs."""
    if not 0 < test_size < 1:
        raise ValueError("test_size must be between 0 and 1.")
    if len(data) < 4:
        raise ValueError("At least four rows are required for a train/test split.")

    if strategy == "chronological":
        ordered = data.assign(
            activity_date=pd.to_datetime(data["activity_date"], utc=True, errors="raise")
        ).sort_values("activity_date")
        unique_ids = ordered.drop_duplicates("activity_id", keep="first")["activity_id"]
        n_test = max(1, int(np.ceil(len(unique_ids) * test_size)))
        test_ids = set(unique_ids.iloc[-n_test:])
        train = ordered[~ordered["activity_id"].isin(test_ids)]
        test = ordered[ordered["activity_id"].isin(test_ids)]
    elif strategy == "grouped":
        splitter = GroupShuffleSplit(n_splits=1, test_size=test_size, random_state=random_state)
        train_idx, test_idx = next(splitter.split(data, groups=data["activity_id"]))
        train, test = data.iloc[train_idx], data.iloc[test_idx]
    else:
        raise ValueError("strategy must be 'chronological' or 'grouped'.")

    if set(train["activity_id"]) & set(test["activity_id"]):
        raise AssertionError("Activity leakage detected between train and test sets.")
    if train.empty or test.empty:
        raise ValueError("Split produced an empty partition.")
    return SplitData(train=train.copy(), test=test.copy())


def candidate_models(random_state: int = 42) -> dict[str, object]:
    """Return deliberately modest regression candidates."""
    ridge = make_pipeline(SimpleImputer(), StandardScaler(), Ridge(alpha=1.0))
    forest = make_pipeline(
        SimpleImputer(),
        RandomForestRegressor(
            n_estimators=300,
            min_samples_leaf=2,
            random_state=random_state,
            n_jobs=-1,
        ),
    )
    boosting = make_pipeline(
        SimpleImputer(),
        HistGradientBoostingRegressor(max_iter=200, learning_rate=0.05, random_state=random_state),
    )
    return {
        "ridge": TransformedTargetRegressor(regressor=ridge, func=np.log1p, inverse_func=np.expm1),
        "random_forest": forest,
        "hist_gradient_boosting": boosting,
    }


def select_model(
    train: pd.DataFrame,
    random_state: int = 42,
) -> tuple[str, object, dict[str, float]]:
    """Select by cross-validated training MAE; never inspect the holdout set."""
    X = train[FEATURE_COLUMNS]
    y = train[TARGET_COLUMN]
    groups = train["activity_id"]
    unique_groups = groups.nunique()
    if unique_groups < 3:
        raise ValueError("At least three training activities are required for model selection.")

    if unique_groups < len(train):
        cv = GroupKFold(n_splits=min(5, unique_groups))
        split_args = {"groups": groups}
    else:
        cv = KFold(n_splits=min(5, len(train)), shuffle=True, random_state=random_state)
        split_args = {}

    scores: dict[str, float] = {}
    models = candidate_models(random_state)
    for name, model in models.items():
        fold_scores = cross_val_score(
            model,
            X,
            y,
            scoring="neg_mean_absolute_error",
            cv=cv,
            **split_args,
        )
        scores[name] = float(-fold_scores.mean())
    best_name = min(scores, key=scores.get)
    best_model = clone(models[best_name]).fit(X, y)
    return best_name, best_model, scores


def evaluate(model, test: pd.DataFrame) -> dict[str, dict[str, float]]:
    """Evaluate the fitted ML model and baseline on untouched rows."""
    y_true = test[TARGET_COLUMN].to_numpy()
    predictions = {
        "naismith_baseline": naismith_minutes(test["distance_km"], test["elevation_gain_m"]),
        "selected_model": np.maximum(0, model.predict(test[FEATURE_COLUMNS])),
    }
    return {
        name: {
            "mae_minutes": float(mean_absolute_error(y_true, values)),
            "rmse_minutes": float(mean_squared_error(y_true, values) ** 0.5),
        }
        for name, values in predictions.items()
    }

