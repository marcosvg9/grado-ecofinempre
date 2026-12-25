import fuentes from "./recursos.js";

const csv=fuentes[21].csv.trim();
const cabecera=`# INE, CNTR ajustada. Edición del 30/10/2026.
# https://www.ine.es/jaxiT3/Tabla.htm?t=67825
# https://www.ine.es/jaxiT3/Tabla.htm?t=67827
# Se imprimen tasas en % y el término cruzado en puntos porcentuales.
`;
export const replica={
  csv,
  py:cabecera+`import csv
from io import StringIO

datos = list(csv.DictReader(StringIO("""${csv}""")))

def niveles(fila, incluir_cotizaciones):
    masa = float(fila["d11"])
    if incluir_cotizaciones:
        masa += float(fila["d12"])
    horas = float(fila["horasAsa"])
    puestos = float(fila["etcAsa"])
    return 1000 * masa / horas, horas / puestos, 1000 * masa / puestos

print("periodo concepto por_hora horas_por_ETC por_ETC cruce_pp")
for i in range(4, len(datos)):
    for concepto in ("D.11", "D.1"):
        base = niveles(datos[i - 4], concepto == "D.1")
        actual = niveles(datos[i], concepto == "D.1")
        a, b, total = [x / y - 1 for x, y in zip(actual, base)]
        assert abs(a + b + a * b - total) < 1e-10
        cifras = [a, b, total, a * b]
        print(datos[i]["periodo"], concepto, *[f"{100*x:.10f}" for x in cifras])
`,
  R:cabecera+`datos <- read.csv(text="${csv}", stringsAsFactors=FALSE)
niveles <- function(i, incluir) {
  fila <- datos[i, ]
  masa <- fila[["d11"]] + incluir * fila[["d12"]]
  horas <- fila[["horasAsa"]]
  puestos <- fila[["etcAsa"]]
  c(1000 * masa / horas, horas / puestos, 1000 * masa / puestos)
}

cat("periodo concepto por_hora horas_por_ETC por_ETC cruce_pp\\n")
for (i in 5:nrow(datos)) {
  for (concepto in c("D.11", "D.1")) {
    incluir <- concepto == "D.1"
    tasas <- niveles(i, incluir) / niveles(i - 4, incluir) - 1
    cruce <- tasas[1] * tasas[2]
    stopifnot(abs(tasas[1] + tasas[2] + cruce - tasas[3]) < 1e-10)
    cat(datos[["periodo"]][i], concepto,
        sprintf("%.10f", 100 * c(tasas, cruce)), "\\n")
  }
}
`
};
