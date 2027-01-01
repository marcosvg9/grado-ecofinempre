import {ajustarMesa,bases} from "./motorMesaEstadistica.js";
import {comparables,retardos} from "../disenoEstadistico.js";
import {cruz,chol,inversaTriangular} from "./motorMonetario.js";
import {media,suma} from "./comun.js";

export const repeticiones=1000;
export const opcionesRiesgo=[90,1,100,127];
export const bloques=h=>[1,Math.min(3,Math.floor(h/2)),Math.min(6,Math.ceil(h/2))];
export function generador(semilla){
 let s=semilla;
 return ()=>{s=s*16807%2147483647;return s/2147483647};
}
function intervalo(muestra,nivel){
 muestra.sort((a,b)=>a-b);
 function q(p){
  const u=(muestra.length-1)*p,i=Math.floor(u);
  return muestra[i]+(u-i)*(muestra[i+1]-muestra[i]);
 }
 const p=(100-nivel)/200;
 return [q(p),q(1-p)];
}
export function alternativas(c){
 const lista=[];
 for(let m=0;m<4;m++)for(let l=0;l<(m?3:1);l++)for(let ar=0;ar<2;ar++){
  const cfg=c.slice();
  cfg[4]=m;cfg[5]=l;cfg[6]=ar;
  lista.push(cfg);
 }
 return lista;
}
export function sensibilidad(c,datos=bases[c[0]]){
 // La validación termina antes del primer dato de prueba. Mismo horizonte que la reserva.
 const ajuste=ajustarMesa(c,datos),h=ajuste.reserva,previos=datos.slice(0,-h);
 const opciones=alternativas(c).map((cfg,i)=>{
  const v=ajustarMesa(cfg,previos),t=ajustarMesa(cfg,datos);
  return {cfg,id:i+1,val:v.rmse,rmse:t.rmse,mae:t.mae,
   actual:cfg[4]===c[4]&&(!c[4]||cfg[5]===c[5])&&cfg[6]===c[6]};
 });
 const ganador=opciones.reduce((a,b)=>b.val<a.val?b:a);
 const actual=opciones.find(f=>f.actual);
 const vector=opciones.flatMap(f=>[f.id,f.val,f.rmse,f.mae]);
 return {opciones,ganador,actual,vector,desde:ajuste.filas[ajuste.n-h][0],hasta:ajuste.filas[ajuste.n-1][0]};
}
export function remuestreo(u,v,L,nivel,semilla){
 const h=u.length,rng=generador(semilla),d=[];
 let gana=0;
 for(let b=0;b<repeticiones;b++){
  let a=0,z=0;
  for(let t=0;t<h;t+=L){
   const j=Math.floor(h*rng());
   for(let l=0;l<L&&t+l<h;l++){
    const i=(j+l)%h;
    a+=u[i]**2;z+=v[i]**2;
   }
  }
  const x=Math.sqrt(a/h)-Math.sqrt(z/h);
  d.push(x);
  if(x < -1e-10)gana++;
 }
 const [li,ls]=intervalo(d,nivel);
 return {L,li,ls,gana:gana/repeticiones};
}
export function monteCarlo(r,nivel,escala,semilla){
 const {filas,n,k,prueba,resultados}=r;
 const X=filas.slice(0,n).map(f=>f.slice(2)),V=cruz(inversaTriangular(chol(cruz(X))));
 const sigma=Math.sqrt(suma(resultados.slice(0,n).map(f=>f[3]**2))/(n-k));
 const rng=generador(semilla+701);
 // Una muestra común de innovaciones normales evita ruido al comparar fechas y escenarios.
 const z=Array.from({length:repeticiones},()=>Math.sqrt(-2*Math.log(rng()))*Math.cos(2*Math.PI*rng()));
 const [lo,hi]=intervalo(z,nivel);
 const bandas=prueba.map(([fecha,y,p],j)=>{
  const x=filas[n+j].slice(2);
  const lev=suma(x.map((v,i)=>v*suma(V[i].map((w,l)=>w*x[l]))));
  const sd=sigma*Math.sqrt(lev+(escala/100)**2);
  const inferior=p+sd*lo,superior=p+sd*hi;
  return [fecha,y,p,inferior,superior,Number(y>=inferior&&y<=superior)];
 });
 const aciertos=suma(bandas.map(f=>f[5])),ancho=media(bandas.map(f=>f[4]-f[3]));
 return {bandas,aciertos,ancho,sigma};
}
export function robustezMesa(c,referencia,params=opcionesRiesgo,datos=bases[c[0]]){
 const [nivel,b,escala,semilla]=params;
 const r=ajustarMesa(c,datos),h=r.reserva;
 const a=referencia&&comparables(c,referencia)?ajustarMesa(referencia,datos):null;
 const u=r.prueba.map(f=>f[3]),v=a?a.prueba.map(f=>f[3]):r.prueba.map(f=>f[1]-r.base);
 const delta=r.rmse-(a?a.rmse:r.ref);
 const longitudes=bloques(h);
 const muestras=[...new Set(longitudes)].map(L=>remuestreo(u,v,L,nivel,semilla));
 const boot=muestras.find(x=>x.L===longitudes[b]);
 const mc=monteCarlo(r,nivel,escala,semilla),s=sensibilidad(c,datos);
 const vector=[...s.vector,s.ganador.id,delta,...muestras.flatMap(t=>[t.L,t.li,t.ls,t.gana]),mc.sigma,mc.aciertos,mc.ancho,...mc.bandas.flatMap(f=>f.slice(1))];
 return {r,s,mc,boot,muestras,delta,params,vector,contra:a?"modelo A":"media del ajuste",ref:a?referencia:null};
}
export function nombreVariante([d,,,,mask,l,ar]){
 const lag=retardos(d)[l];
 const ext=["","X₁","X₂","X₁ y X₂"][mask];
 return [ar?"Y(t−1)":"",ext&&ext+" (t−"+lag+")"].filter(Boolean).join(" + ")||"Solo constante";
}
