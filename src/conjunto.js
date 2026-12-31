import {trimestres,totalAjustado} from "./datos/metodos.js";

const suma=a=>a.reduce((s,x)=>s+x,0);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const fila=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const matriz=(n,fn)=>fila(n,i=>fila(n,j=>fn(i,j)));
const max=a=>Math.max(...a.map(Math.abs));
const anual=x=>fila(x.length/4,k=>suma(x.slice(k*4,k*4+4)));

// Factorización de Cholesky y resolución para varias columnas sin invertir.
function factor(A){
  const n=A.length,L=matriz(n,()=>0);
  for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
    let d=A[i][j];
    for(let k=0;k<j;k++)d-=L[i][k]*L[j][k];
    if(i===j&&!(d>0))throw Error("La matriz de restricciones no tiene rango completo.");
    L[i][j]=i===j?Math.sqrt(d):d/L[j][j];
  }
  return b=>{
    const v=b.slice();
    for(let i=0;i<n;i++){
      for(let j=0;j<i;j++)v[i]-=L[i][j]*v[j];
      v[i]/=L[i][i];
    }
    for(let i=n-1;i>=0;i--){
      for(let j=i+1;j<n;j++)v[i]-=L[j][i]*v[j];
      v[i]/=L[i][i];
    }
    return v;
  };
}

// B = X + S, X = nivel local + irregular. Se trabaja en unidades relativas
// a la media de cada rama. Los hiperparámetros son escenarios fijos.
function estructura(n,q,w,ruptura){
  const H=matriz(n,(i,j)=>i===j?(i<3?.1:w):0);
  for(let i=3;i<n;i++)for(let k=0;k<i;k++)
    H[i][k]=-H[i-1][k]-H[i-2][k]-H[i-3][k];
  const S=matriz(n,(i,j)=>dot(H[i],H[j]));
  const solve=factor(matriz(n,(i,j)=>S[i][j]+.04+Math.min(i,j)*q*q+
    (i===j?.01**2:0)+(ruptura&&Math.min(i,j)>=29?.12**2:0)));
  const K=S.map(solve);
  const P=matriz(n,(i,j)=>S[i][j]-dot(K[i],S[j]));
  return {K,P};
}

// Condicionar primero en las filas anuales independientes y después en
// los totales equivale a condicionar en todo C. Se conserva la covarianza.
export function ajustarConjunto(brutas,total,{q,w,ruptura,transversal}){
  const n=brutas[0].length,g=brutas.length;
  if(n%4||total.length!==n||brutas.some(x=>x.length!==n))throw Error("Se requieren años completos.");
  const anuales=brutas.map(anual);
  const objetivos=anual(total);
  if(transversal&&objetivos.some((v,i)=>Math.abs(v-suma(anuales.map(x=>x[i])))>1e-6))
    throw Error("El total trimestral y las referencias anuales son incompatibles.");
  const {K,P}=estructura(n,q,w,ruptura);
  const libre=brutas.map(b=>{
    const media=suma(b)/n,innov=b.map(v=>v-media);
    return b.map((v,i)=>v-dot(K[i],innov));
  });
  const escalas=brutas.map(b=>(suma(b)/n)**2),den=suma(escalas);
  const etapas=libre.map((x,j)=>{
    const a=anual(x);
    return x.map((v,i)=>v+(anuales[j][i>>2]-a[i>>2])/4);
  });
  const brecha=panel=>total.map((v,i)=>v-suma(panel.map(x=>x[i])));
  const ponderada=etapas.map(x=>x.slice());
  if(transversal){
    const d=brecha(etapas);
    ponderada.forEach((x,j)=>x.forEach((v,i)=>x[i]=v+d[i]*escalas[j]/den));
    etapas.forEach(x=>x.forEach((v,i)=>x[i]=v+d[i]/g));
  }
  const conjunta=libre.map(x=>x.slice());
  // P es común en escala relativa. Cada actualización escalar es un
  // suavizado con una observación exacta de varianza de medida nula.
  for(let k=0;k<n/4;k++){
    const c=P.map(f=>suma(f.slice(4*k,4*k+4))),v=suma(c.slice(4*k,4*k+4));
    if(!(v>0))throw Error("Control anual degenerado.");
    conjunta.forEach((x,j)=>{
      const d=anuales[j][k]-suma(x.slice(4*k,4*k+4));
      for(let t=0;t<n;t++)x[t]+=c[t]*d/v;
    });
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)P[i][j]-=c[i]*c[j]/v;
  }
  // Tras los controles anuales, la covarianza agregada es Σ escala_j² P.
  // El reparto de cada desfase se simplifica incluso con P singular.
  if(transversal){
    const d=brecha(conjunta);
    conjunta.forEach((x,j)=>x.forEach((v,i)=>x[i]=v+d[i]*escalas[j]/den));
  }
  const se=escalas.map(s=>P.map((f,i)=>Math.sqrt(Math.max(0,f[i]*s*(transversal?1-s/den:1)))));
  const controles=[libre,etapas,ponderada,conjunta].map(panel=>[
    max(panel.flatMap((x,j)=>anual(x).map((v,k)=>v-anuales[j][k]))),max(brecha(panel))
  ]);
  return {libre,etapas,ponderada,conjunta,se,controles};
}

export const ventanas=[[0,52],[0,28],[28,36],[36,52]];
export function conjunto([rama,nivel,estacional,shock,cierre,ventana],d=trimestres,total=totalAjustado){
  const brutas=d[0].yB.map((_,j)=>d.map(f=>f.yB[j]));
  const pars={q:nivel/1000,w:estacional/1000,ruptura:!!shock,transversal:!!cierre};
  const r=ajustarConjunto(brutas,total,pars);
  const [a,z]=ventanas[ventana];
  const paneles=[r.libre,r.etapas,r.ponderada,r.conjunta];
  const errores=paneles.map(panel=>panel.map((x,j)=>{
    const e=x.slice(a,z).map((v,i)=>v-d[a+i].y[j]);
    return [suma(e.map(Math.abs))/e.length,Math.sqrt(dot(e,e)/e.length),max(e)];
  }));
  const banda=r.se[rama].map(x=>1.96*x);
  const cubiertos=d.slice(a,z).filter((f,i)=>Math.abs(f.y[rama]-r.conjunta[rama][a+i])<=banda[a+i]).length;
  return {...r,errores,banda,cubiertos,a,z,pars,
    vector:[...paneles.flat(2),...r.se.flat(),...r.controles.flat(),...errores.flat(2),cubiertos]};
}
