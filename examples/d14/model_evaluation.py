"""Metric and grouped-evaluation exercise; metrics are not safety probabilities."""

from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import balanced_accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import GroupKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler


X, y = make_classification(n_samples=90, n_features=5, n_informative=3, random_state=14)
groups = [index // 6 for index in range(len(y))]
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500, random_state=14))
cv = GroupKFold(n_splits=3)
scores = cross_val_score(model, X, y, cv=cv, groups=groups, scoring="balanced_accuracy")
model.fit(X[:60], y[:60])
prediction = model.predict(X[60:])
print("grouped CV balanced accuracy:", scores.round(3).tolist())
print("teaching holdout balanced accuracy:", round(balanced_accuracy_score(y[60:], prediction), 3))
print("confusion matrix:\n", confusion_matrix(y[60:], prediction))
print(classification_report(y[60:], prediction, zero_division=0))
print("Boundary: generated data and an arbitrary split; no deployment claim is made.")
