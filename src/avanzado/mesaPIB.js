import {datos,enlaces} from "./pib23.js";
import anexo from "./mesa-pib.js";

const detalle=new Map(anexo.trim().split("\n").slice(1).map(l=>{
  const [periodo,fechaICM,...v]=l.split(",");
  const [icm,n1,e1,h1,n2,e2,h2]=v.map(Number);
  return [periodo,{fechaICM,icm,n1,e1,h1,n2,e2,h2}];
}));
export const archivo=datos.map(f=>({...f,...detalle.get(f.periodo)}));
export const fuentes=f=>[enlaces(f.periodo)[0].replace("IPI","ICM"),...enlaces(f.periodo)];
export const nombres=["Último avance","Media histórica","Regresión múltiple","Regresión ridge"];
export const periodos=archivo.slice(6).map(f=>f.periodo);
export const cabecera="periodo,fecha_icm,icm,fecha_ipi,ipi,fecha_avance,avance,dn_av,de_av,h_av,fecha_segunda,segunda,dn_seg,de_seg,h_seg";
export const fila=f=>[f.periodo,f.fechaICM,f.icm,f.fechaIPI,f.ipi,f.fechaAvance,f.avance,f.n1,f.e1,f.h1,
  f.fechaPosterior,f.posterior,f.n2,f.e2,f.h2];
export const completo=[cabecera,...archivo.map(f=>fila(f).join(","))].join("\n");
const suma=a=>a.reduce((x,y)=>x+y,0);
const media=a=>suma(a)/a.length;
const producto=(a,b)=>suma(a.map((x,i)=>x*b[i]));
const centrar=a=>a.map(x=>x-media(a));

export function ajustar(muestra,lambda=0){
  const [x,z,y]=["ipi","icm","avance"].map(k=>muestra.map(f=>f[k]));
  const [u,v,w]=[x,z,y].map(centrar);
  const a=producto(u,u)+lambda,d=producto(v,v)+lambda,c=producto(u,v);
  const e=producto(u,w),g=producto(v,w),det=a*d-c*c;
  if(det<1e-12)throw Error("Falta variación independiente en los indicadores");
  const b1=(d*e-c*g)/det,b2=(a*g-c*e)/det;
  return {b0:media(y)-b1*media(x)-b2*media(z),b1,b2};
}
function corte(serie,f){
  const t=f.fechaIPI;
  if(f.fechaICM>t || t>=f.fechaAvance)throw Error("Corte fuera de plazo");
  const previas=serie.filter(a=>a.fechaIPI<t && a.fechaICM<t && a.fechaAvance<t)
    .sort((a,b)=>a.fechaAvance.localeCompare(b.fechaAvance));
  if(previas.length<4)throw Error("Se necesitan cuatro observaciones");
  const modelos=[ajustar(previas),ajustar(previas,1)];
  const pred=[previas.at(-1).avance,media(previas.map(a=>a.avance)),
    ...modelos.map(m=>m.b0+m.b1*f.ipi+m.b2*f.icm)];
  return {previas,modelos,pred};
}
export function preparar(serie,periodo){
  const actual=serie.find(f=>f.periodo===periodo);
  const {previas,modelos,pred}=corte(serie,actual);
  const historico=previas.slice(4).map(f=>({periodo:f.periodo,avance:f.avance,pred:corte(previas,f).pred}));
  const medidas=pred.map((_,j)=>{
    const errores=historico.map(x=>x.avance-x.pred[j]);
    return [media(errores),media(errores.map(Math.abs)),Math.sqrt(media(errores.map(v=>v*v)))];
  });
  const entrada=({periodo,fechaICM,icm,fechaIPI,ipi})=>({periodo,fechaICM,icm,fechaIPI,ipi});
  const base=previas.map(f=>({...entrada(f),fechaAvance:f.fechaAvance,avance:f.avance}));
  const csv=[cabecera.split(",").slice(0,7).join(","),...base.map(f=>Object.values(f).join(",")),
    [...Object.values(entrada(actual)),"",""].join(",")].join("\n");
  return {actual:entrada(actual),base,modelos,pred,historico,medidas,csv};
}
export const porHora=(y,h)=>100*(y-h)/(100+h);
export function balance(f,prevision){
  const error=f.avance-prevision,revision=f.posterior-f.avance;
  const nacional=f.n2-f.n1,exterior=f.e2-f.e1,residuo=revision-nacional-exterior;
  const p1=porHora(f.avance,f.h1),p2=porHora(f.posterior,f.h2);
  return {error,revision,nacional,exterior,residuo,p1,p2,delta:p2-p1,final:f.posterior-prevision};
}
export const ejercicios=[
  ["Error del avance (pp)","Resta tu previsión al avance."],
  ["Revisión del PIB (pp)","Resta el avance a la segunda tasa."],
  ["Cambio de la contribución nacional (pp)","Compara las dos aportaciones de demanda nacional."],
  ["Cambio de la contribución exterior (pp)","Respeta el signo de las aportaciones."],
  ["Residuo del cambio (pp)","Resta los dos cambios de contribución a la revisión total."],
  ["Revisión del PIB por hora (pp)","Calcula el cociente de índices en cada edición y resta después."]
];
export const resultados=x=>[x.error,x.revision,x.nacional,x.exterior,x.residuo,x.delta];
