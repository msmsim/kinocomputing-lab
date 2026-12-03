# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e014 post hoc (not the kill test): why did the rollback gate lose? Fresh seeds 5000-5029, gate not retuned.
Scores (a) a learner that never updates, (b) lr 0.0005, (c) the rollback gate scored on the slow layer alone."""
import json, importlib.util, sys, re
import numpy as np
src = open("run.py").read().replace("\nmain()\n", "\n")
ns = {}
exec(compile(src, "run.py", "exec"), ns)
T, SHIFT = ns["T"], ns["SHIFT"]
make_stream, errs, run_single, post_scores = ns["make_stream"], ns["errs"], ns["run_single"], ns["post_scores"]

def never(s):
    eA, eB = [], []
    for t in range(SHIFT, T):
        a, b = errs(s["w0"], s); eA.append(a); eB.append(b)
    return post_scores(eA, eB)

def rollback_slow(s):
    D = ns["D"]; LR_F, LEAK = ns["LR_F"], ns["LEAK"]
    slow, fast = s["w0"].copy(), np.zeros(D); eA, eB = [], []; X, y = s["X"], s["y"]
    for t in range(T):
        if t >= SHIFT:
            a, b = errs(slow, s); eA.append(a); eB.append(b)
        e = y[t] - (slow + fast) @ X[t]
        fast = fast * (1 - LEAK) + LR_F * e * X[t]
        if (t + 1) % 25 == 0 and t >= SHIFT:
            m = 0.3 * fast; cand = slow + m
            old = np.mean((s["Xr"] @ slow - s["yr"]) ** 2); new = np.mean((s["Xr"] @ cand - s["yr"]) ** 2)
            lo = t - 49
            cur_r = np.median(np.abs(y[lo:t + 1] - X[lo:t + 1] @ (slow + fast)))
            cand_r = np.median(np.abs(y[lo:t + 1] - X[lo:t + 1] @ (cand + fast - m)))
            if new <= old * 1.25 + 0.02 and cand_r < cur_r:
                slow = cand; fast = fast - m
    return post_scores(eA, eB)

rows = {"never": [], "single 0.001": [], "single 0.0005": [], "rollback (slow layer only)": [], "rollback (slow+fast)": []}
for i in range(30):
    s = make_stream(5000 + i)
    rows["never"].append(never(s)); rows["single 0.001"].append(run_single(0.001, s)); rows["single 0.0005"].append(run_single(0.0005, s))
    rows["rollback (slow layer only)"].append(rollback_slow(s)); rows["rollback (slow+fast)"].append(ns["run_two"]("rollback", s))
out = {k: {f: round(float(np.mean([r[f] for r in v])), 4) for f in v[0]} for k, v in rows.items()}
sl = np.array([r["score"] for r in rows["rollback (slow layer only)"]]); nv = np.array([r["score"] for r in rows["never"]])
out["slow_only_beats_never_streams"] = int((sl < nv).sum())
json.dump(out, open("post.json", "w"), indent=2); print(json.dumps(out, indent=1))
