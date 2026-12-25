# TIO · Requerimientos totales de una cesta de demanda · ejecutar desde la carpeta de los CSV
millones <- 100
porcentaje <- 60
datos <- read.csv("24.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

m <- setNames(datos$multiplicador, datos$producto)
autos <- millones*porcentaje/100
educacion <- millones-autos
total <- autos*m["Automoción"] + educacion*m["Educación"]
resultado <- c(total/millones, total, total-millones)
cat(sprintf("%.12f",resultado), "\n")
