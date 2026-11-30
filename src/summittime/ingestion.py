"""Read Garmin FIT and GPX activity files into a normalized point table."""

from __future__ import annotations

from io import BytesIO, StringIO
from pathlib import Path
from typing import BinaryIO, TextIO

import gpxpy
import pandas as pd
from fitparse import FitFile

POINT_COLUMNS = [
    "timestamp",
    "latitude",
    "longitude",
    "elevation_m",
    "heart_rate_bpm",
]


def _normalize(points: list[dict]) -> pd.DataFrame:
    frame = pd.DataFrame(points, columns=POINT_COLUMNS)
    if frame.empty:
        raise ValueError("No track points were found in this activity.")
    frame["timestamp"] = pd.to_datetime(frame["timestamp"], utc=True, errors="coerce")
    for column in POINT_COLUMNS[1:]:
        frame[column] = pd.to_numeric(frame[column], errors="coerce")
    frame = frame.dropna(subset=["timestamp", "latitude", "longitude"])
    frame = frame.sort_values("timestamp").drop_duplicates("timestamp").reset_index(drop=True)
    if len(frame) < 2:
        raise ValueError("At least two valid, timestamped GPS points are required.")
    return frame


def read_gpx(source: str | Path | TextIO) -> pd.DataFrame:
    """Parse a GPX path or text stream."""
    if hasattr(source, "read"):
        payload = source.read()
        if isinstance(payload, bytes):
            payload = payload.decode("utf-8")
        gpx = gpxpy.parse(StringIO(payload))
    else:
        with Path(source).open(encoding="utf-8") as handle:
            gpx = gpxpy.parse(handle)

    points: list[dict] = []
    for track in gpx.tracks:
        for segment in track.segments:
            for point in segment.points:
                points.append(
                    {
                        "timestamp": point.time,
                        "latitude": point.latitude,
                        "longitude": point.longitude,
                        "elevation_m": point.elevation,
                        "heart_rate_bpm": None,
                    }
                )
    return _normalize(points)


def read_fit(source: str | Path | BinaryIO) -> pd.DataFrame:
    """Parse a FIT path or binary stream."""
    fit_source = source
    if hasattr(source, "read"):
        fit_source = BytesIO(source.read())
    fit = FitFile(fit_source)
    points: list[dict] = []
    for record in fit.get_messages("record"):
        values = record.get_values()
        points.append(
            {
                "timestamp": values.get("timestamp"),
                "latitude": values.get("position_lat"),
                "longitude": values.get("position_long"),
                "elevation_m": values.get("enhanced_altitude", values.get("altitude")),
                "heart_rate_bpm": values.get("heart_rate"),
            }
        )
    return _normalize(points)


def read_activity(
    source: str | Path | BinaryIO | TextIO,
    filename: str | None = None,
) -> pd.DataFrame:
    """Read an activity based on its filename extension."""
    name = filename or getattr(source, "name", str(source))
    suffix = Path(name).suffix.lower()
    if suffix == ".gpx":
        return read_gpx(source)
    if suffix == ".fit":
        return read_fit(source)
    raise ValueError(f"Unsupported activity type: {suffix or 'missing extension'}")

