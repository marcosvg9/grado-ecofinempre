"""python3 herramientas/preparar-ramas.py CARPETA · cinco originales csv_bdsc del INE."""
import csv
import hashlib
import json
import re
import sys
from pathlib import Path

ruta = Path(sys.argv[1])
periodos = [f"{2021+i//4}T{1+i%4}" for i in range(23)]
grupos = ["A","B-E","F","G-I","J","K","L","M-N","O-Q","R-T"]
series = {}
huellas = {}
for tabla in (65190,79309,6039,67825,67827):
    p = ruta / f"{tabla}.csv"
    huellas[tabla] = hashlib.sha256(p.read_bytes()).hexdigest()
    series[tabla] = {}
    with p.open(encoding="utf-8-sig") as f:
        lector = csv.reader(f, delimiter=";")
        cab = next(lector)
        if tabla in (65190,79309):
            assert cab[0].endswith("2009" if tabla==65190 else "2025")
        for r in lector:
            t, valor = r[-2:]
            if t not in periodos:
                continue
            if tabla in (65190,79309):
                if r[1:3]!=["Ambos sexos","Valor absoluto"]:
                    continue
                k = r[0].split()[0]
                if not (k=="Total" or len(k)==1 and "A"<=k<=("T" if tabla==65190 else "U")):
                    continue
            elif tabla==6039:
                if r[0]!="Ambas jornadas" or r[2]!="Coste salarial total":
                    continue
                k = r[1].split()[0]
                if len(k)!=1:
                    continue
            else:
                if r[-3]!="Dato base" or "Datos no ajustados de estacionalidad y calendario" not in r:
                    continue
                if tabla==67825:
                    if not r[2].startswith("Sueldos y salarios"):
                        continue
                    k="Total" if r[2]=="Sueldos y salarios" else re.search(r"\(([A-Z-]+), CNAE 2009\)",r[2])[1]
                else:
                    if r[:2]!=["Asalariados","Puestos de trabajo"] or r[3]=="Total Nacional":
                        continue
                    k=r[3].split()[0]
                    if k=="Industria":
                        k="B-E"
                if k not in grupos+["Total"]:
                    continue
            a=series[tabla].setdefault(t,{})
            assert k not in a, (tabla,t,k)
            a[k]=float(valor.replace(".","").replace(",","."))
            assert a[k]>0

def vector(tabla,t,claves):
    return [series[tabla][t][k] for k in claves]

filas=[]
for t in periodos:
    epa=vector(65190,t,"ABCDEFGHIJKLMNOPQRST")
    etcl=vector(6039,t,"BCDEFGHIJKLMNOPQRS")
    salarios=vector(67825,t,grupos)
    puestos=vector(67827,t,grupos)
    total=series[67825][t]["Total"]
    empleo=series[67827][t]["Total"]
    assert abs(sum(salarios)-total)<=5.5 and abs(sum(puestos)-empleo)<.551, t
    nueva=None
    if t.startswith("2026"):
        nueva=vector(79309,t,"ABCDEFGHIJKLMNOPQRSTU")
        assert series[65190][t]["Total"]==series[79309][t]["Total"]
    filas.append(dict(t=t,epa=epa,etcl=etcl,d11=salarios,puestos=puestos,total=total,empleo=empleo,nueva=nueva))
assert filas[-1]["total"]==164907 and filas[-1]["empleo"]==20770.9
def js(v):
    return json.dumps(v,separators=(",",":"))
Path("src/datos/ramasCNTR.js").write_text(
    "// INE · 30/12/2026 · herramientas/preparar-ramas.py\nexport const huellas="+js(huellas)+
    ";\nexport default [\n"+",\n".join(map(js,filas))+"\n];\n")
