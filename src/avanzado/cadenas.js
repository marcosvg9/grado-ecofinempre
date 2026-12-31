import gei from "./gei2022.js";
import tio from "./tio2022.js";
import {impacto} from "./impacto24.js";
import {programa} from "./programa.js";
import {suma} from "./comun.js";

export const productos=["Alimentación, bebidas y tabaco","Vehículos y remolques","Construcción"];
export const insumos=["Agricultura y ganadería","Metalurgia","Minerales no metálicos"];
export const sectores=[4,19,26],proveedores=[0,14,13];
const tabla=tio.trim().split("\n").slice(1).map(l=>l.split(","));
const codigos=Object.keys(gei);
codigos.splice(44,0,"L");
const x=tabla.map(f=>+f[2]);
export const intensidades=codigos.map((k,i)=>gei[k]/(k==="L"?x[43]+x[44]:x[i]));
export const cadenas=sectores.map((j,g)=>{
  const l=impacto(j).total;
  const contrib=l.map((v,i)=>v*intensidades[i]);
  return {directa:intensidades[j],total:suma(contrib),insumo:l[proveedores[g]],energia:l[23],contrib};
});
export function capacidad(g,k){
  const {insumo,energia}=cadenas[g];
  return Math.min(10,k/100/insumo,0.5/energia);
}
const cab="producto,nace,produccion,gei_actividad,"+tabla.map(f=>"a_"+f[0]).join(",");
const csv=[cab,...tabla.map(([id,,v,,,,,...a],i)=>[id,codigos[i],v,gei[codigos[i]],...a].join(","))].join("\n");
export function replicaCadena(oferta){
  return programa("INE TIO 2022 tabla 5 y Eurostat env_ac_ainah_r2 ES GHG T · GEI en t por actividad, L se reparte entre 44 y 44a, no sumar dos veces.",csv,
    oferta?"grupo centesimas_MEUR entregado pendiente":"grupo pedido_MEUR directo indirecto",
`f = list(datos)
x = [float(r[2]) for r in f]
intensidad = [float(r[3])/sum(v for v,t in zip(x,f) if t[1]==r[1]) for r in f]
A = [list(map(float,r[4:])) for r in f]
for g,(j,i) in enumerate([(4,0),(19,14),(26,13)]):
    # Resolver la columna por rondas de compras interiores
    L = [float(h==j) for h in range(len(f))]
    for paso in range(500):
        sig = [(h==j)+sum(a*b for a,b in zip(row,L)) for h,row in enumerate(A)]
        if sum(abs(a-b) for a,b in zip(sig,L))<1e-14: break
        L = sig
    else: raise ValueError("Sin convergencia")
    total = sum(v*w for v,w in zip(intensidad,L))
    ${oferta?`for k in range(301):
        q = min(10,k/100/L[i],0.5/L[23])
        print(g,k,q,10-q)`:`for k in range(1,51):
        print(g,k,k*intensidad[j],k*(total-intensidad[j]))`}`,
`n <- nrow(d)
L <- solve(diag(n)-as.matrix(d[,4+seq_len(n)]))
intensidad <- with(d,gei_actividad/ave(produccion,nace,FUN=sum))
for(g in 0:2){
  j <- c(5,20,27)[g+1]
  i <- c(1,15,14)[g+1]
  total <- sum(intensidad*L[,j])
  ${oferta?`for(k in 0:300){
    q <- min(10,k/100/L[i,j],0.5/L[24,j])
    cat(g,k,q,10-q,"\\n")
  }`:`for(k in 1:50) cat(g,k,k*intensidad[j],k*(total-intensidad[j]),"\\n")`}
}`);
}
