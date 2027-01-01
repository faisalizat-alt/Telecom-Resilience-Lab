# Telecom Resilience Lab

Ten interactive experiments on the limits of telecom risk ranking. A single offline dashboard combines nine synthetic scenarios and a cross-scenario benchmark. AI-assisted software prototype maintained by Faisal Rahman. No external dependencies or network connections.

**Start here.** Download the release ZIP, extract it and open index.html next to engine.js in a modern browser. Select FiberTwin-AI and change spare capacity from 128 to 0. The simulated number of offline homes should rise from 64 to 128. Select ResilienceBench-USA and compare matched and changed conditions. Export scores saves all 3,600 test rows for the selected seed and condition.

| Experiment | What to explore |
|---|---|
| FiberTwin-AI | Feeder and branch cuts, optical margins, split ratios and backup allocation |
| CriticalNet-AI | Power and shared route exposure, impact-weighted queue |
| ZeroTrust-Telecom | Rank hypothetical session reviews by posture, privilege and login indicators |
| RuralConnect-AI | Remote site interruption risk and one-crew repair order |
| 5G-Resilience-XAI | Isolate the contributions of delay, handover failures and noise |
| DisasterNet-AI | Prioritize emergency restoration with extra weight for essential sites |
| IoTShield-XAI | Compare timing, traffic and destination novelty in gateway triage |
| GreenTelecom-AI | Balance hypothetical power savings against overload exposure |
| PON-Guardian | Rank passive optical branches for maintenance |
| ResilienceBench-USA | Compare recall at fixed inspection budgets across all nine scenarios |

## Reproduce

Run with Node.js 20 or later from the extracted folder.

~~~sh
node smoke.js
node reproduce.js > rerun.csv
~~~

Compare rerun.csv with benchmarks.csv by scenario, seed, shift, budget and method. Compare integer fields exactly and allow 1e-10 tolerance for decimal columns. The first command checks the view logic and export in a minimal DOM harness. The second checks invariants and generates the full benchmark. Each script exits on assertion failure.

See [the technical report](REPORT.md) for results and a study proposal. Use [the evaluation form](EVALUATION.md) to document an independent replication. Report issues without uploading confidential data.

All networks, events and parameters are fictional. The lab has no live network integration, empirical U.S. coverage model, production validation or independent evaluation. Use only for research and teaching.
