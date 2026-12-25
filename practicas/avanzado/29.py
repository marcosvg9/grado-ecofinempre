# Generación eléctrica · sustitución anual con producción total constante
import csv
from pathlib import Path
from statistics import mean

sustitucion, factor = 25, 20
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

f = datos[0]
total = float(f['renovable_gwh']) / (float(f['renovable_pct'])/100)
cambio = total * float(f['ciclo_pct'])/100 * sustitucion/100
# 2024 es bisiesto. GWh divididos por horas dan GW.
potencia = cambio/(366*24*factor/100)
resultado = [cambio, potencia, 100*(float(f['renovable_gwh'])+cambio)/total]
print(*resultado)
