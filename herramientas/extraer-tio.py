"""python3 herramientas/extraer-tio.py cne_tio_22.xlsx > practicas/avanzado/tio2022.csv
Fuente https://www.ine.es/daco/daco42/cne24/cne_tio_22.xlsx
Revisión estadística 2024. Las direcciones se refieren a esta edición concreta.
"""
import hashlib
from pathlib import Path
import sys
import xml.etree.ElementTree as ET
import zipfile

libro = Path(sys.argv[1])
if hashlib.sha256(libro.read_bytes()).hexdigest() != '7f466a4026a51d2d6e34da9ce31c4a56cabf14f9f4523c2932fa8386f606366e':
    raise ValueError("Ha cambiado el libro. Comprueba hojas, filas y unidades antes de actualizar.")
z = zipfile.ZipFile(libro)
textos = [''.join(s.itertext()) for s in ET.fromstring(z.read('xl/sharedStrings.xml'))]


def tabla(n):
    hoja = ET.fromstring(z.read(f'xl/worksheets/sheet{n+1}.xml'))
    filas = {}
    for fila in hoja.findall('.//{*}row'):
        valores = {}
        for celda in fila.findall('{*}c'):
            v = celda.findtext('{*}v')
            if v:
                col = celda.get('r').rstrip('0123456789')
                valores[col] = textos[int(v)] if celda.get('t') == 's' else v
        filas[int(fila.get('r'))] = valores
    return filas


t, a, l = tabla(1), tabla(5), tabla(7)
# La rama extraterritorial no tiene producción ni consumos interiores.
assert t[87]['BO'] == '0' and all(float(a[i]['BO']) == 0 for i in range(10, 75))
assert all(float(a[74][k]) == 0 for k in a[9])
cols = list(a[9])[:-1]
assert len(cols) == 64 and sum(float(t[98][k]) for k in cols) == 19037.5
print('id,producto,x_millones,vab_millones,d1_millones,etc_miles,multiplicador_ine,' +
      ','.join('a_' + a[9][k] for k in cols))
for i, k in enumerate(cols, 10):
    # Comprueba las 4096 celdas frente a la tabla 7 antes de exportar.
    for j in cols:
        residuo = float(l[i][j]) - sum(float(a[i][x])*float(l[h][j]) for h, x in enumerate(cols, 10))
        assert abs(residuo - (j == k)) < 1e-12
    nombre = ' '.join(t[8][k].split()).replace(',', ' ·').replace('"', '')
    assert float(t[87][k]) > 0
    print(a[9][k], nombre, *(round(float(t[h][k]), 1) for h in (87, 86, 81, 98)),
          sum(float(l[h][k]) for h in range(10, 74)), *(a[i][j] for j in cols), sep=',')
