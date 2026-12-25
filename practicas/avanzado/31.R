# Estados de EE. UU. · Postestratificación por región · ejecutar desde la carpeta de los CSV
muestra <- 16
desfase <- 0
datos <- read.csv("31.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

n <- nrow(datos)
sub <- datos[((seq_len(muestra)-1+desfase) %% n)+1,]
Nh <- table(datos$region)
medias <- tapply(sub$renta_pc, sub$region, mean)
stopifnot(all(names(Nh) %in% names(medias)))
ajustada <- sum(as.numeric(Nh)*medias[names(Nh)])/n
resultado <- c(mean(sub$renta_pc), ajustada, ajustada-mean(datos$renta_pc))
cat(sprintf("%.12f",resultado), "\n")
