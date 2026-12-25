# Desde practicas/avanzado. Solo requiere R base y el CSV de la edición del grado.
guardar <- function(id, df) write.table(df,paste0(id,".csv"),row.names=FALSE,quote=FALSE,sep=",",dec=".")
meses <- function(x) format(seq(as.Date(sprintf("%d-01-01",start(x)[1])),by="month",length.out=NROW(x)),"%Y-%m")
guardar(20,data.frame(mes=meses(Seatbelts),delante=Seatbelts[,"front"],detras=Seatbelts[,"rear"],ley=Seatbelts[,"law"]))
cntr <- read.csv2("../datos/INE-CNTR.csv",fileEncoding="UTF-8-BOM")
guardar(21,cntr[,c("periodo","d11","d12","etcAsa","horasAsa")])
guardar(22,data.frame(mes=meses(AirPassengers),miles=as.numeric(AirPassengers)))
guardar(23,data.frame(trimestre=paste0(floor(time(UKgas)),"T",cycle(UKgas)),gas=as.numeric(UKgas)))
# INE, Tablas Input-Output 2024, apartado Multiplicadores. Selección de la nota de prensa.
guardar(24,data.frame(producto=c("Metalurgia","Refino","Automoción","Servicios financieros","Educación"),multiplicador=c(3.20,3.15,3.13,1.34,1.37)))
guardar(31,data.frame(estado=rownames(state.x77),region=state.region,poblacion_miles=state.x77[,"Population"],renta_pc=state.x77[,"Income"]))
