# CNTR · Remuneración por hora y puesto equivalente · ejecutar desde la carpeta de los CSV
fila <- 15
cotizaciones <- 0
datos <- read.csv("21.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

niveles <- function(i) {
  f <- datos[i,]
  euros <- (f$d11 + cotizaciones*f$d12)*1000
  c(euros/f$horasAsa, f$horasAsa/f$etcAsa, euros/f$etcAsa)
}
resultado <- 100*(niveles(fila)/niveles(fila-4)-1)
cat(sprintf("%.12f",resultado), "\n")
