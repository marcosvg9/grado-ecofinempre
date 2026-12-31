import {seleccion,salarios} from "./datosLaborales.js";

const densidad=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
// Cuadratura de Simpson para las probabilidades interiores de estas seis celdas.
function mills(p){
  let a=-4,b=4;
  for(let paso=0;paso<50;paso++){
    const z=(a+b)/2,h=z/200;
    let suma=densidad(0)+densidad(z);
    for(let i=1;i<200;i++)suma+=(i%2?4:2)*densidad(i*h);
    if(.5+suma*h/3<p)a=z;
    else b=z;
  }
  return densidad((a+b)/2)/p;
}

export const niveles=["Menos de 12 años","12 años","Más de 12 años"];
export const celdas=seleccion.map(([g,k,n,w,y])=>({g,k,n,w,y,p:w/n,m:mills(w/n)}));
export const medias=niveles.map((_,g)=>{
  const filas=celdas.filter(c=>c.g===g),n=filas[0].w+filas[1].w;
  const ponderar=k=>filas.reduce((s,f)=>s+f.w*f[k],0)/n;
  return {n,m:ponderar("m"),y:ponderar("y")};
});
let xy=0,xx=0;
for(const f of celdas){
  const media=medias[f.g];
  xy+=f.w*(f.m-media.m)*(f.y-media.y);
  xx+=f.w*(f.m-media.m)**2;
}
export const delta=xy/xx;
export const ajustada=(g,coef=delta)=>medias[g].y-coef*medias[g].m;

export function suelo(g,piso){
  const [, ,n,h,m]=salarios.find(f=>f[0]===g&&f[1]===piso);
  return {n,h,masa:m/10000,aumento:(piso*h*10000-m)/10000};
}
