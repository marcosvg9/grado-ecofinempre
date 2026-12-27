import {decision,inditex} from "../../avanzado/decisiones.js";

export default decision("9.13",{
  requiere:"9.04 Estrategia competitiva · 9.06 Dirección de personas · 6.07 Rentabilidad",
  texto:[
    "Una dirección comercial cumple el objetivo de margen reduciendo el personal de atención. El trimestre cierra bien, pero aumentan las incidencias y varios clientes dejan de comprar. ¿Qué señales habrían alertado del deterioro antes de observar la caída de ventas?",
    "El **cuadro de mando integral** conecta objetivos financieros, de clientes, de procesos y de aprendizaje. Formula una hipótesis que se pueda refutar. Por ejemplo, la formación en preparación de pedidos debería reducir errores, mejorar las entregas y retener clientes. Cada flecha requiere un indicador, un plazo y una comparación.",
    "Para cada indicador documenta responsable, fuente, frecuencia, denominador, fecha de corte y tratamiento de devoluciones y datos ausentes. Si solo se computan pedidos entregados, retrasar indefinidamente una entrega difícil podría mejorar el indicador. Cuenta los pedidos comprometidos para el periodo.",
    "Un indicador adelantado puede ser manipulable y uno de resultado puede llegar tarde. Combina ambos. Antes de asociar una prima a la entrega puntual, impide modificar sin registro la fecha prometida y audita una muestra de incidencias."
  ],
  metodo:"Normalización, pesos y condiciones mínimas",
  modelo:[
    "Para una magnitud positiva con objetivo T y valor V, una regla posible es puntuar con 100 × V/T hasta un máximo de 100. Define explícitamente el suelo si hay pérdidas. Si un valor menor es preferible, como los defectos, diseña una escala en sentido inverso con tratamiento específico del cero.",
    "En este caso la perspectiva financiera usa el margen antes de impuestos, 100 × beneficio antes de impuestos / ventas. La meta es el 20 %. En el dominio positivo del taller la puntuación financiera es el mínimo entre 100 y cinco veces el margen porcentual.",
    "La nota agrega finanzas al 40 %, clientes al 25 %, procesos al 20 % y aprendizaje al 15 %. Las tres últimas dimensiones entran directamente como porcentajes de éxito. Un punto adicional de puntualidad suma 0,25 puntos al total.",
    "La regla para activar la prima exige una nota de al menos 90 y puntualidad de al menos 95 %. Ese requisito hace que una dimensión crítica no sea compensable. Fija las metas antes de observar resultados y revisa cómo cambia la clasificación con otras ponderaciones."
  ],
  caso:"El promedio supera el objetivo, el servicio falla",
  pasos:[
    ["Normaliza","Una división vende 500 M€ y genera 95 M€ antes de impuestos. Su margen es 19 % y alcanza 95 puntos en finanzas."],
    ["Pondera","Con puntualidad 92 %, pedidos sin errores 96 % y certificación del personal 88 %, la nota es 0,40 × 95 + 0,25 × 92 + 0,20 × 96 + 0,15 × 88 = 93,4."],
    ["Aplica el mínimo","El promedio supera 90, pero la puntualidad queda tres puntos por debajo de lo exigido. En 1.000 pedidos comprometidos harían falta 30 entregas puntuales adicionales para cumplir, a denominador fijo."]
  ],
  taller:"Diseñar una prima sin premiar el deterioro del servicio",
  marco:"Calcula el margen antes de impuestos sobre ventas. Puntúa finanzas con cinco veces ese porcentaje y un techo de 100. Pondera finanzas, puntualidad, pedidos sin error y certificación con 40 %, 25 %, 20 % y 15 %. Para la prima exige nota ≥ 90 y puntualidad ≥ 95 %.",
  pregunta:"¿Permiten estas notas comparar la gestión real de los formatos?",
  respuesta:"Solo ventas y beneficio son observados. Los indicadores operativos, las metas y los pesos son supuestos. Una evaluación real también exigiría controlar diferencias de mercados, madurez, canales y asignación de costes.",
  datos:{filas:[["Zara",96,27778,5407,90,80],["Bershka",98,2930,548,95,85],["Oysho",92,831,146,94,95]],
    fuente:"Inditex · ventas y beneficio antes de impuestos por formato en 2024. Zara incluye Zara Home. Todos los porcentajes operativos y criterios de prima son ficticios.",enlaces:[inditex]},
  entradas:"Entregas puntuales (%)|Ventas (M€)|Beneficio antes de impuestos (M€)|Sin error (%)|Certificación (%)",
  salidas:"Margen antes de impuestos (%)|Puntuación sobre 100",
  formulas:"100*z/y|0.4*min(100,5*a)+0.25*x+0.2*w+0.15*u",
  calcular:(x,y,z,w,u)=>{const a=100*z/y;return [a,.4*Math.min(100,5*a)+.25*x+.2*w+.15*u];},
  control:["Entregas puntuales","%",70,100,(a,b,x)=>b<90?"Falta alcanzar la nota mínima. Comprueba también el umbral de servicio.":x<95?"La nota alcanza 90. El mínimo de servicio sigue impidiendo la prima.":"Se cumplen ambos criterios. Antes de pagar, audita las fechas y los pedidos excluidos."],
  experimento:"Localiza la primera tasa de puntualidad que activa la prima. Comprueba ambos requisitos por separado.",
  encargo:"En el escenario de Oysho, un directivo propone elevar el peso financiero para justificar la prima sin cambiar las entregas. Responde al comité y plantea una prueba de calidad de los datos.",
  dictamen:"Con 146/831 el margen es 17,57 % y la puntuación 91,19. Aun cambiando los pesos, el 92 % de puntualidad incumple el mínimo. Al llegar al 95 %, la nota sube a 91,94. Compararía la primera fecha comprometida y la fecha real para todos los pedidos vencidos, incluidos los pendientes.",
  errores:[["Mezclar margen y puntuación","Un margen del 18 % equivale a 90 puntos con la meta del 20 %."],["Contar dos veces un resultado","Si entrega puntual y entrega sin error se solapan, mide su correlación y revisa el peso conjunto."],["Atribuir causalidad a una mejora simultánea","El cambio de clientela puede mover todos los indicadores. Compara centros con y sin intervención y revisa las tendencias previas."]],
  puente:"Al comparar empresas, el resultado antes de impuestos incorpora financiación y otras partidas. En 12.03 el excedente de explotación se obtiene en otra cuenta. Para analizar productividad usa VAB y horas con el mismo perímetro.",
  preguntas:[
    ["¿Qué diferencia un indicador adelantado de uno de resultado?","El primero anticipa un mecanismo esperado, como la formación. El segundo mide la consecuencia observada, como la retención. La relación debe contrastarse."],
    ["¿Qué se pierde al limitar la perspectiva financiera a cien puntos?","Se deja de distinguir entre márgenes superiores a la meta, a cambio de limitar cuánto pueden compensar fallos de otras dimensiones."],
    ["¿Cómo puede manipularse una tasa de puntualidad?","Cambiando a posteriori la fecha prometida o excluyendo pedidos aún pendientes. Conserva el compromiso original y el universo de vencimientos."],
    ["¿Por qué conviene separar evaluación y causalidad?","El cuadro describe el cumplimiento de metas. Para atribuir una mejora a una medida hace falta estimar qué habría sucedido en su ausencia."]
  ],
  test:[
    ["Con objetivo de margen del 20 % y margen observado del 16 %, la puntuación financiera es…",0,["80","100 × 16/20."],["16","Es el porcentaje bruto."],["125","Has invertido la ratio."],["96","Has restado puntos a cien."]],
    ["Si la puntualidad gana cuatro puntos y pesa el 25 %, la nota sube…",2,["Cuatro puntos","Ignora el peso."],["Un cuarto de punto","Solo ponderas un punto."],["Un punto","4 × 0,25."],["Dieciséis puntos","Has dividido por el peso."]],
    ["Con nota 96 y servicio 94 %, el sistema de la ficha…",3,["Paga por superar 90","Falta el servicio mínimo."],["Promedia 96 y 94","No se promedian las condiciones."],["Paga un 94 %","No hay pago proporcional."],["Retiene la prima","Se exigen ambos mínimos."]],
    ["¿Qué denominador reduce el sesgo por pedidos pendientes?",1,["Entregas terminadas","Deja fuera las pendientes."],["Pedidos que vencían","Incluye todos los compromisos del periodo."],["Pedidos sin incidencias","Descarta precisamente los fallos."],["Ventas facturadas","Mezcla dinero con pedidos."]]
  ],
  fuentes:[["Kaplan y Norton · The Balanced Scorecard","https://hbr.org/2005/07/the-balanced-scorecard-measures-that-drive-performance","Cuatro perspectivas de desempeño. Las reglas de puntuación y los umbrales son propios del ejercicio."]]
});
