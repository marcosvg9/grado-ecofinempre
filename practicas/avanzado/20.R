# Gran Bretaña · Pasajeros fallecidos o heridos graves · ejecutar desde la carpeta de los CSV
inicio <- 1983
meses <- 11
datos <- read.csv("20.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

cambio <- function(posicion) {
  promedio <- function(ano) {
    periodo <- substr(datos$mes,1,4)==ano & as.integer(substr(datos$mes,6,7)) %in% (2:(meses+1))
    mean(datos[[posicion]][periodo])
  }
  promedio(inicio)-promedio(inicio-1)
}
frente <- cambio("delante")
atras <- cambio("detras")
resultado <- c(frente, atras, frente-atras)
cat(sprintf("%.12f",resultado), "\n")
