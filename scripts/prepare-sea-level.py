#!/usr/bin/env python3
"""Prepara el nivel del mar glacial y las plataformas emergidas.

Entradas (descargadas a mano, no se suben al repositorio):
  --stack  spratt2016.txt   Spratt y Lisiecki (2016), pila de nivel del mar 0-798 ka (NOAA NCEI Paleo).
  --etopo  etopo01.nc       ETOPO1 (NOAA NCEI), submuestreado a 0,1 grados con ERDDAP:
           https://coastwatch.pfeg.noaa.gov/erddap/griddap/etopo180.nc?altitude[(-90):6:(90)][(-180):6:(180)]

Salidas en public/data/:
  shelf-depth.png           Ráster equirectangular 3600 x 1800 (norte arriba). Valor 0 = tierra actual,
                            1-254 = profundidad en metros bajo el nivel actual, 255 = más de 254 m.
                            El mar Caspio se marca como 255 (no es una plataforma oceánica).
  sea-level-spratt2016.json Curva de nivel del mar (m respecto al actual) por miles de años y huella del ráster.
"""
import argparse, hashlib, json
import numpy as np
from PIL import Image
from scipy.io import netcdf_file

p = argparse.ArgumentParser()
p.add_argument('--stack', required=True); p.add_argument('--etopo', required=True); p.add_argument('--out', default='public/data')
a = p.parse_args()

rows = []
with open(a.stack, encoding='utf-8') as f:
    header = None
    for line in f:
        if line.startswith('#') or not line.strip():
            continue
        cells = line.rstrip('\n').split('\t')
        if header is None:
            header = cells; continue
        age = int(cells[0]); short = cells[1].strip(); long_ = cells[5].strip()
        value = float(short) if age <= 430 and short not in ('', 'NaN') else float(long_)
        rows.append([age, round(min(0.0, value), 1)])   # la pila no se ancla al nivel actual: los valores positivos del Holoceno se toman como 0
assert rows[0][0] == 0 and rows[-1][0] >= 798

nc = netcdf_file(a.etopo, 'r', mmap=False)
alt = nc.variables['altitude'].data.astype(np.int32)[:-1, :-1]      # 1800 x 3600, sur a norte
lat = nc.variables['latitude'].data[:-1]; lon = nc.variables['longitude'].data[:-1]
assert alt.shape == (1800, 3600) and abs(lat[0] + 90) < 1e-6 and abs(lon[0] + 180) < 1e-6
depth = np.where(alt >= 0, 0, np.minimum(255, -alt)).astype(np.uint8)
la, lo = np.meshgrid(lat, lon, indexing='ij')
caspian = (lo > 46) & (lo < 55.5) & (la > 36.4) & (la < 47.5)
depth[caspian & (alt < 0)] = 255
# Solo cuentan los fondos unidos al océano abierto: los lechos de lagos bajo el nivel del mar (Grandes Lagos, mar Muerto…)
# no emergen al bajar el mar. Se etiquetan las aguas conectadas (8-vecindad) y se conservan las cuencas grandes.
from scipy import ndimage
labels, n = ndimage.label(depth > 0, structure=np.ones((3, 3)))
sizes = ndimage.sum(np.ones_like(depth), labels, index=np.arange(1, n + 1))
keep = np.zeros(n + 1, bool); keep[1:] = sizes > 3000
depth[(depth > 0) & ~keep[labels]] = 0
raster = np.flipud(depth)                                           # norte arriba
png = f'{a.out}/shelf-depth.png'
Image.fromarray(raster, 'L').save(png)
sha = hashlib.sha256(open(png, 'rb').read()).hexdigest()
meta = {
  'format': 'sea-level-stack', 'referenceEpoch': 1950,
  'source': 'Spratt, R. M. y Lisiecki, L. E. (2016). A Late Pleistocene sea level stack. Climate of the Past 12, 1079-1092.',
  'doi': 'https://doi.org/10.5194/cp-12-1079-2016', 'data': 'https://www.ncei.noaa.gov/pub/data/paleo/contributions_by_author/spratt2016/spratt2016.txt',
  'method': 'SeaLev_shortPC1 hasta 430 ka y SeaLev_longPC1 hasta 798 ka; valores positivos recortados a 0. Incertidumbre típica de ±10-15 m.',
  'rows': rows,
  'shelfRaster': {'file': 'shelf-depth.png', 'sha256': sha, 'width': 3600, 'height': 1800,
    'source': 'ETOPO1 (NOAA NCEI, dominio público), submuestreado a 0,1 grados', 'url': 'https://www.ncei.noaa.gov/products/etopo-global-relief-model',
    'encoding': '0 tierra actual o lago interior; 1-254 profundidad actual en metros; 255 más profundo o mar Caspio',
    'caveat': 'Batimetría actual: no corrige el rebote isostático ni la sedimentación posteriores; las costas son aproximadas.'}
}
json.dump(meta, open(f'{a.out}/sea-level-spratt2016.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(rows), 'filas;', png, sha)
