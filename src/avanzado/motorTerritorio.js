import {regional,hogares} from "./muestrasES.js";
import {media,suma} from "./comun.js";

export const nombres=["Andalucía","Aragón","Asturias","Baleares","Canarias","Cantabria","Castilla y León","Castilla-La Mancha","Cataluña","C. Valenciana","Extremadura","Galicia","Madrid","Murcia","Navarra","País Vasco","La Rioja"];
export const leer=csv=>csv.trim().split("\n").slice(1).map(l=>l.split(",").map(Number));
const panel=leer(regional);
export const regiones=nombres.map((_,i)=>panel.filter(f=>f[0]===i+2).map(f=>f[2]));
const indices=nombres.map((_,i)=>i);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const centro=a=>a.map((v,i,x)=>v-media(x));
const resta=(a,b,k=1)=>a.map((v,i)=>v-k*b[i]);
// Fronteras terrestres de las 15 comunidades peninsulares. IDs originales de Synth.
export const bordes="2-9 2-12 2-15 3-8 3-9 3-10 3-11 3-16 3-18 4-7 4-8 4-13 7-8 7-17 8-9 8-12 8-13 8-14 8-17 8-18 9-11 9-12 9-14 9-15 10-11 11-15 16-17 16-18 17-18";
const tierra=indices.filter(i=>i!==3&&i!==4);
const vecinos=tierra.map(()=>[]);
for(const par of bordes.split(" ")){
  const [a,b]=par.split("-").map(v=>tierra.indexOf(+v-2));
  vecinos[a].push(b); vecinos[b].push(a);
}
function logDet(A){
  const m=A.map(f=>f.slice());
  let log=0;
  // I − rW es estrictamente dominante en la malla.
  for(let i=0;i<m.length;i++){
    log+=Math.log(Math.abs(m[i][i]));
    for(let k=i+1;k<m.length;k++){
      const c=m[k][i]/m[i][i];
      for(let j=i+1;j<m.length;j++)m[k][j]-=c*m[i][j];
    }
  }
  return log;
}
export function espacial([year,orden]){
  const n=tierra.length;
  const red=vecinos.map((v,i)=>[...new Set(orden===1?v:v.concat(v.flatMap(j=>vecinos[j])))].filter(j=>j!==i).sort((a,b)=>a-b));
  const W=red.map(v=>tierra.map((_,i)=>v.includes(i)?1/v.length:0));
  const lag=v=>W.map(f=>dot(f,v));
  const y=tierra.map(i=>Math.log(regiones[i][year-1955])),x=tierra.map(i=>Math.log(regiones[i][0]));
  const z=centro(y),w=lag(z),den=dot(z,z);
  const I=dot(z,w)/den;
  let seed=127,excede=0;
  for(let k=0;k<999;k++){
    const a=z.slice();
    for(let i=n-1;i>0;i--){
      seed=seed*16807%2147483647;
      const j=Math.floor(seed*(i+1)/2147483647);
      [a[i],a[j]]=[a[j],a[i]];
    }
    if(dot(a,lag(a))/den>=I-1e-12)excede++;
  }
  const wx=lag(x),wy=lag(y);
  const perfil=Array.from({length:37},(_,i)=>{
    const r=(i-18)/20;
    const jac=logDet(W.map((f,j)=>f.map((a,k)=>Number(j===k)-r*a)));
    const Y=resta(y,wy,r),b=centro(Y);
    return [r,...[x,resta(x,wx,r)].map((X,j)=>{
      const a=centro(X),beta=dot(a,b)/dot(a,a);
      const alpha=(media(Y)-beta*media(X))/(j?1-r:1);
      const e=resta(b,a,beta);
      return {alpha,beta,r,logL:jac-n/2*(1+Math.log(2*Math.PI*dot(e,e)/n))};
    })];
  });
  const [sar,sem]=[1,2].map(j=>perfil.map(f=>f[j]).reduce((a,b)=>a.logL>=b.logL?a:b));
  const ols=perfil[18][1],p=(1+excede)/1000;
  const filas=tierra.map((k,i)=>[k+2,z[i],w[i],n*z[i]*w[i]/den]);
  return {I,p,filas,red,tierra,perfil,ols,sar,sem,vector:[I,p,...[ols,sar,sem].flatMap(a=>[a.r,a.alpha,a.beta,a.logL]),...filas.flat()]};
}

// Mínimos cuadrados con penalización L2 sobre el simplex. Cada paso transfiere
// masa del mayor gradiente activo al menor, hasta satisfacer las condiciones KKT.
export function sintetico([inicio,penal,excluir],serie=regiones){
  const a=inicio-1955,c=15,lambda=penal/100;
  const pool=indices.filter(i=>i!==15&&i+2!==excluir);
  function ajustar(k){
    const ids=pool.filter(i=>i!==k);
    const D=ids.map(i=>resta(serie[i].slice(a,c),serie[k].slice(a,c)));
    const Q=D.map((f,i)=>D.map((g,j)=>dot(f,g)/f.length+(i===j?lambda:0)));
    const w=ids.map(()=>1/ids.length);
    let pasos=0;
    for(;;){
      const g=Q.map(f=>dot(f,w));
      const l=g.indexOf(Math.min(...g)),h=g.indexOf(Math.max(...g.map((v,i)=>w[i]>0?v:-Infinity)));
      if(g[h]-g[l]<1e-13)break;
      if(++pasos>50000)throw Error("No converge el control");
      const d=Math.min(w[h],(g[h]-g[l])/(Q[h][h]+Q[l][l]-2*Q[h][l]));
      w[h]-=d; w[l]+=d;
    }
    const perfil=serie[k].map((v,t)=>[1955+t,v,suma(ids.map((j,i)=>w[i]*serie[j][t]))]);
    const gap=perfil.map(([,y,s])=>y-s),rms=x=>Math.sqrt(dot(x,x)/x.length);
    const pre=rms(gap.slice(a,c)),post=rms(gap.slice(c));
    return {perfil,pre,post,ratio:post/pre,delta:media(gap.slice(c)),pesos:ids.map((j,i)=>[j+2,w[i]])};
  }
  const r=ajustar(15);
  const placebos=pool.map(k=>{const s=ajustar(k);return [k+2,s.pre,s.post,s.ratio]});
  const rango=1+placebos.filter(f=>f[3]>=r.ratio).length;
  return {...r,placebos,rango,vector:[r.pre,r.post,r.ratio,r.delta,rango,...r.pesos.flat(),...r.perfil.flat(),...placebos.flat()]};
}

let micro;
export function muestraHogares(){return micro??=leer(hogares)}
export function distribucion(v){
  const a=v.slice().sort((x,y)=>x-y),n=a.length,m=media(a);
  const pref=[0];
  let theil=0;
  for(const x of a){pref.push(pref.at(-1)+x);theil+=x/m*Math.log(x/m)}
  const lorenz=Array.from({length:101},(_,k)=>{
    const t=n*k/100,i=Math.floor(t);
    return (pref[i]+(t-i)*(a[i]||0))/pref[n];
  });
  const gini=suma(a.map((x,i)=>(2*i+1-n)*x))/(n*pref[n]);
  return {gini,theil:theil/n,lorenz,ratio:(1-lorenz[80])/lorenz[20],m};
}
export function desigualdad([escala,tasa,grupo]){
  const d=muestraHogares(),a=d.map(([x,n])=>x/n**(escala/2)),m=media(a);
  const b=a.map(x=>x+(m-x)*tasa/100),antes=distribucion(a),fin=distribucion(b);
  const grupos=Array.from({length:5},()=>[]);
  d.forEach((f,i)=>grupos[(grupo?Math.min(f[1],5):f[2])-1].push(b[i]));
  const filas=grupos.map((x,i)=>{
    const s=distribucion(x),p=x.length/a.length*s.m/m;
    return [i+1,x.length,s.m,p,p*Math.log(s.m/m),p*s.theil];
  });
  const entre=suma(filas.map(f=>f[4])),dentro=suma(filas.map(f=>f[5]));
  const perfil=antes.lorenz.map((v,i)=>[i,v*100,fin.lorenz[i]*100]);
  return {antes,fin,filas,perfil,entre,dentro,vector:[...[antes,fin].flatMap(s=>[s.m,s.gini,s.theil,s.ratio]),entre,dentro,...filas.flat(),...perfil.flat()]};
}
