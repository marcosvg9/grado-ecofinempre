# Generación eléctrica · sustitución anual con producción total constante · ejecutar desde la carpeta de los CSV
sustitucion <- 25
factor <- 20
datos <- read.csv("29.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

total <- datos$renovable_gwh/(datos$renovable_pct/100)
cambio <- total * datos$ciclo_pct/100 * sustitucion/100
potencia <- cambio/(366*24*factor/100)
resultado <- c(cambio,potencia,100*(datos$renovable_gwh+cambio)/total)
cat(sprintf("%.12f",resultado), "\n")
