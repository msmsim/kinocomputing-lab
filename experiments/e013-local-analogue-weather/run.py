# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy", "xarray>=2025.1", "zarr>=3", "gcsfs", "dask"]
# ///
"""e013: local-analogue forecaster for Z500 against GraphCast. See PLAN.md.

Contract: `uv run run.py`; SEED sets the library sample; result.json holds
metric, value, seed, killed (decided here, by the kill condition in PLAN.md).
"""
import json, os, time
import numpy as np
import xarray as xr

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
NLIB = int(os.environ.get("NLIB", "40000"))
K = 10
t0 = time.time()
rng = np.random.default_rng(SEED)
so = {"token": "anon"}
ERA = "gs://weatherbench2/datasets/era5/1959-2023_01_10-6h-240x121_equiangular_with_poles_conservative.zarr"
GC = "gs://weatherbench2/datasets/graphcast/2020/date_range_2019-11-16_2021-02-01_12_hours-240x121_equiangular_with_poles_conservative.zarr"

era = xr.open_zarr(ERA, storage_options=so)["geopotential"].sel(level=500)
# 3-degree northern hemisphere: every second point of the 1.5-degree grid
era = era.isel(longitude=slice(0, None, 2), latitude=slice(0, None, 2)).sel(latitude=slice(0, 90))
era = era.sortby("latitude").transpose("time", "latitude", "longitude")
lat = era.latitude.values
nlat, nlon = len(lat), era.sizes["longitude"]

# library: DJF 1979-2017
tl = era.time.sel(time=slice("1979-01-01", "2017-12-31"))
tl = tl[(tl.dt.month.isin([12, 1, 2]))]
os.makedirs("data", exist_ok=True)
if os.path.exists("data/lib.npy"):
    lib = np.load("data/lib.npy")
else:
    lib = era.sel(time=tl).load().values.astype(np.float32) / 9.80665  # metres
    np.save("data/lib.npy", lib)
clim = lib.mean(0)
libA = lib - clim
nt = libA.shape[0]
print("library", libA.shape, time.time() - t0, flush=True)


def patches(A):
    """A: (..., nlat, nlon) -> (..., nlat, nlon, 9) 3x3 patch, lon periodic, lat edge replicated."""
    P = np.pad(A, [(0, 0)] * (A.ndim - 2) + [(1, 1), (0, 0)], mode="edge")
    out = []
    for di in (-1, 0, 1):
        for dj in (-1, 0, 1):
            Q = np.roll(P, -dj, axis=-1)[..., 1 + di : 1 + di + nlat, :]
            out.append(Q)
    return np.stack(out, -1)


# library samples: (time index t, i, j) with 6h-ahead tendency of the centre
ti = rng.integers(0, nt - 1, NLIB)
ii = rng.integers(0, nlat, NLIB)
jj = rng.integers(0, nlon, NLIB)
# consecutive 6-h steps inside the same winter only: drop pairs that straddle a gap
tt = tl.values
gap_ok = (tt[ti + 1] - tt[ti]) == np.timedelta64(6, "h")
ti, ii, jj = ti[gap_ok], ii[gap_ok], jj[gap_ok]
Pl = patches(libA)  # (nt, nlat, nlon, 9)  ~ 4.5 GB? computed per sample instead
Xl = Pl[ti, ii, jj]
del Pl
Yl = libA[ti + 1, ii, jj] - libA[ti, ii, jj]
latw = lat[ii] / 45.0
sd = Xl.std()
SCL = np.float32(1.0 / sd)
LATW = np.float32(1.5)
Fl = np.concatenate([Xl * SCL, (LATW * latw)[:, None].astype(np.float32)], 1).astype(np.float32)
Fl2 = (Fl**2).sum(1)
print("library samples", Fl.shape, time.time() - t0, flush=True)

lat_feat = (lat / 45.0).astype(np.float32)


def step(A):
    """A: (n, nlat, nlon) anomalies -> A after 6 hours."""
    n = A.shape[0]
    P = patches(A).reshape(-1, 9) * SCL
    lf = np.broadcast_to(lat_feat[None, :, None], (n, nlat, nlon)).reshape(-1, 1) * LATW
    Q = np.concatenate([P, lf], 1).astype(np.float32)
    out = np.empty(len(Q), np.float32)
    CH = 1500
    for s in range(0, len(Q), CH):
        q = Q[s : s + CH]
        d = Fl2[None, :] - 2.0 * (q @ Fl.T)
        idx = np.argpartition(d, K, axis=1)[:, :K]
        out[s : s + CH] = Yl[idx].mean(1)
    return A + out.reshape(n, nlat, nlon)


# test: 00 UTC every second day of December 2020
tt_all = era.time.sel(time=slice("2020-12-01", "2020-12-31"))
inits = tt_all[tt_all.dt.hour == 0][::2].values
leads = [1, 3, 5]
tru = {}
for L in leads + [0]:
    tru[L] = era.sel(time=inits + np.timedelta64(L, "D")).load().values.astype(np.float32) / 9.80665
init = tru[0]
gcf = xr.open_zarr(GC, storage_options=so)["geopotential"].sel(level=500)
gcf = gcf.isel(longitude=slice(0, None, 2), latitude=slice(0, None, 2)).sel(latitude=slice(0, 90)).sortby("latitude").transpose("time", "prediction_timedelta", "latitude", "longitude")
gcv = {L: gcf.sel(time=inits).isel(prediction_timedelta=4 * L - 1).load().values.astype(np.float32) / 9.80665 for L in leads}
w = np.cos(np.deg2rad(lat))[:, None]
w = w / w.mean()


def rmse(a, b):
    return float(np.sqrt((((a - b) ** 2) * w).mean()))


A = init - clim
res = {L: {} for L in leads}
for s in range(1, 21):
    A = step(A)
    L = s / 4
    if L in leads:
        Lr = int(L)
        res[Lr]["analogue"] = rmse(A + clim, tru[Lr])
        print("lead", Lr, res[Lr]["analogue"], time.time() - t0, flush=True)
for L in leads:
    res[L]["persistence"] = rmse(init, tru[L])
    res[L]["climatology"] = rmse(np.broadcast_to(clim, tru[L].shape), tru[L])
    res[L]["graphcast"] = rmse(gcv[L], tru[L])

ratio3 = res[3]["analogue"] / res[3]["graphcast"]
gain1 = 1 - res[1]["analogue"] / res[1]["persistence"]
killed = bool(ratio3 > 1.2)
result = {
    "metric": "analogue_over_graphcast_z500_rmse_3day",
    "value": round(ratio3, 4),
    "seed": SEED,
    "killed": killed,
    "analogue_gain_over_persistence_1day": round(gain1, 4),
    "rmse_m": {str(L): {k: round(v, 2) for k, v in res[L].items()} for L in leads},
    "n_inits": int(len(inits)),
    "n_library": int(len(Fl)),
    "seconds": round(time.time() - t0),
}
json.dump(result, open(RESULT_PATH, "w"), indent=2)
print(json.dumps(result))
