"""Tres resultados por caso inicial, en el orden de la aplicación. Python 3."""
import csv
import sys
from pathlib import Path


def leer(nombre):
    def convertir(x):
        try:
            return float(x.replace(",", "."))
        except ValueError:
            return x

    ruta = Path(__file__).resolve().parent / (nombre + ".csv")
    with ruta.open(encoding="utf-8-sig", newline="") as f:
        return [{k: convertir(v) for k, v in fila.items()}
                for fila in csv.DictReader(f, delimiter=";")]


def mostrar(caso, *cifras):
    print(caso, *(f"{x:.8f}" for x in cifras), sep=";")


def tasa(fin, inicio):
    return 100 * (fin / inicio - 1)


def pib(r):
    return r["d1"] + r["ebeMixta"] + r["netos"]


print("caso;resultado1;resultado2;resultado3")
cntr = {r["periodo"]: r for r in leer("INE-CNTR-2026-10-30" if "--octubre" in sys.argv[1:] else "INE-CNTR")}
a, b = cntr["2025T3"], cntr["2026T3"]
for r in cntr.values():
    assert sum(r[k] for k in "a be f gi j k l mn oq rt".split()) == r["d1"]
    assert pib(r) == r["pib"] and r["d11"] + r["d12"] == r["d1"]

# La aportación usa la remuneración de toda la economía en el periodo inicial.
mostrar("ramas", tasa(b["gi"], a["gi"]), 100 * (b["gi"] - a["gi"]) / a["d1"],
        tasa(b["d1"], a["d1"]))
mostrar("rentas", b["d11"] + b["d12"], 100 * (b["d12"] - a["d12"]) / a["d1"],
        100 * (b["d1"] / pib(b) - a["d1"] / pib(a)))

# Remuneración por puesto asalariado y producción por puesto ocupado.
rem = tasa(b["d1"] / b["etcAsa"], a["d1"] / a["etcAsa"])
prod = tasa(b["volumen"] / b["etc"], a["volumen"] / a["etc"])
mostrar("clu", rem, prod, tasa(100 + rem, 100 + prod))
mostrar("pib", tasa(pib(b), pib(a)), tasa(b["volumen"], a["volumen"]),
        tasa(pib(b) / b["volumen"], pib(a) / a["volumen"]))

# Mismo trimestre en dos publicaciones y dos meses en una publicación.
ue = {r["codigo"]: r for r in leer("Eurostat-PIB") if r["periodo"] == "2026T2"}
es, zona = ue["ES"], ue["EA21"]
octubre = es["t_oct"] - zona["t_oct"]
diciembre = es["t_dic"] - zona["t_dic"]
mostrar("revisiones", zona["t_dic"] - zona["t_oct"], diciembre, diciembre - octubre)

ipca = {(r["codigo"], r["periodo"]): r["tasa"] for r in leer("Eurostat-IPCA")}
octubre, noviembre = "2026-10", "2026-11"
brecha = ipca["ES", noviembre] - ipca["EA21", noviembre]
mostrar("inflacion", brecha, ipca["ES", noviembre] - ipca["ES", octubre],
        brecha - (ipca["ES", octubre] - ipca["EA21", octubre]))


# Sumar cuatro flujos trimestrales, expresar el PIB en miles de millones.
def anual(fin):
    periodos = [f"{fin-1}T3", f"{fin-1}T4", f"{fin}T1", f"{fin}T2"]
    return sum(pib(cntr[t]) for t in periodos) / 1000


d = next(r for r in leer("BdE-Deuda") if r["sector"] == "Hogares e ISFLSH")
ratio = 100 * d["jun26"] / anual(2026)
mostrar("deuda", tasa(d["jun26"], d["jun25"]), ratio, ratio - 100 * d["jun25"] / anual(2025))


# Cuotas ficticias con 150.000 euros pendientes, 20 años y 0,75 puntos de margen.
def cuota(tipo):
    mensual = (tipo + 0.75) / 1200
    return 150000 * mensual / (1 - (1 + mensual) ** -240)


eur = {r["periodo"]: r["tipo"] for r in leer("BdE-Euribor")}
ini, fin = eur["2025-11"], eur["2026-11"]
mostrar("euribor", 100 * (fin - ini), cuota(fin), cuota(fin) - cuota(ini))
