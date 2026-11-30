from io import StringIO

from summittime.ingestion import read_gpx

GPX = """<?xml version="1.0"?>
<gpx version="1.1" creator="test" xmlns="http://www.topografix.com/GPX/1/1">
  <trk><name>Example</name><trkseg>
    <trkpt lat="49.0" lon="-123.0"><ele>100</ele><time>2026-01-01T10:00:00Z</time></trkpt>
    <trkpt lat="49.001" lon="-123.0"><ele>110</ele><time>2026-01-01T10:05:00Z</time></trkpt>
  </trkseg></trk>
</gpx>
"""


def test_read_gpx_normalizes_points():
    points = read_gpx(StringIO(GPX))
    assert list(points.columns) == [
        "timestamp", "latitude", "longitude", "elevation_m", "heart_rate_bpm"
    ]
    assert len(points) == 2
    assert points["elevation_m"].tolist() == [100, 110]

