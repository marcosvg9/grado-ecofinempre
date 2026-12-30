import {resolver} from "./conciliacion.js";
import {ramas,serie} from "./datos/jerarquiaCNTR.js";
import {inicial,validaBenchmark} from "./configBenchmark.js";

export const periodos=serie.map(f=>f.t);
const suma=a=>a.reduce((s,x)=>s+x,0);
const maxAbs=a=>Math.max(...a.map(Math.abs));
const anual=(y,k)=>suma(y.slice(4*k,4*k+4));
const porRama=fn=>ramas.flatMap((_,j)=>periodos.map((_,t)=>fn(j,t)));
const indices=(t,desde=0)=>ramas.map((_,j)=>12*j+t).slice(desde);
const agregado=(y,t,desde=0)=>suma(indices(t,desde).map(i=>y[i]));
export const horas=porRama((j,t)=>serie[t].h[j]);
export const observado=porRama((j,t)=>serie[t].y[j]);
export const metas=Array.from({length:30},(_,k)=>anual(observado,k));
const x=horas.map(v=>v/1e6);
const escala=1e4;
const ancla=8*12+9; // O-Q, 2025T2

// Un choque en T2 puede compensarse en T4, con independencia del nivel afectado.
function controles(delta,modo){
  const cambio=t=>t===9?delta:t===11&&modo!==3?-delta:0;
  const total=serie.map(({y},t)=>suma(y)+(modo===2?0:cambio(t)));
  const servicios=serie.map(({y},t)=>suma(y.slice(3))+(modo===1||modo===2?cambio(t):0));
  const desfase=anual(total,2)-suma(metas.filter((_,k)=>k%3===2));
  return {total,servicios,desfase};
}

function restricciones(c,nivel,fijar){
  const filas=metas.map((v,k)=>[[0,1,2,3].map(q=>4*k+q),v]);
  // Omitir T4 solo tras verificar compatibilidad. Se auditan también las filas omitidas.
  for(const desde of [0,3].slice(0,nivel)){
    const agregado=desde?c.servicios:c.total;
    for(let a=0;a<3;a++){
      if(anual(agregado,a)!==suma(ramas.slice(desde).map((_,j)=>metas[3*(j+desde)+a])))
        throw Error("Controles incompatibles");
    }
    agregado.forEach((v,t)=>{if(t%4!==3)filas.push([indices(t,desde),v]);});
  }
  if(fijar)filas.push([[ancla],observado[ancla]]);
  return filas;
}

// Denton: z = (D.1/10⁴)/(horas/10⁶). Chow-Lin: z = (D.1/10⁴, pendientes).
function estimar(c,nivel,cl){
  const {rho,peso,rama,fijar}=c;
  const filas=restricciones(c,nivel,fijar);
  const n=cl?130:120,m=n+filas.length;
  const A=Array.from({length:m},()=>new Float64Array(m+1));
  const factor=i=>cl?1:x[i];
  for(let i=0;i<120;i++){
    const j=Math.floor(i/12),t=i%12;
    if(!cl&&!t)continue;
    const d=[[i,1]];
    if(t)d.push([i-1,cl?-rho:-1]);
    if(cl)d.push([120+j,-x[i]+(t?rho*x[i-1]:0)]);
    const w=(j===rama?peso:1)*(t?1:1-rho*rho);
    for(const [a,u] of d)for(const [b,v] of d)A[a][b]+=w*u*v;
  }
  filas.forEach(([ids,v],k)=>{
    for(const i of ids)A[n+k][i]=A[i][n+k]=factor(i);
    A[n+k][m]=v/escala;
  });
  const z=resolver(A);
  const y=x.map((_,i)=>z[i]*factor(i)*escala);
  return {...auditar(y,c),beta:z.slice(120,n).map(v=>v*10),rango:filas.length};
}

function auditar(y,c){
  const errores=y.map((v,i)=>v-observado[i]);
  const temporal=metas.map((v,k)=>anual(y,k)-v);
  const nacional=c.total.map((v,t)=>agregado(y,t)-v);
  const servicios=c.servicios.map((v,t)=>agregado(y,t,3)-v);
  const maximos=[temporal,nacional,servicios].map(maxAbs);
  if(c.fijar)maximos.push(Math.abs(errores[ancla]));
  return {y,temporal,nacional,servicios,maximos,mae:suma(errores.map(Math.abs))/120};
}

// Una segunda pasada proporcional cierra los grupos, pero puede reabrir el año.
function secuencial(y,c){
  const salida=y.slice();
  c.total.forEach((total,t)=>{
    for(const servicio of [false,true]){
      const ids=indices(t).filter(i=>(i>=36)===servicio&&(!c.fijar||i!==ancla));
      const meta=servicio?c.servicios[t]-(c.fijar&&t===9?observado[ancla]:0):total-c.servicios[t];
      const factor=meta/suma(ids.map(i=>y[i]));
      for(const i of ids)salida[i]*=factor;
    }
  });
  return auditar(salida,c);
}

export function laboratorio(config=inicial){
  if(!validaBenchmark(config.join("|")))throw Error("Escenario inválido");
  const [persistencia,peso,rama,delta,modo,fijar]=config;
  const c={rho:persistencia/100,peso,rama,delta,modo,fijar,...controles(delta,modo)};
  if(c.desfase)return {c};
  const metodos=[false,true].map(cl=>{
    const libre=estimar(c,0,cl),total=estimar(c,1,cl),conjunto=estimar(c,2,cl);
    const previo=delta?estimar({...c,...controles(0,0)},2,cl):conjunto;
    const etapas=[libre,secuencial(libre.y,c),total,conjunto];
    const ajuste=conjunto.y.map((v,i)=>v-libre.y[i]);
    const revision=conjunto.y.map((v,i)=>v-previo.y[i]);
    return {libre,total,conjunto,previo,etapas,ajuste,revision};
  });
  return {c,metodos};
}

export function datosCSV({c}){
  return ["rama,trimestre,miles_horas,d1_anual,total,servicios,fija,observada",
    ...porRama((j,t)=>{
      const i=12*j+t;
      return [ramas[j],periodos[t],horas[i],t%4?"":metas[i/4],c.total[t],c.servicios[t],
        c.fijar&&i===ancla?observado[i]:"",observado[i]].join(",");
    })].join("\n");
}
export function resultadosCSV({metodos}){
  return ["rama,trimestre,observada,"+["denton","chow_lin"].flatMap(m=>["anual","prorrateo","total","conjunto","revision"].map(k=>m+"_"+k)).join(","),
    ...porRama((j,t)=>{
      const i=12*j+t;
      return [ramas[j],periodos[t],observado[i],...metodos.flatMap(m=>[...m.etapas.map(e=>e.y[i]),m.revision[i]].map(v=>v.toFixed(8)))].join(",");
    })].join("\n");
}
