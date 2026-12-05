# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy", "xarray>=2025.1", "zarr>=3", "gcsfs", "dask"]
# ///
"""e015: direct whole-library analogue forecasters for Z500 against GraphCast. See PLAN.md.

Contract: `uv run run.py`; SEED sets the local method's library sample; result.json
holds metric, value, seed, killed (decided here, by the kill condition in PLAN.md).
"""
import json, os, time
import numpy as np
import xarray as xr

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
K = 20
NLOC = 100000
LEADS = [1, 3, 5]
t0 = time.time()
rng = np.random.default_rng(SEED)
so = {"token": "anon"}
B = "gs://weatherbench2/datasets/"
ERA = B + "era5/1959-2023_01_10-6h-240x121_equiangular_with_poles_conservative.zarr"
GC = B + "graphcast/2020/date_range_2019-11-16_2021-02-01_12_hours-240x121_equiangular_with_poles_conservative.zarr"


def open_era(v, **sel):
    a = xr.open_zarr(ERA, storage_options=so)[v]
    if "level" in a.dims:
        a = a.sel(level=sel["level"])
    a = a.isel(longitude=slice(0, None, 2), latitude=slice(0, None, 2)).sel(latitude=slice(0, 90))
    return a.sortby("latitude").transpose("time", "latitude", "longitude")


zz, tt_ = open_era("geopotential", level=500), open_era("temperature", level=850)
lat = zz.latitude.values
nlat, nlon = len(lat), zz.sizes["longitude"]
os.makedirs("data", exist_ok=True)

# library: winters, Nov 15 - Mar 20 (targets up to 5 days after a Nov15-Mar15 state)
if os.path.exists("data/lib.npz"):
    d = np.load("data/lib.npz", allow_pickle=True)
    Z, T, wid, ts = d["Z"], d["T"], d["wid"], d["ts"]
else:
    Zs, Ts, wids, tss = [], [], [], []
    for y in range(1979, 2018):
        sl = slice(f"{y}-11-15", f"{y+1}-03-20")
        Zs.append(zz.sel(time=sl).load().values.astype(np.float32) / 9.80665)
        Ts.append(tt_.sel(time=sl).load().values.astype(np.float32))
        tss.append(zz.sel(time=sl).time.values)
        wids.append(np.full(len(tss[-1]), y))
    Z, T, wid, ts = np.concatenate(Zs), np.concatenate(Ts), np.concatenate(wids), np.concatenate(tss)
    np.savez("data/lib.npz", Z=Z, T=T, wid=wid, ts=ts)
print("library", Z.shape, time.time() - t0, flush=True)

# valid library start states: Nov 15 - Mar 15, and t + 5 days in the same winter
md = (ts.astype("datetime64[D]") - ts.astype("datetime64[Y]").astype("datetime64[D]")).astype(int)
n = len(ts)
maxs = 4 * max(LEADS)
ok = np.zeros(n, bool)
for i in range(n - maxs):
    ok[i] = wid[i] == wid[i + maxs] and (ts[i + maxs] - ts[i]) == np.timedelta64(maxs * 6, "h")
start = np.where(ok)[0]
print("library states", len(start), flush=True)
zm, tm = Z[start].mean(0), T[start].mean(0)
zs, tsd = Z[start].std(), T[start].std()
ZA, TA = (Z - zm) / zs, (T - tm) / tsd  # standardised anomalies, whole winter set

w = np.cos(np.deg2rad(lat))[:, None]
w = (w / w.mean()).astype(np.float32)

# test
tall = zz.time.sel(time=slice("2020-12-01", "2020-12-31"))
inits = tall[tall.dt.hour == 0][::2].values
truZ = {L: zz.sel(time=inits + np.timedelta64(L, "D")).load().values.astype(np.float32) / 9.80665 for L in [0] + LEADS}
iniT = tt_.sel(time=inits).load().values.astype(np.float32)
gcf = xr.open_zarr(GC, storage_options=so)["geopotential"].sel(level=500)
gcf = gcf.isel(longitude=slice(0, None, 2), latitude=slice(0, None, 2)).sel(latitude=slice(0, 90)).sortby("latitude").transpose("time", "prediction_timedelta", "latitude", "longitude")
gcv = {L: gcf.sel(time=inits).isel(prediction_timedelta=4 * L - 1).load().values.astype(np.float32) / 9.80665 for L in LEADS}
tZA = (truZ[0] - zm) / zs
tTA = (iniT - tm) / tsd


def rmse(a, b):
    return float(np.sqrt((((a - b) ** 2) * w).mean()))


res = {L: {} for L in LEADS}
# ---- 1. global analogue: whole-hemisphere Z500+T850 anomaly at 6-degree spacing
g = (slice(None), slice(0, None, 2), slice(0, None, 2))
sw = np.sqrt(w[::2, :])[None]
def gfeat(a, b):
    return np.concatenate([(a[g] * sw).reshape(len(a), -1), (b[g] * sw).reshape(len(b), -1)], 1)
FL = gfeat(ZA[start], TA[start])
FQ = gfeat(tZA, tTA)
d = (FQ**2).sum(1)[:, None] - 2 * FQ @ FL.T + (FL**2).sum(1)[None]
nn = np.argpartition(d, K, axis=1)[:, :K]
for L in LEADS:
    dz = Z[start + 4 * L] - Z[start]  # metres, observed L-day change
    pred = truZ[0] + dz[nn].mean(1)
    res[L]["global_analogue"] = rmse(pred, truZ[L])
print("global done", {L: res[L] for L in LEADS}, time.time() - t0, flush=True)

# ---- 2. local analogue: 5x5 patch (3 deg) of Z500+T850 anomaly + latitude, direct change at the centre
def patches(A):
    P = np.pad(A, [(0, 0), (2, 2), (0, 0)], mode="edge")
    out = []
    for di in range(-2, 3):
        for dj in range(-2, 3):
            out.append(np.roll(P, -dj, axis=2)[:, 2 + di : 2 + di + nlat, :])
    return np.stack(out, -1)

ti = rng.choice(len(start), NLOC)
ii = rng.integers(0, nlat, NLOC)
jj = rng.integers(0, nlon, NLOC)
s0 = start[ti]
def sample_feat(AZ, AT, t, i, j):
    f = []
    for A in (AZ, AT):
        P = np.pad(A, [(0, 0), (2, 2), (0, 0)], mode="edge")
        cols = []
        for di in range(-2, 3):
            for dj in range(-2, 3):
                cols.append(P[t, i + 2 + di, (j + dj) % nlon])
        f.append(np.stack(cols, 1))
    return np.concatenate(f + [(lat[i] / 45.0)[:, None] * 1.0], 1).astype(np.float32)
FLl = sample_feat(ZA, TA, s0, ii, jj)
Yl = {L: (Z[s0 + 4 * L, ii, jj] - Z[s0, ii, jj]) for L in LEADS}
nq = len(inits)
PZ, PT = patches(tZA), patches(tTA)
FQl = np.concatenate([PZ.reshape(nq, nlat, nlon, 25), PT.reshape(nq, nlat, nlon, 25), np.broadcast_to((lat / 45.0)[None, :, None, None], (nq, nlat, nlon, 1))], -1).reshape(-1, 51).astype(np.float32)
f2 = (FLl**2).sum(1)
out = {L: np.empty(len(FQl), np.float32) for L in LEADS}
CH = 1000
for s in range(0, len(FQl), CH):
    q = FQl[s : s + CH]
    dd = f2[None, :] - 2 * q @ FLl.T
    ix = np.argpartition(dd, K, axis=1)[:, :K]
    for L in LEADS:
        out[L][s : s + CH] = Yl[L][ix].mean(1)
    if s % 20000 == 0:
        print("local", s, len(FQl), time.time() - t0, flush=True)
for L in LEADS:
    pred = truZ[0] + out[L].reshape(nq, nlat, nlon)
    res[L]["local_analogue"] = rmse(pred, truZ[L])
    res[L]["persistence"] = rmse(truZ[0], truZ[L])
    res[L]["climatology"] = rmse(np.broadcast_to(zm, truZ[L].shape), truZ[L])
    res[L]["graphcast"] = rmse(gcv[L], truZ[L])

best3 = min(res[3]["global_analogue"], res[3]["local_analogue"])
ratio3 = best3 / res[3]["graphcast"]
result = {
    "metric": "best_analogue_over_graphcast_z500_rmse_3day",
    "value": round(ratio3, 4),
    "seed": SEED,
    "killed": bool(ratio3 > 1.2),
    "gain_over_persistence": {str(L): {k: round(1 - res[L][k] / res[L]["persistence"], 4) for k in ("global_analogue", "local_analogue")} for L in LEADS},
    "rmse_m": {str(L): {k: round(v, 2) for k, v in res[L].items()} for L in LEADS},
    "n_inits": int(nq),
    "n_library_states": int(len(start)),
    "n_local_samples": NLOC,
    "seconds": round(time.time() - t0),
}
json.dump(result, open(RESULT_PATH, "w"), indent=2)
print(json.dumps(result))
