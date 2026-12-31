# Rscript --vanilla herramientas/preparar-laboral.R [directorio con UnempDur.csv y mroz.csv]
# Sin argumento se descargan las dos muestras públicas desde Rdatasets.
args <- commandArgs(trailingOnly=TRUE)
leer <- function(pkg, nombre){
  ruta <- if(length(args)) file.path(args[1],paste0(nombre,".csv")) else
    paste0("https://vincentarelbundock.github.io/Rdatasets/csv/",pkg,"/",nombre,".csv")
  read.csv(ruta, stringsAsFactors=FALSE)
}
d <- leer("Ecdat","UnempDur")
s <- leer("wooldridge","mroz")
estados <- d[paste0("censor",1:4)]
stopifnot(nrow(d)==3343,all(rowSums(estados)<=1),all(d$ui %in% c("yes","no")),
          sum(rowSums(estados)==0)==102,nrow(s)==753,all((s$hours>0)==!is.na(s$wage)),sum(s$inlf)==428,
          all((s$hours>0)==(s$inlf==1)),all(s$wage[s$hours>0]>0),all(d$spell %in% 1:28))
# Una fila por duración y solicitud. Las fechas sin salidas también importan.
t <- expand.grid(ui=0:1,periodo=1:28)
dur <- t(apply(t,1,function(f){
  z <- estados[(d$ui=="yes")==f[1] & d$spell==f[2],]
  c(f,colSums(z),sum(rowSums(z)==0))
}))
s$g <- ifelse(s$educ<12,0,ifelse(s$educ==12,1,2))
s$k <- as.integer(s$kidslt6>0)
grupos <- do.call(rbind,lapply(0:2,function(g) do.call(rbind,lapply(0:1,function(k){
  z <- s[s$g==g & s$k==k,]
  c(g,k,nrow(z),sum(z$inlf),mean(log(z$wage),na.rm=TRUE))
}))))
# Unidades de 0,0001 USD. Los acumulados permiten replicar todo el rango sin microdatos.
w <- subset(s,hours>0)
w$u <- round(w$wage*10000)
sal <- do.call(rbind,lapply(0:2,function(g) t(sapply(1:8,function(piso){
  z <- w[w$g==g & w$u<10000*piso,]
  c(g,piso,nrow(z),sum(z$hours),sum(z$hours*z$u))
}))))
stopifnot(sum(dur[,3:7])==3343,sum(grupos[,3])==753,sum(grupos[,4])==428)
options(scipen=999,digits=15)
emitir <- function(nombre,m){
  filas <- apply(m,1,function(f)paste0("  [",paste(f,collapse=","),"]"))
  c(paste0("export const ",nombre,"=["),paste(filas,collapse=",\n"),"];")
}
writeLines(c("// Generado con herramientas/preparar-laboral.R. Solo recuentos y estadísticas agregadas.",
  "// Solicitud, periodo de dos semanas, reempleo completo, parcial, jornada no indicada, censura, sin clasificar.",
  emitir("episodios",dur),"// Educación, menores de seis años en casa, total, ocupadas, media de log salario observado.",
  emitir("seleccion",grupos),"// Educación, suelo en USD/h, afectadas, horas, masa inferior en diezmilésimas de USD.",
  emitir("salarios",sal)), "src/avanzado/datosLaborales.js")
