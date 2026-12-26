import {caso,ficha} from "../../avanzado/curso.js";

export default ficha("10.15",{
  titulo:"Empleo en Contabilidad Nacional · de la EPA y la afiliación a la CNTR",
  requiere:"10.02 Mercado de trabajo español · 10.07 Producción, VAB y PIB",
  nucleo:"Una persona puede aportar dos puestos, menos de un equivalente a tiempo completo y cero horas en una semana de vacaciones. La unidad elegida determina la historia que cuenta el empleo.",
  objetivo:"Conciliar fuentes con perímetros distintos y explicar por qué la productividad por hora puede divergir de la productividad por puesto equivalente.",
  texto:[
    "**Personas.** Una persona ocupada se cuenta una vez en el total, aunque trabaje para dos empleadores. Al clasificarla por actividad importa su puesto principal. Un puesto es la relación, explícita o implícita, entre una persona y una unidad productora para realizar un trabajo. Incluye puestos por cuenta propia. Una vacante sin cubrir queda fuera.",
    "**Concepto nacional e interior.** El primero sigue a las personas residentes. El interior sigue el empleo de las unidades productoras residentes que genera el PIB. Un residente en España que trabaja para una unidad residente en Francia puede figurar en la EPA española sin aportar empleo interior español. El caso inverso incorpora trabajo de un no residente. Comprueba la residencia de la unidad productiva, sobre todo con establecimientos permanentes y teletrabajo transfronterizo.",
    "**Horas efectivas.** Incluye trabajo ordinario, horas extraordinarias incluso sin pago, preparación, mantenimiento y pausas breves. Excluye vacaciones, enfermedad sin trabajo, desplazamiento habitual al centro y pausas principales de comida. Un asalariado de baja puede conservar su vínculo y cobrar sin aportar horas durante la ausencia. Distingue horas habituales, pagadas y efectivas.",
    "**Equivalentes a tiempo completo (ETC).** Expresan el volumen de trabajo en unidades de jornada completa. El SEC relaciona las horas totales con las horas medias de los puestos a tiempo completo en un periodo comparable. Un puesto al 50 % durante todo el año y uno a jornada completa durante medio año pueden aportar el mismo ETC anual. Examina la rama, el tipo de relación y la referencia temporal antes de usar una jornada patrón."
  ],
  metodo:"Puente de fuentes y descomposición del volumen",
  modelo:[
    "**1. Alinea la población.** La EPA parte de personas residentes en viviendas familiares y de semanas de referencia. Para pasar al concepto interior revisa no residentes que trabajan para unidades residentes, residentes ligados exclusivamente a unidades no residentes y colectivos fuera del marco de la encuesta. En pluriempleo internacional haz el ajuste puesto a puesto y deduplica al contar personas.",
    "**2. Alinea las relaciones.** La afiliación en alta puede recoger varias situaciones por persona. Distingue media del mes y último día, regímenes, mutualidades, empleos secundarios y diferencias de actividad del centro. Para el trimestre agrega las observaciones con el calendario adecuado. Dos altas sucesivas no equivalen a dos puestos simultáneos durante todo el trimestre.",
    "**3. Integra.** Construye una tabla por rama y situación profesional con personas, puestos, ETC y horas. Contrasta los cocientes con la jornada, ausencias y fuentes de empresas. Documenta cada corrección y preserva los totales anuales compatibles. La CNTR es una estadística de síntesis. Una diferencia residual de fuentes no identifica por sí sola el empleo no observado.",
    "**4. Descompón.** Con N personas, J puestos, E equivalentes y H horas, H = N × (J/N) × (E/J) × (H/E). El cambio en logaritmos suma las cuatro contribuciones si los niveles son positivos. H/E observado es una razón agregada sensible a composición, calendario y ajuste. No equivale necesariamente a la jornada contractual de un trabajador."
  ],
  caso:"Del residente al puesto interior",
  pasos:[
    ["Fija el universo","Supuesto docente con 1.000 residentes ocupados. De ellos, 30 solo trabajan para productores no residentes. Entran 20 no residentes a trabajar para productores residentes. Sin otros ajustes, hay 990 personas interiores."],
    ["Cuenta relaciones","Cincuenta personas interiores tienen un segundo puesto. Hay 1.040 puestos. Una fuente administrativa con 1.010 altas comparables deja 30 relaciones por investigar. Antes de imputar, verifica cobertura, duplicidades y fecha."],
    ["Convierte a volumen","Hay 800 puestos de 400 horas y 240 de 200. El total suma 368.000 horas y equivale a 920 ETC con patrón de 400 horas. El cociente horas por persona es 371,72. Mantén separadas las tres unidades de recuento."]
  ],
  aplicacion:"España · lectura de la publicación de 2026T3",
  analisis:[
    ["Compara en bruto","La EPA registra 22.852,6 miles de ocupados y la CNTR sin ajustar 23.557,7 miles de personas. La diferencia es 705,1 miles de personas. Sustituir en esa resta las personas de CNTR por sus puestos añadiría otros 496,2 miles por el propio cambio de unidad."],
    ["Elige la serie","Para el análisis coyuntural usa la serie ajustada de estacionalidad y calendario en ambos trimestres. En 2026T3 hay 23.795,3 miles de puestos y 9.509.930,6 miles de horas. Las escalas se cancelan y se obtienen 399,66 horas por puesto durante el trimestre."],
    ["Interpreta","Respecto a 2025T3, las horas ajustadas aumentan un 2,23 % y los ETC un 1,57 %. El cociente H/E crece un 0,65 %. El mismo PIB en volumen tendrá una tasa de productividad por hora inferior a la calculada por ETC. La diferencia exacta se obtiene dividiendo factores."]
  ],
  casos:[
    caso("Perímetro","Partes de 2.000 residentes ocupados. Trabajan solo para unidades no residentes 45. Se incorporan 32 no residentes y existen 78 segundos puestos interiores. Sin otras diferencias, calcula personas y puestos interiores.",
      ["Personas",1987,"Resta las salidas y suma las entradas."],["Puestos",2065,"Añade los empleos secundarios una vez."],"Primero delimita productores y después cuenta relaciones.","2.000 − 45 + 32 = 1.987 personas.","Con los 78 empleos adicionales hay 2.065 puestos."),
    caso("Horas efectivas","En 100 puestos se prevén 400 horas por puesto. Se pierden 2.000 por vacaciones y 800 por enfermedad. Se realizan 400 horas extra pagadas y 200 sin pagar. El patrón efectivo comparable es 420 horas.",
      ["Horas efectivas",37800,"Incluye las dos clases de horas extra."],["ETC",90,"Usa el patrón efectivo de 420."],"El programa de trabajo y la referencia de jornada completa son datos distintos.","40.000 − 2.000 − 800 + 600 = 37.800 horas.","37.800 / 420 = 90 ETC. El hecho de cobrar una ausencia no la convierte en trabajo efectivo."),
    caso("CNTR ajustada","En 2026T3 la CNTR registra 23.201,7 miles de personas, 23.795,3 de puestos, 21.301,1 de ETC y 9.509.930,6 miles de horas. Calcula la intensidad de pluriempleo en puestos por cada 100 personas y las horas por ETC.",
      ["Puestos por 100 personas",100*23795.3/23201.7,"Multiplica puestos/personas por 100."],["Horas por ETC",9509930.6/21301.1,"Usa los equivalentes como divisor."],"Trabaja con la misma serie ajustada.","Se obtienen 102,56 puestos por 100 personas. Los puestos adicionales pueden concentrarse en una misma persona.","Las 446,45 horas por ETC son una media agregada del trimestre.")
  ],
  practica:"Jornada, pluriempleo y productividad",archivo:"empleo-cntr",
  encargo:"Reproduce los tres cocientes para ambas series. Redacta una nota de coyuntura de 100 palabras que explique el efecto del calendario y qué información haría falta para separar composición y jornada. Identifica la edición y la unidad en cada cifra.",
  datos:[["Serie","Personas","Puestos","ETC","Horas"],[["2025T3 bruta","23.092,9","23.594,5","21.294,0","8.677.093,3"],["2026T3 bruta","23.557,7","24.053,9","21.635,7","8.877.020,3"],["2025T3 ajustada","22.776,7","23.360,7","20.972,2","9.302.210,1"],["2026T3 ajustada","23.201,7","23.795,3","21.301,1","9.509.930,6"]],"INE, tabla 67827, ocupados totales de todas las ramas. Miles de unidades y miles de horas. Corte de diciembre de 2026."],
  resultado:"En 2026T3 las horas por puesto pasan de 369,05 en bruto a 399,66 en la serie ajustada. La diferencia incorpora estacionalidad y calendario. Para aislar la composición calcula horas por puesto por rama y agrega con pesos fijos de puestos.",
  errores:[["Restar afiliados de ocupados y llamar fraude al residuo","Sin igualar unidades, fechas y cobertura, el residuo mezcla varias causas."],["Sumar cuatro niveles trimestrales de ETC","Los puestos son niveles medios y las horas son un flujo. Para el año suma horas y usa una referencia anual coherente."],["Usar todos los ocupados en el coste salarial medio","Alinea D.1 con horas o ETC asalariados. Para productividad agregada incluye también el trabajo por cuenta propia."]],
  puente:"Vuelve a 10.09 para construir el CLU y a 21.04 para descomponer salarios. Con D.1 por ETC asalariado y PIB en volumen por ETC total, revisa cómo cambia cada cociente cuando la jornada evoluciona de forma desigual.",
  preguntas:[
    ["¿Puede una baja conservar un puesto con cero horas?","Sí, mientras persista el vínculo según los criterios aplicables. El trabajo efectivo se mide aparte."],
    ["¿Qué distingue el empleo interior del nacional?","La residencia de la unidad productora frente a la de la persona ocupada."],
    ["¿Cuándo aumenta J/N sin que aumente N?","Si personas ya ocupadas añaden puestos secundarios sin perder otros."],
    ["¿Qué investigarías si las horas suben más que los ETC?","La jornada de referencia, el peso de ramas, las ausencias y la coherencia de las series y sus ajustes."]],
  test:[
    ["Una persona tiene tres puestos interiores. ¿Qué aporta al recuento total?",1,["Tres personas","Se duplicaría al trabajador."],["Una persona y tres puestos","Hay tres relaciones y un individuo."],["Un ETC exacto","Faltan las horas."],["Tres ETC exactos","La jornada puede variar."]],
    ["¿Qué tiempo entra en las horas efectivas?",2,["Vacaciones pagadas","No hay prestación."],["Trayecto habitual al centro","Es desplazamiento personal."],["Preparación necesaria de maquinaria","Forma parte de la actividad."],["Baja médica sin trabajo","El vínculo no genera horas."]],
    ["Para calcular remuneración por hora asalariada, ¿qué divisor acompaña a D.1?",0,["Horas de asalariados","Comparte la cobertura laboral."],["Horas de autónomos","Tienen otra renta."],["Puestos totales","Falla unidad y cobertura."],["Población activa","Incluye a parados."]],
    ["Las horas aumentan un 5 % y los ETC un 2 %. ¿Cuánto cambia H/E?",3,["7 %","Has sumado tasas."],["3 % exacto","Es una aproximación."],["−2,86 %","Has invertido el cociente."],["2,94 %","1,05/1,02 − 1."]]],
  fuentes:[
    ["INE · CNTR, empleo por ramas","https://www.ine.es/jaxiT3/Tabla.htm?t=67827","Selecciona ocupados, total de ramas, dato base y las cuatro unidades."],
    ["INE · EPA, tercer trimestre de 2026","https://www.ine.es/dyngs/Prensa/es/EPA3T26.htm","Nivel de ocupación de la encuesta en el trimestre."],
    ["INE · Glosario de las cuentas nacionales","https://www.ine.es/daco/daco42/cne24/Glosario_vf_es.pdf#page=7","Empleo, puestos equivalentes y horas."],
    ["Seguridad Social · Afiliados en alta laboral","https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/EST8/EST11/2852","Alcance de las situaciones de alta y recuentos múltiples."],
    ["SEC 2010 · Capítulo 11","https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32013R0549","Población y empleo, conceptos interior y nacional."]]
});
