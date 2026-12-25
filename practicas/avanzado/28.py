# Precio sobre renta · tasas interanuales del IPV y renta hipotética
import csv
from pathlib import Path
from statistics import mean

periodo, renta = 8, 4
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

f = datos[periodo-1]
def cambio(tipo):
    return 100*((1 + float(f[tipo])/100)/(1 + renta/100)-1)

nueva, usada = cambio('nueva'), cambio('usada')
resultado = [nueva, usada, nueva-usada]
print(*resultado)
