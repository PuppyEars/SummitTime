# SummitTime

SummitTime is a portfolio-ready research scaffold for predicting **personal mountaineering
ascent time** from Garmin FIT or GPX activities. It starts with an interpretable hiking-time
baseline, then provides leakage-aware machine-learning training and evaluation without
claiming performance before real data is evaluated.

> SummitTime estimates travel time for research and planning experiments. It does **not**
> assess route safety, avalanche hazard, weather suitability, or whether anyone should
> attempt a route. Use official forecasts, appropriate training, local knowledge, and your
> own judgment for mountain decisions.

## What is included

- FIT and GPX ingestion into a common point-level schema
- ascent extraction (start to the activity's highest recorded point)
- route and performance feature engineering
- a Naismith-style distance/elevation baseline
- linear, random-forest, and histogram-gradient-boosting model scaffolding
- grouped or chronological holdout splits to avoid segment leakage
- MAE and RMSE evaluation, with results produced only from supplied data
- Streamlit upload demo with an elevation profile and baseline estimate
- tests, linting, and GitHub Actions CI
- privacy-first defaults that exclude GPS files, derived datasets, and model artifacts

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
- [ ] Add prediction intervals and calibration diagnostics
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

