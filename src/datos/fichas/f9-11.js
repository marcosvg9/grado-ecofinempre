import {decision,inditex} from "../../avanzado/decisiones.js";

export default decision("9.11",{
  requiere:"6.05 Presupuestación y desviaciones · 9.09 Operaciones",
  texto:[
    "El comité recibe una noticia aparentemente favorable. Al alcanzar la mitad del plazo solo se ha gastado el 45 % del presupuesto. ¿Se ha ahorrado dinero o queda pendiente el trabajo más caro? Para contestar hay que medir qué se ha entregado, cuánto debía costar y qué tareas condicionan la fecha final.",
    "Descompón el proyecto en paquetes con un responsable, una condición verificable de aceptación y un presupuesto. En una instalación logística, recibir equipos, instalarlos y superar una prueba de carga son hitos diferentes. Fija sus ponderaciones antes de empezar para evitar adelantar artificialmente el progreso.",
    "En una red de precedencias sin restricciones adicionales, el inicio temprano de cada actividad es el máximo de los finales tempranos de sus predecesoras. Recorre la red hacia atrás desde el fin previsto, tomando el mínimo de los inicios tardíos de las sucesoras. La diferencia entre inicio tardío y temprano es la holgura total.",
    "El camino crítico determina la duración mínima con esas precedencias y recursos disponibles. Si dos tareas paralelas necesitan la misma grúa, hay que resolver el conflicto y recalcular la red antes de prometer la fecha."
  ],
  metodo:"PERT, valor ganado y coste al cierre",
  modelo:[
    "PERT aproxima la duración media de una tarea con (o + 4m + p)/6, donde o, m y p son las duraciones optimista, más probable y pesimista. La varianza aproximada es [(p−o)/6]². Sumar varianzas de una ruta supone independencia. La duración esperada del máximo de varias rutas puede exceder el máximo de sus medias.",
    "Fija una fecha de control. BAC es el presupuesto al finalizar. PV es el coste presupuestado del trabajo previsto hasta hoy, EV el del trabajo aceptado y AC el coste real incurrido. Los tres se expresan en las mismas unidades monetarias y con el mismo alcance.",
    "Las diferencias SV = EV − PV y CV = EV − AC miden desviación de programa y de coste. Los índices SPI = EV/PV y CPI = EV/AC requieren denominadores positivos. Un SPI inferior a uno alerta de retraso en valor presupuestado. Para estimar días de retraso revisa la red.",
    "Si persiste la eficiencia observada y CPI es positivo, el coste estimado al final es EAC = AC + (BAC − EV)/CPI = BAC/CPI. Si el exceso fue puntual y el resto se ejecutará al coste previsto, usa AC + BAC − EV. Documenta qué supuesto justifica cada previsión."
  ],
  caso:"Una obra y dos rutas de instalación",
  pasos:[
    ["Construye la red","Tras dos semanas de diseño se abren dos ramas paralelas. El montaje tiene estimaciones de 3, 5 y 7 semanas. La preparación informática dura cuatro. Al completar ambas hay una semana de pruebas."],
    ["Encuentra el cuello de botella","PERT da cinco semanas de montaje y varianza 4/9 semanas². Con esas duraciones, la red tarda 2 + máximo(5, 4) + 1 = 8 semanas. Informática tiene una semana de holgura."],
    ["Valora una aceleración","Acortar informática a dos semanas mantiene la fecha. Recortar dos semanas al montaje solo gana una, porque informática pasa a condicionar el inicio de las pruebas."]
  ],
  taller:"Revisión del programa logístico",
  marco:"Usa una anualidad del plan logístico como presupuesto hipotético de un proyecto. Los porcentajes de trabajo aceptado y previsto están ponderados por presupuesto. Calcula SV en millones y el coste final si se mantiene la eficiencia acumulada. Compara luego ese coste con el presupuesto.",
  pregunta:"¿Qué datos faltan para anunciar un retraso en semanas?",
  respuesta:"SV mide trabajo en dinero. Hay que localizar los paquetes pendientes, actualizar sus duraciones y comprobar holguras y recursos de las rutas que llegan a la puesta en marcha.",
  datos:{filas:[["Norte",40,900,405,50],["Centro",55,900,540,50],["Sur",65,900,540,70]],
    fuente:"Inditex · plan extraordinario de expansión logística, 900 M€ por ejercicio en 2024 y 2025. Los tres escenarios son alternativas ficticias para una anualidad. El avance y el coste incurrido son simulados.",enlaces:[inditex]},
  entradas:"Trabajo aceptado (%)|Presupuesto (M€)|Coste real (M€)|Trabajo previsto (%)",
  salidas:"Desviación SV (M€)|Coste final EAC (M€)",formulas:"y*(x-w)/100|100*z/x",
  calcular:(x,y,z,w)=>[y*(x-w)/100,z/(x/100)],
  control:["Avance aceptado","%",20,95,(a,b,x,y)=>(a<0?"Queda trabajo planificado sin completar. ":a>0?"El valor aceptado supera al previsto. ":"El avance coincide con el plan. ")+(b>y?"La eficiencia actual anticipa sobrecoste.":b<y?"El coste proyectado queda por debajo del presupuesto.":"El coste proyectado coincide con el presupuesto.")],
  experimento:"Mantén el coste incurrido fijo y cambia el avance certificado. Identifica los umbrales de plazo y de coste.",
  encargo:"En Norte, el responsable dice que gastar 405 M€ frente a 450 M€ previstos deja 45 M€ libres. Informa al comité y presenta dos escenarios de cierre.",
  dictamen:"Se han ganado 360 M€ frente a los 450 previstos. SV = −90 y CV = −45 M€. Si persiste el CPI de 0,889, el cierre asciende a 1.012,5 M€. Si el desvío es puntual, 405 + 900 − 360 = 945 M€. Solicitaría una revisión de la ruta crítica antes de aprobar nuevos compromisos.",
  errores:[["Medir avance con facturas","Un anticipo al proveedor puede preceder a la entrega. Contrasta los hitos aceptados."],["Sumar proyectos incompatibles","Norte, Centro y Sur representan escenarios alternativos sobre la misma base presupuestaria."],["Usar el SPI al cierre como medida del retraso","Al terminar todo el alcance, EV y PV pueden coincidir aunque la entrega llegue tarde."]],
  puente:"La ficha 31.11 aplica el camino crítico a una publicación estadística. En 13.08 comprueba cuándo la ejecución de obra da lugar a formación de capital y por qué el calendario de pagos puede ser distinto.",
  preguntas:[
    ["¿Qué condición hace crítica a una tarea en la red básica sin restricciones adicionales?","Tiene holgura total cero. Retrasarla desplaza la fecha final si el resto se mantiene."],
    ["¿Cómo pueden convivir SPI superior a uno y CPI inferior a uno?","Si EV supera a PV pero queda por debajo de AC, se avanza más de lo previsto con sobrecoste."],
    ["¿Por qué puede ser optimista calcular el máximo de las duraciones medias?","Distintas rutas pueden pasar a ser críticas en cada escenario. El valor esperado del máximo puede ser mayor."],
    ["¿Cuándo usarías AC + BAC − EV?","Cuando la desviación pasada es excepcional y queda justificado que el trabajo pendiente se ejecutará según el coste unitario previsto."]
  ],
  test:[
    ["Con estimaciones PERT de 2, 5 y 14 días, la media es…",2,["5 días","Es la moda usada."],["7 días","Es la media sin ponderar."],["6 días","(2 + 20 + 14)/6."],["8 días","Solo promedias extremos."]],
    ["Dos rutas independientes duran 10 y 8 días. Acortar la segunda un día deja el proyecto en…",0,["10 días","Sigue mandando la primera."],["9 días","No cambia la ruta crítica."],["17 días","No son tareas en serie."],["7 días","Es la segunda ruta."]],
    ["Con EV = 80, AC = 100 y PV = 75, el proyecto…",3,["Se retrasa y ahorra","Invierte ambos signos."],["Se retrasa y excede costes","EV supera PV."],["Se adelanta y ahorra","El coste real supera EV."],["Se adelanta con sobrecoste","SV positivo y CV negativo."]],
    ["Si persiste un CPI de 0,8 con BAC de 400, EAC vale…",1,["320","Has multiplicado por CPI."],["500","Divide 400 entre 0,8."],["480","Una eficiencia del 80 % implica un sobrecoste del 25 %."],["400","Supondría eficiencia unitaria."]]
  ],
  fuentes:[["GAO · Cost Estimating and Assessment Guide","https://www.energy.gov/sites/default/files/2024-08/gao-20-195g.pdf#page=279","Capítulo 19, control por valor ganado."],["BCcampus · Project Management","https://opentextbc.ca/projectmanagement/","Planificación temporal, redes y dependencias."]]
});
