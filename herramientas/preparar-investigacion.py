"""Recrea los extractos docentes a partir de los tres originales públicos.
Uso: python3 herramientas/preparar-investigacion.py DIRECTORIO
No descarga ni ejecuta código de terceros.
"""
from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile
from decimal import Decimal
import sys

base = Path(sys.argv[1])
origen = {
    # https://davidcard.berkeley.edu/data_sets/njmin.zip
    "njmin.zip": "41a29aec6b489658b20030d044a2b20a5f5a04b871cde41df057afd6013ba587",
    # https://users.nber.org/~rdehejia/data/
    "nswre74_control.txt": "a1364cea459d953dc691a667d99194b4ad335d6d550354fe23a5d2dc58d729b5",
    "nswre74_treated.txt": "e7b742fe0ff07a0f45e129b4ff108bb9611cd83d53604732c48a8a0a3e20eda3",
}
for nombre, firma in origen.items():
    if sha256((base/nombre).read_bytes()).hexdigest() != firma:
        raise ValueError(f"Ha cambiado {nombre}. Revisar el diccionario antes de regenerar.")

def numero(texto):
    return "" if texto == "." else format(Decimal(texto).normalize(), "f")

# Posiciones del codebook en public.dat. Sin identificadores de locales.
card = ["nj,estado2,ft1,pt1,ger1,ft2,pt2,ger2"]
with ZipFile(base/"njmin.zip") as z:
    for fila in z.read("public.dat").decode("ascii").splitlines():
        datos = [numero(fila[k:k+5].strip()) for k in (25,31,37,121,127,133)]
        card.append(",".join([fila[8],fila[109],*datos]))
# Conserva solo asignación e ingresos. Sin atributos personales.
nsw = ["grupo,re74,re75,re78"]
for grupo, nombre in enumerate(["nswre74_control.txt","nswre74_treated.txt"]):
    for fila in (base/nombre).read_text().splitlines():
        valores = fila.split()
        if len(valores)!=10 or Decimal(valores[0])!=grupo:
            raise ValueError("Revisar el formato de la muestra RE74")
        nsw.append(",".join(numero(valores[k]) for k in (0,7,8,9)))
if len(card)!=411 or len(nsw)!=446:
    raise ValueError("Muestras incompletas")
destino = Path(__file__).resolve().parents[1]/"src/datos/replicas.js"
destino.write_text("// Extractos de Card y Krueger y de Dehejia y Wahba. Véase herramientas/preparar-investigacion.py.\n"+
                   "export const restaurantes=`"+"\n".join(card)+"`;\n"+
                   "export const formacion=`"+"\n".join(nsw)+"`;\n")
