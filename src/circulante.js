import {programa} from "./avanzado/programa.js";
// 10-K de 2023 y 2025, apartado 8. Ejercicios fiscales terminados el 31 de mayo.
const base=`ejercicio,ventas,clientes,existencias,proveedores
2022,46710,4667,8420,3358
2023,51217,4131,8454,2862
2024,51362,4427,7519,2851
2025,46309,4717,7489,3479`;

export function circulante(bruto=false){
  const serie=base.split("\n").slice(1).map(l=>{
    const [anio,v,c,e,p]=l.split(",").map(Number);
    return {anio,v,k:c+e-(bruto?0:p)};
  });
  const cambios=serie.slice(1).map(({anio,v,k},i)=>{
    const a=serie[i],escala=(v-a.v)*a.k/a.v;
    return [String(anio),v,k,100*k/v,k-a.k,escala,k-a.k-escala];
  });
  const valores=[serie[0].k,serie.at(-1).k,...[5,6].map(j=>cambios.reduce((s,f)=>s+f[j],0))];
  const archivos=programa("NIKE, Inc. 10-K 2023 y 2025. Cierre a 31 de mayo. Millones de USD.",base,"inicio fin ventas intensidad",
`filas = [list(map(int,f)) for f in datos]
assert [f[0] for f in filas] == [2022,2023,2024,2025]
ventas = [f[1] for f in filas]
k = [c + e${bruto?"":" - p"} for _,_,c,e,p in filas]
escala = intensidad = 0
for i in range(1,len(k)):
    r0, r1 = k[i-1]/ventas[i-1], k[i]/ventas[i]
    escala += r0*(ventas[i]-ventas[i-1])
    intensidad += ventas[i]*(r1-r0)
assert abs(escala + intensidad - (k[-1]-k[0])) < 1e-8
print(k[0], k[-1], escala, intensidad)`,
`stopifnot(all(d$ejercicio == 2022:2025))
k <- with(d, clientes + existencias${bruto?"":" - proveedores"})
r <- k/d$ventas
escala <- head(r,-1)*diff(d$ventas)
intensidad <- tail(d$ventas,-1)*diff(r)
stopifnot(max(abs(diff(k)-escala-intensidad)) < 1e-8)
cat(k[1], tail(k,1), sum(escala), sum(intensidad), "\\n")`);
  const a=serie[0];
  return {valores,archivos,tabla:[["Cierre","Ventas (M$)","K (M$)","K/V (%)","ΔK (M$)","Efecto ventas (M$)","Efecto intensidad (M$)"],["2022",a.v,a.k,100*a.k/a.v,"—","—","—"],...cambios]};
}
