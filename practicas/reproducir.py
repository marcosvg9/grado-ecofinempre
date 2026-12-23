"""Reproduce los ejemplos del laboratorio o los CSV pasados por argumento."""
from math import sqrt, exp, isclose
import csv
from pathlib import Path
import sys


def contrastar(a, b):
    if not isclose(a, b, rel_tol=1e-8, abs_tol=1e-6):
        raise ValueError(f"No coinciden {a} y {b}")


def calcular(ruta):
    with ruta.open(encoding="utf-8-sig", newline="") as f:
        filas = [{k: v if k in ("periodo", "serie") else float(v.replace(",", ".")) for k, v in fila.items()}
                 for fila in csv.DictReader(f, delimiter=";")]
    print("\n", ruta.name)
    r = filas[0]
    if "demanda_inicial" in r:
        precio = (r["demanda_inicial"] + 20 + 3*r["coste_extra"]) / 5
        contrastar(precio, r["p_equilibrio"])
        p = min(precio, r["tope"])
        oferta = max(0, 3*(p-r["coste_extra"]) - 20)
        falta = max(0, r["demanda_inicial"] - 2*p - oferta)
        contrastar(falta, r["escasez"])
        print(f"Precio {p:.2f} €, escasez {falta:.2f}")
    elif "q_monopolio" in r:
        q = (r["precio_maximo"]-r["coste_marginal"]) / 2
        contrastar(q, r["q_monopolio"])
        perdida = 2*q*q-r["beneficio"]-r["excedente_consumidor"]
        contrastar(perdida, r["perdida"])
        print(f"Pérdida social {perdida:.2f} €")
    elif "saldos_reales" in r:
        y = (420 + r["gasto"] + .4*r["saldos_reales"]) / .6
        i = (y*.5 - r["saldos_reales"]) / 50
        contrastar(y, r["renta"])
        contrastar(i, r["tipo_pct"])
        contrastar(320-20*i, r["inversion"])
        print(f"Renta {y:.2f}, tipo {i:.2f} %")
    elif "capital_equilibrio" in r:
        tasa = (r["depreciacion_pct"]+r["progreso_pct"]+r["poblacion_pct"])/100
        z = r["ahorro_pct"] / 100 / tasa
        for f in filas:
            k = (z+(r["capital"]**(2/3)-z)*exp(-2*tasa*f["anio"]/3))**1.5
            contrastar(k, f["capital"])
            contrastar(k**(1/3), f["produccion"])
        contrastar(z**1.5, r["capital_equilibrio"])
        print(f"Capital de equilibrio {z**1.5:.3f}")
    elif "cupon_pct" in r:
        for campo, tipo in [("va_inicial", r["tir_pct"]), ("va_nuevo", r["tir_pct"]+r["cambio_pp"])]:
            v = sum(f["flujo_eur"]/(1+tipo/100)**f["anio"] for f in filas)
            contrastar(v, sum(f[campo] for f in filas))
            print(f"TIR {tipo:.2f} %, precio {v:.2f} €")
    elif "peso_a_pct" in r:
        a, b = .15*r["peso_a_pct"], .25*r["peso_b_pct"]
        vol = sqrt(max(0, a*a + b*b + 2*a*b*r["correlacion"]))
        contrastar(vol, r["volatilidad_pct"])
        contrastar(.08*r["peso_a_pct"]+.12*r["peso_b_pct"], r["rendimiento_pct"])
        print(f"Volatilidad {vol:.3f} %")
    elif "mint_diagonal" in r:
        # Coherencia y condiciones de primer orden para las cuatro hojas.
        for nombre in ["bottom_up", "ols", "mint_diagonal"]:
            y = [f[nombre] for f in filas]
            for i in range(3):
                contrastar(y[i], y[2*i+1]+y[2*i+2])
            if nombre != "bottom_up":
                d = [(f[nombre]-f["base"])/(f["varianza"] if nombre=="mint_diagonal" else 1)
                     for f in filas]
                for i in range(3, 7):
                    contrastar(d[0]+d[(i-1)//2]+d[i], 0)
            print(f"{nombre} {y[0]:.3f} M€")
    elif "valor_empresa_N" in r:
        if len(filas) != 6:
            raise ValueError("Se necesita el año N y cinco proyecciones")
        for a, b in zip(filas, filas[1:]):
            contrastar(b["activo"], b["patrimonio"] + b["deuda"] + b["proveedores"])
            contrastar(b["vab"], b["personal"] + b["ebitda"])
            contrastar(b["caja"]-a["caja"], b["explotacion"]-b["inversion"]+b["credito"]-b["dividendo"])
        k = r["wacc"]/100
        ebit = filas[-1]["ebit"]
        valor = sum(f["libre"]/(1+k)**i for i,f in enumerate(filas[1:], 1))
        valor += (ebit-.25*max(ebit,0))/k/(1+k)**5
        contrastar(valor, r["valor_empresa_N"])
        contrastar(valor-r["deuda"]+r["caja"], r["fondos_N"])
        print(f"Valor de empresa {valor:.2f} €")
    elif "flujo_A_eur" in filas[0]:
        valores = {"Renunciar": 0.0}
        for proyecto in ("A", "B"):
            van = sum(t[f"flujo_{proyecto}_eur"] / (1 + t["tasa_pct"]/100)**t["anio"] for t in filas)
            assert abs(van - sum(t[f"valor_actual_{proyecto}_eur"] for t in filas)) < 1e-5
            valores[proyecto] = van
            print(f"VAN de {proyecto} = {van:.2f} €")
        print("Alternativa de mayor valor:", max(valores, key=valores.get))
    elif "ajuste_denton" in filas[0]:
        assert len(filas) == 12
        for i in range(0, len(filas), 4):
            bloque = filas[i:i+4]
            assert [r["trimestre"] for r in bloque] == [1, 2, 3, 4]
            for metodo in ("denton", "uniforme"):
                suma = sum(t["indicador"] + t["ajuste_"+metodo] for t in bloque)
                assert abs(suma - bloque[0]["suma_objetivo"]) < 1e-7
        for k in ("indicador", "serie_denton", "serie_uniforme"):
            tasas = [100 * (filas[i][k]/filas[i-1][k]-1) for i in (4,8)]
            print(k, " · ".join(f"{v:.3f} %" for v in tasas))
        def cambios(metodo):
            x = [r["ajuste_"+metodo] for r in filas]
            return sum((b-a)**2 for a,b in zip(x,x[1:]))
        assert cambios("denton") <= cambios("uniforme") + 1e-8
        print("Cambios al cuadrado", {m: cambios(m) for m in ("denton","uniforme")})
    else:
        raise ValueError("Esquema de CSV desconocido.")


if __name__ == "__main__":
    for archivo in sys.argv[1:] or sorted(Path(__file__).parent.glob("*.csv")):
        calcular(Path(archivo))
