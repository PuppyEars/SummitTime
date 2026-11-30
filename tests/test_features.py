import pandas as pd
import pytest

from summittime.features import ascent_segment, summarize_activity


@pytest.fixture
def points():
    return pd.DataFrame(
        {
            "timestamp": pd.to_datetime(
                ["2026-01-01T10:00:00Z", "2026-01-01T10:10:00Z", "2026-01-01T10:20:00Z"]
            ),
            "latitude": [49.0, 49.001, 49.002],
            "longitude": [-123.0, -123.0, -123.0],
            "elevation_m": [100.0, 150.0, 140.0],
            "heart_rate_bpm": [100, 120, 110],
        }
    )


def test_ascent_segment_stops_at_first_high_point(points):
    result = ascent_segment(points)
    assert len(result) == 2
    assert result["elevation_m"].iloc[-1] == 150


def test_summary_uses_ascent_elapsed_time(points):
    summary = summarize_activity(points, activity_id="trip-1")
    assert summary["activity_id"] == "trip-1"
    assert summary["elevation_gain_m"] == pytest.approx(50)
    assert summary["elapsed_time_minutes"] == pytest.approx(10)

