import csv from "./cicloUSA.js";
import {media,suma,fmt,intervalos} from "./comun.js";
import {programa} from "./programa.js";
export const fuentesCiclo=[
  ["BLS · UNRATE","https://fred.stlouisfed.org/series/UNRATE","Tasa mensual de desempleo de Estados Unidos, desestacionalizada."],
  ["Federal Reserve · INDPRO","https://fred.stlouisfed.org/series/INDPRO","Índice de producción industrial desestacionalizado."],
  ["FRED · USREC","https://fred.stlouisfed.org/series/USREC","Cronología NBER desde el mes posterior al pico hasta el valle incluido."],
  ["R · kmeans","https://stat.ethz.ch/R-manual/R-devel/library/stats/html/kmeans.html","Compara Lloyd con otras reglas de actualización."],
  ["Zeileis et al. · strucchange","https://www.jstatsoft.org/article/view/v007i02","Contrastes de estabilidad, cambios desconocidos y seguimiento."]
];
export const meses=csv.split("\n").slice(1).map(f=>{
  const [mes,u,i,y,revisada,original]=f.split(",");
  return {mes,u:+u,i:+i,y:+y,revisada:+revisada,original:+original};
});
const par=fn=>[fn(0),fn(1)];
const distancia=(x,y)=>suma(par(i=>(x[i]-y[i])**2));
export function entrenar(lag,serie=meses){
  const filas=serie.slice(12).map(({u,i},j)=>[u-serie[j+12-lag].u,100*(1-i/serie[j+12-lag].i)]);
  const n=17*12;
  const mu=par(j=>media(filas.slice(0,n).map(x=>x[j])));
  const sd=par(j=>Math.sqrt(media(filas.slice(0,n).map(x=>(x[j]-mu[j])**2))));
  const z=filas.map(x=>par(j=>(x[j]-mu[j])/sd[j]));
  let c=[[-1,-1],[1,1]];
  for(let paso=0;paso<100;paso++){
    const grupos=[[],[]];
    for(const x of z.slice(0,n))grupos[+(distancia(x,c[1])<distancia(x,c[0]))].push(x);
    if(grupos.some(g=>!g.length))throw Error("Centro vacío");
    const nuevos=grupos.map(g=>par(j=>media(g.map(x=>x[j]))));
    if(c.every((x,j)=>distancia(x,nuevos[j])<1e-20))break;
    c=nuevos;
  }
  c.sort((x,y)=>suma(x)-suma(y));
  const separacion=2*Math.sqrt(distancia(...c));
  const resultado=z.map((x,j)=>({...serie[j+12],z:x,puntuacion:(distancia(x,c[0])-distancia(x,c[1]))/separacion}));
  return {c,mu,sd,resultado};
}
export function evaluar([lag,nivel,persistencia,desde],ajuste=entrenar(lag)){
  const {c,mu,sd,resultado}=ajuste;
  const umbral=(nivel-1)/2;
  const filas=resultado.map(({mes,y,puntuacion},i)=>{
    const alarma=+(puntuacion>umbral&&(persistencia===1||resultado[i-1]?.puntuacion>umbral));
    return [mes,puntuacion,alarma,y];
  }).filter(f=>f[0]>=desde+"-01");
  const matriz=[0,0,0,0];
  for(const [,,a,y] of filas)matriz[3-2*a-y]++;
  return {filas,matriz,c,mu,sd,umbral};
}
export const ventanas=[2007,2018,2020].map(y=>{
  const tramo=meses.filter(d=>d.mes>=y+"-01"&&d.mes<(y+4)+"-01");
  const promedio=xs=>media(xs.map(x=>x.u));
  const sc=xs=>suma(xs.map(x=>(x.u-promedio(xs))**2));
  const total=sc(tramo);
  const cortes=intervalos(6,42).map(k=>{
    const a=tramo.slice(0,k),b=tramo.slice(k);
    return {k,fecha:b[0].mes,antes:promedio(a),despues:promedio(b),residuos:sc(a)+sc(b)};
  });
  const mejor=cortes.reduce((a,b)=>a.residuos<=b.residuos?a:b);
  return {y,tramo,cortes,total,mejor};
});
export const pythonCiclo=`from statistics import mean
filas = list(datos)
u = [float(f[1]) for f in filas]
ind = [float(f[2]) for f in filas]
def evaluar(lag,nivel,persistencia,desde,mensual=False):
    X = [(u[i]-u[i-lag],100*(1-ind[i]/ind[i-lag])) for i in range(12,len(u))]
    mu = [mean(z) for z in zip(*X[:204])]
    sd = [mean((x[j]-mu[j])**2 for x in X[:204])**.5 for j in range(2)]
    Z = [tuple((x[j]-mu[j])/sd[j] for j in range(2)) for x in X]
    def d(x,y): return sum((a-b)**2 for a,b in zip(x,y))
    c = [(-1,-1),(1,1)]
    for paso in range(100):
        g = [[],[]]
        for x in Z[:204]: g[int(d(x,c[1])<d(x,c[0]))].append(x)
        nuevos = [tuple(map(mean,zip(*grupo))) for grupo in g]
        if nuevos==c: break
        c = nuevos
    a,b = sorted(c,key=sum)
    m = [0]*4
    avisos = []
    anterior = False
    for f,z in zip(filas[12:],Z):
        supera = (d(z,a)-d(z,b))/(2*d(a,b)**.5) > (nivel-1)/2
        aviso = supera and (persistencia==1 or anterior)
        if int(f[0][:4])>=desde: m[3-2*aviso-int(f[3])] += 1
        avisos.append(int(aviso))
        anterior = supera
    if mensual: return avisos
    return m+list(a)+list(b)
`;
export const rCiclo=`evaluar <- function(lag,nivel,persistencia,desde,mensual=FALSE){
  i <- 13:nrow(d)
  x <- cbind(d$paro[i]-d$paro[i-lag],100*(1-d$industria[i]/d$industria[i-lag]))
  a <- x[1:204,]
  z <- scale(x,center=colMeans(a),scale=apply(a,2,sd)*sqrt(203/204))
  cc <- kmeans(z[1:204,],matrix(c(-1,1,-1,1),2),iter.max=100,algorithm="Lloyd")$centers
  cc <- cc[order(rowSums(cc)),]
  dir <- cc[2,]-cc[1,]
  s <- drop(sweep(z,2,colMeans(cc)) %*% dir)/sqrt(sum(dir^2))
  supera <- s>(nivel-1)/2
  aviso <- supera & (persistencia==1 | c(FALSE,head(supera,-1)))
  if(mensual) return(as.integer(aviso))
  idx <- d$mes[i]>=paste0(desde,"-01")
  c(tabulate((4-2*aviso-d$recesion[i])[idx],4),as.vector(t(cc)))
}
`;
export function replicaCiclo([lag,nivel,persistencia,desde],ficha=0){
  const cab=["VP FP FN VN centro0_paro centro0_ind centro1_paro centro1_ind","grupo nivel VP FP","grupo corte antes despues"][ficha];
  return programa("FRED · BLS, Board of Governors, NBER y Claudia Sahm · UNRATE, INDPRO, USREC, SAHMCURRENT y SAHMREALTIME",csv,cab,
`${pythonCiclo}${ficha===1?`for g,lag in enumerate([1,3,6]):
    for k in range(7): print(g,k,*evaluar(lag,1+(k-2)/2,1,2007)[:2])`:ficha===2?`for g,y in enumerate([2007,2018,2020]):
    a = [v for f,v in zip(filas,u) if y<=int(f[0][:4])<y+4]
    def sc(x): return sum((v-mean(x))**2 for v in x)
    cortes = range(6,43)
    mejor = min(cortes,key=lambda k:sc(a[:k])+sc(a[k:]))
    for k in cortes: print(g,k,mean(a[:k]),mean(a[k:]))`:`print(*evaluar(${[lag,nivel,persistencia,desde]}))`}`,
`${rCiclo}${ficha===1?`for(g in 0:2) for(k in 0:6)
  cat(g,k,evaluar(c(1,3,6)[g+1],1+(k-2)/2,1,2007)[1:2],"\\n")`:ficha===2?`for(g in 0:2){
  y <- c(2007,2018,2020)[g+1]
  a <- d$paro[as.numeric(substr(d$mes,1,4)) %in% (y:(y+3))]
  sc <- function(x) sum((x-mean(x))^2)
  cortes <- 6:42
  mejor <- cortes[which.min(sapply(cortes,function(k) sc(head(a,k))+sc(tail(a,-k))))]
  for(k in cortes) cat(g,k,mean(head(a,k)),mean(tail(a,-k)),"\\n")
}`:`cat(evaluar(${[lag,nivel,persistencia,desde]}),"\\n")`}`);
}
export function estudioCiclo(config){
  const {filas,matriz,c,mu,sd,umbral}=evaluar(config);
  const [vp,fp,fn,vn]=matriz;
  const pct=(x,y)=>y?fmt(100*x/y)+" %":"Sin avisos";
  const primera=filas.findIndex(f=>f[3]);
  const episodios=filas.flatMap((inicio,j)=>{
    if(!inicio[3]||filas[j-1]?.[3])return [];
    const f=[];
    for(let i=j;filas[i]?.[3];i++)f.push(filas[i]);
    return [[inicio[0],f.at(-1)[0],f.find(a=>a[2])?.[0]??"Ninguno",f.filter(a=>a[2]).length+" de "+f.length]];
  });
  return {
    clasificacion:filas,vector:[...matriz,...c.flat()],fuente:"Estados Unidos · 1989–2024. Series mensuales de FRED. Paro del BLS y producción industrial de la Reserva Federal, con ajuste estacional. Cronología USREC basada en el NBER.",
    links:[...fuentesCiclo.slice(0,4).map(f=>f.slice(0,2)),
      ["Sahm · Serie revisada","https://fred.stlouisfed.org/series/SAHMCURRENT"],
      ["Sahm · Tiempo real","https://fred.stlouisfed.org/series/SAHMREALTIME"]],
    contexto:"Entrena dos grupos con los 204 meses de 1990 a 2006. La cronología solo interviene al evaluar las reglas. Modifica el horizonte del cambio, el umbral y la confirmación. ¿Aceptarías dos falsas alarmas para recuperar un mes omitido?",
    hipotesis:"¿Qué pasará en una recesión de dos meses si exiges confirmación?",
    cifras:[["Meses detectados",vp+" de "+(vp+fn)],["Falsas alarmas",String(fp)],["Sensibilidad",pct(vp,vp+fn)],["Precisión de las alertas",pct(vp,vp+fp)]],
    leyenda:"Coste de dos reglas · cada omisión vale dos falsas alarmas",
    barras:[["Modelo",fp+2*fn],["Nunca avisar",2*(vp+fn)]],unidad:"puntos",
    lectura:"Acertarías el "+pct(vn+fp,filas.length)+" de los meses sin emitir una sola alerta. Con tu regla aciertas el "+pct(vp+vn,filas.length)+". Con el coste propuesto, "+(fp===2*vp?"empatan las dos estrategias.":fp<2*vp?"sale mejor usar el modelo.":"sale mejor no avisar nunca."),
    tablas:[{titulo:"Matriz de confusión mensual",cab:["Decisión","Recesión","Expansión"],filas:[["Aviso",vp,fp],["Sin aviso",fn,vn]]},
      {titulo:"Cobertura por episodio",cab:["Inicio","Fin","Primer aviso dentro","Cobertura"],filas:episodios}],
    detalle:"Señal y persistencia",perfil:filas.map(([t,x,a,y])=>[t+(y?" · recesión":" · expansión")+(a?" · aviso":""),x,umbral]),indiceInicial:primera,
    etiquetas:["Distancia firmada","Umbral"],eje:"Distancia a la frontera entre grupos en unidades estandarizadas. Recorre los meses para comprobar los avisos.",
    explicacion:["La distancia es positiva cuando el mes queda más cerca del centro de deterioro. El valor extremo de abril de 2020 comprime el resto del gráfico. Consulta el detalle con el cursor.",
      "El aviso exige superar estrictamente el umbral uno o dos meses consecutivos. Con dos meses se marca el segundo y los siguientes mientras se mantenga la señal. Se conserva el mes anterior al inicio de evaluación.",
      "Una alerta en diciembre de 2007 cuenta como falsa aunque preceda a una contracción. Cambiar la definición a alerta adelantada exigiría fijar otro horizonte y repetir la evaluación."],
    datos:[{titulo:"Ajuste de 1990 a 2006",cab:["Variable","Media","Desv. típica","Centro favorable (z)","Deterioro (z)"],filas:["Δ paro (pp)","Caída industrial (%)"].map((t,j)=>[t,...[mu[j],sd[j],c[0][j],c[1][j]].map(x=>fmt(x,4))])}],
    tituloEjemplo:"Caso resuelto · El coste de acertar todos los meses recesivos",
    ejemplo:"Con cambios a tres meses, umbral cero y un mes de confirmación, en 2007–2024 hay 20 aciertos recesivos y 43 falsas alarmas. La sensibilidad es 100 %, pero solo 20 de 63 avisos coinciden con la cronología.",
    limite:"Ejercicio retrospectivo con series revisadas y pocos episodios. El modelo clasifica el mes observado. No incorpora los calendarios de publicación ni mide la capacidad de anticipar una recesión en tiempo real.",
    metodo:["Calcula paro actual menos rezagado y 100 × (1 − índice actual / rezagado). Usa 1989 para los retardos y normaliza con desviación poblacional del entrenamiento.",
      "Lloyd con centros iniciales (−1, −1) y (1, 1). Ordena por suma de coordenadas. Divide la diferencia de distancias cuadráticas (favorable menos deterioro) por el doble de la distancia entre centros.",
      "Salida de los programas en orden VP, FP, FN, VN y dos pares de coordenadas. USREC marca desde el mes siguiente al pico hasta el valle, ambos incluidos. El coste 2 a 1 es un supuesto del ejercicio."],
    csv:"mes,distancia,aviso,usrec\n"+filas.map(f=>f.join(",")).join("\n"),nombreCSV:"clasificacion-mensual.csv",textoCSV:"Descargar la clasificación por mes",archivos:replicaCiclo(config),
    preguntas:[["¿Cuántos meses recesivos quedan sin aviso?",fn,"Localiza la fila sin aviso y la columna de recesión."],["¿Cuántos puntos cuesta tu regla?",fp+2*fn,"Suma falsas alarmas y dos veces las omisiones."]],
    reto:"Compara la primera señal de Sahm con ambas ediciones. Explica por qué el coste de clasificar meses puede penalizar una regla diseñada para detectar el comienzo de un episodio.",
    siguiente:["#/ficha/22.13","Reconstruir los centros"],otro:["#/ficha/23.13","Localizar un cambio de media"]
  };
}
