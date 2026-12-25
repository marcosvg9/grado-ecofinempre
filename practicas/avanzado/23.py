# Consumo de gas · Nivel local para la diferencia interanual
import csv
from pathlib import Path
from statistics import mean

Q, R = 100, 900
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

# Estado aleatorio para y[t]-y[t-4]. Predicción a un paso ANTES de actualizar.
serie = [float(f['gas']) for f in datos]
nivel, P = 0, 10000
errores = []
for t in range(4,len(serie)):
    innovacion = serie[t] - serie[t-4] - nivel
    errores.append(innovacion)
    P += Q
    K = P/(P+R)
    nivel += K*innovacion
    P *= 1-K

rmse = mean(v*v for v in errores[-12:])**0.5
resultado = [100*K, rmse, serie[-4]+nivel]
print(*resultado)
