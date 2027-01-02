import {media,obs,suma} from "./comun.js";
import {descontar,nuevos} from "./proyectos34.js";
import recursos from "./recursos.js";
import {programa} from "./programa.js";

const estados=obs(31);
export const estratos=[...new Set(estados.map(f=>f[1]))].sort().map(region=>{
  const y=estados.filter(f=>f[1]===region).map(f=>Number(f[3]));
  const N=y.length,m=media(y),s2=suma(y.map(v=>(v-m)**2))/(N-1);
  return {region,N,m,s2};
});

// Dos unidades como mínimo permiten estimar la varianza en cada estrato.
// La reducción marginal decrece en cada estrato, por lo que la asignación
// entera óptima se obtiene eligiendo siempre la mayor reducción disponible.
export function afijar(n,optima){
  if(!Number.isInteger(n)||n<8||n>50)throw RangeError("El tamaño debe estar entre 8 y 50");
  const pesos=estratos.map(({N})=>N/estados.length);
  const a=pesos.map((_,i)=>optima?2:Math.max(2,Math.floor(estratos[i].N*n/50)));
  while(suma(a)<n){
    const ganancias=estratos.map(({N,s2},i)=>a[i]===N?-Infinity:
      optima?pesos[i]**2*s2/(a[i]*(a[i]+1)):N*n-50*a[i]);
    a[ganancias.indexOf(Math.max(...ganancias))]++;
  }
  const partes=estratos.map(({N,s2},i)=>pesos[i]**2*(1/a[i]-1/N)*s2);
  return {a,partes,ee:Math.sqrt(suma(partes))};
}

export function negocio(g,roic){
  if(g<0||g>=.08||g>=roic)throw RangeError("Crecimiento fuera del dominio");
  const [, , ,f0,explicito]=descontar(.08);
  const nopat4=f0/.70*1.04**3*1.02;
  const flujo=nopat4*(1-g/roic);
  const terminal=flujo/(.08-g)/1.08**3;
  return {flujo,terminal,ev:explicito+terminal};
}

export function estudiar(lab){
  if(lab==="afijacion"){
    const filas=Array.from({length:43},(_,i)=>{
      const x=i+8,modelos=[false,true].map(o=>afijar(x,o));
      return {x,y:modelos.map(m=>m.ee),modelos};
    });
    return {filas,inicio:12,titulo:"Error estándar de la media por diseño muestral",eje:"Estados seleccionados",unidad:"USD",max:Math.ceil(filas[0].y[0]/40)*40};
  }
  const filas=Array.from({length:41},(_,i)=>{
    const x=i/10,modelos=[.06,.12].map(r=>negocio(x/100,r));
    return {x,y:modelos.map(m=>m.ev),modelos};
  });
  return {filas,inicio:30,titulo:"Valor de empresa según el crecimiento estable",eje:"Crecimiento perpetuo (%)",unidad:"M€",max:100000};
}

export const archivosEmpresa=programa("Inditex 2024. Cifras históricas en M EUR y supuestos de valoración docentes.",nuevos.valoracion.replica.csv,
  "g_pct roic_pct fcff4 terminal_actual ev",
`filas=list(datos)
ebit=float(filas[-1][2])
operativo=ebit*.75
presente=0
for t in range(1,4):
    operativo*=1.04
    presente+=operativo*.70/(1.08**t)
for i in range(41):
    g=i/1000
    for r in (.06,.12):
        flujo=operativo*1.02*(1-g/r)
        terminal=flujo/(.08-g)/(1.08**3)
        print(100*g,100*r,flujo,terminal,presente+terminal)`,
`beneficio=tail(d$ebit,1)*.75*1.04^(1:3)
valor=sum(.70*beneficio/(1.08^(1:3)))
for(g in (0:40)/1000) for(r in c(.06,.12)){
  caja=beneficio[3]*1.02*(1-g/r)
  vt=caja/(.08-g)/1.08^3
  cat(100*g,100*r,caja,vt,valor+vt,"\\n")
}`);

export const archivosMuestra=programa("R datasets state.x77 y state.region. Renta estatal por habitante de 1974 en USD.",recursos[31].csv,
  "n optima centro_norte noreste sur oeste ee",
`from statistics import variance
from math import sqrt
filas=list(datos)
grupos=[[float(f[3]) for f in filas if f[1]==h] for h in sorted(set(f[1] for f in filas))]
N=list(map(len,grupos))
S2=list(map(variance,grupos))
# Programación dinámica para verificar el óptimo sin usar el algoritmo voraz.
def parte(j,m):
    return (N[j]/50)**2*S2[j]*(1/m-1/N[j])
op={0:(0,[])}
for j,limite in enumerate(N):
    nueva={}
    for s,(coste,asig) in op.items():
        for m in range(2,limite+1):
            nueva[s+m]=min(nueva.get(s+m,(float("inf"),[])),(coste+parte(j,m),asig+[m]))
    op=nueva
for n in range(8,51):
    a=[max(2,n*x//50) for x in N]
    while sum(a)<n:
        j=max(range(4),key=lambda j:n*N[j]-50*a[j] if a[j]<N[j] else -999)
        a[j]+=1
    print(n,0,*a,sqrt(sum(parte(j,m) for j,m in enumerate(a))))
    print(n,1,*op[n][1],sqrt(op[n][0]))`,
`grupos=split(d$renta_pc,d$region)
grupos=grupos[order(names(grupos),method="radix")]
N=lengths(grupos)
S2=sapply(grupos,var)
for(n in 8:50) for(opt in 0:1){
  a=if(opt==1) rep(2,4) else pmax(2,n*N%/%50)
  while(sum(a)<n){
    u=if(opt==1) N^2*S2/(a*(a+1)) else n*N-50*a
    u[a==N]=-Inf
    j=which.max(u)
    a[j]=a[j]+1
  }
  ee=sqrt(sum((N/50)^2*(1-a/N)*S2/a))
  cat(n,opt,a,ee,"\\n")
}`);
