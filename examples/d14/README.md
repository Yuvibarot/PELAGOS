# D14 CPU examples

These optional local exercises support **Artificial Intelligence for Ocean Exploration**. They run on a laptop CPU and use tiny generated or bundled synthetic values; no cloud service, login, GPU or marine API is required.

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python classification_baseline.py
python anomaly_detection.py
python model_evaluation.py
python vision_concepts.py
python underwater_enhancement.py
python path_planning.py
```

`matplotlib` is not required by the scripts. PyTorch is optional for future extensions; the current examples stay small and use NumPy/scikit-learn or the Python standard library. The notebook repeats core ideas without outputs so learners do not mistake fabricated output for an observation.

## Scientific boundary

The examples demonstrate a baseline, a metric, a split and a limitation. They are not trained marine models, species classifiers, sonar interpreters, forecasts, predictive-maintenance systems or navigation controllers. The path planner is a grid exercise and is **not safe for autonomous vehicle operation**.

Do not shuffle records across a site, dive, expedition, camera or time sequence when that would leak information. Fit preprocessing only inside the training partition. Keep an external dataset out of the notebook until its record-level license, attribution, provenance, sensitive-location policy and quality flags have been checked.

The bundled D14 CSV is synthetic and licensed as documented in [content/data/D14-DATASET-LICENSES.md](../../content/data/D14-DATASET-LICENSES.md). No external marine imagery or sonar data is redistributed here.
