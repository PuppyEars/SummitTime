"""Streamlit interface for a private, local SummitTime activity."""

from pathlib import Path

import joblib
import pandas as pd
import plotly.express as px
import streamlit as st

from summittime.baseline import naismith_minutes
from summittime.features import add_point_metrics, ascent_segment, summarize_activity
from summittime.ingestion import read_activity

st.set_page_config(page_title="SummitTime", page_icon="⛰️", layout="wide")
st.title("SummitTime")
st.caption("Personal Garmin ascent-time research — not a route-safety tool")

st.warning(
    "This prototype estimates travel time only. It does not assess avalanche hazard, "
    "weather suitability, terrain safety, or whether a route should be attempted."
)

uploaded = st.file_uploader("Upload one FIT or GPX activity", type=["fit", "gpx"])
if uploaded is None:
    st.info("Your file is processed in this running app and is not included in the repository.")
    st.stop()

try:
    points = read_activity(uploaded, filename=uploaded.name)
    summary = summarize_activity(points, activity_id=Path(uploaded.name).stem)
except (ValueError, OSError) as exc:
    st.error(f"Could not process this activity: {exc}")
    st.stop()

baseline = naismith_minutes(summary["distance_km"], summary["elevation_gain_m"])
cols = st.columns(4)
cols[0].metric("Ascent distance", f"{summary['distance_km']:.2f} km")
cols[1].metric("Recorded gain", f"{summary['elevation_gain_m']:.0f} m")
cols[2].metric("Actual elapsed ascent", f"{summary['elapsed_time_minutes']:.0f} min")
cols[3].metric("Hiking-time baseline", f"{baseline:.0f} min")

profile = add_point_metrics(ascent_segment(points))
profile["distance_km"] = profile["segment_distance_m"].fillna(0).cumsum() / 1000
figure = px.area(profile, x="distance_km", y="elevation_m", labels={
    "distance_km": "Distance (km)", "elevation_m": "Elevation (m)"
})
st.plotly_chart(figure, use_container_width=True)

artifact_path = Path("models/summittime.joblib")
if artifact_path.exists():
    artifact = joblib.load(artifact_path)
    feature_columns = artifact.get("feature_columns", [])
    if all(column in summary for column in feature_columns):
        row = pd.DataFrame([summary])
        prediction = max(0.0, float(artifact["model"].predict(row[feature_columns])[0]))
        st.metric(f"Local {artifact.get('model_name', 'model')} estimate", f"{prediction:.0f} min")
        st.caption("This estimate comes from your local artifact; consult its holdout evaluation.")

with st.expander("How the ascent is defined"):
    st.write(
        "The starter pipeline uses points from the beginning of the recording through the first "
        "highest recorded elevation. Review this segmentation before treating it as a label."
    )

