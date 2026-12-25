# Estados de EE. UU. · Postestratificación por región
import csv
from pathlib import Path
from statistics import mean

muestra, desfase = 16, 0
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

# Muestra circular determinista. Cada estado cuenta una vez en la media objetivo.
sub = (datos+datos)[desfase:desfase+muestra]
def renta(filas):
    return mean(int(f['renta_pc']) for f in filas)

ajustada = 0
for region in sorted(set(f['region'] for f in datos)):
    Nh = sum(f['region']==region for f in datos)
    grupo = [f for f in sub if f['region']==region]
    if not grupo:
        raise ValueError('Postestrato vacío')
    ajustada += Nh*renta(grupo)/len(datos)

resultado = [renta(sub), ajustada, ajustada-renta(datos)]
print(*resultado)
