# Model Card

Purpose: Predict historical Dubai property transaction value (TRANS_VALUE).

Target: TRANS_VALUE
Numeric feature: ACTUAL_AREA
Categorical features: AREA_EN, PROP_TYPE_EN, PROP_SB_TYPE_EN, ROOMS_EN, PARKING, IS_OFFPLAN_EN, IS_FREE_HOLD_EN, USAGE_EN.

Preprocessing: Median numeric imputation; most-frequent categorical imputation; OneHotEncoder (min_frequency=20).

Model: RandomForestRegressor, 80 trees, max_depth=20, min_samples_leaf=5, random_state=42.

Split: Chronological 70/15/15.

Test MAE: 737870.69
Test RMSE: 7828262.36
Test Median Absolute Error: 196321.50
Baseline Test MAE: 1624741.65

Limitations: Historical experimental model only. Feature availability must be verified for deployment. Not a guaranteed valuation or investment recommendation.
