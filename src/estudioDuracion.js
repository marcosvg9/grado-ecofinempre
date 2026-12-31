import {curva,duracion,fuenteParo,fuenteKM,fuenteCox} from "./avanzado/duracion.js";
import {replicaDuracion} from "./avanzado/replicaDuracion.js";
import {fmt} from "./avanzado/comun.js";

const etiquetas=["Sin solicitud","Con solicitud"];
const estados=["Se excluyen 102 episodios sin estado final marcado.","Se tratan los 102 estados sin marcar como censuras.","Se suponen reempleos en los 102 estados sin marcar."];
const porcent=x=>fmt(100*x)+" %";
const mediana=g=>g.find(f=>f.s<=.5)?.t*2||"Sin alcanzar";
export function estudioDuracion(config){
  const [h,r,e]=config;
  const {fin,grupos,ajustes,corte,vector}=duracion(config);
  const [a,b]=fin;
  const [global,primero,ultimo]=ajustes;
  const inicial=grupos.map(g=>g[0].n);
  const diferencia=b.area-a.area;
  const indices=Array.from({length:h+1},(_,i)=>i);
  const perfil=indices.map(i=>[i*2+" semanas",...grupos.map(g=>i?100*g[i-1].s:100)]);
  const riesgos=indices.map(i=>grupos.map(g=>g[i]?.n??0));
  const filas=grupos.flatMap((g,i)=>g.slice(0,h).map(f=>[i,2*f.t,f.n,f.d,f.c,f.u,f.s,f.se,f.area]));
  const filasCox=ajustes.map((z,i)=>[[0,0,corte*2][i]+"–"+(i===1?2*corte:2*h)+" semanas",fmt(z.hr,3),fmt(z.inf,3),fmt(z.sup,3)]);
  const pauta=primero.hr<ultimo.hr?"aumenta":"disminuye";
  const linea=grupos[0][1];
  const sensibilidad=["Excluir","Censurar","Tratar como reempleos"].map((nombre,j)=>{
    const [sin,con]=j===r?fin:[0,1].map(ui=>curva(ui,j)[h-1]);
    return [nombre+(j===r?" · actual":""),porcent(sin.s),porcent(con.s),fmt(con.area-sin.area)];
  });
  return {vector,perfil,riesgos,etiquetas,indiceInicial:Math.min(3,h),
    fuente:"McCall (1996) · UnempDur de Ecdat. 3.343 episodios sin empleo en una muestra histórica estadounidense. Las duraciones se registran en periodos de dos semanas.",
    links:[fuenteParo.slice(0,2),fuenteKM.slice(0,2),fuenteCox.slice(0,2)],
    contexto:"Hay 1.986 reempleos, 1.255 personas que seguían sin empleo al terminar su seguimiento y 102 casos sin estado marcado. Si alguien seguía sin empleo en la semana 12 y ahí acabó su seguimiento, sabemos que esperó al menos 12 semanas. Eso es censura por la derecha. Los 102 casos sin marcar son distintos porque ni siquiera conocemos su estado final. El evento es volver a trabajar, aunque la persona haya dejado después ese puesto. El seguimiento puede terminar antes de observar una salida. Se comparan quienes solicitaron la prestación por desempleo con quienes no la solicitaron. La base no acredita el cobro ni la búsqueda activa durante todo el episodio.",
    hipotesis:"¿Esperas que la distancia entre grupos se mantenga con las semanas? Anticipa qué ocurre si se cuentan como reempleos las observaciones incompletas.",
    cifras:[["Episodios incluidos",inicial[0]+inicial[1]],["Sin solicitud · S",porcent(a.s)],["Con solicitud · S",porcent(b.s)],["Razón de riesgos",fmt(global.hr,3)]],
    leyenda:"Semanas sin empleo hasta la semana "+2*h+" · media restringida",barras:fin.map((f,i)=>[etiquetas[i],f.area]),unidad:"sem.",escalaBarras:2*h,
    lectura:estados[r]+" A las "+2*h+" semanas, la diferencia en la probabilidad estimada de seguir sin empleo es de "+fmt(100*(b.s-a.s))+" puntos porcentuales. En este intervalo, quienes solicitaron acumulan en media "+fmt(diferencia)+" semanas más sin empleo.",
    tablas:[{titulo:"Tiempo hasta el reempleo · estimaciones de Kaplan–Meier",cab:["Grupo","Inicio","En riesgo al inicio del último intervalo","S al final","Error estándar (pp)","Mediana (sem.)"],filas:fin.map((f,i)=>[etiquetas[i],inicial[i],f.n,porcent(f.s),fmt(100*f.se),mediana(grupos[i].slice(0,h))])},
      {titulo:"Cox · con solicitud frente a sin solicitud · "+(e?"Efron":"Breslow"),cab:["Ventana","Razón","Límite inferior 95 %","Límite superior 95 %"],filas:filasCox},
      {titulo:"¿Qué cambia al reclasificar los 102 episodios dudosos? · Semana "+2*h,cab:["Regla","S sin solicitud","S con solicitud","Semanas adicionales de espera media con solicitud"],filas:sensibilidad}],
    detalle:"¿Cuándo cambia la velocidad de salida?",
    explicacion:["La curva baja al observar reempleos. Una censura reduce la población expuesta a partir del siguiente intervalo. Mueve el cursor para comparar el porcentaje que sigue sin empleo y cuántos episodios quedan en seguimiento.",
      "La razón de riesgos de salida "+pauta+" de "+fmt(primero.hr,3)+" en el primer tramo a "+fmt(ultimo.hr,3)+" en el segundo. Una razón menor que uno indica una intensidad estimada de reempleo más baja entre solicitantes. Los tramos sirven como diagnóstico exploratorio de proporcionalidad.",
      "En la tabla, n cuenta episodios al empezar el intervalo, d son reempleos y c son censuras. Cada salto de S utiliza la población en riesgo justo antes de procesar las salidas. Las últimas filas dependen de pocas observaciones si prolongas mucho el seguimiento."],
    eje:"Probabilidad estimada de seguir sin empleo · %",
    datos:[{titulo:"Reconstrucción por intervalos · sin solicitud y con solicitud",cab:["Semana","n sin","d sin","c sin","S sin","n con","d con","c con","S con"],
      filas:grupos[0].slice(0,h).map((f,i)=>[2*f.t,...grupos.flatMap(g=>[g[i].n,g[i].d,g[i].c,porcent(g[i].s)])])}],
    tituloEjemplo:"Reconstruye la semana 4 sin solicitud",
    ejemplo:"En la semana 2, S es "+porcent(linea.previo)+". Al comenzar el intervalo siguiente quedan "+linea.n+" personas. Se observan "+linea.d+" reempleos y "+linea.c+" censuras. Multiplica la supervivencia anterior sin redondear por (1 − "+linea.d+"/"+linea.n+") y obtendrás "+porcent(linea.s)+".",
    limite:"Las personas que solicitan la prestación pueden diferir en empleabilidad, elegibilidad y tiempo previo de búsqueda. La clasificación por solicitud podría incorporar información posterior al inicio. Este contraste describe asociaciones históricas y no estima el efecto de una reforma.",
    metodo:[
      "Se suman censor1, censor2 y censor3 como reempleos. El indicador censor4 marca que no se observó reempleo. Hay 49 casos sin indicador entre quienes no solicitaron y 53 entre quienes sí. Las recodificaciones son escenarios de sensibilidad, no límites estadísticos.",
      "Con censura independiente dentro de cada grupo y eventos al final del intervalo, S comienza en uno y se multiplica por 1 − d/n. El error estándar de Greenwood es S por la raíz de la suma de d/[n(n−d)]. La mediana es el primer extremo de intervalo donde S ≤ 0,5.",
      "La media restringida integra S desde cero hasta el horizonte. Se suman dos semanas por la supervivencia al inicio de cada intervalo. La posición exacta del reempleo dentro de las dos semanas se desconoce.",
      "Cox usa como única covariable la solicitud. Cada ventana conserva en el conjunto de riesgo a quienes siguen bajo observación. En los empates, Breslow reutiliza el denominador completo y Efron descuenta fracciones sucesivas del peso de quienes salen. Los intervalos de Wald usan la información observada del modelo. Los tiempos agrupados y una razón variable aconsejan contrastar también un modelo discreto.",
      "El CSV de entrada contiene los 28 intervalos por grupo, incluso después del corte. Los programas devuelven S, su error en proporción y la media restringida en semanas de cada grupo, seguidos de las tres razones y sus límites al 95 %. En el CSV de resultados la columna sin_estado informa de los registros originales ya tratados con la regla elegida."
    ],
    csv:["solicitud,semana,n,d,c,sin_estado,supervivencia,error_estandar,media_restringida",...filas.map(f=>f.join(","))].join("\n")+"\n",
    nombreCSV:"duracion-reempleo.csv",textoCSV:"Descargar la tabla de supervivencia",archivos:replicaDuracion(config),
    preguntas:[["¿Qué porcentaje estimado de solicitantes vuelve a trabajar hasta la semana "+2*h+"?",100*(1-b.s),"Resta a 100 la supervivencia porcentual con solicitud."],
      ["¿Cuántas semanas más sin empleo acumulan en media los solicitantes hasta el horizonte?",diferencia,"Resta las medias restringidas de los dos grupos, con solicitud menos sin solicitud. El CSV conserva los decimales."]],
    reto:"Compara las tres reglas para los 102 casos inciertos. Después cambia solo el tratamiento de empates. Explica qué cifras deberían permanecer idénticas y por qué.",
    siguiente:["#/ficha/21.12","Derivar el modelo de Cox"],otro:["#/ficha/21.11","Repasar Kaplan–Meier"]
  };
}
