# CNTR · Remuneración por hora y puesto equivalente
import csv
from pathlib import Path
from statistics import mean

fila, cotizaciones = 15, 0
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

# fila se cuenta desde 1. Los importes se expresan en millones y el empleo en miles.
def niveles(i):
    f = datos[i-1]
    euros = (float(f['d11']) + cotizaciones*float(f['d12']))*1000
    horas, puestos = float(f['horasAsa']), float(f['etcAsa'])
    return euros/horas, horas/puestos, euros/puestos

resultado = [100*(t/b-1) for t,b in zip(niveles(fila), niveles(fila-4))]
print(*resultado)
