import ciclo from "./cicloUSA.js";
import tipos from "./fondosUSA.js";

const tasas=new Map(tipos.split("\n").slice(1).map(l=>l.split(",")));
const series=ciclo.split("\n").slice(1).map(l=>{
  const [mes,u,z]=l.split(",");
  if(!tasas.has(mes))throw Error("Falta FEDFUNDS en "+mes);
  return [mes,+u,+z,+tasas.get(mes)];
});
const cambios=series.slice(1).map(([,u,z,r],i)=>[u-series[i][1],100*Math.log(z/series[i][2]),r-series[i][3]]);
export const shocks=[-50,-25,25,50,100];
export const horizontes=24, extracciones=512;
const matriz=(m,n,f)=>Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
export const tras=A=>matriz(A[0].length,A.length,(i,j)=>A[j][i]);
export const mult=(A,B)=>matriz(A.length,B[0].length,(i,j)=>{
  let s=0;
  for(let k=0;k<B.length;k++)s+=A[i][k]*B[k][j];
  return s;
});
export const cruz=A=>mult(tras(A),A);
const sumar=(A,B)=>matriz(A.length,A[0].length,(i,j)=>A[i][j]+B[i][j]);
const restar=(A,B)=>matriz(A.length,A[0].length,(i,j)=>A[i][j]-B[i][j]);
const diagonal=v=>matriz(v.length,v.length,(i,j)=>i===j?v[i]:0);
export function chol(A){
  const n=A.length,L=matriz(n,n,()=>0);
  for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
    let s=A[i][j];
    for(let k=0;k<j;k++)s-=L[i][k]*L[j][k];
    if(i===j&&!(s>0))throw Error("La matriz no es definida positiva");
    L[i][j]=i===j?Math.sqrt(s):s/L[j][j];
  }
  return L;
}
export function inversaTriangular(L){
  const n=L.length,B=diagonal(Array(n).fill(1));
  for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
    for(let k=j;k<i;k++)B[i][j]-=L[i][k]*B[k][j];
    B[i][j]/=L[i][i];
  }
  return B;
}
export function estimarMonetario(fin,lambda){
  const datos=series.filter(([m])=>m<=fin+"-12");
  const Y=cambios.slice(3,datos.length-1);
  const X=Y.map((_,i)=>[1,...cambios[i+2],...cambios[i+1],...cambios[i]]);
  const L=diagonal([.01,...Array.from({length:9},(_,i)=>lambda*(1+Math.floor(i/3))**2)]);
  const V=cruz(inversaTriangular(chol(sumar(L,cruz(X)))));
  const B=mult(V,mult(tras(X),Y));
  const S=sumar(diagonal([.04,1,.04]),sumar(cruz(restar(Y,mult(X,B))),mult(tras(B),mult(L,B))));
  const n=Y.length,nu=n+6;
  return {X,Y,B,V,S,n,nu,cov:S.map(f=>f.map(v=>v/(nu-4))),csv:"mes,paro,industria,fedfunds\n"+datos.map(f=>f.join(",")).join("\n")};
}

// Mismas filas y columnas (paro, industria, tipo) tras deshacer la permutación.
export function impacto(cov,orden){
  const p=orden?[2,0,1]:[0,1,2];
  const L=chol(matriz(3,3,(i,j)=>cov[p[i]][p[j]]));
  return matriz(3,3,(i,j)=>L[p.indexOf(i)][p.indexOf(j)]);
}
// B contiene la constante y tres bloques de coeficientes (regresor × ecuación).
// G_h acumula las respuestas en cambios para recuperar niveles y logaritmos.
export function propagar(B,P){
  const historia=[P],salida=[P];
  for(let h=1;h<horizontes;h++){
    const D=matriz(3,3,(i,j)=>{
      let s=0;
      for(let l=1;l<=Math.min(h,3);l++)for(let k=0;k<3;k++)
        s+=B[1+3*(l-1)+k][i]*historia[h-l][k][j];
      return s;
    });
    historia.push(D);
    salida.push(sumar(salida[h-1],D));
  }
  return salida;
}
function respuesta(B,cov,orden){
  const P=impacto(cov,orden),sumas=matriz(3,3,()=>0);
  return propagar(B,P).map(G=>G.map((fila,j)=>{
    let total=0;
    for(let k=0;k<3;k++){
      sumas[j][k]+=fila[k]**2;
      total+=sumas[j][k];
    }
    return {ir:fila[2]/P[2][2],partes:sumas[j].map(s=>100*s/total),varianza:total};
  }));
}

// Park–Miller y Box–Muller. Se fija también el orden de consumo de los sorteos.
function generador(){
  let estado=231003;
  const uniforme=()=> (estado=estado*16807%2147483647)/2147483647;
  return ()=>Math.sqrt(-2*Math.log(uniforme()))*Math.cos(2*Math.PI*uniforme());
}
function sortear(a,LV,LS,normal){
  const T=matriz(3,3,(i,j)=>{
    if(i<j)return 0;
    if(i>j)return normal();
    let s=0;
    for(let k=0;k<a.nu-i;k++)s+=normal()**2;
    return Math.sqrt(s);
  });
  // T T' ~ Wishart(I,nu). F F' = LS (T T')^-1 LS'.
  const F=mult(LS,tras(inversaTriangular(T)));
  const B=sumar(a.B,mult(mult(LV,matriz(10,3,normal)),tras(F)));
  return {B,cov:mult(F,tras(F))};
}
function cuantil(x,p){
  const pos=(x.length-1)*p,i=Math.floor(pos);
  return x[i]+(pos-i)*(x[i+1]-x[i]);
}
const cache=new Map();
export function ajustarMonetario(fin,lambda){
  const key=fin+"|"+lambda;
  if(cache.has(key))return cache.get(key);
  const a=estimarMonetario(fin,lambda),LV=chol(a.V),LS=chol(a.S),normal=generador();
  const modelos=[0,1].map(o=>respuesta(a.B,a.cov,o));
  for(const filas of modelos)for(const fila of filas)for(const f of fila)f.muestra=[];
  for(let d=0;d<extracciones;d++){
    const {B,cov}=sortear(a,LV,LS,normal);
    for(const o of [0,1]){
      const P=impacto(cov,o);
      propagar(B,P).forEach((G,h)=>G.forEach((v,j)=>modelos[o][h][j].muestra.push(v[2]/P[2][2])));
    }
  }
  for(const filas of modelos)for(const fila of filas)for(const f of fila){
    f.muestra.sort((a,b)=>a-b);
    f.banda=[cuantil(f.muestra,.05),cuantil(f.muestra,.95)];
    delete f.muestra;
  }
  const resultado={...a,modelos};
  cache.set(key,resultado);
  return resultado;
}
export function escenarioMonetario(ajuste,pb){
  return ajuste.modelos.map(filas=>filas.map(fila=>fila.map(({ir,banda,partes,varianza})=>{
    const limites=banda.map(x=>x*pb/100);
    return {ir:ir*pb/100,lo:Math.min(...limites),hi:Math.max(...limites),partes,varianza};
  })));
}
export const filasMonetarias=modelos=>modelos.flatMap((meses,o)=>meses.flatMap((fila,h)=>
  fila.map(({ir,lo,hi,partes,varianza},j)=>[o,h+1,j,ir,lo,hi,...partes,varianza])
));
