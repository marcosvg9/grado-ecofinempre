import {modelo,criterio,inicialModelo,opcionesModelo} from "./covarianzaCierre.js";
const suma=a=>a.reduce((s,v)=>s+v,0);
const maxAbs=a=>a.reduce((m,v)=>Math.max(m,Math.abs(v)),0);
export const politicas=[0,0.1,1,10,100];
export const confianzas=[0.1,1,10,100];
export const baseCierre=[500,1,2,1,1,10,0,...inicialModelo];
export function validoCierre(s){
  const campos=s.split("|"),listas=[[-500,0,500],[0,1],[0,1,2],[0,1,2],politicas,confianzas,[0,1]];
  if(campos.length===baseCierre.length)listas.push(...opcionesModelo);
  return campos.length===listas.length&&listas.every((vs,i)=>vs.some(v=>String(v)===campos[i]));
}

// Eliminación sobre [C|b] antes de ponderar. Las igualdades dependientes se auditan al final.
function seleccionar(filas,n){
  const pivotes=[],base=[];
  for(const f of filas){
    const v=new Float64Array(n+1);
    v[n]=f.b;
    for(const i of f.ids)v[i]=1;
    for(const [p,w] of pivotes){
      const a=v[p];
      if(a)for(let k=p;k<=n;k++)v[k]-=a*w[k];
    }
    const p=v.findIndex(x=>Math.abs(x)>1e-10);
    if(p===n&&Math.abs(v[n])>1e-6){
      const motivo=f.nivel==="Total"?"Revisa la suma de los cuatro totales y de los controles anuales.":"Revisa sus agregados, las celdas fijas y los importes anuales.";
      throw Error("Cierre incompatible en "+f.nivel+" "+(f.nivel==="Total"?"":f.id+" ")+f.p+". Diferencia absoluta de "+Math.abs(v[n]).toLocaleString("es-ES",{maximumFractionDigits:7})+" M€. "+motivo);
    }
    if(p===-1||p===n)continue;
    const escala=v[p];
    for(let k=p;k<=n;k++)v[k]/=escala;
    pivotes.push([p,v]);
    base.push(f);
  }
  return base;
}

export function preparar(panel,bloquear=false){
  const {celdas,T,n,controles}=panel;
  const historico=celdas.flatMap((f,i)=>i%T<T-4?[i]:[]);
  const filas=controles.slice();
  if(bloquear)for(const i of historico){
    const f=celdas[i];
    filas.push({nivel:"Histórico",id:f.rama,p:f.t,b:f.previa,tipo:"exacta",ids:[i]});
  }
  const exactas=filas.filter(f=>f.tipo==="exacta"),blandas=filas.filter(f=>f.tipo==="blanda");
  const base=seleccionar(exactas,n);
  const x=celdas.map(f=>f.x).sort((a,b)=>a-b);
  const mediana=(x[Math.floor((n-1)/2)]+x[Math.floor(n/2)])/2;
  const factores=celdas.map(f=>mediana/f.x);
  if(factores.some(x=>x>1e5||x<1e-5))throw Error("Escalas de indicadores demasiado dispares. Revisa las unidades.");
  return {...panel,historico,base,exactas,blandas,filas,mediana,factores,bloquear};
}

// Sistema simétrico de Lagrange en niveles. Pivote parcial y sustitución hacia atrás.
function resolver(A){
  const m=A.length,z=new Float64Array(m);
  for(let i=0;i<m;i++){
    let p=i;
    for(let k=i+1;k<m;k++)if(Math.abs(A[k][i])>Math.abs(A[p][i]))p=k;
    [A[i],A[p]]=[A[p],A[i]];
    const fila=A[i],d=fila[i];
    if(Math.abs(d)<1e-13)throw Error("Sistema mal condicionado. Revisa las escalas de los indicadores.");
    for(let j=i+1;j<m;j++){
      const v=A[j],a=v[i]/d;
      if(a)for(let k=i+1;k<=m;k++)v[k]-=a*fila[k];
    }
  }
  for(let i=m-1;i>=0;i--){
    let b=A[i][m];
    for(let j=i+1;j<m;j++)b-=A[i][j]*z[j];
    z[i]=b/A[i][i];
  }
  return z;
}
export function cerrar(s,lambda=1,mu=10,opciones={}){
  if(!politicas.includes(lambda)||!confianzas.includes(mu))throw Error("Pesos fuera de rango.");
  const {n,T,base,blandas,celdas,historico,factores:d,filas}=s,m=n+base.length;
  const A=Array.from({length:m},()=>new Float64Array(m+1));
  const ajuste=modelo(s,opciones);
  criterio(A,s,ajuste);
  for(const i of historico){
    const l=lambda*ajuste.pesos[i%T];
    A[i][i]+=l;
    A[i][m]+=l*celdas[i].previa;
  }
  for(const {ids,b} of blandas)for(const i of ids){
    for(const j of ids)A[i][j]+=mu;
    A[i][m]+=mu*b;
  }
  base.forEach(({ids,b},k)=>{
    for(const i of ids)A[n+k][i]=A[i][n+k]=1;
    A[n+k][m]=b;
  });
  const y=Array.from(resolver(A).slice(0,n));
  const revision=y.map((v,i)=>v-celdas[i].previa);
  const auditoria=filas.map(f=>{
    const calculado=suma(f.ids.map(i=>y[i]));
    return {...f,calculado,error:calculado-f.b};
  });
  const error=maxAbs(auditoria.filter(f=>f.tipo==="exacta").map(f=>f.error));
  if(!y.every(Number.isFinite)||!Number.isFinite(error)||error>1e-6)
    throw Error("El cálculo no alcanza la tolerancia de un euro. Revisa los órdenes de magnitud.");
  const suaves=auditoria.filter(f=>f.tipo==="blanda").map(f=>f.error);
  const cambios=historico.map(i=>revision[i]);
  const saltos=y.map((v,i)=>i%T?d[i]*v-d[i-1]*y[i-1]:0);
  const norma=a=>Math.sqrt(suma(a.map(x=>x*x)));
  const negativos=y.filter(v=>v< -1e-6).length;
  return {ajuste,lambda,mu,y,revision,auditoria,error,negativos,maximo:maxAbs(cambios),historia:norma(cambios),
    coste:suma(cambios.map(Math.abs)),desvio:norma(suaves),rugosidad:norma(saltos)};
}

export function resumir(s,r,t){
  const niveles=[["Total",["Total"]],...Object.entries(s.grupos),["Rama",s.hojas]];
  return niveles.flatMap(([nivel,ids])=>ids.map(id=>{
    const indices=s.hojas.map((_,j)=>j*s.T+t).filter(i=>nivel==="Total"||s.celdas[i][nivel.toLowerCase()]===id);
    const previa=suma(indices.map(i=>s.celdas[i].previa)),actual=suma(indices.map(i=>r.y[i]));
    const control=r.auditoria.find(f=>f.nivel===nivel&&f.id===id&&f.p===s.periodos[t]);
    const padre=nivel==="Rama"?s.celdas[indices[0]].a15:nivel==="A15"?s.celdas[indices[0]].a10:nivel==="A10"?"Total":"";
    return {nivel,id,padre,previa,actual,cambio:actual-previa,control};
  }));
}

export function salidaCSV(s,r){
  return ["rama,a15,a10,periodo,indicador,previa,estimada,revision,peso_edad,penalizacion",
    ...s.celdas.map((f,i)=>[f.rama,f.a15,f.a10,f.t,f.x,f.previa,r.y[i].toFixed(9),r.revision[i].toFixed(9),r.ajuste.pesos[i%s.T],r.lambda*r.ajuste.pesos[i%s.T]].join(","))].join("\n");
}
export function controlCSV(r){
  return ["nivel,codigo,periodo,tipo,objetivo,estimada,residuo",
    ...r.auditoria.map(f=>[f.nivel,f.id,f.p,f.tipo,f.b,f.calculado.toFixed(9),f.error.toFixed(9)].join(","))].join("\n");
}

// Comparación con los mismos controles, covarianza y pesos. El límite es un filtro
// sobre las políticas discretas, no una cota incorporada al sistema de ecuaciones.
export function compararCierre(s,lambda,mu,opciones){
  const rr=new Map();
  function evaluar(l,rho,razon){
    const clave=[l,rho,razon].join("|");
    if(!rr.has(clave))rr.set(clave,cerrar(s,l,mu,{...opciones,rho,razon}));
    return rr.get(clave);
  }
  const {rho,razon}=opciones;
  const r=evaluar(lambda,rho,razon);
  const variantes=s.bloquear||!s.historico.length?[r]:politicas.map(l=>evaluar(l,rho,razon));
  const metodos=[evaluar(lambda,1,razon),evaluar(lambda,opciones.persistencia,razon)];
  const uniforme=razon===1||s.bloquear||!s.historico.length||!lambda?r:evaluar(lambda,rho,1);
  return {r,variantes,metodos,uniforme};
}
export function recomendar(variantes,limite){
  if(!Number.isFinite(limite)||limite<0)throw Error("Límite inválido");
  return variantes.filter(f=>!f.negativos&&f.maximo<=limite+1e-8)
    .sort((a,b)=>a.rugosidad-b.rugosidad||a.desvio-b.desvio)[0];
}
export function perfilEdad(s,r,uniforme){
  return s.periodos.slice(0,-4).map((p,t)=>{
    const ids=s.hojas.map((_,j)=>j*s.T+t);
    const actual=ids.map(i=>r.revision[i]),max=maxAbs(actual);
    return {p,peso:r.ajuste.pesos[t],actual:Math.hypot(...actual),uniforme:Math.hypot(...ids.map(i=>uniforme.revision[i])),
      max,rama:s.hojas[actual.findIndex(v=>Math.abs(v)===max)]};
  });
}
