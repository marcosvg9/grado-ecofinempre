# Pasajeros internacionales · Validación de una regresión ridge
import csv
from pathlib import Path
from statistics import mean

prueba, penalizacion = 1960, 0.1
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

# Predecir un año completo con la información disponible al cerrar el anterior.
serie = [int(f['miles']) for f in datos]
corte = (prueba-1949)*12
x, y = serie[:corte-12], serie[12:corte]
mx, my = mean(x), mean(y)
sxx = sum((v-mx)**2 for v in x)
sxy = sum((u-mx)*(v-my) for u,v in zip(x,y))
# Penalización relativa: lambda = penalizacion * Sxx. La constante queda libre.
beta = sxy / (sxx*(1+penalizacion))
base, real = serie[corte-12:corte], serie[corte:corte+12]
estimada = [my + beta*(u-mx) for u in base]
def eamt(pred):
    return mean(abs(v-p) for v,p in zip(real,pred))

resultado = [beta, eamt(estimada), eamt(base)]
print(*resultado)
