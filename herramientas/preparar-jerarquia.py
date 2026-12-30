"""python3 herramientas/preparar-jerarquia.py carpeta_con_csv_INE"""
import csv
import hashlib
import json
import re
import sys
from pathlib import Path

origen = Path(sys.argv[1])
ramas = ['A','B-E','F','G-I','J','K','L','M-N','O-Q','R-T']
periodos = [f'{a}T{t}' for a in range(2023,2026) for t in range(1,5)]
datos = {}
cab = '// CNTR, edición 23/12/2026. D.1 en M€, horas asalariadas en miles. Series ajustadas.\n'
for tabla in ('67825','67827'):
    archivo = origen / (tabla + '.csv')
    cab += f'// https://www.ine.es/jaxiT3/files/t/es/csv_bdsc/{tabla}.csv · SHA256 {hashlib.sha256(archivo.read_bytes()).hexdigest()}\n'
    with archivo.open(encoding='utf-8-sig',newline='') as f:
        for r in csv.reader(f,delimiter=';'):
            if r[-2] not in periodos or r[-3]!='Dato base' or 'Datos ajustados de estacionalidad y calendario' not in r:
                continue
            if tabla=='67825':
                if not r[1].startswith('Remuneración de los asalariados') or r[2]:
                    continue
                k = 'Total' if r[1]=='Remuneración de los asalariados' else re.search(r'\(([A-Z-]+), CNAE 2009\)',r[1])[1]
            else:
                if r[:2]!=['Asalariados','Horas trabajadas'] or r[3]=='Total Nacional':
                    continue
                nombre = r[3].split()[0]
                k = {'Industria':'B-E','Servicios':'G-T'}.get(nombre,nombre)
            clave = tabla,r[-2],k
            assert clave not in datos
            datos[clave] = float(r[-1].replace('.','').replace(',','.'))
lineas = []
for t in periodos:
    h = [datos['67827',t,k] for k in ramas]
    y = [int(datos['67825',t,k]) for k in ramas]
    assert min(h)>0 and sum(y)==datos['67825',t,'Total'] and sum(y[3:])==datos['67825',t,'G-T'], t
    lineas.append(json.dumps(dict(t=t,h=h,y=y),separators=(',',':')))
Path('src/datos/jerarquiaCNTR.js').write_text(cab+'export const ramas='+json.dumps(ramas)+';\nexport const serie=[\n  '+',\n  '.join(lineas)+'\n];\n')
