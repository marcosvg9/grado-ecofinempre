# Regenera desde la raíz con Rscript --vanilla herramientas/datos-investigacion.R
cargar <- function(paquete, nombre) {
  url <- sprintf("https://raw.githubusercontent.com/cran/%s/master/data/%s.rda", paquete, nombre)
  archivo <- tempfile()
  download.file(url, archivo, mode="wb")
  load(archivo)
  get(nombre)
}
basque <- cargar("Synth", "basque")
h <- cargar("Ecdat", "BudgetFood")[,c("totexp","size","town","wfood","age")]
d <- basque[basque$regionno!=1,c("regionno","year","gdpcap")]
stopifnot(nrow(d)==17*43, nrow(h)==23972, !anyNA(d), !anyNA(h))
names(d) <- c("id","year","gdp")
d$gdp <- round(d$gdp,6)
h$totexp <- round(h$totexp)
h$wfood <- round(h$wfood,5)
f <- file("src/avanzado/muestrasES.js","w")
cat("/* Fuentes y transformaciones en herramientas/datos-investigacion.R */\nexport const regional=`",file=f)
write.table(d,file=f,row.names=FALSE,quote=FALSE,sep=",")
cat("`;\nexport const hogares=`",file=f)
write.table(h,file=f,row.names=FALSE,quote=FALSE,sep=",")
cat("`;\n",file=f)
close(f)
