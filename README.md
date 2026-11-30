# SummitTime

**Live application:** [puppyears.github.io/SummitTime](https://puppyears.github.io/SummitTime/)

SummitTime is a privacy-first Quarto web app that turns multiple GPX activities into separate
personal ascent and descent pace profiles, then builds an editable camp-to-summit timing plan
for ten Pacific Northwest reference objectives. All interactive analysis runs in the visitor's
browser; uploaded tracks are not sent to a server.

> SummitTime estimates travel time for research and planning experiments. It does **not**
> assess route safety, avalanche hazard, weather suitability, or whether anyone should
> attempt a route. Use official forecasts, appropriate training, local knowledge, and your
> own judgment for mountain decisions.

## Current web experience

- multi-GPX upload and in-browser parsing
- separate ascent/descent histories split at the first highest point
- personal median pace baseline and separate random forests after five usable activities
- chronological forward backtesting that compares median-baseline and random-forest MAE
- empirical 80% prediction ranges calibrated from out-of-sample pace errors
- ten editable Washington and British Columbia route profiles
- desired summit-time planning with user-controlled move/break intervals and time buffer
- embedded NWS point-forecast context for Washington routes
- route-specific official condition/access sources and clearly labeled community reports
- tests, linting, and GitHub Actions CI
- no personal activity storage, route-safety prediction, or invented model performance

The Python package and Streamlit prototype remain available for offline FIT/GPX data-pipeline
experiments. The Quarto page is now the main shareable interface.

## Preview the Quarto app

Install [Quarto](https://quarto.org/docs/get-started/) and run:

```bash
quarto preview
```

The static site is rendered to `_site/` with:

```bash
quarto render
```

Because the app uses browser-native JavaScript, a deployed static copy can accept local GPX
files without operating a Python server. Publishing still requires choosing a host such as
GitHub Pages or Quarto Pub; do not commit `_site/` or personal GPS files.

## Repository layout

```text
SummitTime/
├── app.py
├── data/                 # local-only Garmin files and derived tables
├── models/               # local trained artifacts
├── src/summittime/
│   ├── baseline.py
│   ├── cli.py
│   ├── features.py
│   ├── ingestion.py
│   └── modeling.py
└── tests/
```

## Setup

Python 3.10 or newer is required.

```bash
python -m venv .venv
source .venv/bin/activate       # Windows: .venv\Scripts\activate
python -m pip install --upgrade pip
python -m pip install -e ".[dev]"
pytest
```

Export your own activities from Garmin Connect as **Original (FIT)** or GPX files and place
them in `data/raw/`. FIT is preferred when you want to retain additional recorded sensors.

## Build a private local feature table

```bash
summittime-build-dataset data/raw --output data/processed/activities.csv
```

Each activity becomes one row. By default, the target is elapsed time from the beginning of
the recording to its highest recorded point. This operational definition is deliberately
simple and should be audited against pauses, lifts/vehicles, GPS drift, summit tagging, and
activities that do not begin at the intended route start.

Expected columns include an activity identifier, activity date, distance, elevation gain,
grade summaries, moving time, and elapsed ascent time. Moving time is a useful descriptive
feature, but it is intentionally excluded from the default predictor set because it would
leak the answer when estimating a future route.

## Train and evaluate

```bash
summittime-train data/processed/activities.csv --split chronological
# or, when multiple rows/segments share an activity_id:
summittime-train data/processed/activities.csv --split grouped
```

The command prints holdout metrics and saves the selected fitted pipeline plus metadata to
`models/summittime.joblib`. It never prints or stores GPS coordinates. Treat results from a
small personal dataset as exploratory: compare models with the baseline, report uncertainty,
and avoid presenting a single split as conclusive evidence.

### Leakage controls

- **Chronological split** trains on older activities and evaluates on the newest activities.
- **Grouped split** ensures rows with the same `activity_id` cannot appear in both sets.
- Post-activity measurements such as actual moving time, heart rate summaries, and elapsed
  time are not default prediction features.
- Model selection is performed within the training partition using group-aware CV when
  repeated activity IDs exist; the test partition remains untouched until final evaluation.

## Run the app

```bash
streamlit run app.py
```

Upload one local FIT or GPX activity. The file is processed in the running app and is not
committed to Git. The starter UI shows derived ascent features, an elevation profile, and the
transparent baseline. A locally trained model is used only when an artifact exists and has a
compatible feature schema.

## Data privacy

GPS tracks can reveal homes, workplaces, favorite trailheads, routines, and remote objectives.
Raw and derived location data are ignored by Git at multiple file-extension and directory
levels. Before making this repository public:

1. inspect Git history as well as the current tree;
2. never commit raw exports, coordinates, screenshots with maps, or app secrets;
3. aggregate or redact examples, especially the beginning and end of tracks;
4. keep the repository private while working with personal activity data.

## Roadmap

- [ ] Audit ascent segmentation against manually labeled summit/turnaround times
- [ ] Add pause, sensor-quality, and elevation-smoothing diagnostics
- [ ] Establish a minimum-data study and repeated/nested evaluation
- [x] Add chronological forward evaluation and empirical prediction ranges
- [ ] Add calibration-coverage diagnostics once larger histories are available
- [ ] Separate personalized performance from route-only features
- [ ] Add privacy-preserving synthetic examples and app screenshots
- [ ] Deploy only after threat-modeling uploads, logs, and artifact storage

### Future Alpine Intelligence integration

A later, separate integration may display weather, terrain, and Avalanche Canada informational
data alongside a personal time estimate. Those sources must retain timestamps, provenance,
coverage, and uncertainty. Avalanche bulletins and terrain layers would be **informational**;
SummitTime will not convert them into a route-safety prediction or a go/no-go recommendation.

## Responsible interpretation

Travel time varies with fitness, pack weight, technical terrain, route finding, snow, weather,
acclimatization, group dynamics, and recording quality. Historical personal performance may
not generalize to a new objective. Predictions are estimates, not guarantees, and should
never replace conservative turnaround plans or professional guidance.

## License

MIT. See `LICENSE`.

