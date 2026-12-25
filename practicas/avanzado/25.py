# Comercio declarado de bienes · millones de euros
import csv
from pathlib import Path
from statistics import mean

anno, choque = 2025, 5
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

fila = next(f for f in datos if int(f['anno']) == anno)
x = float(fila['exportaciones'])
m = float(fila['importaciones']) * (1 + choque/100)
# X permanece fija. El tercer valor mide la variación de X para igualar M.
resultado = [x-m, 100*x/m, 100*(m/x-1)]
print(*resultado)
