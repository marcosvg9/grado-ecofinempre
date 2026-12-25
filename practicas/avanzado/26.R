# Pérdidas diarias históricas · índices en moneda local, pesos diarios fijos · ejecutar desde la carpeta de los CSV
dax <- 60
cola <- 5
datos <- read.csv("26.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

rend <- function(x) diff(x)/head(x,-1)
w <- dax/100
L <- -100*(w*rend(datos$DAX)+(1-w)*rend(datos$CAC))
k <- length(L)*cola/100
resultado <- c(quantile(L,1-cola/100,type=1),mean(tail(sort(L),k)),max(L))
cat(sprintf("%.12f",resultado), "\n")
