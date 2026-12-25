# Admisiones de Berkeley · comparación con composición común · ejecutar desde la carpeta de los CSV
n <- 6
mezcla <- 50
datos <- read.csv("27.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

f <- head(datos,n)
h <- f$solicitudes_h
m <- f$solicitudes_m
bruta <- 100*(sum(f$admitidos)/sum(h)-sum(f$admitidas)/sum(m))
w <- mezcla/100
pesos <- w*h/sum(h)+(1-w)*m/sum(m)
comun <- 100*sum(pesos*(f$admitidos/h-f$admitidas/m))
resultado <- c(bruta,comun,bruta-comun)
cat(sprintf("%.12f",resultado), "\n")
