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

# Ministerio de Economía, Informe Mensual de Comercio Exterior, septiembre 2026,
# pág. 25. Comercio declarado, millones de euros. 2024 y 2025 provisionales.
guardar(25,data.frame(anno=2021:2025,
  exportaciones=c(314858.5,387599.0,384098.4,384464.9,387091.6),
  importaciones=c(346283.4,459202.6,423723.4,424740.7,444146.4)))
cierres <- tail(EuStockMarkets,201)
guardar(26,data.frame(sesion=1660:1860,DAX=cierres[,"DAX"],CAC=cierres[,"CAC"]))
uc <- UCBAdmissions
guardar(27,data.frame(depto=dimnames(uc)$Dept,
  admitidos=uc[1,1,],solicitudes_h=colSums(uc[,1,]),
  admitidas=uc[1,2,],solicitudes_m=colSums(uc[,2,])))
# INE, IPV del 4T de 2024. Tasas interanuales en %.
guardar(28,data.frame(periodo=paste0(rep(2023:2024,each=4),"T",1:4),
  general=c(3.5,3.6,4.5,4.2,6.3,7.8,8.1,11.3),
  nueva=c(6,7.7,11,7.5,10.1,11.2,9.8,12.3),
  usada=c(3,2.9,3.2,3.6,5.7,7.3,7.9,11.1)))
# Red Eléctrica, balance de 2024 publicado en marzo de 2025.
guardar(29,data.frame(anno=2024,renovable_gwh=148999,renovable_pct=56.8,ciclo_pct=13.6))
# INE, Movimiento Natural de la Población 2024. Saldo vegetativo de residentes.
guardar(30,data.frame(anno=2014:2024,saldo=c(32342,-1976,503,-30772,-54326,-57355,
  -151812,-112326,-133250,-113590,-116056)))
