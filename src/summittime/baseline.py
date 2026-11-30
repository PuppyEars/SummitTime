"""Transparent hiking-time baselines."""

from __future__ import annotations

import numpy as np
import pandas as pd


def naismith_minutes(
    distance_km: float | np.ndarray | pd.Series,
    elevation_gain_m: float | np.ndarray | pd.Series,
    *,
    flat_speed_kph: float = 5.0,
    ascent_rate_m_per_hour: float = 600.0,
):
    """Estimate time using distance/5 km/h plus ascent/600 m/h by default."""
    if flat_speed_kph <= 0 or ascent_rate_m_per_hour <= 0:
        raise ValueError("Baseline rates must be positive.")
    distance = np.asarray(distance_km, dtype=float)
    gain = np.asarray(elevation_gain_m, dtype=float)
    if np.any(distance < 0) or np.any(gain < 0):
        raise ValueError("Distance and elevation gain must be non-negative.")
    result = 60 * (distance / flat_speed_kph + gain / ascent_rate_m_per_hour)
    return float(result) if result.ndim == 0 else result

