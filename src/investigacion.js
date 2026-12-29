import {talleres} from "./talleresInvestigacion.js";
import {restaurantes,formacion} from "./datos/replicas.js";
import {archivo,fuentes} from "./avanzado/mesaPIB.js";

const leer=csv=>csv.split("\n").slice(1).map(l=>l.split(",").map(x=>x===""?null:Number(x)));
const locales=leer(restaurantes),nsw=leer(formacion);
const suma=a=>a.reduce((s,x)=>s+x,0);
const media=a=>suma(a)/a.length;
const varianza=a=>{const m=media(a);return suma(a.map(x=>(x-m)**2))/(a.length-1);};
const intervalo=(b,se)=>[b-1.96*se,b+1.96*se];

export function empleo(peso=.5,modo="panel"){
  if(!Number.isFinite(peso)||peso<0||peso>1||!["panel","cero","disponibles"].includes(modo))throw Error("Especificación de empleo inválida");
  function etc([ft,pt,ger]){
    return [ft,pt,ger].includes(null)?null:ft+ger+peso*pt;
  }
  const grupos=[1,0].map(g=>{
    const pares=locales.filter(r=>r[0]===g).map(r=>{
      const cerrado=r[1]===3||(modo==="cero"&&[2,4,5].includes(r[1]));
      return [etc(r.slice(2,5)),cerrado?0:etc(r.slice(5))];
    }).filter(p=>modo==="disponibles"||!p.includes(null));
    const [a,b]=[0,1].map(k=>pares.map(p=>p[k]).filter(x=>x!==null));
    const cambio=media(b)-media(a);
    const v=modo==="disponibles"?null:varianza(pares.map(([x,y])=>y-x))/pares.length;
    return {n1:a.length,n2:b.length,antes:media(a),despues:media(b),cambio,v};
  });
  const [nj,pa]=grupos,b=nj.cambio-pa.cambio;
  const se=modo==="disponibles"?null:Math.sqrt(nj.v+pa.v);
  return {grupos,b,se,ic:se===null?null:intervalo(b,se)};
}

export function ingresos(variable="re78",metodo="comun"){
  if(!["re78","re74","re75","cambio"].includes(variable)||!["comun","separada"].includes(metodo))throw Error("Contraste inválido");
  const grupos=[1,0].map(g=>{
    const vals=nsw.filter(r=>r[0]===g).map(([,a,b,c])=>({re74:a,re75:b,re78:c,cambio:c-b})[variable]);
    return {n:vals.length,m:media(vals),v:varianza(vals)};
  });
  const [t,c]=grupos,b=t.m-c.m;
  const sp=((t.n-1)*t.v+(c.n-1)*c.v)/(t.n+c.n-2);
  const se=Math.sqrt(metodo==="comun"?sp*(1/t.n+1/c.n):t.v/t.n+c.v/c.n);
  return {grupos,b,se,ic:intervalo(b,se)};
}

// Inventario de primeras publicaciones. Cada dato entra el día que se publicó.
export const series=["ICM","IPI","Avance","Segunda"];
export const eventos=archivo.flatMap(f=>{
  const urls=fuentes(f);
  return [[f.fechaICM,f.icm],[f.fechaIPI,f.ipi],[f.fechaAvance,f.avance],[f.fechaPosterior,f.posterior]]
    .map(([fecha,valor],k)=>({periodo:f.periodo,fecha,valor,k,url:urls[k]}));
}).sort((a,b)=>a.fecha.localeCompare(b.fecha));
export const fechas=[...new Set(eventos.map(e=>e.fecha))];
export function corte(fecha){
  if(!fechas.includes(fecha))throw Error("Corte fuera del archivo");
  const visibles=eventos.filter(e=>e.fecha<=fecha);
  const matriz=new Map();
  for(const e of visibles){
    if(!matriz.has(e.periodo))matriz.set(e.periodo,[null,null,null,null]);
    matriz.get(e.periodo)[e.k]=e;
  }
  const filas=Array.from(matriz,([periodo,datos])=>({periodo,datos}));
  const csv=["trimestre,fecha,serie,tasa_pct",...visibles.map(e=>[e.periodo,e.fecha,series[e.k],e.valor].join(","))].join("\n");
  return {visibles,filas,csv};
}

// La revisión media histórica solo usa segundas entregas anteriores al avance de cada trimestre.
export function revisiones(fecha,minimo=4){
  if(![3,4,5,6].includes(minimo))throw Error("Tamaño inicial inválido");
  const datos=corte(fecha);
  const pares=datos.filas.filter(f=>f.datos[3]).map(({periodo,datos:[,,a,b]})=>
    ({periodo,fecha:a.fecha,segunda:b.fecha,r:b.valor-a.valor}));
  const evaluacion=pares.flatMap(p=>{
    const previos=pares.filter(f=>f.segunda<p.fecha);
    return previos.length<minimo?[]:[{...p,n:previos.length,pronostico:media(previos.map(f=>f.r))}];
  });
  const mae=corregir=>evaluacion.length?media(evaluacion.map(f=>Math.abs(f.r-(corregir?f.pronostico:0)))):null;
  return {...datos,pares,evaluacion,promedio:pares.length?media(pares.map(f=>f.r)):null,mae0:mae(false),mae1:mae(true)};
}

import {nuevos} from "./estudiosCNTR.js";
export const estudios={
  minimo:{
    titulo:"Salario mínimo y empleo",tipo:"Réplica · Diferencias en diferencias",muestra:"410 restaurantes · 1992",
    encargo:"¿Cambió el empleo en Nueva Jersey respecto al este de Pensilvania tras la subida del salario mínimo?",
    referencia:"Card y Krueger (1994) · American Economic Review 84(4), 772–793 · Tabla 3, columna iii, filas 3–5.",
    fuentes:[["Artículo original","https://davidcard.berkeley.edu/papers/min-wage-ff-nj.pdf"],["Datos y diccionario","https://davidcard.berkeley.edu/data_sets"],["Archivo de Card (ZIP)","https://davidcard.berkeley.edu/data_sets/njmin.zip"]],
    fichas:["20.04","21.05","10.15"],proyecto:["#/laboratorio/simulaciones/politicas","Evaluar la temporalidad en España"],
    diccionario:"Una fila por local. nj vale 1 en Nueva Jersey y 0 en Pensilvania. ft, pt y ger cuentan empleados a tiempo completo, parcial y gerentes en cada ola. Una celda vacía indica ausencia de dato. estado2 codifica respuesta (1), negativa (0), cierre permanente (3) y temporal (2, 4 o 5).",
    instrucciones:"Conserva los locales con empleo en ambas olas. Cuenta los seis cierres permanentes como cero en la segunda y excluye los temporales. Calcula ETC = ft + ger + 0,5 × pt. Resta al cambio medio de Nueva Jersey el de Pensilvania. Calcula el error estándar con la varianza de los cambios de cada grupo.",
    preguntas:["¿Cuántos locales forman el panel?","¿Cuál es la diferencia de cambios en ETC por local?"],
    respuestas:[384,2.75],csv:restaurantes,
    extension:"¿Qué peso de los contratos parciales anularía la diferencia? Demuestra si existe entre cero y uno. Después explica qué dato de horas pedirías para sustituir esa convención.",
    amenaza:"Con una sola observación previa no puedes verificar tendencias paralelas. El peso de los parciales aproxima jornadas. No identifica horas efectivas ni convierte dos estados en muchas unidades de política independientes."
  },
  formacion:{
    titulo:"Formación e ingresos laborales",tipo:"Réplica · Asignación aleatoria",muestra:"445 participantes · 1974–1978",
    encargo:"¿Cuánto difieren los ingresos laborales medios de 1978 entre los grupos experimental y de control del programa National Supported Work?",
    referencia:"Dehejia y Wahba (1999) · Journal of the American Statistical Association 94(448), 1053–1062 · Tabla 3, fila NSW, columna 1.",
    fuentes:[["Artículo original","https://users.nber.org/~rdehejia/papers/dehejia_wahba_jasa.pdf"],["Muestra RE74","https://users.nber.org/~rdehejia/nswdata.html"],["Tratamiento","https://users.nber.org/~rdehejia/data/nswre74_treated.txt"],["Control","https://users.nber.org/~rdehejia/data/nswre74_control.txt"]],
    fichas:["20.01","20.03","20.08"],proyecto:["#/proyectos/reforma","Diseñar una evaluación con la EPA"],
    diccionario:"Cada fila corresponde a un participante de la submuestra masculina RE74. grupo vale 1 para tratamiento y 0 para control. re74, re75 y re78 son ingresos laborales en dólares de 1982. Los ceros se conservan. Se han omitido los atributos personales.",
    instrucciones:"Calcula la media de re78 en cada grupo y resta control a tratamiento. Para replicar el error estándar, combina las varianzas muestrales ponderadas por sus grados de libertad. Multiplica esa varianza común por (1/n₁ + 1/n₀) y extrae la raíz cuadrada.",
    preguntas:["¿Cuál es la diferencia de medias en dólares?","¿Qué error estándar obtienes con varianza común?"],
    respuestas:[1794.34240427027,632.853393623627],csv:formacion,
    extension:"Contrasta los niveles de 1978 con el cambio desde 1975. ¿Cuánto varía la diferencia y qué ocurre con su precisión? Propón un ajuste por ingresos previos que no fuerce un coeficiente de uno.",
    amenaza:"La comparación experimental se limita a la submuestra RE74. Una diferencia previa pequeña no acredita por sí sola el equilibrio de todas las covariables. Para reproducir el emparejamiento observacional se necesitarían otras muestras y variables."
  },
  nowcasting:{
    titulo:"Nowcasting del PIB español",tipo:"Frecuencias mixtas · U-MIDAS",muestra:"23 avances y un trimestre abierto",
    encargo:"¿Merece la pena esperar al segundo mes de industria y comercio para anticipar el avance del PIB?",
    referencia:"Aplicación docente a España basada en Foroni, Marcellino y Schumacher (2011). El objetivo es la primera tasa trimestral publicada por el INE.",
    fuentes:[["Documento sobre U-MIDAS","https://www.bundesbank.de/en/publications/research/discussion-papers/u-midas-midas-regressions-with-unrestricted-lag-polynomials-703636"],["Comparación de métodos","https://doi.org/10.1016/j.ijforecast.2013.01.010"]],
    fichas:["15.12","23.09","23.11","23.12"],proyecto:["#/laboratorio/investigacion/pib","Estudiar la revisión posterior del PIB"],
    diccionario:"El PIB mide la variación intertrimestral en volumen. El ICM recoge las ventas minoristas a precios constantes y el IPI, la producción industrial. Ambos entran como tasas mensuales. Todas las tasas están ajustadas de estacionalidad y calendario y se expresan en %. Los números 1 y 2 indican el mes dentro del trimestre.",
    instrucciones:"Usa 2023T4 como ejemplo previo. En octubre, el ICM cayó un 0,2 % y el IPI un 0,5 %. En noviembre, el ICM aumentó un 0,9 % y el IPI un 1,0 %. Calcula la media aritmética de las dos tasas de cada indicador, sin encadenarlas.",
    preguntas:["¿Qué señal media da el ICM en %?","¿Qué señal media da el IPI en %?"],
    respuestas:[0.35,0.25],
    solucion:"Comercio da (−0,2 + 0,9) / 2 = 0,35 %. Industria da (−0,5 + 1,0) / 2 = 0,25 %. Estas medias resumen la señal mensual. Para calcular la tasa trimestral del índice necesitarías los niveles de los dos trimestres completos.",
    extension:"Fija el corte y compara los errores de la ventana móvil y la expansiva. Repite con λ = 0 y λ = 10. Explica qué resultado cambia al perder los trimestres atípicos de 2021 y define cómo comprobarías tu regla con nuevos avances.",
    amenaza:"El archivo conserva primeras publicaciones redondeadas, con cambios de base y trimestres de recuperación excepcionales. La evaluación es corta. Elegir λ o la ventana después de ver los errores puede sobreajustar la comparación. Las aportaciones son predictivas y no identifican causalidad."
  },
  pib:{
    titulo:"El PIB tal como se publicó",tipo:"Aplicación española · Datos en tiempo real",muestra:"11 trimestres · 44 publicaciones",
    encargo:"Cuando se publica el avance del PIB, ¿mejora la previsión de la segunda entrega si sumas la revisión media conocida hasta ese día?",
    referencia:"Extensión propia a la CNTR española a partir de Mankiw y Shapiro (1986) y Croushore y Stark (1999). Los trabajos originales estudian datos de Estados Unidos.",
    fuentes:[["News or Noise?","https://www.nber.org/papers/w1939"],["A Real-Time Data Set for Macroeconomists","https://www.philadelphiafed.org/the-economy/macroeconomics/a-real-time-data-set-for-macroeconomists"]],
    fichas:["15.08","23.11","10.10"],proyecto:["#/laboratorio/datos/investigacion","Desarrollar el TFG sobre revisiones"],
    diccionario:"ICM e IPI son las tasas mensuales ajustadas del segundo mes del trimestre, en %. El avance y la segunda publicación recogen el crecimiento intertrimestral del PIB en volumen ajustado, en %. Se preserva la precisión de las notas del INE. Cada cifra enlaza con su publicación.",
    instrucciones:"Define revisión = segunda tasa − avance. Pronostica cero o la media de revisiones anteriores ya publicadas en la fecha del avance. Compara los errores absolutos medios (MAE) sobre los mismos trimestres. La prueba inicial exige cuatro revisiones previas.",
    preguntas:["¿Cuántos pares completos había el 30/10/2026?","¿Cuántos trimestres se pueden evaluar el 23/12/2026 con un mínimo de cuatro pares previos?"],
    respuestas:[10,7],
    extension:"Compara las ventanas iniciales de tres y seis observaciones. Repite sobre fechas comunes y explica cuánto de la diferencia se debe al cambio de muestra. Propón un criterio previo para elegir entre modelos.",
    amenaza:"Dos publicaciones por trimestre no reconstruyen toda la historia revisada. Hay pocas observaciones y las tasas se redondean a una décima. La segunda estimación también puede revisarse. El resultado no prueba eficiencia estadística."
  },
  ...nuevos,
  ...talleres
};
