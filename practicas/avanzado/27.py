# Admisiones de Berkeley · comparación con composición común
import csv
from pathlib import Path
from statistics import mean

n, mezcla = 6, 50
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

filas = datos[:n]
h, m, ah, am = ([int(f[col]) for f in filas] for col in
                 ('solicitudes_h','solicitudes_m','admitidos','admitidas'))
bruta = 100*(sum(ah)/sum(h)-sum(am)/sum(m))
w = mezcla/100
pesos = [w*x/sum(h)+(1-w)*y/sum(m) for x,y in zip(h,m)]
comun = 100*sum(p*(a/x-b/y) for p,a,x,b,y in zip(pesos,ah,h,am,m))
resultado = [bruta, comun, bruta-comun]
print(*resultado)
