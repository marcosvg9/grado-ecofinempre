import {decision} from "./decisiones.js";
import {programa} from "./programa.js";

const mit="https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/";
const scip="https://scipbook.readthedocs.io/en/latest/";
const bibliografia={
  agente:["Premio Nobel de Economía 2016 · Teoría de contratos","https://www.nobelprize.org/prizes/economic-sciences/2016/press-release/","Identifica las señales que informan sobre el esfuerzo y qué tareas puede desplazar una prima."],
  menu:["Stole · Contratos de autoselección","https://ocw.mit.edu/courses/14-124-microeconomic-theory-iv-spring-2017/pages/lecture-notes/","En la sección 3, reconstruye las restricciones de participación y de incentivos de los dos tipos."],
  subasta:["MIT · Mechanism Design II","https://ocw.mit.edu/courses/6-254-game-theory-with-engineering-applications-spring-2010/4bad561319453ce5c37ff094549c5486_MIT6_254S10_lec20.pdf","Compara el pago de Vickrey con la externalidad que el ganador impone a los demás."],
  dual:["MIT · Optimization",mit+"283796c9f0729a97f410a65ca4b70471_MIT2_854F16_Optimization.pdf#page=55","Formulación y sensibilidad de programas lineales."],
  entera:["OR-Tools · Optimización entera","https://developers.google.com/optimization/mip","Decisiones binarias y variables enteras."],
  bayes:["Bayes Rules! · Modelo beta-binomial","https://www.bayesrulesbook.com/chapter-3.html","Actualización de probabilidades en datos categóricos."],
  cadena:["Peng · Metropolis-Hastings","https://bookdown.org/rdpeng/advstatcomp/metropolis-hastings.html","Balance detallado, aceptación y propuestas."],
  cuantil:["Koenker · quantreg","https://cran.r-project.org/web/packages/quantreg/index.html","Estimación de cuantiles condicionales y métodos de inferencia."],
  poisson:["Penn State · Poisson Regression","https://online.stat.psu.edu/stat504/Lesson09","Regresión de recuentos y tasas con exposición."],
  colas:["MIT · Markov Processes and Queues",mit,"Modelos de llegadas, espera y capacidad."],
  lote:["MIT · Inventory",mit,"Demanda determinista, tamaño de lote e inventarios."],
  local:["SCIP · Facility location",scip+"flp.html","Costes de apertura, capacidad y asignación."],
  rutas:["SCIP · Transportation",scip+"intro.html","Formulación del problema de transporte y restricciones de flujo."]
};
// Tres lotes docentes, sin reclasificar las observaciones de trees.
export const lotes=[162,241,532.3];
export const volumenes=[10.3,10.3,10.2,16.4,18.8,19.7,15.6,18.2,22.6,19.9,24.2,21,21.4,21.3,19.1,22.2,33.8,27.4,25.7,24.9,34.5,31.7,36.3,38.3,42.6,55.4,55.7,58.3,51.5,51,77];
export const madera="R · trees. Volumen en pies cúbicos de 31 cerezos negros. L1 suma las filas 1–10, L2 las 11–20 y L3 las 21–31. Todos los parámetros de negocio son hipotéticos.";
export const admision="R · UCBAdmissions. Solicitudes de mujeres en los departamentos A, B y C de Berkeley en 1973. Parámetros previos docentes.";
export const roturas="R · warpbreaks. Roturas de hilo de lana A en nueve telares por tensión L, M y H. La ventana de observación es la misma.";
export const ciudades="R · eurodist. Distancias históricas por carretera en km. Pedidos, tarifas y límites son supuestos de planificación.";
export const baseR=k=>"https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/"+k+".html";

export function operacion(codigo,t){
  const [id,dataset,fuente,filas]=t.base;
  const ref="R datasets · "+dataset,url=baseR(dataset);
  const [taller,marco,pregunta,respuesta]=t.practica;
  const [entradas,salidas,formulas,calcular]=t.cuenta;
  const [caso,...pasos]=t.ejemplo;
  const [encargo,dictamen]=t.informe;
  const [metodo,...modelo]=t.teoria;
  const preguntas=t.dialogo.map(s=>s.split("|"));
  const test=t.examen.map(([q,k,...op])=>[q,k,...op.map(x=>x.split("|"))]);
  const errores=t.fallos.map(s=>s.split("|"));
  const ficha=decision(codigo,{...t,tituloPuente:"Aplicación en otra materia",caso,pasos,metodo,modelo,
    taller,marco,pregunta,respuesta,encargo,dictamen,entradas,salidas,formulas,calcular,
    datos:{filas,fuente,enlaces:[{ref,url}],expresiones:t.expresiones},
    preguntas,test,errores,fuentes:[bibliografia[id],[ref,url,fuente]]});
  if(t.balance){
    const modelos=ficha.secciones.flatMap(s=>s.contenido).find(b=>b.tipo==="escenarioCuentas").variantes;
    for(const [i,m] of modelos.entries()){
      const valores=filas[i].slice(2);
      m.balance=x=>t.balance(x,...valores);
      if(t.pujar)m.subasta=t.pujar(valores);
    }
  }
  if(codigo==="4.16"){
    const taller=ficha.secciones.flatMap(s=>s.contenido).find(b=>b.tipo==="seminario");
    for(const c of taller.casos)c.enunciado+=" Supón dos hipótesis con igual probabilidad previa. Usa D = y log(u/w) + (z−y) log((1−u)/(1−w)) y compara la evidencia completa con la potencia x/100.";
  }
  if(codigo==="4.17"){
    const orden=ingresos.map(x=>x.slice().sort((a,b)=>a-b).join(", "));
    const taller=ficha.secciones.flatMap(s=>s.contenido).find(b=>b.tipo==="seminario");
    for(const c of taller.casos)c.enunciado+=" Sur · "+orden[1]+". Nordeste · "+orden[0]+". Posición = techo(n × percentil / 100).";
  }
  return ficha;
}

export function programaCadena(csv){
  return programa("Berkeley · dos hipótesis de admisión con igual probabilidad inicial",csv,
    "Caso, probabilidad posterior alta (%), frecuencia simulada esperada a largo plazo (%) tras templar, frecuencia observada (%)",
    `from math import log,exp
from random import Random
rng = Random(1973)
for caso,*val in datos:
    x,y,z,w,u = map(float,val)
    odds = y*log(u/w)+(z-y)*log((1-u)/(1-w))
    p = lambda r: 100/(1+exp(-r))
    state = visits = 0
    for i in range(21000):
        if rng.random()<.5 and rng.random()<exp(min(0,(1-2*state)*odds*x/100)):
            state = 1-state
        if i>=1000: visits += state
    print(caso,p(odds),p(odds*x/100),visits/200)`,
    `set.seed(1973)
for(i in seq_len(nrow(d))){
  x <- d$x[i]
  score <- function(p) dbinom(d$y[i],d$z[i],p,log=TRUE)
  delta <- score(d$u[i])-score(d$w[i])
  state <- visits <- 0
  for(step in 1:21000){
    if(runif(1)<.5 && log(runif(1))<(1-2*state)*delta*x/100) state <- 1-state
    if(step>1000) visits <- visits+state
  }
  cat(d$caso[i],100*plogis(delta),100*plogis(delta*x/100),visits/200,"\\n")
}`);
}

export const ingresos=[
  [5348,3694,4755,4281,5237,4903,4449,4558,3907],
  [3624,3378,4809,4815,4091,3712,3545,5299,3098,3875,3983,3635,3821,4188,4701,3617]
];
export function cuantiles(p){
  const [ne,sur]=ingresos.map(x=>x.slice().sort((a,b)=>a-b)[Math.ceil(x.length*p/100)-1]);
  return [sur,ne-sur];
}
export function programaCuantil(csv){
  const tabla=csv.trim().split("\n").map((linea,i)=>linea+","+(i
    ?ingresos.flat().join(",")
    :ingresos.flatMap((g,k)=>g.map((_,j)=>(k?"Sur":"NE")+(j+1))).join(","))).join("\n");
  return programa("R · state.x77 · Income 1974 · state.region",tabla,"Caso, intercepto y pendiente regional en dólares",
    `from math import ceil
for caso,x,*val in datos:
    ne,sur = list(map(int,val[:9])),list(map(int,val[9:]))
    q = lambda g: sorted(g)[ceil(len(g)*float(x)/100)-1]
    print(caso,q(sur),q(ne)-q(sur))`,
    `for(i in seq_len(nrow(d))){
  q <- function(pref) quantile(unlist(d[i,startsWith(names(d),pref)]),probs=d$x[i]/100,type=1)
  cat(d$caso[i],q("Sur"),q("NE")-q("Sur"),"\\n")
}`);
}
