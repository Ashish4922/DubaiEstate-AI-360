# Day 7 Evaluation Summary

| Model | Split | MAE | RMSE | Median Absolute Error |
|---|---|---:|---:|---:|
| Median Baseline | Validation | 1474866.23 | 7932626.11 | 742250.00 |
| Median Baseline | Test | 1624741.65 | 8874298.65 | 715710.00 |
| Random Forest | Validation | 670845.63 | 6302862.64 | 147123.80 |
| Random Forest | Test | 737870.69 | 7828262.36 | 196321.50 |

Selected configuration: max_depth=20, min_samples_leaf=5, n_estimators=80, random_state=42.

Validation tuning compared max_depth 12 (MAE 760614.34) and 20 (MAE 670845.63).

Test MAE improved by approximately 54.6% over the median baseline.

These are historical holdout results, not a guarantee of future performance. Segment-level errors and prediction-time feature availability remain important limitations.
