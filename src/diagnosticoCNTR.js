import muestras from "./datos/diagnosticosCNTR.js";
import {periodo,calendarios} from "./ajuste.js";
import {programa} from "./avanzado/programa.js";

const suma=a=>a.reduce((s,v)=>s+v,0);
function acf(x,k){
  const media=suma(x)/x.length;
  const z=x.map(a=>a-media);
  return suma(z.slice(k).map((v,j)=>v*z[j]))/suma(z.map(v=>v*v));
}

export function diagnostico(cal,auto,i){
  if(![0,1,2].includes(cal)||![0,1].includes(auto)||!Number.isInteger(i)||i<0||i>26)throw Error("Corte no disponible");
  const [errores,sa]=muestras[(cal+3*auto)*27+i];
  const n=errores.length;
  const rho=Array.from({length:8},(_,j)=>acf(errores,j+1));
  const q=n*(n+2)*suma(rho.map((v,j)=>v*v/(n-j-1)));
  // Cola exacta de chi cuadrado con 8 − 2 = 6 gl. La referencia asintótica es aproximada.
  const x=q/2,p=Math.exp(-x)*(1+x+x*x/2);
  const cambios=sa.slice(1).map((v,j)=>100*Math.log(v/sa[j]));
  const trimestres=Array.from({length:4},(_,t)=>{
    const g=cambios.filter((_,j)=>(j+1)%4===t);
    return suma(g)/g.length;
  });
  return {cal,auto,i,fin:periodo(72+i),errores,sa,n,rho,q,p,anual:acf(cambios,4),trimestres};
}

export function replicaDiagnostico(d){
  const csv=["periodo,sa,residuo",...d.sa.map((v,j)=>[periodo(j),v,d.errores[j-5]??""])].join("\n");
  return programa("CNTR7857 · JDemetra+ 2.2.6 · "+d.fin+" · "+calendarios[d.cal]+" · detección "+d.auto,
    csv,"n Q8 p6 rho4_residuos rho4_variacion_sa medias_T1_T2_T3_T4",
`from math import exp, log
from statistics import mean
filas = list(datos)
e = [float(f[2]) for f in filas if f[2]]
sa = [float(f[1]) for f in filas]
g = [100*log(b/a) for a,b in zip(sa,sa[1:])]
def acf(v,k):
    m = mean(v)
    z = [a-m for a in v]
    return sum(a*b for a,b in zip(z,z[k:])) / sum(a*a for a in z)
n = len(e)
q = n*(n+2)*sum(acf(e,k)**2/(n-k) for k in range(1,9))
p = exp(-q/2)*(1+q/2+q*q/8)
print(n,q,p,acf(e,4),acf(g,4),*[mean(g[(t-1)%4::4]) for t in range(4)])`,
`e <- na.omit(d$residuo)
g <- 100*diff(log(d$sa))
lb <- Box.test(e, lag=8, type="Ljung-Box", fitdf=2)
r4 <- function(x) as.numeric(acf(x,lag.max=4,plot=FALSE)$acf[5])
medias <- sapply(0:3, function(t) mean(g[seq_along(g) %% 4 == t]))
cat(length(e),lb$statistic,lb$p.value,r4(e),r4(g),medias,"\\n")`);
}
