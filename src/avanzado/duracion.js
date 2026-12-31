import {episodios} from "./datosLaborales.js";

export const fuenteParo=["Ecdat · UnempDur","https://rdrr.io/cran/Ecdat/man/UnempDur.html","McCall (1996). Identifica la duración en intervalos de dos semanas, el indicador de solicitud y los cuatro estados finales."];
export const fuenteKM=["R · survfit","https://stat.ethz.ch/R-manual/R-devel/library/survival/html/survfit.formula.html","Reconstruye la función producto límite y distingue la supervivencia de la incidencia acumulada por causa."];
export const fuenteCox=["R · coxph","https://stat.ethz.ch/R-manual/R-devel/library/survival/html/coxph.html","Compara cómo tratan Breslow y Efron los empates de tiempo."];

export function curva(ui,regla=0){
  // Los 102 episodios sin indicador no se recodifican salvo petición expresa.
  const filas=episodios.filter(f=>f[0]===ui).map(([,t,a,b,c,k,u])=>({
    t,d:a+b+c+(regla===2?u:0),c:k+(regla===1?u:0),u
  }));
  let n=filas.reduce((s,f)=>s+f.d+f.c,0),s=1,g=0,area=0;
  return filas.map(({t,d,c,u})=>{
    const previo=s;
    area+=2*previo;
    if(n){
      s*=1-d/n;
      if(d<n)g+=d/(n*(n-d));
    }
    const punto={t,n,d,c,u,s,previo,area,se:s*Math.sqrt(g)};
    n-=d+c;
    return punto;
  });
}

// Log-verosimilitud parcial para una covariable binaria. Newton con información observada.
export function cox(grupos,inicio,fin,efron=0){
  const ventana=grupos[0].slice(inicio-1,fin);
  function derivadas(beta){
    let score=0,info=0;
    for(const a of ventana){
      const b=grupos[1][a.t-1],d=a.d+b.d;
      if(!d)continue;
      score+=b.d;
      for(let j=0;j<(efron?d:1);j++){
        const peso=efron?1:d;
        const x=(b.n-b.d*j/d)*Math.exp(beta);
        const p=x/(x+a.n-a.d*j/d);
        score-=peso*p;
        info+=peso*p*(1-p);
      }
    }
    return {score,info};
  }
  let beta=0;
  for(let i=0;i<30;i++){
    const {score,info}=derivadas(beta);
    if(!(info>0))throw Error("La ventana no identifica la razón de riesgos");
    if(Math.abs(score)<1e-8){
      const se=1/Math.sqrt(info);
      return {beta,se,hr:Math.exp(beta),inf:Math.exp(beta-1.96*se),sup:Math.exp(beta+1.96*se)};
    }
    beta+=Math.max(-2,Math.min(2,score/info));
  }
  throw Error("El ajuste de Cox no ha convergido");
}

export function duracion([h,regla,efron]){
  const grupos=[0,1].map(ui=>curva(ui,regla));
  const fin=grupos.map(g=>g[h-1]);
  const corte=Math.floor(h/2);
  const ajustes=[[1,h],[1,corte],[corte+1,h]].map(([i,j])=>cox(grupos,i,j,efron));
  const vector=[...fin.flatMap(f=>[f.s,f.se,f.area]),...ajustes.flatMap(f=>[f.hr,f.inf,f.sup])];
  return {grupos,fin,corte,ajustes,vector};
}
