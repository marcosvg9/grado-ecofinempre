import {csv} from "./pib23.js";

const cabecera=`# INE, España. Tasas ajustadas de estacionalidad y calendario en porcentaje.
# IPI mensual del segundo mes de cada trimestre y PIB trimestral en volumen.
# Notas originales en https://www.ine.es/dyngs/Prensa/ (enlaces en la ficha).
# El corte se sitúa justo después de la publicación de cada IPI.
# Error = dato publicado - previsión. Métricas en puntos porcentuales.
`;
export const replica={
  csv,
  py:cabecera+`from csv import DictReader
from io import StringIO
from statistics import mean
from math import sqrt

datos = list(DictReader(StringIO("""${csv}""")))
for fila in datos:
    for k in ("ipi", "avance", "posterior"):
        fila[k] = float(fila[k])

def predecir(corte, indicador):
    previos = [f for f in datos if f["fecha_avance"] < corte and f["fecha_ipi"] < corte]
    assert len(previos) >= 4
    x = mean(f["ipi"] for f in previos)
    y = mean(f["avance"] for f in previos)
    b = (sum((f["ipi"]-x)*(f["avance"]-y) for f in previos)
         / sum((f["ipi"]-x)**2 for f in previos))
    modelo = y + b * (indicador - x)
    return y, modelo, (y + modelo) / 2

evaluacion = datos[4:]
previsiones = []
print("periodo media ipi combinada")
for f in evaluacion:
    assert f["fecha_ipi"] < f["fecha_avance"] < f["fecha_posterior"]
    pred = predecir(f["fecha_ipi"], f["ipi"])
    previsiones.append(pred)
    print(f["periodo"], *pred)

print("objetivo modelo error_medio MAE RMSE")
for objetivo in ("avance", "posterior"):
    for j, modelo in enumerate(("media", "ipi", "combinada")):
        errores = [f[objetivo] - p[j] for f, p in zip(evaluacion, previsiones)]
        print(objetivo, modelo, mean(errores), mean(map(abs, errores)),
              sqrt(mean(e**2 for e in errores)))
`,
  R:cabecera+`datos <- read.csv(text="${csv}", stringsAsFactors=FALSE)
predecir <- function(corte, indicador) {
  previos <- subset(datos, fecha_avance < corte & fecha_ipi < corte)
  stopifnot(nrow(previos) >= 4)
  ajuste <- lm(avance ~ ipi, data=previos)
  base <- mean(previos[["avance"]])
  modelo <- as.numeric(predict(ajuste, newdata=data.frame(ipi=indicador)))
  c(base, modelo, (base + modelo)/2)
}

evaluacion <- datos[5:nrow(datos), ]
pred <- matrix(NA_real_, nrow(evaluacion), 3)
cat("periodo media ipi combinada\\n")
for (i in seq_len(nrow(evaluacion))) {
  f <- evaluacion[i, ]
  stopifnot(f[["fecha_ipi"]] < f[["fecha_avance"]],
            f[["fecha_avance"]] < f[["fecha_posterior"]])
  pred[i, ] <- predecir(f[["fecha_ipi"]], f[["ipi"]])
  cat(f[["periodo"]], sprintf("%.10f", pred[i, ]), "\\n")
}

cat("objetivo modelo error_medio MAE RMSE\\n")
for (objetivo in c("avance", "posterior")) {
  for (j in 1:3) {
    errores <- evaluacion[[objetivo]] - pred[, j]
    modelo <- c("media","ipi","combinada")[j]
    metricas <- c(mean(errores), mean(abs(errores)), sqrt(mean(errores^2)))
    cat(objetivo, modelo, sprintf("%.10f", metricas), "\\n")
  }
}
`
};
