import {CNTR} from "./datos/coyuntura.js";
import horas from "./datos/horasRamas.js";

export const ramas=["Agricultura","Industria","Construcción","Servicios"];
export const periodos=CNTR.slice(0,12).map(f=>f.periodo);
const suma=a=>a.reduce((s,x)=>s+x,0);
const anual=(a,k)=>suma(a.slice(4*k,4*k+4));
const porRama=fn=>ramas.map((_,j)=>periodos.map((_,i)=>fn(j,i)));
export const publicado=porRama((j,i)=>CNTR[i][["a","be","f","servicios"][j]]);
export const metas=publicado.map(f=>[0,1,2].map(a=>anual(f,a)));
export const total=periodos.map((_,i)=>CNTR[i].d1);
const escala=10000;
const csv=["rama,trimestre,miles_horas,d1_anual,d1_total,d1_observada",
  ...porRama((j,i)=>[j+1,periodos[i],horas[j][i],i%4===0?metas[j][i/4]:"",total[i],publicado[j][i]].join(",")).flat()].join("\n");

// Eliminación con pivote parcial sobre el sistema de Lagrange.
export function resolver(a){
  const n=a.length;
  for(let i=0;i<n;i++){
    let p=i;
    for(let j=i+1;j<n;j++)if(Math.abs(a[j][i])>Math.abs(a[p][i]))p=j;
    [a[i],a[p]]=[a[p],a[i]];
    const d=a[i][i];
    if(Math.abs(d)<1e-12)throw Error("Restricciones dependientes o sistema singular");
    for(let h=i;h<=n;h++)a[i][h]/=d;
    for(let j=0;j<n;j++)if(i!==j){
      const f=a[j][i];
      if(f)for(let h=i;h<=n;h++)a[j][h]-=f*a[i][h];
    }
  }
  return a.map(f=>f[n]);
}

export function estimarRamas(metodo,rho,peso,conjunto){
  const cl=metodo===1,n=cl?52:48;
  const m=n+12+(conjunto?9:0);
  const A=Array.from({length:m},()=>Array(m+1).fill(0));
  const X=horas.flat().map(x=>x/1000000);
  const factor=i=>cl?1:X[i];
  // Denton opera sobre ratios. Chow-Lin usa niveles y cuatro pendientes libres.
  for(let i=0;i<48;i++){
    const j=Math.floor(i/12),inicio=i%12===0;
    if(inicio&&!cl)continue;
    const fila=[[i,1]];
    if(!inicio)fila.push([i-1,cl?-rho:-1]);
    if(cl)fila.push([48+j,-X[i]+(inicio?0:rho*X[i-1])]);
    const w=(j===3?peso:1)*(inicio?1-rho*rho:1);
    for(const [a,x] of fila)for(const [b,y] of fila)A[a][b]+=w*x*y;
  }
  let k=n;
  function imponer(ids,b){
    for(const i of ids)A[k][i]=A[i][k]=factor(i);
    A[k++][m]=b/escala;
  }
  for(let a=0;a<12;a++)imponer([0,1,2,3].map(q=>4*a+q),metas.flat()[a]);
  // La cuarta igualdad de cada año está implícita en las tres primeras y los totales anuales.
  if(conjunto)for(let i=0;i<12;i++)if(i%4!==3)imponer([0,12,24,36].map(offset=>offset+i),total[i]);
  const z=resolver(A);
  return porRama((j,i)=>escala*z[12*j+i]*factor(12*j+i));
}
export function evaluarRamas(y){
  const brechas=total.map((t,i)=>suma(y.map(f=>f[i]))-t);
  const errorAnual=metas.flatMap((f,j)=>f.map((x,a)=>anual(y[j],a)-x));
  const errores=porRama((j,i)=>y[j][i]-publicado[j][i]).flat();
  return {y,brechas,anual:Math.max(...errorAnual.map(Math.abs)),max:Math.max(...brechas.map(Math.abs)),
    mae:suma(errores.map(Math.abs))/48};
}
export function conciliar(metodo=0,persistencia=0,peso=1){
  if(![0,1].includes(metodo)||!(metodo?[0,50,90]:[0]).includes(persistencia)||![1,4,16].includes(peso))throw Error("Configuración de conciliación inválida");
  const rho=persistencia/100;
  const reparto=porRama((j,i)=>{
    const a=Math.floor(i/4);
    return metas[j][a]*horas[j][i]/anual(horas[j],a);
  });
  const ajustar=conjunto=>evaluarRamas(estimarRamas(metodo,rho,peso,conjunto));
  return {metodo,rho,peso,csv,reparto:evaluarRamas(reparto),libre:ajustar(false),conjunto:ajustar(true)};
}
