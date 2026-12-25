# Balance demográfico · saldos anuales de residentes, sin ajuste estadístico · ejecutar desde la carpeta de los CSV
anno <- 2024
migracion <- 150000
datos <- read.csv("30.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

natural <- datos$saldo[datos$anno == anno]
resultado <- c(natural,-natural,natural+migracion)
cat(sprintf("%.12f",resultado), "\n")
