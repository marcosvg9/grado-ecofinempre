import csv from "./revisiones.js";
import {programa} from "./programa.js";
export const revisiones=csv.trim().split("\n").slice(1).map(l=>{
  const [trimestre,...valores]=l.split(",");
  return {trimestre,valores:valores.map(Number)};
});
export const replica=programa("INE · CNTR · tasas interanuales en porcentaje, avance y siguiente publicación",
  csv,"variable periodo trimestre avance segunda revision media absoluta raiz suben bajan",
`from statistics import mean
filas = list(datos)
for j in range(3):
    for k,sufijo in enumerate(["","24","25"]):
        pares = []
        for t,*v in filas:
            if not t.endswith(sufijo):
                continue
            y,z,h,g = map(float,v)
            a,b = [(y,z),(h,g),(100*((100+y)/(100+h)-1),100*((100+z)/(100+g)-1))][j]
            pares.append((t,a,b,round(b-a,12)))
        r = [fila[-1] for fila in pares]
        for fila in pares:
            print(j+1,k+1,*fila,mean(r),mean(map(abs,r)),mean(x*x for x in r)**0.5,
                  sum(x>0 for x in r),sum(x<0 for x in r))`,
`a <- with(d,cbind(pib_avance,horas_avance,100*((100+pib_avance)/(100+horas_avance)-1)))
b <- with(d,cbind(pib_publicacion,horas_publicacion,100*((100+pib_publicacion)/(100+horas_publicacion)-1)))
for (j in 1:3) for (k in 1:3) {
  idx <- which(grepl(c("","24$","25$")[k],d$trimestre))
  r <- round(b[idx,j]-a[idx,j],12)
  for (m in seq_along(idx)) {
    i <- idx[m]
    cat(j,k,d$trimestre[i],a[i,j],b[i,j],r[m],mean(r),mean(abs(r)),sqrt(mean(r^2)),
        sum(r>0),sum(r<0),"\\n")
  }
}`);
