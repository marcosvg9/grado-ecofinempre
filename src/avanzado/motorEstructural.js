import {estimarMonetario,propagar,chol,cruz,tras,mult,inversaTriangular} from "./motorMonetario.js";

export const direcciones=4096;
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
const mv=(A,x)=>A.map(f=>dot(f,x));
const resta=(x,y)=>x.map((v,i)=>v-y[i]);
const suma=(x,y)=>x.map((v,i)=>v+y[i]);
const escala=(x,k)=>x.map(v=>v*k);
const cero=()=>[0,0,0];
const acumular=filas=>filas.reduce((a,f)=>{a.push(suma(a.at(-1),f));return a;},[cero()]);

// Malla esférica de Fibonacci en las coordenadas blanqueadas del VAR.
export function admisibles(G,meses){
  const candidatos=[],minimo=Math.sqrt(dot(G[0][2],G[0][2]))/4;
  for(let i=0;i<direcciones;i++){
    const z=1-(2*i+1)/direcciones,theta=i*Math.PI*(3-Math.sqrt(5)),r=Math.sqrt(1-z*z);
    const q=[r*Math.cos(theta),r*Math.sin(theta),z],b=mv(G[0],q);
    if(b[2]<minimo)continue;
    let valida=true;
    for(let h=0;h<meses;h++){
      const [u,y,t]=mv(G[h],q);
      if(u<0||y>0||t<=0){valida=false;break;}
    }
    if(valida)candidatos.push({q,b,i});
  }
  return candidatos.sort((a,b)=>a.b[2]-b.b[2]);
}
const ajustes=new Map();
export function sistema(lambda){
  if(ajustes.has(lambda))return ajustes.get(lambda);
  const a=estimarMonetario(2024,lambda),P=chol(a.cov),G=propagar(a.B,P);
  const E=a.Y.map((v,i)=>resta(v,mv(tras(a.B),a.X[i])));
  const invP=inversaTriangular(P),blancos=E.map(e=>mv(invP,e));
  // Proyecciones multivariantes con los tres residuos contemporáneos y X.
  const pref=acumular(a.Y),Z=E.map((e,i)=>[...e,...a.X[i]]);
  const lp=G.map((_,h)=>{
    const x=Z.slice(0,a.n-h),y=x.map((_,i)=>resta(pref[i+h+1],pref[i]));
    const W=cruz(inversaTriangular(chol(cruz(x))));
    const beta=mult(W,mult(tras(x),y)),pred=mult(x,beta);
    return {beta:tras(beta.slice(0,3)),pesos:mult(x,W.map(r=>r.slice(0,3))),errores:y.map((f,i)=>resta(f,pred[i]))};
  });
  const modelo={...a,P,G,E,blancos,lp,grupos:[1,3].map(h=>admisibles(G,h))};
  ajustes.set(lambda,modelo);
  return modelo;
}
function hac(scores,h){
  let v=dot(scores,scores);
  for(let k=1;k<=h;k++){
    let c=0;
    for(let i=k;i<scores.length;i++)c+=scores[i]*scores[i-k];
    v+=2*(1-k/(h+1))*c;
  }
  return Math.sqrt(Math.max(0,v));
}
export function respuestas(s,q,pb){
  const factor=pb/100/dot(s.P[2],q),b=escala(mv(s.P,q),factor);
  return s.lp.map(({beta,pesos,errores},h)=>{
    const w=mv(pesos,b),lp=mv(beta,b),varH=escala(mv(s.G[h],q),factor);
    return lp.map((v,j)=>{
      const se=h===0?0:hac(w.map((x,i)=>x*errores[i][j]),h);
      return {bvar:varH[j],lp:v,se,n:w.length};
    });
  });
}

// Previsión dinámica condicionada a los tres retardos anteriores al episodio.
// Las dos contribuciones se propagan sin constante, en cambios, antes de acumularlas.
export function descomponer(s,q,anio){
  const inicio=(anio-1989)*12-4,b=mv(s.P,q),B=tras(s.B);
  const base=[],mon=[],otras=[],obs=s.Y.slice(inicio,inicio+24);
  if(inicio<3||obs.length!==24)throw Error("Episodio fuera de muestra");
  function dinamica(hist,i,conBase){
    const lags=[1,2,3].flatMap(k=>i>=k?hist[i-k]:conBase?s.Y[inicio+i-k]:cero());
    return mv(B,[Number(conBase),...lags]);
  }
  for(let i=0;i<24;i++){
    const t=inicio+i,parte=escala(b,dot(q,s.blancos[t]));
    base.push(dinamica(base,i,true));
    mon.push(suma(dinamica(mon,i,false),parte));
    otras.push(suma(dinamica(otras,i,false),resta(s.E[t],parte)));
  }
  const [O,F,M,R]=[obs,base,mon,otras].map(acumular);
  return obs.map((_,h)=>O[h+1].map((observado,j)=>({
    observado,base:F[h+1][j],mon:M[h+1][j],otras:R[h+1][j],
    sin:F[h+1][j]+R[h+1][j],shock:dot(q,s.blancos[inicio+h])
  })));
}
export const episodios=[2008,2020,2022];
export const impulsos=[-25,25,50];
export function contrasteEstructural([lambda,codigo,p,anio]){
  const s=sistema(lambda),pb=impulsos[p];
  const grupo=s.grupos[codigo>3?1:0],pct=[10,50,90][(codigo-1)%3];
  const {q,i}=codigo?grupo[Math.round((grupo.length-1)*pct/100)]:{q:[0,0,1],i:-1};
  const ir=respuestas(s,q,pb),hist=descomponer(s,q,anio);
  const bandas=s.G.map(G=>G.map(row=>{
    let min=Infinity,max=-Infinity;
    for(const {q,b} of grupo){
      const v=dot(row,q)*pb/(100*b[2]);
      min=Math.min(min,v);max=Math.max(max,v);
    }
    return [min,max];
  }));
  const filas=ir.flatMap((f,h)=>f.map(({lp,bvar,se,n},j)=>{
    const {observado,base,mon,otras,sin,shock}=hist[h][j];
    return [h+1,j,n,grupo.length,i,bvar,lp,se,...bandas[h][j],observado,base,mon,otras,sin,shock];
  }));
  return {s,pb,q,i,grupo,ir,hist,bandas,filas};
}
