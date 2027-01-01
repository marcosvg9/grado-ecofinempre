import {meses} from "./ciclo.js";
import {media,suma,fmt} from "./comun.js";

export const nombres=["Markov","Logit","Probit"];
export const periodos=["2007–2019","2020–2024"];
const logistica=z=>1/(1+Math.exp(-z));
const densidad=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
const par=f=>[f(0),f(1)];
const tres=f=>[f(0),f(1),f(2)];
const producto=(a,b)=>suma(a.map((x,j)=>x*b[j]));
// Serie de la integral normal centrada en cero, con colas a precisión de máquina.
export function normal(z){
  if(Math.abs(z)>=8.3)return z>0?1:0;
  let t=z,s=z;
  for(let k=3;k<301;k+=2){
    t*=z*z/k;
    if(s+t===s)break;
    s+=t;
  }
  return Math.max(0,Math.min(1,.5+densidad(z)*s));
}

function resolver(m,b){
  const a=m.map((f,i)=>[...f,b[i]]);
  for(let i=0;i<3;i++){
    const p=a[i][i];
    if(Math.abs(p)<1e-12)throw Error("Matriz singular en el ajuste binario");
    a[i]=a[i].map(v=>v/p);
    for(let j=0;j<3;j++)if(j!==i)a[j]=a[j].map((v,k)=>v-a[j][i]*a[i][k]);
  }
  return a.map(f=>f[3]);
}
function binario(datos,probit){
  const enlace=probit?normal:logistica;
  let beta=[0,0,0];
  for(let paso=0;paso<80;paso++){
    const info=tres(()=>[0,0,0]),grad=[0,0,0];
    for(const {x,y} of datos){
      const z=producto(x,beta),p=enlace(z),v=Math.max(1e-14,p*(1-p)),d=probit?densidad(z):v;
      for(let j=0;j<3;j++){
        grad[j]+=x[j]*d*(y-p)/v;
        for(let k=0;k<3;k++)info[j][k]+=x[j]*x[k]*d*d/v;
      }
    }
    const pasoBeta=resolver(info,grad);
    beta=tres(j=>beta[j]+pasoBeta[j]);
    if(Math.max(...pasoBeta.map(Math.abs))<1e-10)return beta;
  }
  throw Error("El ajuste binario no converge");
}

// Un único paso hacia delante. La diferencia de logdensidades evita subdesbordamiento.
function filtrar(datos,{mu,varianza,q}){
  let previa=.5;
  return datos.map(({x})=>{
    const logRazon=suma(par(j=>((x[j+1]-mu[0][j])**2-(x[j+1]-mu[1][j])**2)/(2*varianza[j])));
    const p=logistica(Math.log(previa/(1-previa))+logRazon);
    const fila={previa,p};
    previa=q[0]*(1-p)+q[1]*p;
    return fila;
  });
}
function ajustarMarkov(datos){
  let modelo={mu:[[-.25,-.25],[1,1]],varianza:[1,1],q:[.04,.85]};
  const n=datos.length;
  for(let paso=1;paso<=250;paso++){
    const filtro=filtrar(datos,modelo);
    const g=filtro.map(f=>f.p),a=[0,0];
    // Probabilidades conjuntas de pasar de 0 y de 1 al estado 1.
    for(let i=n-2;i>=0;i--){
      const {p}=filtro[i],v=filtro[i+1].previa,b=g[i+1];
      const desde1=b*p*modelo.q[1]/v;
      a[0]+=b*(1-p)*modelo.q[0]/v;
      a[1]+=desde1;
      g[i]=desde1+(1-b)*p*(1-modelo.q[1])/(1-v);
    }
    const masa=suma(g.slice(0,-1));
    const q=[a[0]/(n-1-masa),a[1]/masa];
    const mu=par(s=>par(j=>suma(datos.map(({x},i)=>x[j+1]*(s?g[i]:1-g[i])))/(s?suma(g):n-suma(g))));
    const varianza=par(j=>media(datos.map(({x},i)=>(1-g[i])*(x[j+1]-mu[0][j])**2+g[i]*(x[j+1]-mu[1][j])**2)));
    const anterior=[...modelo.mu.flat(),...modelo.varianza,...modelo.q];
    const cambio=Math.max(...[...mu.flat(),...varianza,...q].map((v,i)=>Math.abs(v-anterior[i])));
    modelo={mu,varianza,q};
    if(cambio<1e-10){
      if(suma(mu[1])<=suma(mu[0]))throw Error("Revisar el orden de los estados");
      return {...modelo,paso};
    }
  }
  throw Error("El modelo de Markov no converge");
}

export function ajustarRegimenes(serie=meses){
  const cambios=serie.slice(12).map(({mes,u,i,y},t)=>({mes,y,d:[u-serie[t+11].u,100*(1-i/serie[t+11].i)]}));
  const ajuste=cambios.slice(0,204);
  const centro=par(j=>media(ajuste.map(f=>f.d[j])));
  const sd=par(j=>Math.sqrt(media(ajuste.map(f=>(f.d[j]-centro[j])**2))));
  const datos=cambios.map(f=>({...f,x:[1,...par(j=>(f.d[j]-centro[j])/sd[j])]}));
  const muestra=datos.slice(0,204);
  const markov=ajustarMarkov(muestra);
  const beta=par(j=>binario(muestra,j===1));
  const filtro=filtrar(datos,markov);
  const filas=datos.map(({mes,y,x,d},i)=>({mes,y,d,previa:filtro[i].previa,
    prob:[filtro[i].p,logistica(producto(x,beta[0])),normal(producto(x,beta[1]))]})).slice(204);
  return {markov,beta,centro,sd,filas,frecuencia:media(muestra.map(f=>f.y))};
}

export function puntuar(filas,j,umbral,coste){
  let vp=0,fp=0,fn=0,vn=0,error=0,primera="",retraso=-1;
  const inicio=filas.findIndex(f=>f.y);
  filas.forEach(({prob,y,mes},i)=>{
    const p=prob[j];
    error+=(p-y)**2;
    if(p>=umbral){
      if(y){vp++;if(!primera){primera=mes;retraso=i-inicio;}}
      else fp++;
    }else if(y)fn++;
    else vn++;
  });
  return {vp,fp,fn,vn,brier:error/filas.length,perdida:fp+coste*fn,primera,retraso};
}

export const rejilla=Array.from({length:19},(_,i)=>(i+1)*5);
export function compararRegimenes(ajuste,coste,manual=0){
  const tramos=[ajuste.filas.filter(f=>f.mes<"2020-01"),ajuste.filas.filter(f=>f.mes>="2020-01")];
  const umbrales=tres(j=>manual||rejilla.map(u=>({u,...puntuar(tramos[0],j,u/100,coste)}))
    .sort((a,b)=>a.perdida-b.perdida||a.fn-b.fn||a.u-b.u)[0].u);
  const resultados=tramos.map(filas=>tres(j=>puntuar(filas,j,umbrales[j]/100,coste)));
  const base=tramos.map(filas=>media(filas.map(f=>(ajuste.frecuencia-f.y)**2)));
  const tablas=resultados.map((res,i)=>({titulo:"Señales mensuales · "+periodos[i],cab:["Modelo","Umbral","Brier","Falsas alarmas","Omisiones","Coste","Primer aviso en recesión","Retraso (meses)"],
    filas:res.map((m,j)=>[nombres[j],umbrales[j]+" %",fmt(m.brier,4),m.fp,m.fn,m.perdida,m.primera||"Ninguno",m.retraso<0?"—":m.retraso])}));
  const csv="mes,usrec,delta_paro_pp,caida_industrial_pct,markov_previa,markov_filtrada,logit,probit,umbral_markov,umbral_logit,umbral_probit,aviso_markov,aviso_logit,aviso_probit\n"+
    ajuste.filas.map(f=>[f.mes,f.y,...f.d,f.previa,...f.prob,...umbrales.map(x=>x/100),...f.prob.map((p,j)=>+(p>=umbrales[j]/100))].join(",")).join("\n");
  return {tramos,resultados,umbrales,tablas,base,csv,coste,manual};
}
export const fuentesRegimenes=[
  ["Markov oculto · modelos gaussianos","https://hmmlearn.readthedocs.io/en/stable/tutorial.html"],
  ["R · enlaces binomiales","https://stat.ethz.ch/R-manual/R-devel/library/stats/html/family.html"],
  ["Puntuación de Brier","https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html"]
];
export const metodologia=[
  "Se usan el cambio del paro en puntos y el descenso porcentual del índice industrial en un mes. Se estandarizan restando la media y dividiendo por la desviación típica poblacional de 1990–2006. El periodo aporta 204 observaciones y solo 16 meses recesivos.",
  "Markov supone dos estados ocultos con medias distintas y varianzas diagonales comunes. El estado de mayor deterioro tiene la mayor suma de medias. La estimación EM alterna probabilidades suavizadas y actualización de medias, varianzas y transiciones exclusivamente en 1990–2006. El inicio es equiprobable. Una sola inicialización puede conducir a un óptimo local.",
  "En cada mes se propaga la probabilidad filtrada anterior mediante la matriz de transición. El filtro multiplica las probabilidades previas de ambos estados por sus densidades y divide por la suma. En evaluación solo se usa la información hasta ese mes. El estado adverso puede abarcar más meses que una recesión de USREC.",
  "Logit y probit estiman por máxima verosimilitud la relación entre USREC y los dos cambios estandarizados. Con índice z = constante + β₁ × paro + β₂ × caída industrial, los enlaces inversos son 1/(1 + exp(−z)) y la distribución normal estándar acumulada Φ(z).",
  "Hay aviso cuando la probabilidad alcanza el umbral. Cada mes de falsa alarma cuesta uno. El modo automático minimiza el coste de 2007–2019 entre el 5 % y el 95 % en pasos de cinco puntos. En empate elige menos omisiones y después el menor umbral. Los parámetros y umbrales permanecen fijos durante la prueba.",
  "Brier es la media de (probabilidad − USREC)² con probabilidades entre 0 y 1. Menor es mejor. Para Markov se evalúa el estado adverso como aproximación a la recesión. Las series están revisadas y se clasifica el mes de referencia, sin simular el calendario de publicaciones. Cada ventana contiene una sola recesión."
];
export function parametros(a){
  const {markov:m,beta}=a;
  const n=x=>fmt(x,4);
  return [
    {titulo:"Probabilidades de transición",cab:["Desde","A favorable","A adverso","Duración media (meses)"],
      filas:m.q.map((p,j)=>[j?"Adverso":"Favorable",n(1-p),n(p),fmt(1/(j?1-p:p))])},
    {titulo:"Indicadores del régimen",cab:["Variable","Media original","Desv. típica","Media favorable (z)","Media adversa (z)","Varianza común (z)"],
      filas:["Δ paro (pp)","Caída industrial (%)"].map((t,j)=>[t,...[a.centro[j],a.sd[j],m.mu[0][j],m.mu[1][j],m.varianza[j]].map(n)])},
    {titulo:"Coeficientes de los modelos binarios",cab:["Enlace","Constante","Δ paro (z)","Caída industrial (z)"],
      filas:beta.map((v,j)=>[nombres[j+1],...v.map(n)])}
  ];
}
export function anexoRegimenes(a,r,abierto){
  return {
    datos:[...r.tablas.slice(0,abierto?2:1),...parametros(a)],
    metodo:["Comparación de probabilidades · Cada omisión cuesta "+r.coste+" puntos. "+
      (r.manual?"Umbral común del "+r.manual+" %.":"Selección automática de umbrales.")+
      (abierto?" Se incluye la prueba 2020–2024.":" La prueba 2020–2024 está cerrada."),...metodologia]
  };
}
