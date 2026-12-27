import {taller} from "./tallerAplicado.js";
import {fmt} from "./comun.js";
import proyecto,{fuentes30} from "./proyecto30.js";

export default [
{
  titulo:"¿Cuánto del crecimiento queda sin explicar por los flujos?",
  objetivo:"Conciliar dos stocks de población con flujos registrados y cuantificar un ajuste de cierre.",
  modelo:[
    "En una población de perímetro estable, el stock final menos el inicial se explica por nacimientos menos defunciones, entradas menos salidas y un ajuste. Este último recoge diferencias de cobertura, calendario y fuentes según la operación.",
    "El saldo migratorio calculado por diferencia entre crecimiento total y natural incorpora el ajuste si no se separa. Compararlo con registros exige igual concepto de residencia y el mismo intervalo de referencia.",
    "Para expresar la discrepancia por mil, usa la población media como aproximación a los años persona. En episodios de movilidad muy concentrada conviene afinar la exposición con stocks intermedios."
  ],
  aplicacion:"Cierre de un padrón local",
  analisis:[
    ["Stocks","De 50.000 residentes se pasa a 50.300. El saldo natural es −100."],
    ["Movilidad","Se registran 900 entradas y 550 salidas. Se esperaba crecer 250."],
    ["Cierre","Faltan 50 personas, aproximadamente 1 por mil de la población media. El saldo por diferencia sería 400 frente a 350 registrados."]
  ],
  casos:taller(["Altas tardías","Revisión a la baja","Balance exacto"],[[300,350],[100,260],[-50,50]],(a,b)=>[
    `Con 50.000 residentes iniciales, la variación del stock es de ${a} personas y el saldo natural de −100. La migración registrada aporta ${b}. Calcula el saldo migratorio por diferencia sin separar ajustes y el ajuste necesario para cerrar.`,
    ["Saldo implícito (personas)",a+100,"Resta el saldo natural al cambio del stock."],
    ["Ajuste (personas)",a+100-b,"Compara el saldo implícito con el registrado."],
    "Escribe la variación como suma de tres saldos.",
    `Por diferencia salen ${a} − (−100) = ${a+100} personas.`,
    `La parte sin conciliar es ${a+100} − ${b} = ${a+100-b}. Comprueba que el balance cierra.`
  ]),
  preguntas:[
    ["¿Cómo afecta una ampliación de límites municipales a la conciliación?","Cambia el perímetro. Reexpresaría el stock inicial a límites homogéneos o separaría la reclasificación territorial."],
    ["¿Qué revisarías si el ajuste alterna de signo cada enero?","El calendario de registro, las altas pendientes y las fechas efectivas. Un desfase puede compensarse en el periodo siguiente."]
  ],
  test:[
    ["Con saldo natural −20, migración 15 y ajuste 3, la población…",0,["Cae en dos","La suma es −2."],["Cae en cinco","Falta el ajuste."],["Sube en ocho","Se invirtieron signos."],["Sube en 38","Suma magnitudes absolutas."]],
    ["¿Qué proporciona el stock medio al formar una tasa anual?",2,["El flujo migratorio","Es una población."],["La revisión exacta","Faltan flujos."],["Una aproximación a la exposición","Resume el tamaño durante el año."],["El número de hogares","Se cuentan personas."]]
  ]
},
{
  titulo:"¿Cambian los nacimientos por las tasas o por la población expuesta?",
  objetivo:"Descomponer una variación del número de nacimientos manteniendo separadas exposición e intensidad.",
  modelo:[
    "El número esperado de nacimientos en cada edad es la tasa específica por los años de exposición. Una tasa de 40 por mil aplicada a 5000 mujeres año equivale a 200 nacimientos.",
    "Actualiza primero la exposición a tasas iniciales y después las tasas con la nueva exposición. El segundo término incorpora la interacción. Para un reparto simétrico promedia este orden y el inverso.",
    "Un desplazamiento de la exposición hacia edades más fecundas puede elevar los nacimientos sin que cambie ninguna tasa. El indicador coyuntural de fecundidad mantiene aparte la estructura por edad de la población real."
  ],
  aplicacion:"Dos grupos de edad",
  analisis:[
    ["Base","Cada grupo aporta 1000 mujeres año, con tasas de 20 y 80 por mil. Se esperan 100 nacimientos."],
    ["Composición","Las exposiciones pasan a 800 y 1200. Manteniendo tasas se esperan 112."],
    ["Intensidad","Si la segunda tasa baja a 70, quedan 100. El efecto exposición de +12 compensa el de tasas de −12."]
  ],
  casos:taller(["Desplazamiento","Retroceso","Rebote"],[[1200,75],[800,70],[1100,90]],(a,b)=>[
    `Dos grupos partían de 1000 mujeres año cada uno y tasas de 20 y 80 por mil. El segundo pasa a ${a} mujeres año y tasa de ${b} por mil. La exposición total sigue en 2000 y la primera tasa permanece en 20. Actualiza primero las exposiciones.`,
    ["Efecto exposición (nacimientos)",(a-1000)*.06,"Cada traslado cambia la tasa en 60 por mil."],
    ["Efecto tasas (nacimientos)",a*(b-80)/1000,"Aplica el cambio a la nueva exposición del segundo grupo."],
    "El primer contrafactual usa las dos tasas antiguas.",
    `Antes del cambio de intensidad se esperan ${100+(a-1000)*.06} nacimientos, una diferencia de ${(a-1000)*.06}.`,
    `La tasa cambia ${b-80} por mil sobre ${a} mujeres año. Aporta ${a*(b-80)/1000} nacimientos.`
  ]),
  preguntas:[
    ["¿Puede aumentar el número de nacimientos con todas las tasas constantes?","Sí. Puede crecer la población expuesta o desplazarse hacia edades de mayor intensidad."],
    ["¿Cómo repartirías la interacción sin privilegiar el primer periodo?","Multiplicaría cada cambio de exposición por la tasa media y cada cambio de tasa por la exposición media."]
  ],
  test:[
    ["Una tasa de 25 por mil durante 800 mujeres año produce en esperanza…",3,["25","La exposición difiere de mil."],["32","Se invirtió la relación."],["200","Falta dividir por diez."],["20","25 por 0,8."]],
    ["Si solo cambia la estructura de edades y se mantienen todas las tasas específicas, el indicador coyuntural…",1,["Siempre crece","Puede crecer el recuento."],["Se mantiene","Se construye con las tasas por edad."],["Siempre cae","Las tasas no caen."],["Se hace cero","Sigue sumando tasas."]]
  ]
},
{
  titulo:"¿Cuántos años se viven en buena salud?",
  objetivo:"Combinar una tabla de mortalidad con prevalencias de limitación mediante el método de Sullivan.",
  modelo:[
    "Los años persona de cada intervalo de la tabla representan el tiempo vivido por una cohorte sintética. Multiplicarlos por la proporción sin limitación de esa edad distribuye ese tiempo según la salud observada.",
    "Suma los años sin limitación desde la edad de entrada y divide entre los supervivientes a esa edad. Usa el mismo denominador para la esperanza total. La diferencia son los años esperados con limitación.",
    "La prevalencia recoge historias previas de incidencia, recuperación y mortalidad. Una tabla multiestado con probabilidades de transición responde mejor a preguntas sobre trayectorias individuales."
  ],
  aplicacion:"Esperanza a los 65 años",
  analisis:[
    ["Tiempo","Mil supervivientes acumulan 9000 años persona en el primer tramo y 8000 en las edades restantes."],
    ["Salud","Sin limitación están el 80 y el 50 % respectivamente. Resultan 7200 + 4000 años saludables."],
    ["Resultado","Se esperan 17 años de vida, 11,2 sin limitación y 5,8 con ella."]
  ],
  casos:taller(["Mejor salud","Deterioro","Perfil uniforme"],[[90,60],[70,40],[75,75]],(a,b)=>[
    `A los 65 años sobreviven 1000 personas. Dos tramos que cubren el resto de vida aportan 9000 y 8000 años persona. Las prevalencias sin limitación son del ${a} y del ${b} %.`,
    ["Años sin limitación",(9*a+8*b)/100,"Pondera por años persona y divide entre supervivientes."],
    ["Años con limitación",17-(9*a+8*b)/100,"Completa los 17 años totales."],
    "Las dos prevalencias corresponden a periodos de duración distinta.",
    `Los intervalos aportan ${9*a/100} y ${8*b/100} años saludables por superviviente.`,
    `En total son ${fmt((9*a+8*b)/100)} años sin limitación y ${fmt(17-(9*a+8*b)/100)} con ella.`
  ]),
  preguntas:[
    ["¿Por qué una encuesta limitada a hogares particulares puede sesgar la estimación?","Si la población institucionalizada presenta más limitaciones, aplicar la prevalencia de hogares a toda la tabla sobreestimará la vida saludable."],
    ["¿Qué indica una subida de dos años de vida total y tres de vida saludable?","La duración esperada con limitación baja un año si las definiciones y coberturas son comparables."]
  ],
  test:[
    ["¿Con qué pondera Sullivan las prevalencias por edad?",2,["Defunciones","Miden salidas."],["Ingresos hospitalarios","Son eventos repetibles."],["Años persona de la tabla","Miden tiempo vivido."],["Número de intervalos","Ignora la exposición."]],
    ["Si toda la vida restante transcurre sin limitación, la esperanza saludable…",0,["Iguala la total","Toda la exposición se clasifica como saludable."],["Es cero","Sería la limitada."],["Se duplica","No se crea tiempo."],["Depende de la raíz de la tabla","El tamaño inicial se cancela."]]
  ]
},
{
  titulo:"¿Es preciso el exceso de mortalidad observado?",
  objetivo:"Construir una razón de mortalidad estandarizada y aproximar su incertidumbre en escala logarítmica.",
  modelo:[
    "La estandarización indirecta aplica tasas externas por edad a las exposiciones del área en estudio. Sumar los recuentos esperados da E. La razón estandarizada R divide las muertes observadas O entre E.",
    "Si O sigue una distribución de Poisson con E tratado como fijo, el error aproximado del logaritmo de R es 1/√O por el método delta. Un intervalo bilateral aproximado del 95 % multiplica R por exp(±1,96/√O).",
    "Con recuentos pequeños o nulos conviene invertir la distribución de Poisson. La sobredispersión, la incertidumbre de la referencia y el análisis simultáneo de muchas áreas requieren ajustes adicionales."
  ],
  aplicacion:"Un distrito con 100 muertes",
  analisis:[
    ["Referencia","Se esperan 80 y se observan 100. La razón es 1,25."],
    ["Precisión","El error del logaritmo es 0,10. El margen en esa escala vale 0,196."],
    ["Inferencia","El intervalo aproximado va de 1,028 a 1,521. Excluye la unidad bajo los supuestos del ejercicio."]
  ],
  casos:taller(["Área pequeña","Más exposición","Déficit observado"],[[64,50],[400,320],[100,125]],(a,b)=>[
    `Se observan ${a} defunciones frente a ${b} esperadas fijas. Bajo Poisson calcula los extremos del intervalo logarítmico aproximado del 95 % para la razón en escala original. Usa 1,96.`,
    ["Extremo inferior (razón)",a/b*Math.exp(-1.96/Math.sqrt(a)),"Multiplica la razón por la exponencial del margen negativo."],
    ["Extremo superior (razón)",a/b*Math.exp(1.96/Math.sqrt(a)),"Cambia el signo del exponente."],
    "Aplica la raíz al número observado.",
    `R = ${fmt(a/b,4)} y el margen logarítmico vale ${fmt(1.96/Math.sqrt(a),4)}.`,
    `Multiplicando R por ambos factores resultan ${fmt(a/b*Math.exp(-1.96/Math.sqrt(a)))} y ${fmt(a/b*Math.exp(1.96/Math.sqrt(a)))}.`
  ]),
  preguntas:[
    ["¿Por qué dos áreas con razón idéntica pueden llevar a conclusiones distintas?","La precisión aumenta con las defunciones observadas. El intervalo de la más pequeña puede incluir uno."],
    ["¿Qué problema hay con un recuento observado cero?","El logaritmo de la razón y su error aproximado quedan indefinidos. Puede usarse un intervalo exacto de Poisson."]
  ],
  test:[
    ["La referencia de ausencia de exceso para la razón es…",1,["Cero","Implicaría cero observadas."],["Uno","Observadas y esperadas coinciden."],["Cien","Solo si se expresa como índice base cien."],["La población","El denominador son defunciones esperadas."]],
    ["Al cuadruplicar las muertes observadas, el error aproximado de log R…",3,["Se duplica","Se invirtió el efecto."],["Cae a la cuarta parte","Eso ocurre con la varianza."],["Permanece fijo","Depende de O."],["Se reduce a la mitad","La raíz se duplica."]]
  ]
},
{
  titulo:"¿Cómo se propaga una migración temprana en una proyección?",
  objetivo:"Calcular la diferencia entre entradas al principio y al final del intervalo en un modelo por cohortes.",
  modelo:[
    "Una matriz de transición transforma la población inicial en supervivientes y nuevos integrantes. Si la migración entra al final se suma después de multiplicar. Las entradas al principio están expuestas durante el intervalo y se suman antes.",
    "Para un vector inicial P, matriz L y entradas M, la diferencia entre ambos convenios es (L − I)M, donde I es la identidad. El signo del efecto total depende de la supervivencia y de la contribución a nuevos nacimientos.",
    "Especificar cuándo entran los migrantes es especialmente relevante en intervalos largos. Una distribución uniforme durante el año puede aproximarse con medio periodo de exposición. Una misma cifra neta puede ocultar entradas y salidas con edades distintas."
  ],
  aplicacion:"Un modelo de dos grupos femeninos",
  analisis:[
    ["Transición","Por cada mujer del primer grupo al inicio se proyectan 0,20 hijas supervivientes y 0,90 mujeres que pasan al grupo siguiente."],
    ["Entrada temprana","Si llegan 100 al primer grupo al comienzo, al cierre añaden 20 hijas y 90 supervivientes."],
    ["Entrada tardía","Si llegan al final añaden 100 al primer grupo. El total difiere en 10 y la estructura también cambia."]
  ],
  casos:taller(["Crecimiento","Equilibrio","Menor supervivencia"],[[20,90],[10,90],[5,80]],(a,b)=>[
    `Llegan 200 mujeres al primer grupo. Por cada cien presentes al inicio, el modelo añade ${a} hijas supervivientes y ${b} supervivientes del grupo original al cierre. Calcula el aporte total con entrada temprana y su diferencia frente a entrada al final.`,
    ["Aporte temprano (personas)",2*(a+b),"Suma los dos destinos de la columna de transición."],
    ["Diferencia temprana menos tardía",2*(a+b)-200,"Al final se suman las 200 sin transición."],
    "Compara dos calendarios para el mismo flujo.",
    `La entrada temprana aporta ${2*a} hijas y ${2*b} supervivientes. Total de ${2*(a+b)} personas.`,
    `Al restar las 200 de la entrada tardía quedan ${2*(a+b)-200} personas de diferencia.`
  ]),
  preguntas:[
    ["¿Una diferencia total nula implica estructuras de edad iguales?","No. En la entrada temprana parte de las mujeres ha cambiado de grupo y hay nuevas hijas."],
    ["¿Cómo puede interactuar una hipótesis migratoria con otra de fecundidad?","La migración modifica el número y la edad de las personas expuestas a las tasas de fecundidad de los periodos siguientes."]
  ],
  test:[
    ["Si se suman entradas justo al final de un periodo, su exposición en él es…",0,["Nula","Entran después de las transiciones."],["Completa","Sería al principio."],["Siempre media","Exigiría otro convenio."],["Doble","No pasan dos veces por la matriz."]],
    ["Para aplicar una transición L a población P y entradas iniciales M se usa…",2,["LP + M","Estas entradas son finales."],["LP − M","Se restan llegadas."],["L(P + M)","Ambas poblaciones se exponen."],["P + LM","No se proyecta la población inicial."]]
  ],
  proyecto,fuentes:fuentes30
},
{
  titulo:"¿Quién sostiene el consumo cuando cambia la estructura de edades?",
  objetivo:"Construir una razón de apoyo económico con perfiles relativos de producción laboral y consumo.",
  modelo:[
    "La dependencia por edades trata a todas las personas de un tramo por igual. Una medida económica alternativa multiplica la población de cada edad por su perfil relativo de renta laboral y por su perfil de consumo.",
    "El cociente entre productores efectivos y consumidores efectivos indica capacidad de generación de renta laboral por unidad de consumo de referencia. Los perfiles deben mantener la misma normalización en ambas fechas.",
    "A perfiles fijos, la variación de la razón resume un efecto de composición. Para proyectar niveles de vida faltan la productividad, la renta de la propiedad, los flujos externos y la respuesta del ahorro."
  ],
  aplicacion:"Tres etapas del ciclo vital",
  analisis:[
    ["Población","Hay 20 jóvenes, 60 adultos y 20 mayores. Los pesos laborales son 0, 1 y 0,2."],
    ["Consumo","Con pesos de consumo 0,8, 1 y 1,2 resultan 100 consumidores efectivos."],
    ["Apoyo","Los productores efectivos son 64. Hay 64 por cien consumidores efectivos, frente a 60 adultos por cien habitantes."]
  ],
  casos:taller(["Población joven","Más mayores","Transición"],[[30,10],[10,30],[20,25]],(a,b)=>[
    `En cien habitantes hay ${a} jóvenes y ${b} mayores. El resto son adultos. Los pesos laborales de jóvenes, adultos y mayores son 0, 1 y 0,2. Los de consumo son 0,8, 1 y 1,2.`,
    ["Productores efectivos",100-a-.8*b,"Añade una quinta parte de los mayores a los adultos."],
    ["Apoyo por 100 consumidores efectivos",100*(100-a-.8*b)/(100-.2*a+.2*b),"Divide por el consumo ponderado y escala por cien."],
    "El número de habitantes y el de consumidores efectivos pueden diferir.",
    `Hay ${100-a-b} adultos. Los productores efectivos suman ${fmt(100-a-.8*b)}.`,
    `El consumo equivale a ${fmt(100-.2*a+.2*b)} unidades. El apoyo es ${fmt(100*(100-a-.8*b)/(100-.2*a+.2*b))} por cien.`
  ]),
  preguntas:[
    ["¿Por qué mantener fijos los perfiles para comparar dos pirámides?","Permite aislar el efecto de la composición. Después puede medirse por separado el cambio de conducta a cada edad."],
    ["¿Cómo incluirías una prolongación de la vida laboral?","Estimaría un perfil de renta laboral mayor en edades próximas al retiro y compararía ambos perfiles sobre la misma población."]
  ],
  test:[
    ["¿Qué representa un peso de consumo de 1,2?",3,["Una probabilidad","Puede superar uno."],["La edad relativa","El perfil mide gasto."],["Una tasa de empleo","Es otra dimensión."],["Un consumo 20 % superior al de referencia","La base vale uno."]],
    ["Si todos los pesos laborales y de consumo se duplican simultáneamente, el cociente…",1,["Se duplica","También cambia la base."],["Permanece igual","Se cancela el factor común."],["Se divide por dos","También cambia el numerador."],["Se anula","Los pesos siguen positivos."]]
  ]
},
{
  titulo:"¿Qué tasa de actividad mantiene constantes las horas?",
  objetivo:"Resolver el margen de participación necesario para compensar cambios demográficos y de jornada.",
  modelo:[
    "Para un grupo de edad, las horas totales son población por tasa de actividad por uno menos la tasa de paro por horas medias efectivas por ocupado. Usa tasas como fracciones y un periodo común.",
    "Fija un objetivo de horas y resta la contribución de los demás grupos. Divide el residuo por las horas que generaría el grupo objetivo con participación completa. Un resultado superior a uno señala que la participación por sí sola resulta insuficiente.",
    "La identidad parte de personas residentes. Para comparar con empleo interior de cuentas nacionales hay que conciliar cobertura, pluriempleo, puestos de no residentes y horas de trabajos secundarios."
  ],
  aplicacion:"Mantener 1,2 millones de horas",
  analisis:[
    ["Otros grupos","Aportan 900.000 horas. El grupo objetivo debe generar 300.000."],
    ["Capacidad","Con 2500 personas, paro del 10 % y 160 horas mensuales por ocupado, el máximo son 360.000 horas."],
    ["Actividad","Se necesita una tasa del 83,33 %. Desde el 75 % supone 8,33 puntos adicionales."]
  ],
  casos:taller(["Objetivo viable","Límite físico","Jornada más corta"],[[270,160],[396,160],[252,140]],(a,b)=>[
    `Un grupo de 2500 personas debe cubrir ${a} mil horas mensuales. Paro del 10 % entre activos y ${b} horas por ocupado. La actividad inicial es del 75 %. Calcula la tasa teórica sin truncar y el déficit aun con actividad plena.`,
    ["Actividad necesaria (%)",100*a/(2.25*b),"Divide las horas requeridas por la capacidad con todos activos."],
    ["Déficit mínimo (miles de horas)",Math.max(0,a-2.25*b),"Resta la capacidad al objetivo y conserva solo la parte positiva."],
    "Con actividad plena habría 2250 ocupados.",
    `La capacidad es de ${2.25*b} mil horas. El objetivo exige una participación del ${fmt(100*a/(2.25*b))} %.`,
    `Si la tasa supera cien falta otro margen. El déficit mínimo es ${Math.max(0,a-2.25*b)} mil horas.`
  ]),
  preguntas:[
    ["¿Qué diferencia hay entre elevar actividad y reducir paro?","La primera aumenta la fracción de población que participa y la segunda aumenta la proporción ocupada entre quienes participan."],
    ["¿Por qué puede cambiar la jornada media al aumentar la participación?","Los nuevos ocupados pueden tener otra combinación de contratos, jornadas y ramas. El cálculo a jornada fija es condicional."]
  ],
  test:[
    ["Con actividad del 80 % y paro del 10 %, la tasa de empleo es…",2,["70 %","Se restaron tasas con distintas bases."],["90 %","Es la ocupación entre activos."],["72 %","0,8 por 0,9."],["88 %","El paro reduce la ocupación."]],
    ["Una actividad necesaria del 108 % indica que…",0,["El objetivo exige otro ajuste","Se supera la población disponible."],["Hay un 8 % de paro","Las bases difieren."],["Se cumple al redondear","La brecha es real."],["Se duplican los ocupados","No se deduce."]]
  ]
},
{
  titulo:"¿Qué productividad compensa el cambio de la relación entre cotizantes y pensiones?",
  objetivo:"Distinguir la indexación de prestaciones del crecimiento de la base media en un modelo de reparto.",
  modelo:[
    "En equilibrio anual sin transferencias, el tipo requerido es la ratio de pensiones a cotizantes multiplicada por la pensión media dividida por la base media. Cada magnitud debe corresponder al mismo periodo de devengo.",
    "Si la primera ratio se multiplica por d y las prestaciones por p, conservar el tipo requiere multiplicar la base por d × p. El crecimiento salarial compensa la demografía solo en la medida en que se traslada a bases y supera la actualización de prestaciones.",
    "Cuando la pensión media acompaña exactamente a la base, el efecto de ambas se cancela. Para atribuir alzas a productividad habría que modelizar su transmisión a salarios, topes y composición de los cotizantes."
  ],
  aplicacion:"Una década de transición",
  analisis:[
    ["Presión","Las pensiones por cotizante crecen un 20 % y la prestación media un 10 %."],
    ["Base requerida","Se necesita un aumento de base del 32 % para conservar el tipo."],
    ["Sensibilidad","Si la base solo sube un 20 %, un tipo inicial del 25 % se convierte en 25 × 1,32 / 1,20 = 27,5 %."]
  ],
  casos:taller(["Indexación parcial","Pensión estable","Menor presión"],[[10,5],[25,0],[-10,10]],(a,b)=>[
    `El tipo inicial de equilibrio es del 24 %. La ratio pensiones por cotizante cambia un ${a} % y la pensión media un ${b} %. Calcula la variación de base necesaria para mantener el tipo y el nuevo tipo si la base aumenta un 20 %.`,
    ["Cambio de base requerido (%)",a+b+a*b/100,"Multiplica los dos factores de crecimiento."],
    ["Tipo con base un 20 % mayor (%)",20*(1+a/100)*(1+b/100),"Divide la presión acumulada aplicada al 24 % entre 1,20."],
    "Conserva el término de interacción.",
    `La base debe variar un ${fmt(a+b+a*b/100)} % para igualar el crecimiento de las obligaciones por cotizante.`,
    `Con la subida alternativa el tipo es 24 × ${fmt((1+a/100)*(1+b/100),4)} / 1,20 = ${fmt(20*(1+a/100)*(1+b/100))} %.`
  ]),
  preguntas:[
    ["¿Por qué el número de pensiones puede diferir del de pensionistas?","Una persona puede percibir varias prestaciones compatibles. La pensión media debe multiplicarse por el número de prestaciones de su mismo ámbito."],
    ["¿Cómo incluirías una transferencia pública fija?","Restaría la transferencia de las obligaciones antes de dividir por la masa total de bases. Después analizaría el origen de esa financiación."]
  ],
  test:[
    ["Si pensión y base crecen igual y la ratio demográfica del modelo sube el 10 %, el tipo requerido…",1,["No cambia","La demografía sí cambia."],["Sube un 10 % relativo","Se cancelan los otros factores."],["Sube diez puntos","Depende del tipo inicial."],["Baja un 10 %","Se invirtió la ratio."]],
    ["¿Qué magnitud financia el gasto contributivo en el modelo sin transferencias?",3,["El PIB íntegro","La base es más estrecha."],["La población total","Falta traducirla a ingresos."],["El patrimonio de jubilados","No aparece en el cálculo."],["El tipo por la masa de bases","Es la recaudación modelizada."]]
  ]
}
];
