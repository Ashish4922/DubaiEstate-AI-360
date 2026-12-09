# Leakage Checklist

- PASS: TRANS_VALUE excluded from predictors.
- PASS: TRANSACTION_NUMBER excluded from predictors.
- PASS: INSTANCE_DATE used for chronological sorting/splitting, not as a feature.
- PASS: Preprocessing fitted inside sklearn pipelines.
- PASS: Candidate selection based on validation MAE.
- PASS: Test set retained for final evaluation.
- REVIEW: Confirm all input features are available at prediction time.
- REVIEW: Earlier audit found duplicate transaction IDs; this script does not deduplicate them.
- REVIEW: Verify timestamp boundary handling and exact split proportions.

Conclusion: Target and identifier leakage are avoided in the listed feature set. Prediction-time feature availability still requires confirmation.
