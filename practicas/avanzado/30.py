# Balance demográfico · saldos anuales de residentes, sin ajuste estadístico
import csv
from pathlib import Path
from statistics import mean

anno, migracion = 2024, 150000
with Path(__file__).with_suffix('.csv').open(encoding='utf-8') as archivo:
    datos = list(csv.DictReader(archivo))

natural = int(next(f for f in datos if int(f['anno']) == anno)['saldo'])
# Con la población inicial como objetivo, el saldo migratorio debe compensar al natural.
resultado = [natural, -natural, natural+migracion]
print(*resultado)
