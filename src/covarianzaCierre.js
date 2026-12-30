// Sigma describe las innovaciones de los errores escalados, en el orden de las ramas.
export const persistencias=[0,.5,.75,.9,.95,.99,.999];
export const correlaciones=[0,.25,.5,.75,.9];
export const pendientes=[1,2,4,10,16];
export const opcionesModelo=[[0,1],persistencias,[0,1],correlaciones,pendientes];
export const inicialModelo=[0,.9,0,0,1];

export function covarianza(s,grupo,gamma){
  const codigos=s.hojas.map((_,j)=>s.celdas[j*s.T].a10);
  return codigos.map((a,j)=>codigos.map((b,k)=>j===k?1:grupo||a===b?gamma:0));
}

export function matrizCSV(hojas,M){
  return [["rama",...hojas],...hojas.map((h,j)=>[h,...M[j]])].map(f=>f.join(",")).join("\n");
}

export function leerCovarianza(texto,hojas){
  if(texto.length>500000)throw Error("La matriz supera los 500.000 caracteres.");
  const lineas=texto.trim().split(/\r?\n/),sep=lineas[0].includes(";")?";":",";
  const [cab,...filas]=lineas.map(f=>f.split(sep).map(x=>x.trim().replace(/^"([^"]*)"$/,"$1")));
  const n=hojas.length;
  if(cab.length!==n+1||filas.length!==n||cab[0]!=="rama"||new Set(cab.slice(1)).size!==n||
    hojas.some(h=>!cab.slice(1).includes(h))||filas.some(f=>f.length!==n+1)||
    new Set(filas.map(f=>f[0])).size!==n||filas.some(f=>!hojas.includes(f[0])))
    throw Error("Usa la plantilla con una fila y una columna por cada rama final del panel.");
  const M=hojas.map(h=>{
    const f=filas.find(v=>v[0]===h);
    return hojas.map(k=>{
      const valor=f[cab.indexOf(k,1)].replace(",",".");
      if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(valor)||!Number.isFinite(+valor))
        throw Error("Valor inválido en "+h+" / "+k+".");
      return +valor;
    });
  });
  precision(M,n);
  return M;
}

// Cholesky y dos sustituciones triangulares por columna.
export function precision(M,n){
  if(M.length!==n||M.some(f=>f.length!==n||!f.every(Number.isFinite)))throw Error("Dimensión o valores de Σ inválidos.");
  const L=Array.from({length:n},()=>new Float64Array(n));
  const max=Math.max(...M.map((f,i)=>f[i]));
  for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
    if(M[i][j]!==M[j][i])throw Error("La matriz debe ser simétrica. Revisa las posiciones "+(i+1)+" y "+(j+1)+".");
    let a=M[i][j];
    for(let k=0;k<j;k++)a-=L[i][k]*L[j][k];
    if(i===j){
      if(!(a>Math.max(max*1e-12,1e-12)))throw Error("La matriz debe ser definida positiva y estar bien condicionada. Revisa la fila "+(i+1)+".");
      L[i][j]=Math.sqrt(a);
    }else L[i][j]=a/L[j][j];
  }
  return M.map((_,k)=>{
    const x=new Float64Array(n);
    for(let i=0;i<n;i++){
      let a=+(i===k);
      for(let j=0;j<i;j++)a-=L[i][j]*x[j];
      x[i]=a/L[i][i];
    }
    for(let i=n-1;i>=0;i--){
      for(let j=i+1;j<n;j++)x[i]-=L[j][i]*x[j];
      x[i]/=L[i][i];
    }
    return x;
  });
}

// El último año se revisa libremente. En los anteriores, peso medio uno.
export function pesosEdad(T,razon){
  const h=T-4;
  const w=Array.from({length:h},(_,t)=>razon**((h-1-t)/(h-1)));
  const media=w.reduce((a,b)=>a+b,0)/h;
  return Array.from({length:T},(_,t)=>t<h?w[t]/media:0);
}
export function modelo(s,{rho=1,grupo=0,gamma=0,razon=1,matriz=null}={}){
  if(![...persistencias,1].includes(rho)||![0,1].includes(grupo)||!correlaciones.includes(gamma)||!pendientes.includes(razon))
    throw Error("Parámetros de reconciliación fuera de rango.");
  const {T,hojas,controles,celdas,mediana}=s;
  const sigma=matriz??covarianza(s,grupo,gamma);
  const W=precision(sigma,hojas.length);
  const centros=hojas.map((h,j)=>{
    const total=controles.filter(f=>f.nivel==="Anual"&&f.id===h).reduce((a,f)=>a+f.b,0);
    const horas=celdas.slice(j*T,(j+1)*T).reduce((a,f)=>a+f.x,0);
    return mediana*total/horas;
  });
  return {rho,grupo,gamma,razon,sigma,W,centros,pesos:pesosEdad(T,razon),propia:!!matriz};
}

// e_jt = mediana(x) * y_jt / x_jt - centro_j. Se blanquea la primera observación
// con sqrt(1-rho²). Con rho=1 desaparece y se recuperan las diferencias de Denton.
export function criterio(A,s,modelo){
  const {T,hojas,factores:d}=s,{rho,W,centros}=modelo,m=A.length;
  for(let j=0;j<hojas.length;j++)for(let k=0;k<hojas.length;k++){
    const w=W[j][k];
    if(!w)continue;
    for(let t=0;t<T;t++){
      const i=j*T+t,l=k*T+t;
      if(!t){
        const p=w*(1-rho*rho)*d[i];
        A[i][l]+=p*d[l];
        A[i][m]+=p*centros[k];
      }else{
        const a=w*d[i],b=-rho*w*d[i-1],c=(1-rho)*centros[k];
        A[i][l]+=a*d[l];
        A[i][l-1]-=a*rho*d[l-1];
        A[i-1][l]+=b*d[l];
        A[i-1][l-1]-=b*rho*d[l-1];
        A[i][m]+=a*c;
        A[i-1][m]+=b*c;
      }
    }
  }
}
