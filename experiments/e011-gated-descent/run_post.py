# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""Exploratory follow-up to run.py (post hoc, not part of the kill test).
Fresh seeds 5000..5029 (neither tuning nor evaluation streams). Slower fast-layer
rates and lower single rates; per-stream win counts. Output: post.json."""
import json, importlib.util, sys, types
import numpy as np
src = open("run.py").read().replace("\nmain()\n", "\n")
m = types.ModuleType("r"); exec(src, m.__dict__)
streams = [m.make_stream(5000 + i) for i in range(30)]
out = {}
for lr in [0.001, 0.002, 0.005]:
    out[f"single_{lr}"] = float(np.mean([m.run_single(lr, s).mean() for s in streams]))
single = np.array([m.run_single(0.005, s).mean() for s in streams])
for lf in [0.01, 0.02, 0.05]:
    m.LR_F = lf
    r = {k: np.array([m.run_two(k, s).mean() for s in streams]) for k in ["never", "write-all", "gated"]}
    out[f"fast_lr_{lf}"] = {k: round(float(v.mean()), 4) for k, v in r.items()}
    out[f"fast_lr_{lf}"]["gated_beats_writeall_streams"] = int((r["gated"] < r["write-all"]).sum())
    out[f"fast_lr_{lf}"]["gated_beats_single0.005_streams"] = int((r["gated"] < single).sum())
out["single_0.005_mean"] = float(single.mean())
json.dump(out, open("post.json", "w"), indent=2); print(json.dumps(out, indent=1))
