import {programa} from "./avanzado/programa.js";
import {comparar,anuales,fechaCNA} from "./ediciones.js";
const csv=filas=>filas.map(f=>f.join(",")).join("\n");
export function replicaCambio(a,b,k,lag){
  const z=comparar(a,b,k,lag);
  return programa("INE CNTR · "+a.diccionario[k].codigo+" · "+a.fecha+" y "+b.fecha+" · Retardo "+lag+" trimestres",
    csv([["periodo","previo","x","y","u","v"],...z.map(r=>[r.periodo,r.previo,r.x,r.y,r.u,r.v])]),
    "periodo anterior_pct actual_pct corriente_pp base_pp revision_pp",
`for t, previo, *fila in datos:
    x,y,u,v = map(float, fila)
    g = lambda a,b: 100*(a/b-1)
    antes, ahora = g(x,y), g(u,v)
    corriente = ((g(u,y)-antes)+(ahora-g(x,v)))/2
    base = ((g(x,v)-antes)+(ahora-g(u,y)))/2
    assert abs(corriente+base-(ahora-antes)) < 1e-8
    print(t, antes, ahora, corriente, base, ahora-antes)`,
`g <- function(x,y) 100*(x/y-1)
for(i in seq_len(nrow(d))) with(d[i,], {
  antes <- g(x,y)
  ahora <- g(u,v)
  corriente <- (g(u,y)-antes + ahora-g(x,v))/2
  base <- (g(x,v)-antes + ahora-g(u,y))/2
  stopifnot(abs(corriente+base-(ahora-antes)) < 1e-8)
  cat(periodo,antes,ahora,corriente,base,ahora-antes,"\\n")
})`);
}
export function replicaCalidad(c){
  if(c.fecha<fechaCNA)throw Error("La CNA todavía no estaba disponible");
  const campos=["periodo","d1","d11","d12","a","be","f","servicios","gi","j","k","l","mn","oq","rt","horas"];
  return programa("INE CNTR · "+c.fecha+" · CNA 18/09/2026 · Residuos en millones de euros y miles de horas",
    csv([campos,...c.datos.map(f=>campos.map(k=>f[k]))]),"periodo componentes ramas servicios / anual D1 horas",
`filas = {}
for t, *valores in datos:
    x = list(map(float,valores))
    assert t not in filas
    filas[t] = x
    r = [x[0]-sum(x[1:3]), x[0]-sum(x[3:7]), x[6]-sum(x[7:14])]
    assert all(abs(v) <= lim for v,lim in zip(r,[1.5,2.5,4]))
    print(t,*r)
for a, d1, horas in ${JSON.stringify(anuales)}:
    f = [filas[str(a)+"T"+str(i)] for i in range(1,5)]
    u = sum(x[0] for x in f)-d1
    v = sum(x[-1] for x in f)-horas
    assert abs(u)<=2.5 and abs(v)<=0.7000001
    print(a,u,v)`,
`stopifnot(!anyDuplicated(d$periodo))
for(i in seq_len(nrow(d))) with(d[i,], {
  r <- c(d1-d11-d12,d1-a-be-f-servicios,servicios-gi-j-k-l-mn-oq-rt)
  stopifnot(all(abs(r)<=c(1.5,2.5,4)))
  cat(periodo,r,"\\n")
})
cna <- matrix(c(${anuales.flat().join(",")}),ncol=3,byrow=TRUE)
for(i in seq_len(nrow(cna))) {
  t <- paste0(cna[i,1],"T",1:4)
  f <- d[match(t,d$periodo),]
  u <- sum(f$d1)-cna[i,2]
  v <- sum(f$horas)-cna[i,3]
  stopifnot(abs(u)<=2.5,abs(v)<=0.7000001)
  cat(cna[i,1],u,v,"\\n")
}`);
}
export function replicaPares(notas){
  const pares=notas.filter(x=>x.fin);
  return programa("INE · PIB en volumen ajustado · tasas trimestrales publicadas en las notas",
    csv([["t","fecha_avance","avance","fecha_segunda","segunda"],...pares.map(f=>[f.periodo,f.inicio,f.avance,f.fin,f.segunda])]),
    "n revision_media_pp revision_absoluta_media_pp",
`revisiones = {}
for t,a,x,b,y in datos:
    assert a < b and t not in revisiones
    revisiones[t] = float(y)-float(x)
n = len(revisiones)
print(n, sum(revisiones.values())/n, sum(map(abs,revisiones.values()))/n)`,
`stopifnot(!anyDuplicated(d$t),all(d$fecha_avance<d$fecha_segunda))
r <- d$segunda-d$avance
cat(length(r),mean(r),mean(abs(r)),"\\n")`);
}
