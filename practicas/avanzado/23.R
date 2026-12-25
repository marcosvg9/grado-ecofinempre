# Consumo de gas · Nivel local para la diferencia interanual · ejecutar desde la carpeta de los CSV
Q <- 100
R <- 900
datos <- read.csv("23.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

serie <- datos$gas
nivel <- 0
P <- 10000
errores <- numeric(length(serie))
for (i in 5:length(serie)) {
  errores[i] <- serie[i]-serie[i-4]-nivel
  P <- P+Q
  K <- P/(P+R)
  nivel <- nivel+K*errores[i]
  P <- (1-K)*P
}
resultado <- c(100*K, sqrt(mean(tail(errores,12)^2)), tail(serie,4)[1]+nivel)
cat(sprintf("%.12f",resultado), "\n")
