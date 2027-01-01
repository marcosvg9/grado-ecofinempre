import ciclo from "./cicloUSA.js";
import tipos from "./fondosUSA.js";
import yields from "./tiposUSA.js";
import {regiones} from "./motorTerritorio.js";
import {tras,mult,chol,inversaTriangular,cruz} from "./motorMonetario.js";
import {media,suma} from "./comun.js";
import {otros,retardos,cortes} from "../disenoEstadistico.js";

const filas=csv=>csv.split("\n").slice(1).map(l=>l.split(","));
const tasa=new Map(filas(tipos));
export const bases=[
 filas(ciclo).map(([m,u,i])=>[m,+u,+i,+tasa.get(m)]),
 filas(yields).map(([m,a,b,c])=>[m,+a,+b,+c]),
 regiones[0].map((x,i)=>[String(1955+i),x,regiones[8][i],regiones[12][i]])
];
export function transformar(datos,t,j,i){
 const x=datos[i][j+1],z=datos[i-1]?.[j+1];
 return [x,x-z,Math.log(x),100*Math.log(x/z)][t];
}
export function diseno([d,y,ty,tx,mask,l,ar,h],datos=bases[d]){
 const lag=retardos(d)[l],reserva=cortes(d)[h];
 // Soporte común entre especificaciones, incluso si se desactivan retardos.
 const inicio=Math.max(...retardos(d))+1;
 const filas=datos.slice(inicio).map(([fecha],k)=>{
  const t=k+inicio;
  const x=otros(y).flatMap((j,m)=>mask&(1<<m)?[transformar(datos,tx,j,t-lag)]:[]);
  return [fecha,transformar(datos,ty,y,t),1,...ar?[transformar(datos,ty,y,t-1)]:[],...x];
 });
 return {filas,reserva,inicio};
}
export function ajustarMesa(c,datos){
 const {filas,reserva,inicio}=diseno(c,datos);
 const entrenamiento=filas.slice(0,-reserva),X=entrenamiento.map(f=>f.slice(2)),Y=entrenamiento.map(f=>f[1]);
 const n=X.length,k=X[0].length;
 const V=cruz(inversaTriangular(chol(cruz(X))));
 const H=mult(V,tras(X));
 const beta=mult(H,Y.map(y=>[y])).flat();
 const pred=filas.map(f=>suma(beta.map((v,j)=>v*f[j+2])));
 const base=media(Y);
 const resultados=filas.map(([t,y],i)=>[t,y,pred[i],y-pred[i],base]);
 const errores=resultados.map(f=>f[3]),e=errores.slice(0,n);
 const ss=a=>suma(a.map(x=>x*x)),mse=ss(e)/n;
 const hc=H.map(f=>Math.sqrt(ss(f.map((z,i)=>z*e[i]))*n/(n-k)));
 const se=V.map((f,i)=>Math.sqrt(f[i]*ss(e)/(n-k)));
 const r2=1-ss(e)/ss(Y.map(y=>y-base));
 const dw=ss(e.slice(1).map((v,i)=>v-e[i]))/ss(e);
 const prueba=resultados.slice(n),u=errores.slice(n),v=prueba.map(f=>f[1]-base);
 const rmse=Math.sqrt(ss(u)/reserva),mae=media(u.map(Math.abs)),ref=Math.sqrt(ss(v)/reserva);
 const ganancia=100*(1-rmse/ref);
 const vector=[n,k,base,r2,dw,mae,rmse,ref,...beta,...se,...hc,...resultados.flatMap(f=>f.slice(1,4))];
 if(!vector.every(Number.isFinite))throw Error("Datos insuficientes para estimar la regresión");
 return {filas,reserva,inicio,prueba,beta,n,k,resultados,r2,dw,hc,se,base,rmse,mae,ref,ganancia,vector};
}
