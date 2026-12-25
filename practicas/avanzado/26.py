# Pérdidas diarias históricas · índices en moneda local, pesos diarios fijos
import csv
from pathlib import Path
from statistics import mean

dax, cola = 60, 5
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

def tasa(hoy, ayer, indice):
    return float(hoy[indice])/float(ayer[indice])-1

w = dax/100
perdidas = sorted(-100*(w*tasa(h,a,'DAX')+(1-w)*tasa(h,a,'CAC'))
                  for a,h in zip(datos,datos[1:]))
k = len(perdidas)*cola//100
# Cuantil empírico de tipo 1. La cola contiene k observaciones.
resultado = [perdidas[-k-1], mean(perdidas[-k:]), max(perdidas)]
print(*resultado)
