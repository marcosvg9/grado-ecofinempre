# Comercio declarado de bienes · millones de euros · ejecutar desde la carpeta de los CSV
anno <- 2025
choque <- 5
datos <- read.csv("25.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

f <- datos[datos$anno == anno, ]
x <- f$exportaciones
m <- f$importaciones * (1 + choque/100)
resultado <- c(x-m, 100*x/m, 100*(m/x-1))
cat(sprintf("%.12f",resultado), "\n")
