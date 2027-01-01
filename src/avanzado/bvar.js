import serie from "./cicloUSA.js";
import {fmt,media,suma} from "./comun.js";
import {programa} from "./programa.js";

const csv=serie.split("\n").map(l=>l.split(",").slice(0,3).join(",")).join("\n");
const niveles=csv.split("\n").slice(1).map(l=>{
  const [mes,u,z]=l.split(",");
  return {mes,u:+u,z:+z};
});
const cambios=niveles.slice(1).map(({mes,u,z},i)=>({mes,v:[u-niveles[i].u,100*(z/niveles[i].z-1)]}));
const muestra=cambios.slice(1).map(({mes,v},i)=>({mes,x:[1,...cambios[i].v],y:v}));
const producto=(a,b)=>suma(a.map((x,i)=>x*b[i]));
// Inversa simétrica 3 × 3. La precisión previa es definida positiva.
function inversa([[a,b,c],[,d,e],[,,f]]){
  const A=d*f-e*e,D=c*e-b*f,G=b*e-c*d,det=a*A+b*D+c*G;
  return [[A,D,G],[D,a*f-c*c,b*c-a*e],[G,b*c-a*e,a*d-b*b]].map(r=>r.map(z=>z/det));
}
// qt(.975, n + 5 - 2 + 1), para las tres ventanas del simulador.
const critico={60:1.997729654317693,120:1.979280116604840,180:1.972940542389358};
const nombres=["Cambio del paro","Crecimiento industrial"];
const cab="mes observado media inferior superior constante rezago_paro rezago_industria li_propio ls_propio correlacion";
export function predecirBvar(datos,x,lambda,rho,j){
  const n=datos.length,prior=[.01,lambda,lambda],idx=[0,1,2];
  const V=inversa(idx.map(i=>idx.map(k=>(i===k?prior[i]:0)+suma(datos.map(f=>f.x[i]*f.x[k])))));
  const eq=[0,1].map(h=>{
    const centro=idx.map(i=>i===h+1?rho:0);
    const xy=idx.map(i=>prior[i]*centro[i]+suma(datos.map(f=>f.x[i]*f.y[h])));
    const beta=V.map(r=>producto(r,xy));
    const errores=datos.map(f=>f.y[h]-producto(f.x,beta));
    const desv=beta.map((v,i)=>(v-centro[i])*Math.sqrt(prior[i]));
    return {beta,apilado:[...errores,...desv]};
  });
  const [a,b]=eq.map(e=>e.apilado);
  const S=[.04+producto(a,a),1+producto(b,b)],corr=producto(a,b)/Math.sqrt(S[0]*S[1]);
  const beta=eq[j].beta,mu=producto(x,beta),k=critico[n]*Math.sqrt(S[j]/(n+4));
  const radio=k*Math.sqrt(1+producto(x,V.map(r=>producto(r,x))));
  const bandas=beta.map((v,i)=>[v-k*Math.sqrt(V[i][i]),v+k*Math.sqrt(V[i][i])]);
  return {mu,lo:mu-radio,hi:mu+radio,beta,bandas,corr};
}
function replica([anio,n,lambda,p,j]){
  return programa("EE. UU. · FRED UNRATE e INDPRO. BVAR(1), contrastes a un mes.",csv,cab,`
from math import sqrt
d=[(t,float(u),float(z)) for t,u,z in datos]
g=[(u-v,100*(z/w-1)) for (_,v,w),(t,u,z) in zip(d,d[1:])]
X=[[1,*r] for r in g[:-1]]
Y=g[1:]
n,j,rho=${n},${j},${p/100}
prior=[.01,${lambda},${lambda}]
q={60:1.997729654317693,120:1.979280116604840,180:1.972940542389358}[n]
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def inv(A):
    M=[r+[float(i==k) for k in range(3)] for i,r in enumerate(A)]
    for i in range(3):
        M[i]=[x/M[i][i] for x in M[i]]
        for k in range(3):
            if k!=i: M[k]=[x-M[k][i]*y for x,y in zip(M[k],M[i])]
    return [r[3:] for r in M]
for i,(t,_,_) in enumerate(d[2:]):
    if t[:4]!='${anio}': continue
    xx=X[i-n:i]
    cols=list(zip(*xx))
    V=inv([[dot(u,v)+(k==l)*prior[k] for l,v in enumerate(cols)] for k,u in enumerate(cols)])
    B=[]; E=[]
    for h,y in enumerate(zip(*Y[i-n:i])):
        center=[0,rho*(h==0),rho*(h==1)]
        rhs=[dot(u,y)+a*b for u,a,b in zip(cols,prior,center)]
        beta=[dot(row,rhs) for row in V]
        B.append(beta)
        E.append([v-dot(row,beta) for row,v in zip(xx,y)]+[sqrt(a)*(b-c) for a,b,c in zip(prior,beta,center)])
    S=[dot(e,e)+w for e,w in zip(E,[.04,1])]
    x=X[i]; mu=dot(x,B[j])
    r=q*sqrt(S[j]/(n+4))
    width=r*sqrt(1+dot(x,[dot(row,x) for row in V]))
    w=r*sqrt(V[j+1][j+1])
    own=B[j][j+1]
    print(int(t[5:]),Y[i][j],mu,mu-width,mu+width,*B[j],own-w,own+w,dot(*E)/sqrt(S[0]*S[1]))`,`
n <- ${n}
j <- ${j+1}
g <- cbind(diff(d$paro),100*(d$industria[-1]/head(d$industria,-1)-1))
X <- cbind(1,head(g,-1))
Y <- g[-1,]
mes <- d$mes[-(1:2)]
L <- diag(c(.01,${lambda},${lambda}))
B0 <- rbind(0,diag(2)*${p/100})
for(i in which(substr(mes,1,4)=="${anio}")){
  ix <- (i-n):(i-1)
  A <- X[ix,]; Z <- Y[ix,]
  V <- solve(L+crossprod(A))
  B <- V %*% (L %*% B0+crossprod(A,Z))
  S <- diag(c(.04,1))+crossprod(Z-A %*% B)+crossprod(B-B0,L %*% (B-B0))
  x <- X[i,]
  mu <- sum(x*B[,j])
  k <- qt(.975,n+4)*sqrt(S[j,j]/(n+4))
  w <- k*sqrt(1+drop(x %*% V %*% x))
  a <- k*sqrt(V[j+1,j+1])
  cat(as.integer(substr(mes[i],6,7)),Y[i,j],mu,mu-w,mu+w,B[,j],B[j+1,j]-a,B[j+1,j]+a,cov2cor(S)[1,2],"\\n")
}`);
}
export function estudioBvar(config){
  const [anio,n,lambda,p,j]=config,rho=p/100,u=j?"%":"pp";
  const inicio=muestra.findIndex(f=>f.mes===anio+"-01");
  const meses=muestra.slice(inicio,inicio+12).map(({mes,x,y},i)=>{
    const f=predecirBvar(muestra.slice(inicio+i-n,inicio+i),x,lambda,rho,j);
    return {mes,obs:y[j],...f,dentro:f.lo<=y[j]&&y[j]<=f.hi};
  });
  const filas=meses.map(({obs,mu,lo,hi,beta,bandas,corr},i)=>[i+1,obs,mu,lo,hi,...beta,...bandas[j+1],corr]);
  const errores=meses.map(f=>f.obs-f.mu),base=meses.map(f=>f.obs);
  const mae=x=>media(x.map(Math.abs)),rmse=x=>Math.sqrt(media(x.map(v=>v*v)));
  const cubiertos=meses.filter(f=>f.dentro).length,enero=meses[0];
  const peor=meses.reduce((k,f,i)=>Math.abs(errores[i])>Math.abs(errores[k])?i:k,0);
  const z=meses[peor],valor=v=>fmt(v,4);
  return {
    filas,vector:filas.flat(),meses,
    fuente:"EE. UU. · BLS y Reserva Federal vía FRED. Tasa de paro e índice de producción industrial desestacionalizados, enero de 1989 a diciembre de 2024.",
    links:[["BLS · UNRATE","https://fred.stlouisfed.org/series/UNRATE"],["Reserva Federal · INDPRO","https://fred.stlouisfed.org/series/INDPRO"],["Banco de Inglaterra · econometría bayesiana","https://www.bankofengland.co.uk/-/media/boe/files/ccbs/resources/applied-bayesian-econometrics-for-central-bankers-updated-2017.pdf"]],
    contexto:"Cada mes estima un VAR bayesiano de dos ecuaciones con un retardo. Elige la variable que evaluarás. Define hacia dónde quieres atraer el coeficiente del propio retardo y la fuerza de esa creencia. Los efectos cruzados se centran en cero.",
    hipotesis:"¿Ayuda imponer persistencia cuando la economía cambia de régimen? Elige primero un año y un criterio de comparación.",
    cifras:[["MAE del BVAR",fmt(mae(errores),3)+" "+u],["MAE sin cambio",fmt(mae(base),3)+" "+u],["Dentro de la banda",cubiertos+" de 12"],["Anchura media",fmt(media(meses.map(f=>f.hi-f.lo)),3)+" "+u]],
    leyenda:nombres[j]+" · error de predicción a un mes",unidad:u,barras:[["MAE · BVAR",mae(errores)],["MAE · sin cambio",mae(base)],["RMSE · BVAR",rmse(errores)],["RMSE · sin cambio",rmse(base)]],
    lectura:`El BVAR ${mae(errores)<mae(base)?"reduce":"aumenta"} el error absoluto medio en ${fmt(Math.abs(mae(errores)-mae(base)),4)} ${u} frente a mantener el nivel anterior. El mayor error se concentra en ${z.mes}. La cobertura observada es del ${fmt(100*cubiertos/12,1)} %.`,
    tablas:[{titulo:"Antes de enero · distribución posterior de los coeficientes",cab:["Regresor","Media previa","Media posterior","2,5 %","97,5 %"],filas:["Constante","Δ paro (pp)","Industria (%)"].map((v,i)=>[v,...[i===j+1?rho:0,enero.beta[i],...enero.bandas[i]].map(valor)])}],
    detalle:"¿Qué incertidumbre cubre cada intervalo?",
    explicacion:[`La primera estimación incluye ${n} meses, desde ${muestra[inicio-n].mes} hasta ${muestra[inicio-1].mes}. La tabla superior describe los parámetros de la ecuación elegida. La correlación de las innovaciones según la matriz de covarianza posterior media es ${fmt(enero.corr,3)}.`,
      "La banda predictiva añade a la incertidumbre de los parámetros la próxima perturbación. Desplaza el cursor hasta el mayor error. Luego mira en la tabla qué pasó con la anchura de la banda al incorporar esa observación.",
      "La previsión de febrero ya usa enero. Son doce ejercicios a un mes con ventana móvil. Una predicción de todo el año hecha en diciembre tendría otra distribución."],
    banda:meses.map(f=>[f.lo,f.hi]),
    eje:nombres[j]+" · observado y media predictiva ("+u+")",perfil:meses.map(f=>[f.mes,f.obs,f.mu]),indiceInicial:peor,etiquetas:["Observado","BVAR"],
    datos:[{titulo:"Intervalo predictivo central del 95 % · "+u,cab:["Mes","Observado","Media","Inferior","Superior","¿Dentro?"],filas:meses.map(f=>[f.mes,...[f.obs,f.mu,f.lo,f.hi].map(valor),f.dentro?"Sí":"No"])}],
    tituloEjemplo:"Caso resuelto · la mayor sorpresa",
    ejemplo:`En ${z.mes} se observó ${valor(z.obs)} frente a ${valor(z.mu)}. La diferencia de ${valor(z.obs-z.mu)} ${u} ${z.dentro?"queda dentro del":"rebasa el"} margen predictivo de ±${valor(z.hi-z.mu)} ${u}. Una banda amplia puede cubrir más meses a costa de ofrecer menos precisión.`,
    limite:"Ejercicio retrospectivo con series revisadas y disponibilidad simultánea supuesta. Doce predicciones son insuficientes para certificar la calibración. La matriz de covarianza puede cambiar durante una crisis. Los coeficientes expresan dependencia predictiva.",
    metodo:["y = (Δ paro en puntos, 100 × (Iₜ/Iₜ₋₁ − 1)). Cada fila x contiene una constante y ambos cambios del mes anterior. Y = XB + E con innovaciones normales independientes entre meses y covarianza común Σ.",
      "Σ sigue una Wishart inversa con escala S₀ = diag(0,04, 1) y 5 grados de libertad. B dada Σ sigue una normal matricial de media B₀ y covarianzas de filas Λ⁻¹ y columnas Σ. Λ = diag(0,01, λ, λ). Una λ alta concentra más la distribución previa. El efecto depende de las unidades de cada regresor.",
      "V = (Λ + X′X)⁻¹. M = V(ΛB₀ + X′Y). S = S₀ + (Y − XM)′(Y − XM) + (M − B₀)′Λ(M − B₀). La posterior conserva la familia con M, V, S y n + 5 grados de libertad.",
      "Para la ecuación j, la predictiva marginal es t con n + 4 grados de libertad, centro xMⱼ y escala √[(1 + xVx′)Sⱼⱼ/(n + 4)]. Para un coeficiente i se sustituye el primer factor por Vᵢᵢ. R calcula los cuantiles y las otras réplicas usan esos valores tabulados.",
      "Salida mensual. Los límites li y ls corresponden al coeficiente del propio retardo. "+cab],
    csv:("anio "+cab).replaceAll(" ",",")+"\n"+filas.map(f=>[anio,...f].join(",")).join("\n"),nombreCSV:"predicciones-bvar.csv",textoCSV:"Descargar pronósticos y parámetros",
    preguntas:[["¿Cuál fue el error de enero, observado menos previsto?",enero.obs-enero.mu,"Resta la media predictiva al dato de enero."],["¿Qué porcentaje de meses quedó fuera de la banda?",100*(12-cubiertos)/12,"Divide los meses fuera del intervalo entre doce y multiplica por cien."]],
    reto:"Compara λ = 1 y λ = 100 en 2020 y 2024. ¿Qué ocurre si pasas de la tasa de paro a la industria? Valora error, amplitud y cobertura.",
    archivos:replica(config),siguiente:["#/laboratorio/investigacion/curva","Contrastar las señales de la curva de tipos"],otro:["#/ficha/23.10","Fundamentos del BVAR"]
  };
}
