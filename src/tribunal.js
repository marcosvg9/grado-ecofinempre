import {inicial,edicionLocal} from "./cierre.js";
import {preguntas,criterios,corregirIntegrador} from "./integrador.js";
import {fmt,numero} from "./practica.js";

const buscar=(edicion,p)=>edicion.datos.find(d=>d.periodo===p);
const [a,b]=["2026T2","2026T3"].map(p=>buscar(edicionLocal,p));
const van=flujo=>-140+flujo/1.08+flujo/1.08**2+(flujo+10)/1.08**3;
const cntr="INE · CNTR de España, ajustada de estacionalidad y calendario";
export const casosTribunal={
  pib:{
    num:"01",area:"Macroeconomía y previsión",tiempo:35,
    titulo:"¿Se equivocó el equipo de previsión?",
    encargo:"El equipo anticipó un crecimiento trimestral del 0,50 % en 2026T3. Dirección lo compara con diciembre. Tu mandato era anticipar el avance de octubre. Reconstruye la diferencia y explica qué dicen el empleo y las rentas.",
    fuente:cntr,nota:inicial.etiqueta+" · "+edicionLocal.etiqueta+". PIB en volumen encadenado. El error se define como observado menos previsto.",
    tabla:[["Período","PIB oct. (índice)","PIB dic. (índice)","Horas dic. (miles)","D.1 dic. (M€)","ETC asal. dic. (miles)"],
      ...["2025T3","2026T2","2026T3"].map(p=>{
        const d=buscar(edicionLocal,p);
        return [p,buscar(inicial,p).volumen,d.volumen,d.horas,d.d1,d.etcAsa];
      })],decimales:[0,4,4,1,0,1],preguntas,
    informe:"Distingue error y revisión. Interpreta el PIB por hora y la remuneración media. Propón un criterio de evaluación para el próximo cierre.",
    pregunta:"Dirección quiere penalizar al equipo por toda la diferencia con diciembre. ¿Qué aceptarías y cómo cambiaría tu respuesta si el objetivo contractual fuese la segunda publicación?",
    modelo:"El avance superó la previsión en 0,1346 pp. La revisión añadió 0,0659 pp. Solo el primer tramo mide el error frente al objetivo pactado. El PIB por hora del conjunto de ocupados creció un 0,18 % trimestral y D.1 por ETC asalariado un 3,82 % interanual. Las poblaciones y frecuencias difieren. Estos cocientes no permiten atribuir el cambio de productividad a los salarios.",
    respuesta:"Con diciembre como objetivo computaría 0,2005 pp de error total. Mantendría la descomposición para explicar cuánto cambió el dato. Fijaría de antemano la edición objetivo y guardaría las previsiones fechadas para comparar varios trimestres.",
    criterios:[...criterios,"Defiendo la edición pactada con una cifra y explico qué cambia con otro objetivo.","Propongo cómo documentar y evaluar las previsiones futuras."],
    enlace:["#/laboratorio/datos/investigacion","Investigar las revisiones en el TFG"]
  },
  rentas:{
    num:"02",area:"Empleo y contabilidad nacional",tiempo:40,
    titulo:"¿Sube el coste por hora y baja el peso de las rentas?",
    encargo:"Prepara la reunión de cierre de 2026T3. El gabinete interpreta la caída del peso de D.1 en el PIB como una bajada de los salarios. Contrasta el titular con las horas asalariadas y la composición de D.1.",
    fuente:cntr,nota:edicionLocal.etiqueta+". Importes corrientes. D.11 recoge sueldos y salarios brutos y D.12, cotizaciones sociales a cargo de los empleadores. Usa las horas de los asalariados.",
    tabla:[["Período","PIB (M€)","D.1 (M€)","D.11 (M€)","D.12 (M€)","Horas asal. (miles)"],...[a,b].map(d=>[d.periodo,d.pib,d.d1,d.d11,d.d12,d.horasAsa])],decimales:[0,0,0,0,0,1],
    preguntas:[
      ["Aumento trimestral de D.1 (M€)","D.1 de T3 menos D.1 de T2. Verifica que coincide con la suma de los cambios en D.11 y D.12."],
      ["Aportación de D.11 al crecimiento trimestral de D.1 (pp)","Divide el cambio de D.11 por D.1 de T2 y multiplica por 100."],
      ["Aportación de D.12 al crecimiento trimestral de D.1 (pp)","Usa el mismo denominador. Ambas aportaciones suman la tasa de D.1."],
      ["D.1 por hora asalariada en T3 (€/hora)","Convierte millones y miles con 1.000 × D.1 / horas asalariadas."],
      ["Crecimiento trimestral de D.1 por hora asalariada (%)","Divide el cociente de T3 por el de T2, resta uno y multiplica por 100."],
      ["Cambio trimestral del peso de D.1 en el PIB (pp)","Calcula 100 × (D.1₃ / PIB₃ − D.1₂ / PIB₂), a precios corrientes."]
    ],
    metas:[b.d1-a.d1,100*(b.d11-a.d11)/a.d1,100*(b.d12-a.d12)/a.d1,1000*b.d1/b.horasAsa,100*(b.d1/a.d1*a.horasAsa/b.horasAsa-1),100*(b.d1/b.pib-a.d1/a.pib)],
    informe:"Escribe un titular alternativo. Reconcilia los componentes, el coste horario y el peso en el PIB. Señala una comprobación antes de publicar.",
    pregunta:"El gabinete propone sustituir las horas asalariadas por todas las horas y llamar al resultado «salario neto». ¿Qué dos errores introduciría? ¿Cómo comprobarías si ha cambiado la composición del empleo?",
    modelo:"La remuneración por hora asalariada sube un 0,49 % y el peso de D.1 baja 0,37 pp. Los 2.336 M€ adicionales se reparten entre sueldos (1.711 M€) y cotizaciones (625 M€). Sus aportaciones de 0,79 y 0,29 pp explican el crecimiento de D.1. El PIB nominal aumenta más deprisa. La remuneración alcanza 27,57 €/hora y puede variar por cambios en el peso de las ramas.",
    respuesta:"Las horas de autónomos quedarían en el denominador sin remuneración equivalente en D.1. Además, D.1 incluye cotizaciones empresariales y salarios brutos. Para medir el efecto composición compararía la media actual con otra que mantuviera fijos los pesos de horas asalariadas de T2 por rama.",
    criterios:["Compruebo D.1 = D.11 + D.12 y las dos aportaciones.","Explico por qué el PIB nominal y D.1 pueden crecer a ritmos distintos.","Doy el coste horario y su tasa con las unidades correctas.","Redacto un titular compatible con ambos resultados y una cautela.","Distingo asalariados de ocupados y remuneración de salario neto.","Describo una comparación por ramas manteniendo fijas las ponderaciones."],
    enlace:["#/laboratorio/investigacion/conciliacion","Conciliar la remuneración por ramas"]
  },
  empresa:{
    num:"03",area:"Finanzas y operaciones",tiempo:40,
    titulo:"¿Puede la fábrica permitirse automatizar?",
    encargo:"El consejo debe decidir hoy si automatiza una línea. El proyecto dura tres años. La maquinaria cuesta 130 mil euros y requiere otros 10 mil de circulante al inicio, recuperables íntegramente al final. No hay valor residual.",
    fuente:"Caso simulado · Presupuesto de la fábrica",
    nota:"Importes en miles de euros. Los flujos operativos se cobran al final de cada año, después de impuestos y antes de financiación. Descuenta al 8 % anual. La caja inicial es 170 y debe quedar un mínimo de 50. No hay otros movimientos iniciales.",
    tabla:[["Flujo (miles de €)","Hoy","Año 1","Año 2","Año 3"],["Maquinaria",-130,0,0,0],["Circulante",-10,0,0,10],["Operación base",0,55,55,55],["Operación adversa",0,40,40,40]],
    preguntas:[
      ["Desembolso inicial total en valor absoluto (miles de €)","Suma el coste del equipo y el circulante inicial."],
      ["Flujo final del año 3 en el escenario base (miles de €)","Al flujo operativo añade la recuperación del circulante."],
      ["VAN del escenario base (miles de €)","−140 + 55/1,08 + 55/1,08² + 65/1,08³."],
      ["VAN del escenario adverso (miles de €)","Sustituye 55 por 40 y conserva la recuperación de 10 en el último año."],
      ["Caja tras el desembolso, antes de financiar (miles de €)","Resta el desembolso inicial a la caja disponible."],
      ["Financiación mínima inicial para respetar la reserva (miles de €)","Calcula cuánto falta hasta el mínimo. No cuentes los cobros futuros."]
    ],metas:[140,65,van(55),van(40),30,20],
    informe:"Eleva una recomendación al consejo. Separa creación de valor, liquidez inmediata y riesgo operativo. Fija una condición verificable para firmar.",
    pregunta:"El banco ofrece una línea de 25 mil euros. ¿Queda resuelta la decisión? ¿Cuál es la probabilidad máxima del escenario adverso compatible con un VAN esperado no negativo si solo hay dos escenarios?",
    modelo:"Condicionaría la inversión a asegurar la liquidez y validar los pedidos. El VAN base es 9,68 mil euros y el adverso pierde 28,98 mil. Al invertir quedarían 30 mil en caja frente a la reserva de 50 mil. Hace falta conseguir al menos 20 mil hoy. La recuperación de circulante dentro de tres años no cubre esa brecha.",
    respuesta:"Una línea disponible hoy cubre el faltante inicial si sus costes inmediatos no consumen el margen. Revisaría intereses y vencimientos. A la tasa común del ejercicio, el umbral es VAN base dividido por la distancia entre ambos VAN, aproximadamente el 25,04 %. La línea por sí sola no protege frente a una caída de pedidos.",
    criterios:["Incluyo el circulante en la inversión y lo recupero una sola vez.","Comparo los VAN en la misma fecha y escala.","Cuantifico el faltante inicial sin anticipar cobros.","Condiciono la firma a una comprobación comercial concreta.","Explico qué resuelve la línea y qué riesgo persiste.","Planteo el VAN esperado y justifico el umbral de probabilidad."],
    enlace:["#/laboratorio/7.03","Practicar VAN y TIR"]
  },
  politica:{
    num:"04",area:"Econometría y sector público",tiempo:45,
    titulo:"¿Ampliamos el programa de inserción?",
    encargo:"Dos comarcas siguieron a sus propias cohortes de 500 personas sin bajas. Solo una ofreció formación a toda su cohorte después de la segunda medición. La comisión dispone de 120.000 € para repetir el programa y exige un coste máximo de 5.000 € por empleo adicional.",
    fuente:"Caso simulado · Personas ocupadas en cada cohorte",
    nota:"La primera edición también costó 120.000 €. Los intervalos entre mediciones son iguales. Compara el último período previo con el posterior. Usa el período anterior para comprobar la tendencia previa. Supón efectos constantes al repetir solo para el presupuesto.",
    tabla:[["Comarca","Dos períodos antes","Justo antes","Después","Personas"],["Con programa",200,220,275,500],["De comparación",210,225,250,500]],
    preguntas:[
      ["Cambio de la tasa de empleo tratada (pp)","100 × (275 − 220) / 500."],
      ["Cambio de la tasa de comparación (pp)","100 × (250 − 225) / 500."],
      ["Diferencia en diferencias, tratada menos comparación (pp)","Resta el cambio de la comarca de comparación al de la tratada."],
      ["Empleos adicionales estimados en la cohorte tratada","Multiplica el efecto expresado como proporción por 500."],
      ["Coste por empleo adicional estimado (€)","Divide el coste total por los empleos adicionales estimados, no por el aumento bruto."],
      ["Diferencia en diferencias entre los dos períodos previos (pp)","100 × [(220 − 200) − (225 − 210)] / 500."]
    ],metas:[11,5,6,30,4000,1],
    informe:"Recomienda ampliar, rediseñar o aplazar. Interpreta el contrafactual, evalúa el umbral presupuestario y señala una amenaza para la identificación.",
    pregunta:"Una nueva planta abrió solo en la comarca tratada justo después del curso. Si explicase 2 pp del diferencial, ¿seguirías cumpliendo el umbral? ¿Qué evidencia pedirías?",
    modelo:"Financiaría una réplica controlada. Sin programa y bajo tendencias paralelas, la tasa de empleo habría pasado del 44 % al 49 %. Observamos un 55 %. Los 6 pp equivalen a 30 empleos y 4.000 € por empleo. El diferencial previo de 1 pp aconseja estudiar más períodos. Con dos comarcas es difícil separar el efecto de shocks locales y medir la incertidumbre.",
    respuesta:"Al descontar 2 pp quedan 4 pp, equivalentes a 20 empleos adicionales y 6.000 € por empleo. Superan el límite. Pediría las fechas de apertura y contrataciones, más comarcas comparables y series previas. Es un análisis de sensibilidad, no una estimación del efecto de la planta.",
    criterios:["Construyo el contrafactual del 49 % y explicito tendencias paralelas.","Distingo empleos adicionales de la variación bruta.","Comparo el coste incremental con el umbral.","Interpreto la brecha previa con prudencia y fundamento la decisión.","Cuantifico el nuevo coste y reconsidero la recomendación.","Pido evidencia que permita investigar el shock local."],
    enlace:["#/laboratorio/investigacion/minimo","Replicar una evaluación de impacto"]
  }
};

export function evaluar(id,d){
  const caso=casosTribunal[id];
  const detalle=id==="pib"?corregirIntegrador(d.valores):caso.metas.map((meta,i)=>{
    const x=numero(d.valores[i]);
    return {meta,acierto:x!==null&&Math.abs(meta-x)<=.005000001};
  });
  const calculo=detalle.filter(r=>r.acierto).length;
  const informe=d.rubrica.slice(0,4).reduce((s,n)=>s+n/4,0);
  const defensa=d.rubrica.slice(4).reduce((s,n)=>s+n/2,0);
  return {detalle,calculo,informe,defensa,total:d.rubrica.includes(null)?null:calculo+informe+defensa};
}

export const fechaTribunal=ms=>new Date(ms).toLocaleString("es-ES",{dateStyle:"medium",timeStyle:"short"});
export function acta(id,d){
  const c=casosTribunal[id],r=evaluar(id,d);
  return [c.titulo,fechaTribunal(d.fecha),c.fuente,c.nota,
    "Cálculo automático · "+r.calculo+"/6",
    ...c.preguntas.map(([p,ayuda],i)=>[p,d.valores[i],r.detalle[i].acierto?"Correcto":"Revisar","Referencia "+fmt(r.detalle[i].meta,4),ayuda].join(" · ")),
    "Informe técnico",d.informe,"Referencia",c.modelo,"Defensa "+(d.modo==="oral"?"oral":"escrita"),c.pregunta,d.replica||"Exposición oral sin transcripción.",c.respuesta,
    "Autoevaluación · Informe "+fmt(r.informe)+"/2 · Defensa "+fmt(r.defensa)+"/2",...c.criterios.map((v,i)=>d.rubrica[i]+"/2 · "+v),
    "Nota orientativa · "+fmt(r.total)+"/10"].join("\n\n");
}
