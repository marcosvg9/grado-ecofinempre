# TIO · Requerimientos totales de una cesta de demanda
import csv
from pathlib import Path
from statistics import mean

millones, porcentaje = 100, 60
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

# Los multiplicadores publicados incluyen requerimientos importados.
m = {f['producto']: float(f['multiplicador']) for f in datos}
autos = millones*porcentaje/100
educacion = millones-autos
total = autos*m['Automoción'] + educacion*m['Educación']
resultado = [total/millones, total, total-millones]
print(*resultado)
