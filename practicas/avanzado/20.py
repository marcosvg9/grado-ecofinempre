# Gran Bretaña · Pasajeros fallecidos o heridos graves
import csv
from pathlib import Path
from statistics import mean

inicio, meses = 1983, 11
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

# Febrero a diciembre o un subconjunto de esos meses, en dos años sucesivos.
def cambio(posicion):
    def media(ano):
        return mean(int(f[posicion]) for f in datos
                    if int(f['mes'][:4]) == ano and 2 <= int(f['mes'][5:]) < 2+meses)
    return media(inicio)-media(inicio-1)

frente, atras = cambio('delante'), cambio('detras')
resultado = [frente, atras, frente-atras]
print(*resultado)
