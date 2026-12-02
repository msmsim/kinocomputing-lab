# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy", "xarray>=2025.1", "zarr>=3", "gcsfs", "dask"]
# ///
"""Sanity check for e013: score ECMWF HRES (and GraphCast again) on the same inits, points and ERA5 truth. Not part of the experiment's contract."""
import numpy as np, xarray as xr
so={"token":"anon"}
B="gs://weatherbench2/datasets/"
era=xr.open_zarr(B+"era5/1959-2023_01_10-6h-240x121_equiangular_with_poles_conservative.zarr",storage_options=so)["geopotential"].sel(level=500)
def prep(a): return a.isel(longitude=slice(0,None,2),latitude=slice(0,None,2)).sel(latitude=slice(0,90)).sortby("latitude")
era=prep(era).transpose("time","latitude","longitude")
t=era.time.sel(time=slice("2020-12-01","2020-12-31")); inits=t[t.dt.hour==0][::2].values
w=np.cos(np.deg2rad(era.latitude.values))[:,None]; w=w/w.mean()
r=lambda a,b: float(np.sqrt((((a-b)**2)*w).mean()))
hres=prep(xr.open_zarr(B+"hres/2016-2022-0012-240x121_equiangular_with_poles_conservative.zarr",storage_options=so)["geopotential"].sel(level=500))
gc=prep(xr.open_zarr(B+"graphcast/2020/date_range_2019-11-16_2021-02-01_12_hours-240x121_equiangular_with_poles_conservative.zarr",storage_options=so)["geopotential"].sel(level=500))
print(hres.dims, hres.prediction_timedelta.values[:5])
for L in (1,3,5):
    tr=era.sel(time=inits+np.timedelta64(L,"D")).load().values/9.80665
    g=gc.transpose("time","prediction_timedelta","latitude","longitude").sel(time=inits).isel(prediction_timedelta=4*L-1).load().values/9.80665
    h=hres.transpose("time","prediction_timedelta","latitude","longitude")
    h=h.sel(time=inits).sel(prediction_timedelta=24*L).load().values/9.80665
    print(L,"graphcast",round(r(g,tr),2),"hres",round(r(h,tr),2))
