# When does a learned telecom ranking fail?

Technical note • Telecom Resilience Lab v1.0.0 • Faisal Rahman • AI-assisted implementation and analysis

## Question and result

With only 60 reviews for 400 records, can a trained three-signal ranking recover more target events than simple rules? The answer changes when the relationship between signals and outcomes shifts.

| Test generator | Logistic model | First signal | Equal weights |
|---|---:|---:|---:|
| Matched | 42.94% | 26.31% | 41.14% |
| Changed | 34.52% | 36.67% | 34.81% |

Entries are macro-average recall across nine tasks and seeds 42 through 46, rounded to two decimals. Filter benchmarks.csv to budget 60, group by shift and method, then average recall. The matched model advantage over equal weights is about 1.8 percentage points. Under a change designed to favor the first signal, that single signal ranks first. These descriptive differences have no established statistical significance.

## Experiment

Each task has a different synthetic logit in engine.js. A seeded linear congruential generator produces three independent uniform features and a random draw for a binary outcome. An event occurs if the draw is below the sigmoid of the logit. The first 800 rows fit a logistic model from zero weights with 100 full-batch gradient steps, step size 1 and inputs scaled to [-1,1]. The final 400 rows are reserved for ranking. The shifted condition adds four times the first minus four times the third input to the test logit only. Conditions reuse the same random draws. A positive contribution on the dashboard raises log odds relative to a midpoint input. It does not measure causality.

At each budget (20, 60, 120), sort descending with row ID breaking ties. Count events in the reviewed set as hits. Precision divides hits by reviews. Recall divides hits by all events. Budget minus hits gives false alerts. Total events minus hits gives misses. The 810 rows reuse samples across methods and budgets.

## Engineering assumptions

The optical toy network has four branches of 5, 9, 13 and 17 km. Remaining margin equals 30 dB minus splitter loss (3.4 times log2 of split), 0.32 dB/km, 2 dB fixed loss and user-selected loss. A separate path bypasses cuts with identical optical assumptions. GPON and XGS-PON profiles reserve two and four abstract units per home respectively. These are illustrative settings, not standards or link certifications. The routing display and the learned margin score are independent experiments.

Dispatch uses six test rows, synthetic repair times and service counts. Priority divides risk-weighted service units by minutes. The cost is the sum of weighted completion times. Emergency jobs 2 and 5 receive triple weight. This approximates dependencies without simulating a full infrastructure graph. The energy experiment assumes one hour of sleep saves 0.4 kWh per eligible site and counts overload exposure without modeling neighboring traffic redistribution.

## Proposed paper and external study

Working title — Robustness of fixed-budget alert ranking under changing telecom risk factors.

Pre-register the review budget, outcome definitions and comparison rules. Obtain permission to test on anonymized operator data. Separate sites and future time periods from training. Measure missed events, false alerts, median time to correct action and service downtime. Include the operator's incumbent ranking, report uncertainty by site and compare results across multiple conditions. Ask a second team to repeat the analysis and document disagreements. No operator study, peer review or deployment has occurred in this release.
