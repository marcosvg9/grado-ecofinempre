"""python3 herramientas/preparar-360.py carpeta_con_descargas
Los organismos pueden revisar las series. Conservar la edición incluida para replicar.
"""
from pathlib import Path
import csv, json, sys

base = Path(sys.argv[1])
destino = Path(__file__).resolve().parents[1] / "src/avanzado"
# https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE (sustituir el identificador)
series = []
for nombre in ("UNRATE", "INDPRO", "USREC", "SAHMCURRENT", "SAHMREALTIME"):
    with (base / (nombre+".csv")).open() as f:
        series.append({r["observation_date"][:7]: r[nombre] for r in csv.DictReader(f)})
filas = ["mes,paro,industria,recesion,sahm_revisada,sahm_tiempo_real"]
for y in range(1989, 2025):
    for m in range(1,13):
        mes = f"{y}-{m:02}"
        valores = [s[mes] for s in series]
        assert all(valores) and float(valores[1]) > 0 and valores[2] in ("0","1")
        filas.append(",".join([mes]+valores))
(destino/"cicloUSA.js").write_text("export default `"+"\n".join(filas)+"`;\n")

# ghg.json = https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/env_ac_ainah_r2?geo=ES&time=2022&airpol=GHG&unit=T&lang=en
d = json.loads((base/"ghg.json").read_text())
assert d["id"][-1]=="time" and all(n==1 or k=="nace_r2" for k,n in zip(d["id"],d["size"]))
def toneladas(k):
    return d["value"][str(d["dimension"]["nace_r2"]["category"]["index"][k])]
# L agrupa los dos productos inmobiliarios. El cálculo reparte por producción.
codigos = """A01 A02 A03 B C10-C12 C13-C15 C16 C17 C18 C19 C20 C21 C22 C23 C24 C25 C26 C27 C28 C29 C30 C31_C32 C33 D E36 E37-E39 F G45 G46 G47 H49 H50 H51 H52 H53 I J58 J59_J60 J61 J62_J63 K64 K65 K66 L M69_M70 M71 M72 M73 M74_M75 N77 N78 N79 N80-N82 O P Q86 Q87_Q88 R90-R92 R93 S94 S95 S96 T""".split()
assert abs(sum(map(toneladas,codigos))-toneladas("TOTAL")) < .1
(destino/"gei2022.js").write_text("export default "+json.dumps({k:toneladas(k) for k in codigos},indent=2)+";\n")
