"""Ejecutar desde la raíz con Python 3, openpyxl y la carpeta de originales del corte."""
import hashlib
import json
import sys
from pathlib import Path
import openpyxl

raiz = Path(sys.argv[1])
periodos = [str(2021+i//4)+"T"+str(i%4+1) for i in range(23)]
filas = [{"t": t} for t in periodos]
series = {
    "epa": ("EPA450287", "Asalariados : Total", 3, 4),
    "etcl": ("ETCL14396", "Coste salarial total por trabajador", 7, 1),
    "personas": ("CNTR7935", "Personas.", 3, 4),
    "puestos": ("CNTR8019", "Puestos de trabajo.", 207, 4),
    "etc": ("CNTR8097", "equivalentes a tiempo completo", 207, 4),
    "horas": ("CNTR8175", "Horas trabajadas.", 11, 4),
    "d11": ("CNTR7495", "Sueldos y salarios.", 7, 13)
}
huellas = {}
def original(nombre):
    p = raiz / nombre
    huellas[nombre] = hashlib.sha256(p.read_bytes()).hexdigest()
    return p

for k, (codigo, texto, unidad, escala) in series.items():
    d = json.loads(original(codigo+".json").read_bytes())
    nombre = d["Nombre"]
    assert d["COD"] == codigo and texto in nombre and "Total Nacional" in nombre
    assert (d["FK_Unidad"], d["FK_Escala"]) == (unidad, escala)
    if codigo.startswith("CNTR"):
        assert "no ajustados" in nombre and "Dato base" in nombre
        assert "Asalariados." in nombre if k != "d11" else "Precios corrientes" in nombre
    for v in d["Data"]:
        t = str(v["Anyo"])+"T"+str(v["FK_Periodo"]-18)
        if t not in periodos:
            continue
        fila = filas[periodos.index(t)]
        assert k not in fila and not v["Secreto"] and v["Valor"] > 0
        fila[k] = v["Valor"]
    assert all(k in f for f in filas)

hoja = openpyxl.load_workbook(original("afiliacion.xlsx"), data_only=True).active
assert hoja["N2"].value.strip()=="TOTAL SISTEMA" and "Cuenta Ajena" in hoja["G3"].value
assert "Agrario" in hoja["C3"].value and "Hogar" in hoja["D3"].value and "CARBÓN" in hoja["I2"].value
meses = "ene feb mar abr may jun jul ago sep oct nov dic".split()
for j in range(69):
    fila = filas[j//3]
    a = [c.value for c in hoja[244+j]]
    mes, anno = a[0].lower().split()
    assert mes.startswith(meses[j%12]) and int(anno)==2021+j//12
    assert abs(sum(a[1:9])-a[13]) < .15
    # General, agrario, hogar, mar por cuenta ajena y carbón. Cuidadores ya incluidos.
    fila.setdefault("ss", []).append(round(sum(a[i] for i in [1,2,3,6,8]),6))
assert filas[-1]["epa"] == 19675.4 and filas[-1]["etcl"] == 2345.02 and filas[-1]["d11"] == 164907
js = lambda v: json.dumps(v,ensure_ascii=False,separators=(",",":"))
Path("src/datos/fuentesEmpleo.js").write_text(
    "// España · extracción del 30/12/2026 · herramientas/preparar-fuentes.py\n"
    +"export const huellas="+js(huellas)+";\nexport const muestra=[\n"
    +",\n".join(map(js,filas))+"\n];\n")
