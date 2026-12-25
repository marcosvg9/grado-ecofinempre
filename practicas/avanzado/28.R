# Precio sobre renta · tasas interanuales del IPV y renta hipotética · ejecutar desde la carpeta de los CSV
periodo <- 8
renta <- 4
datos <- read.csv("28.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

f <- datos[periodo,]
cambio <- function(tasa) 100*((1+tasa/100)/(1+renta/100)-1)
nueva <- cambio(f$nueva)
usada <- cambio(f$usada)
resultado <- c(nueva,usada,nueva-usada)
cat(sprintf("%.12f",resultado), "\n")
