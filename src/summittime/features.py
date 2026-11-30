"""Feature engineering for point-level GPS activities."""

from __future__ import annotations

import numpy as np
import pandas as pd

EARTH_RADIUS_M = 6_371_008.8


def _haversine_m(lat1, lon1, lat2, lon2) -> np.ndarray:
    lat1, lon1, lat2, lon2 = map(np.radians, (lat1, lon1, lat2, lon2))
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    a = np.sin(dlat / 2) ** 2 + np.cos(lat1) * np.cos(lat2) * np.sin(dlon / 2) ** 2
    return 2 * EARTH_RADIUS_M * np.arcsin(np.sqrt(a))


def add_point_metrics(points: pd.DataFrame) -> pd.DataFrame:
    """Add point-to-point distance, time, elevation change, speed, and grade."""
    required = {"timestamp", "latitude", "longitude", "elevation_m"}
    missing = required.difference(points.columns)
    if missing:
        raise ValueError(f"Missing required columns: {sorted(missing)}")

    frame = points.copy().sort_values("timestamp").reset_index(drop=True)
    previous = frame.shift(1)
    frame["segment_distance_m"] = _haversine_m(
        previous["latitude"],
        previous["longitude"],
        frame["latitude"],
        frame["longitude"],
    )
    frame["segment_seconds"] = (frame["timestamp"] - previous["timestamp"]).dt.total_seconds()
    frame["elevation_change_m"] = frame["elevation_m"].diff()
    valid_time = frame["segment_seconds"].where(frame["segment_seconds"] > 0)
    frame["speed_mps"] = frame["segment_distance_m"] / valid_time
    distance = frame["segment_distance_m"].where(frame["segment_distance_m"] >= 1.0)
    frame["grade"] = frame["elevation_change_m"] / distance
    return frame


def ascent_segment(points: pd.DataFrame) -> pd.DataFrame:
    """Return points from activity start through the first highest-elevation point."""
    if points["elevation_m"].notna().sum() == 0:
        raise ValueError("Elevation is required to identify the ascent segment.")
    summit_index = points["elevation_m"].idxmax()
    summit_position = points.index.get_loc(summit_index)
    segment = points.iloc[: summit_position + 1].copy()
    if len(segment) < 2:
        raise ValueError("The highest point occurs at the activity start; ascent is undefined.")
    return segment.reset_index(drop=True)


def summarize_activity(
    points: pd.DataFrame,
    *,
    activity_id: str,
    ascent_only: bool = True,
    moving_speed_threshold_mps: float = 0.3,
) -> dict[str, float | str | pd.Timestamp]:
    """Create one activity-level row for training or display."""
    selected = ascent_segment(points) if ascent_only else points.copy()
    frame = add_point_metrics(selected)
    elevation_change = frame["elevation_change_m"]
    segment_seconds = frame["segment_seconds"].clip(lower=0)
    moving = frame["speed_mps"] >= moving_speed_threshold_mps
    grades = frame["grade"].replace([np.inf, -np.inf], np.nan).clip(-1.5, 1.5)
    start_time = frame["timestamp"].iloc[0]
    elapsed_seconds = (frame["timestamp"].iloc[-1] - start_time).total_seconds()

    return {
        "activity_id": activity_id,
        "activity_date": start_time,
        "distance_km": float(frame["segment_distance_m"].sum(skipna=True) / 1000),
        "elevation_gain_m": float(elevation_change.clip(lower=0).sum(skipna=True)),
        "elevation_loss_m": float(-elevation_change.clip(upper=0).sum(skipna=True)),
        "start_elevation_m": float(frame["elevation_m"].iloc[0]),
        "max_elevation_m": float(frame["elevation_m"].max()),
        "mean_grade": float(grades.mean()),
        "p90_abs_grade": float(grades.abs().quantile(0.9)),
        "moving_time_minutes": float(segment_seconds.where(moving, 0).sum() / 60),
        "elapsed_time_minutes": float(elapsed_seconds / 60),
        "point_count": int(len(frame)),
    }

