# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "numpy",
# ]
# ///
"""e034: does a network that is only shaken after a miss 'learn Pong'? See PLAN.md.

Contract: SEED in (default 1), result.json out with metric, value, seed,
killed (kill condition from PLAN.md, decided in code). Runs in seconds.
"""

import json
import os

import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")

DT = 0.05
SESSION = 20 * 60.0
T1_END = 5 * 60.0
N = 40
PADDLE_H = 0.2
SPEED = 1.0
VMAX = 1.5
MOTOR_NOISE = 0.3
SIGMA = 0.25
I_PLAY, I_FEED = 0.01, 1.0
HIT_FEED = float(os.environ.get("HIT_FEED", "1.0"))  # exploratory only (PLAN, dated section); 1.0 is the pre-registered value
CENTRES = np.linspace(-0.7, 0.7, 8)
WIDTH = 0.15


def serve(rng, n):
    ang = rng.uniform(-np.pi / 4, np.pi / 4, n)
    # ball starts mid-court heading randomly left or right
    sign = rng.choice([-1.0, 1.0], n)
    return np.full(n, 0.5), rng.uniform(0.1, 0.9, n), sign * SPEED * np.cos(ang), SPEED * np.sin(ang)


def run(cond, rng):
    n = N
    w = rng.normal(0, 1, (n, 8))
    b = rng.normal(0, 1, n)
    py = np.full(n, 0.5)
    bx, by, vx, vy = serve(rng, n)
    pause = np.zeros(n)          # seconds of feedback left
    pause_I = np.zeros(n)        # intensity during the pause
    hits_cur = np.zeros(n, int)
    rallies = {k: [[] for _ in range(n)] for k in ("T1", "T2")}
    steps = int(SESSION / DT)
    for k in range(steps):
        t = k * DT
        win = "T1" if t < T1_END else "T2"
        playing = pause <= 0
        # stimulation intensity this step
        I = np.where(playing, I_PLAY, pause_I)
        if cond != "random":
            sd = SIGMA * np.sqrt(I * DT)
            w = np.clip(w + rng.normal(0, 1, w.shape) * sd[:, None], -3, 3)
            b = np.clip(b + rng.normal(0, 1, n) * sd, -3, 3)
        pause = np.maximum(pause - DT, 0)
        # motor
        rel = by - py
        s = np.exp(-((rel[:, None] - CENTRES[None, :]) ** 2) / (2 * WIDTH ** 2))
        if cond == "random":
            v = rng.normal(0, VMAX, n)
        else:
            v = VMAX * np.tanh((w * s).sum(1) + b) + rng.normal(0, MOTOR_NOISE, n)
        py = np.where(playing, np.clip(py + v * DT, PADDLE_H / 2, 1 - PADDLE_H / 2), py)
        # ball
        nbx = bx + vx * DT
        nby = by + vy * DT
        nbx, nby = np.where(playing, nbx, bx), np.where(playing, nby, by)
        top = nby > 1
        nby = np.where(top, 2 - nby, nby); vy = np.where(top & playing, -vy, vy)
        bot = nby < 0
        nby = np.where(bot, -nby, nby); vy = np.where(bot & playing, -vy, vy)
        right = nbx > 1
        nbx = np.where(right, 2 - nbx, nbx); vx = np.where(right & playing, -vx, vx)
        left = (nbx < 0) & playing
        hit = left & (np.abs(nby - py) <= PADDLE_H / 2)
        miss = left & ~hit
        nbx = np.where(hit, -nbx, nbx); vx = np.where(hit, -vx, vx)
        hits_cur = hits_cur + hit
        bx, by = nbx, nby
        if cond == "stimulus":
            pause = np.where(hit, 0.1, pause); pause_I = np.where(hit, HIT_FEED, pause_I)
            pause = np.where(miss, 4.0, pause); pause_I = np.where(miss, I_FEED, pause_I)
        elif cond == "silent":
            pause = np.where(miss, 4.0, pause); pause_I = np.where(miss, 0.0, pause_I)
        for i in np.nonzero(miss)[0]:
            rallies[win][i].append(int(hits_cur[i]))
            hits_cur[i] = 0
        if miss.any():
            sx, sy, svx, svy = serve(rng, n)
            bx = np.where(miss, sx, bx); by = np.where(miss, sy, by)
            vx = np.where(miss, svx, vx); vy = np.where(miss, svy, vy)
    out = {}
    for win in ("T1", "T2"):
        out[win] = np.array([np.mean(r) if r else np.nan for r in rallies[win]])
        out[win + "_aces"] = np.array([np.mean(np.array(r) == 0) if r else np.nan for r in rallies[win]])
        out[win + "_n"] = np.array([len(r) for r in rallies[win]])
    return out


def boot_ci(x, rng, reps=5000):
    x = x[~np.isnan(x)]
    m = rng.choice(x, (reps, len(x))).mean(1)
    return [float(np.percentile(m, 2.5)), float(np.percentile(m, 97.5))]


def main():
    rng = np.random.default_rng(SEED)
    res = {c: run(c, rng) for c in ("stimulus", "silent", "nofeedback", "random")}
    summ = {}
    for c, r in res.items():
        summ[c] = {
            "rally_T1": float(np.nanmean(r["T1"])), "rally_T2": float(np.nanmean(r["T2"])),
            "ratio_T2_T1": float(np.nanmean(r["T2"]) / np.nanmean(r["T1"])),
            "aces_T1": float(np.nanmean(r["T1_aces"])), "aces_T2": float(np.nanmean(r["T2_aces"])),
            "rallies_per_culture_T1": float(np.mean(r["T1_n"])), "rallies_per_culture_T2": float(np.mean(r["T2_n"])),
            "diff_ci": boot_ci(r["T2"] - r["T1"], rng),
            "median_rally_T1": float(np.nanmedian(r["T1"])), "median_rally_T2": float(np.nanmedian(r["T2"])),
            "cultures_improved": int(np.sum(r["T2"] > r["T1"])),
        }
    d_stim = res["stimulus"]["T2"] - res["stimulus"]["T1"]
    d_nf = res["nofeedback"]["T2"] - res["nofeedback"]["T1"]
    m = rng.choice(len(d_stim), (5000, len(d_stim)))
    m2 = rng.choice(len(d_nf), (5000, len(d_nf)))
    dd = np.nanmean(d_stim[m], 1) - np.nanmean(d_nf[m2], 1)
    dd_ci = [float(np.percentile(dd, 2.5)), float(np.percentile(dd, 97.5))]
    ratio = summ["stimulus"]["ratio_T2_T1"]
    killed = not (ratio >= 1.2 and dd_ci[0] > 0)
    silent_vs_nf_T2 = summ["silent"]["rally_T2"] - summ["nofeedback"]["rally_T2"]
    result = {
        "metric": "stimulus-condition rally length T2/T1",
        "value": ratio,
        "seed": SEED,
        "killed": bool(killed),
        "diff_of_diffs_stim_minus_nf_ci": dd_ci,
        "silent_minus_nofeedback_T2": silent_vs_nf_T2,
        "conditions": summ,
    }
    with open(RESULT_PATH, "w") as f:
        json.dump(result, f, indent=2)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
