import {trimestres,meses} from "./datos/metodos.js";
import {resolver} from "./conciliacion.js";
import {triangulo} from "./triangulo.js";

const suma=a=>a.reduce((s,x)=>s+x,0), media=a=>suma(a)/a.length;
const dot=(a,b)=>suma(a.map((x,i)=>x*b[i]));
const max=a=>Math.max(...a.map(Math.abs));
const anual=a=>Array.from({length:a.length/4},(_,j)=>suma(a.slice(j*4,j*4+4)));
const metricas=e=>[media(e),media(e.map(Math.abs)),Math.sqrt(dot(e,e)/e.length),max(e)];

// C agrega de trimestre a año. Solo x y b intervienen en el ajuste.
// Denton usa un paseo aleatorio del cociente con nivel inicial libre.
export function estimar(x,b,rho,m){
  const vc=x.map((v,i)=>anual(x.map((w,j)=>m===0?v*w*Math.min(i,j):
    (m===1?1:v*w)*rho**Math.abs(i-j))));
  const A=b.map((_,j)=>b.map((_,k)=>suma(vc.slice(4*j,4*j+4).map(f=>f[k]))));
  const solve=z=>resolver(A.map((f,i)=>[...f,z[i]]));
  const h=anual(x),u=solve(b),v=solve(h);
  const beta=m===2?suma(b)/suma(h):dot(h,u)/dot(h,v);
  const residuo=solve(b.map((y,i)=>y-beta*h[i]));
  return x.map((z,i)=>beta*z+dot(vc[i],residuo));
}

export function reconstruir([rama,p,ventana,modelo],datos=trimestres){
  const rho=p/100;
  const panel=datos[0].y.map((_,j)=>{
    const x=datos.map(d=>d.h[j]/1000),y=datos.map(d=>d.y[j]),b=anual(y);
    const xb=datos.map(d=>d.hB[j]/1000),bb=anual(datos.map(d=>d.yB[j]));
    const proxy=estimar(xb,bb,rho,0).map((v,i)=>v*x[i]/xb[i]);
    const bp=anual(proxy);
    const series=[0,1,2].map(m=>estimar(x,b,rho,m));
    series.push(proxy.map((v,i)=>v*b[i>>2]/bp[i>>2]));
    return {y,b,series,proxy};
  });
  const {y,b,series,proxy}=panel[rama],total=datos.map(d=>suma(d.y));
  // Proyección de mínima distancia euclídea. Como las sumas anuales ya
  // cierran, cada rama recibe correcciones que suman cero dentro del año.
  const brecha=total.map((t,i)=>t-suma(panel.map(z=>z.series[modelo][i])));
  const cierre=panel.map(z=>z.series[modelo].map((v,i)=>v+brecha[i]/panel.length));
  const [a,z]=[[0,52],[0,28],[28,36],[36,52]][ventana];
  const evaluar=v=>metricas(v.map((x,i)=>x-y[i]).slice(a,z));
  const errores=[...series,cierre[rama]].map(evaluar);
  return {a,z,y,series,panel,brecha,cierre,errores,proxy,
    desvio:max(anual(proxy).map((v,i)=>v-b[i])),
    residuo:max(total.map((t,i)=>t-suma(cierre.map(f=>f[i])))),
    vector:[...series,proxy,...cierre,brecha,errores.flat()].flat()};
}

export function revision([variable,k]){
  const clave=["pib","horas","d1","etc"][variable];
  const pares=triangulo("2026-12-23",clave).filas.filter(f=>f.fin);
  const v=pares.map(f=>f.revision),i=v.findIndex(x=>Math.abs(x)===max(v));
  const grupos=[v,v.slice(0,k),v.slice(k),v.filter((_,j)=>j!==i)];
  const errores=grupos.map(metricas);
  const centro=a=>a.map(x=>x-media(a)),x=centro(v.slice(1)),y=centro(v.slice(0,-1));
  const denom=Math.sqrt(dot(x,x)*dot(y,y));
  const r=denom>0?dot(x,y)/denom:null;
  return {pares,errores,i,k,r,vector:[...errores.flat(),r??0]};
}

// La observación llega al final de un bloque de n meses y es la media
// de sus tasas logarítmicas. Cov(estado final, media) ≠ Var(estado final).
export function kalman(P,q,n){
  const varMedia=P+q*(n+1)*(2*n+1)/(6*n)+.01/n;
  const cov=P+q*(n+1)/2;
  return {ganancia:cov/varMedia,varianza:P+n*q-cov*cov/varMedia};
}
export function reconciliar(base,pasado,lambda,errores){
  const a=[1,-1,-1,-1,-1],gap=dot(a,base);
  const bu=[suma(base.slice(1)),...base.slice(1)];
  const td=pasado.map(x=>base[0]*x/pasado[0]);
  const e=base.map((_,i)=>errores.map(f=>f[i]));
  const c=e.map(f=>f.map(x=>x-media(f)));
  const W=c.map((u,i)=>c.map((v,j)=>dot(u,v)/(u.length-1)+(i===j?1e-8:0)));
  const ajustar=l=>{
    const w=W.map((f,i)=>(1-l)*dot(f,a)+l*f[i]*a[i]);
    return base.map((x,i)=>x-w[i]*gap/dot(a,w));
  };
  return [base,bu,td,ajustar(1),ajustar(lambda)];
}
export function prever([modo,nivel,l,metodo,periodo,mes],datos=meses){
  const q=[.01,.03,.08][nivel]**2;
  const obs=datos.map(f=>[suma(f.x),...f.x].map(v=>v/1e6));
  const estado=[0,0,0,0],hist=[],pruebas=[];
  let P=.04,n=0;
  for(let t=12;t<obs.length;t++){
    const pasado=obs[t-12],real=obs[t],pred=P+(n+1)*q;
    const base=[pasado[0],...estado.map((v,i)=>pasado[i+1]*Math.exp(v))];
    // Si hay retrasos, solo se entrenan pesos con trimestres ya recibidos.
    if(t>=36){
      const muestra=hist.slice(0,hist.length-n).slice(-18);
      const metodos=reconciliar(base,pasado,l/100,muestra);
      const intervalo=base.slice(1).map(z=>[-1,1].map(s=>z*Math.exp(s*1.96*Math.sqrt(pred+.01))));
      pruebas.push({t:datos[t].t,real,metodos,intervalo,n,fecha:datos[t-n-1].t});
    }
    hist.push(base.map((v,i)=>v-real[i]));
    n++;
    if(modo===0||(modo===1&&t%3===0)||t%3===2){
      const {ganancia,varianza}=kalman(P,q,n);
      estado.forEach((v,j)=>{
        const dato=media(obs.slice(t-n+1,t+1).map((f,i)=>Math.log(f[j+1]/obs[t-n+1+i-12][j+1])));
        estado[j]+=ganancia*(dato-v);
      });
      P=varianza;n=0;
    }
  }
  const muestra=periodo===0?pruebas:pruebas.slice((periodo-1)*12,periodo*12);
  const errores=pruebas[0].metodos.map((_,m)=>[0,1,2,3,4].map(i=>
    metricas(muestra.map(f=>f.metodos[m][i]-f.real[i]))));
  const cobertura=media(muestra.flatMap(f=>f.intervalo.map(([a,b],j)=>Number(f.real[j+1]>=a&&f.real[j+1]<=b))));
  return {pruebas,errores,cobertura,mes:pruebas[mes],metodo,
    vector:[...pruebas.flatMap(f=>[...f.metodos.flat(),...f.intervalo.flat()]),...errores.flat(2),cobertura]};
}
