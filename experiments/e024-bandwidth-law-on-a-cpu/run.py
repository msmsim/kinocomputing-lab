# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "numpy",
# ]
# ///
"""e024: does time = bytes / bandwidth hold for matrix-vector products? See PLAN.md.

SEED in, result.json out, `killed` decided in code (PLAN.md kill condition).
"""
import json, os, time
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)


def med_time(f, reps=7):
    f()
    ts = []
    for _ in range(reps):
        t = time.perf_counter(); f(); ts.append(time.perf_counter() - t)
    return float(np.median(ts))


def main():
    big = rng.standard_normal(128 * 2**20).astype(np.float32)  # 512 MB
    B = big.nbytes / med_time(lambda: big.sum())
    del big
    rows = []
    for dt in (np.float32, np.float64):
        for mb in (64, 128, 256, 512):
            n = int((mb * 2**20 / np.dtype(dt).itemsize) ** 0.5)
            W = rng.standard_normal((n, n)).astype(dt); x = rng.standard_normal(n).astype(dt)
            t = med_time(lambda: W @ x)
            rows.append({"dtype": np.dtype(dt).name, "mb": mb, "bytes": W.nbytes, "actual_s": t,
                         "predicted_s": W.nbytes / B, "ratio_pred_over_actual": (W.nbytes / B) / t})
            del W
    n = 512
    W = rng.standard_normal((n, n)).astype(np.float32); x = rng.standard_normal(n).astype(np.float32)
    reps = 2000
    def loop():
        for _ in range(reps): W @ x
    t = med_time(loop, 5) / reps
    small = {"bytes": W.nbytes, "actual_s": t, "predicted_s": W.nbytes / B, "beats_law": t < W.nbytes / B}
    inband = sum(0.8 <= r["ratio_pred_over_actual"] <= 1.25 for r in rows)
    killed = bool(inband < 6 or not small["beats_law"])
    out = {"metric": "out-of-cache configs (of 8) with predicted/actual in 0.8-1.25", "value": inband,
           "seed": SEED, "killed": killed, "stream_GBps": B / 1e9, "rows": rows, "in_cache": small}
    json.dump(out, open(RESULT_PATH, "w"), indent=1)
    print(json.dumps({k: v for k, v in out.items() if k != "rows"}))
    for r in rows: print(r["dtype"], r["mb"], round(r["ratio_pred_over_actual"], 2))

main()
