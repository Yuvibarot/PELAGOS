"""CPU-sized supervised-learning baseline with a leakage-safe pipeline."""

from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
from sklearn.model_selection import GroupShuffleSplit
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler


X, y = make_classification(n_samples=80, n_features=4, n_informative=3, n_redundant=0, random_state=14)
groups = [index // 4 for index in range(len(y))]  # teaching sites: keep each group together
splitter = GroupShuffleSplit(n_splits=1, test_size=0.25, random_state=14)
train_index, test_index = next(splitter.split(X, y, groups=groups))

# The scaler is fitted only through the training partition. This prevents test leakage.
model = Pipeline([("scale", StandardScaler()), ("classifier", LogisticRegression(max_iter=500, random_state=14))])
model.fit(X[train_index], y[train_index])
prediction = model.predict(X[test_index])
print("held-out groups:", sorted(set(groups[index] for index in test_index)))
print(classification_report(y[test_index], prediction, zero_division=0))
print("Boundary: generated data only; this is not a marine species or vehicle model.")
