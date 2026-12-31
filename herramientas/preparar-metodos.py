"""python3 herramientas/preparar-metodos.py carpeta_con_csv_INE eurostat.json"""
import csv
import hashlib
import json
import re
import sys
from pathlib import Path

origen = Path(sys.argv[1])
ramas = ['A','B-E','F','G-I','J','K','L','M-N','O-Q','R-T']
periodos = [f'{a}T{t}' for a in range(2013,2026) for t in range(1,5)]
datos = {}
cab = '// CNTR, edición 23/12/2026. D.1 en M€, horas asalariadas en miles. Series ajustadas y brutas (B).\n'
for tabla in ('67825','67827'):
    archivo = origen / (tabla + '.csv')
    cab += f'// https://www.ine.es/jaxiT3/files/t/es/csv_bdsc/{tabla}.csv · SHA256 {hashlib.sha256(archivo.read_bytes()).hexdigest()}\n'
    with archivo.open(encoding='utf-8-sig',newline='') as f:
        for r in csv.reader(f,delimiter=';'):
            if r[-2] not in periodos or r[-3]!='Dato base':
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
            if 'Datos no ajustados de estacionalidad y calendario' in r:
                sufijo = 'B'
            elif 'Datos ajustados de estacionalidad y calendario' in r:
                sufijo = ''
            else:
                continue
            clave = tabla+sufijo,r[-2],k
            assert clave not in datos
            datos[clave] = float(r[-1].replace('.','').replace(',','.'))
def exportar(nombre,filas):
    return 'export const '+nombre+'=[\n  '+',\n  '.join(json.dumps(f,separators=(',',':')) for f in filas)+'\n];\n'
filas = []
for t in periodos:
    fila = {}
    for sufijo in ('','B'):
        for tabla,nombre in [('67827','h'),('67825','y')]:
            fila[nombre+sufijo]=[datos[tabla+sufijo,t,k] for k in ramas]
        assert sum(fila['y'+sufijo])==datos['67825'+sufijo,t,'Total'], t
    assert all(min(a)>0 for a in fila.values())
    filas.append(dict(t=t,**fila))
url = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tour_occ_nim?lang=en&freq=M&unit=NR&nace_r2=I551-I553&c_resid=TOTAL&geo=ES&geo=FR&geo=IT&geo=PT&sinceTimePeriod=2017-01&untilTimePeriod=2025-12'
d=json.loads(Path(sys.argv[2]).read_text())
assert d['id']==['freq','c_resid','unit','nace_r2','geo','time'] and d['size']==[1,1,1,1,4,108]
idx=lambda k:d['dimension'][k]['category']['index']
for k,v in zip(d['id'],['M','TOTAL','NR','I551-I553']):
    assert idx(k)=={v:0}
meses=[]
for a in range(2021,2026):
    for m in range(1,13):
        t=f'{a}-{m:02}'
        keys=[str(idx('geo')[k]*108+idx('time')[t]) for k in ['ES','FR','IT','PT']]
        x=[d['value'][k] for k in keys]
        assert min(x)>0
        meses.append(dict(t=t,x=x,flags=[d.get('status',{}).get(k,'') for k in keys]))
# Control transversal publicado de forma independiente de las ramas evaluadas.
cab += 'export const totalAjustado='+json.dumps([int(datos['67825',t,'Total']) for t in periodos])+';\n'
cab += '// Eurostat '+d['updated']+' · pernoctaciones ES, FR, IT, PT · e = estimación\nexport const urlTurismo="'+url+'";\n'
Path('src/datos/metodos.js').write_text(cab+exportar('trimestres',filas)+exportar('meses',meses))
