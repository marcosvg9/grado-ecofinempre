import mensuales from "./datos/mensuales.js";
import {archivo} from "./avanzado/mesaPIB.js";

export const nombres=["ICM 1","IPI 1","ICM 2","IPI 2","Avance"];
export const modelos=["Último avance","Media","Meses agrupados","U-MIDAS"];
export const etapas=["Primer mes completo","Llega el ICM del segundo mes","Llega el IPI del segundo mes"];
function url(t,i){
  const a=t.slice(2,4),q=t.at(-1),m=String(i===4?q:3*q-2+Math.floor(i/2)).padStart(2,"0");
  if(t<"2023T4"||(t==="2023T4"&&i<3)){
    const dir=["4215/ccm","422/ipi","4215/ccm","422/ipi","4214/cntr"][i];
    return "https://www.ine.es/daco/daco42/daco"+dir+m+a+(i===4?"a":"")+".pdf";
  }
  return "https://www.ine.es/dyngs/Prensa/"+(i===4?"avCNTR"+q+"T":(i%2?"IPI":"ICM")+m)+a+".htm";
}
export const panel=mensuales.split("\n").map(linea=>{
  const [t,...v]=linea.split(","),f=archivo.find(a=>a.periodo===t);
  if(f)v.push(f.fechaICM,f.icm,f.fechaIPI,f.ipi,f.fechaAvance,f.avance);
  const celdas=Array.from({length:v.length/2},(_,i)=>({fecha:v[2*i],x:+v[2*i+1],url:url(t,i)}));
  return {t,celdas};
});
export const objetivos=panel.filter(f=>f.t>"2024T1").map(f=>f.t);
export const opciones=t=>etapas.slice(0,panel.find(f=>f.t===t).celdas.length-1);
export function validaModelo(s){
  const [t,k,w,l]=s.split("|").map((x,i)=>i?Number(x):x);
  return objetivos.includes(t)&&!!opciones(t)[k]&&[0,8].includes(w)&&[0,1,10].includes(l)&&s===[t,k,w,l].join("|");
}
const media=v=>v.reduce((a,b)=>a+b,0)/v.length;
const punto=(v,w)=>v.reduce((a,b,i)=>a+b*w[i],0);

// Ecuaciones normales centradas con pivote parcial. La constante queda sin penalizar.
function estimar(X,y,x,lambda){
  const m=x.map((_,j)=>media(X.map(r=>r[j]))),base=media(y);
  const z=X.map(r=>r.map((v,j)=>v-m[j])),w=y.map(v=>v-base);
  const cols=x.map((_,i)=>z.map(r=>r[i]));
  const A=cols.map((c,i)=>[...cols.map((d,j)=>punto(c,d)+(i===j?lambda:0)),punto(c,w)]);
  for(let i=0;i<A.length;i++){
    let p=i;
    for(let j=i+1;j<A.length;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;
    [A[i],A[p]]=[A[p],A[i]];
    const div=A[i][i];
    if(Math.abs(div)<1e-10)throw Error("Indicadores colineales. Usa una penalización positiva.");
    A[i]=A[i].map(v=>v/div);
    for(let j=0;j<A.length;j++)if(i!==j)A[j]=A[j].map((v,h)=>v-A[j][i]*A[i][h]);
  }
  const b=A.map(r=>r.at(-1)),aporte=b.map((v,j)=>v*(x[j]-m[j]));
  return {base,b,m,aporte,pred:base+aporte.reduce((a,v)=>a+v,0)};
}
const agrupar=x=>[0,1].map(i=>media(x.filter((_,j)=>j%2===i)));
function pronostico(base,f,k,ventana,lambda){
  const valores=r=>r.celdas.slice(0,k+2).map(d=>d.x);
  const fecha=f.celdas.slice(0,k+2).map(d=>d.fecha).sort().at(-1);
  const anteriores=base.filter(a=>a.t<f.t&&a.celdas[4].fecha<fecha).slice(-ventana);
  if(anteriores.length<8)throw Error("Se necesitan ocho avances anteriores");
  const X=anteriores.map(valores),y=anteriores.map(r=>r.celdas[4].x),x=valores(f);
  const libre=estimar(X,y,x,lambda),grupo=estimar(X.map(agrupar),y,agrupar(x),lambda);
  return {fecha,n:y.length,desde:anteriores[0].t,libre,grupo,pred:[y.at(-1),media(y),grupo.pred,libre.pred]};
}
export function nowcast(t="2026T3",k=2,ventana=0,lambda=1,datos=panel){
  if(!validaModelo([t,k,ventana,lambda].join("|"))||![k,ventana,lambda].every(Number.isInteger))throw Error("Configuración de nowcasting inválida");
  const actual=datos.find(f=>f.t===t);
  const visibles=actual.celdas.slice(0,k+2);
  const fecha=visibles.map(d=>d.fecha).sort().at(-1);
  const base=datos.filter(f=>f.t<t&&f.celdas[4]?.fecha<fecha);
  const historial=base.filter(f=>f.t>="2024T1");
  const rondas=etapas.slice(0,k+1).map((_,j)=>{
    const pruebas=historial.map(f=>{
      const a=pronostico(base,f,j,ventana,lambda),y=f.celdas[4].x;
      return {t:f.t,y,fecha:a.fecha,pred:a.pred,e:a.pred.map(p=>y-p)};
    });
    const errores=modelos.map((_,h)=>{
      const e=pruebas.map(p=>p.e[h]);
      return {sesgo:media(e),mae:media(e.map(Math.abs)),rmse:Math.sqrt(media(e.map(v=>v*v)))};
    });
    return {...pronostico(base,{t,celdas:visibles},j,ventana,lambda),pruebas,errores};
  });
  const filas=[...base,{t,celdas:visibles}];
  const csv=["trimestre,fecha_icm1,icm1,fecha_ipi1,ipi1,fecha_icm2,icm2,fecha_ipi2,ipi2,fecha_avance,avance",
    ...filas.map(f=>[f.t,...nombres.flatMap((_,i)=>[f.celdas[i]?.fecha,f.celdas[i]?.x])].join(","))].join("\n");
  return {t,k,ventana,lambda,filas,fecha,rondas,csv,...rondas.at(-1)};
}
