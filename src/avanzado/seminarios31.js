import {taller} from "./tallerAplicado.js";
import {fmt} from "./comun.js";
import proyecto,{fuentes31} from "./proyecto31.js";

export default [
{
  titulo:"¿Cómo repartir entrevistas para ganar precisión?",
  objetivo:"Derivar la afijación de Neyman y compararla con el reparto proporcional bajo costes iguales.",
  modelo:[
    "En un muestreo aleatorio simple sin reemplazo dentro de cada estrato independiente, la varianza del total estimado suma Nₕ² Sₕ² (1/nₕ − 1/Nₕ). El segundo término incorpora la corrección por población finita.",
    "Con tamaño total fijo y coste igual por unidad, minimizar esa suma lleva a nₕ proporcional a Nₕ Sₕ. La desviación se estima con una encuesta piloto o una edición previa. Si el resultado supera el tamaño de un estrato se censa y se reasigna el resto.",
    "El criterio maximiza precisión para una variable concreta. Una encuesta que también difunde tasas por comunidades puede requerir mínimos por dominio o una afijación de compromiso."
  ],
  aplicacion:"Una encuesta de establecimientos",
  analisis:[
    ["Población","Dos estratos de 800 y 200 unidades presentan desviaciones de empleo de 5 y 20."],
    ["Reparto","Sus productos de tamaño por desviación son ambos 4000. Con 100 entrevistas corresponden 50 a cada uno en lugar de 80 y 20."],
    ["Ganancia","La varianza del total baja de 900.000 a 540.000 puestos al cuadrado. El error estándar baja aproximadamente un 22,54 %."]
  ],
  casos:taller(["Igual dispersión","Rama heterogénea","Más presupuesto"],[[5,100],[20,120],[10,150]],(a,b)=>[
    `Se sortean ${b} empresas entre dos estratos de 800 y 200. Las desviaciones son 5 y ${a}. Costes iguales y sin mínimos. Aplica la afijación de Neyman.`,
    ["Entrevistas en el primero",b*4000/(4000+200*a),"Su peso de reparto es 800 por 5."],
    ["Entrevistas en el segundo",b*200*a/(4000+200*a),"Normaliza el producto de tamaño y desviación."],
    "Los pesos de asignación deben sumar uno.",
    `Los productos son 4000 y ${200*a}. El primer estrato recibe ${fmt(b*4000/(4000+200*a))} entrevistas.`,
    `El segundo recibe ${fmt(b*200*a/(4000+200*a))}. Ambos tamaños suman ${b}.`
  ]),
  preguntas:[
    ["¿Qué ocurre si los costes por entrevista son distintos y se fija presupuesto?","En la solución interior cada producto NₕSₕ se divide por la raíz del coste unitario y se normaliza con la restricción de gasto."],
    ["¿Por qué una desviación piloto igual a cero merece revisión?","Una muestra pequeña puede ocultar heterogeneidad y conducir a exclusión indebida. Conviene contrastar ediciones y fijar cobertura mínima."]
  ],
  test:[
    ["Con desviaciones iguales y costes idénticos, Neyman coincide con…",2,["El censo","El presupuesto sigue limitado."],["Afijación igual","Los tamaños pueden diferir."],["Afijación proporcional al tamaño","La desviación común se cancela."],["Selección por conveniencia","Se mantiene el sorteo."]],
    ["Un estrato censado sin errores de respuesta aporta a la varianza de muestreo…",0,["Cero","La fracción de muestreo es uno."],["Su media","Es un nivel."],["El tamaño del estrato","No hay azar de selección."],["Varianza infinita","Se observa todo."]]
  ]
},
{
  titulo:"¿Cuánto corrige realmente una variable auxiliar?",
  objetivo:"Reconstruir el estimador de regresión generalizada y separar el efecto de una revisión del control.",
  modelo:[
    "En su forma de diferencia, el estimador GREG del total de Y suma al total expandido de Y la brecha entre el control poblacional de X y su estimación de diseño multiplicada por la pendiente estimada.",
    "La expresión también se obtiene prediciendo el total con X y expandiendo los residuos muestrales. Con intercepto debe incorporarse el control de tamaño de población o justificar que su brecha es nula.",
    "Si el control cambia entre ediciones, mantener pendiente y muestra fijas permite aislar su contribución. La incertidumbre del ajuste depende del diseño y de los residuos, y un control estimado puede añadir variabilidad."
  ],
  aplicacion:"Ventas con un registro de empleo",
  analisis:[
    ["Expansión","El total de ventas estimado es 900 mil euros y el empleo expandido 480 personas. El registro cuenta 500."],
    ["Pendiente","Con 1,5 mil euros por persona y tamaño poblacional ya ajustado, la corrección es 30 mil."],
    ["Edición","Si el registro baja a 492 personas, el nuevo total es 918 mil. La revisión atribuible al control es −12 mil."]
  ],
  casos:taller(["Control mayor","Control menor","Pendiente inversa"],[[520,2],[450,1.5],[510,-1]],(a,b)=>[
    `El diseño estima 900 mil € de ventas y 480 empleos. El control es ${a} empleos y la pendiente ${fmt(b,1)} miles de euros por empleo. El intercepto no aporta ajuste.`,
    ["Corrección (miles €)",(a-480)*b,"Multiplica la brecha de empleo por la pendiente."],
    ["Total GREG (miles €)",900+(a-480)*b,"Añade la corrección con su signo."],
    "Usa control menos estimación de diseño.",
    `La brecha asciende a ${a-480} empleos. Su efecto es ${fmt((a-480)*b)} mil euros.`,
    `El total corregido es 900 + (${fmt((a-480)*b)}) = ${fmt(900+(a-480)*b)} mil.`
  ]),
  preguntas:[
    ["¿Qué comprobarías antes de calibrar puestos con un registro de personas?","Unidad, pluriempleo, cobertura y fecha. Un total exacto de otra población puede introducir discrepancias sistemáticas."],
    ["¿Cómo medirías el impacto aislado de revisar el auxiliar?","Mantendría muestra, diseño y coeficientes y sustituiría solo los controles. Separaría después el efecto de reestimar pendientes."]
  ],
  test:[
    ["Una caída de diez unidades del control con pendiente 3 revisa el total en…",3,["+30","Se invirtió la variación."],["−10","Falta la pendiente."],["Cero","El coeficiente es distinto de cero."],["−30","Se multiplica el cambio por tres."]],
    ["Para aproximar la varianza GREG interesa especialmente…",1,["La suma de auxiliares","Es un control de nivel."],["La dispersión residual bajo el diseño","Mide lo que queda por explicar."],["El signo del total","No mide precisión."],["El orden alfabético","No identifica el diseño."]]
  ]
},
{
  titulo:"¿Qué parte de la incertidumbre procede de los datos imputados?",
  objetivo:"Combinar estimaciones y varianzas de varias imputaciones mediante las reglas de Rubin.",
  modelo:[
    "En m bases completadas con imputaciones propias calcula el mismo estimador y su varianza de muestreo respetando el diseño. Promedia las estimaciones y las varianzas internas. Denomina W a la segunda media.",
    "La varianza entre imputaciones B es la varianza muestral de las m estimaciones, con divisor m − 1. La varianza combinada T = W + (1 + 1/m)B incorpora la incertidumbre por ausencias y por usar un número finito de bases.",
    "Aumentar m reduce el término B/m. Para justificar inferencia se necesitan modelos de imputación y análisis compatibles. Repetir un único relleno determinista no reproduce esta incertidumbre."
  ],
  aplicacion:"Tres totales completados",
  analisis:[
    ["Nivel","Las estimaciones 98, 100 y 102 tienen media 100 y varianza entre bases de 4."],
    ["Diseño","Las varianzas internas son 8, 9 y 10. W vale 9."],
    ["Combina","T = 9 + 4 × 4/3 = 14,33. El error estándar es 3,79 frente a 3 al ignorar la dispersión entre bases."]
  ],
  casos:taller(["Poca dispersión","Bases distantes","Diseño menos preciso"],[[1,4],[3,4],[2,16]],(a,b)=>[
    `Tres estimaciones valen ${100-a}, 100 y ${100+a}. Cada varianza interna vale ${b}. Aplica las reglas de Rubin con tres imputaciones.`,
    ["Varianza entre bases",a*a,"Divide la suma de desviaciones cuadráticas por dos."],
    ["Error estándar combinado",Math.sqrt(b+4*a*a/3),"Extrae la raíz de la varianza total."],
    "La media de las tres estimaciones es cien.",
    `La suma de cuadrados es ${2*a*a}. Con divisor dos, B vale ${a*a}.`,
    `T = ${b} + 4 × ${a*a}/3. La raíz es ${fmt(Math.sqrt(b+4*a*a/3))}.`
  ]),
  preguntas:[
    ["¿Por qué imputar siempre la media puede infravalorar la variabilidad?","Concentra artificialmente los valores imputados y deja fuera la incertidumbre sobre qué valores podrían haberse observado."],
    ["¿Qué revisarías si las empresas con peores ventas responden menos incluso tras condicionar por auxiliares?","Plantearía escenarios de desviación respecto al supuesto de ausencia al azar y mediría su efecto sobre el total."]
  ],
  test:[
    ["Al aumentar mucho m y mantener W y B estables, T se aproxima a…",1,["W","Sigue habiendo incertidumbre entre bases."],["W + B","Solo desaparece B/m."],["B/m","Se ignora el diseño."],["Cero","La muestra sigue siendo finita."]],
    ["Si B = 0 y W = 25, el error combinado es…",2,["25","Es la varianza."],["0","W sigue presente."],["5","Raíz de 25."],["625","Se elevó al cuadrado."]]
  ]
},
{
  titulo:"¿Cómo se mide la precisión de un estimador de área pequeña?",
  objetivo:"Calcular el error cuadrático del predictor compuesto con parámetros conocidos y evaluar la incertidumbre omitida.",
  modelo:[
    "En el modelo de Fay y Herriot, el efecto de área tiene varianza A y el error de la estimación directa tiene varianza D. Bajo independencia y media sintética conocida, el predictor combina la directa con peso A/(A + D) y la sintética con el resto.",
    "Con parámetros conocidos su error cuadrático medio es la suma del error de muestreo ponderado al cuadrado y la parte del efecto local que se contrae, también ponderada al cuadrado. Al simplificar resulta AD/(A + D).",
    "En la práctica se estiman la regresión y las componentes de varianza. El término anterior es solo una parte del error del predictor empírico. Antes de difundir conviene evaluar residuos, estabilidad temporal y cobertura de intervalos."
  ],
  aplicacion:"Renta media comarcal",
  analisis:[
    ["Datos","La directa vale 30 mil euros y la sintética 24. A = 4 y D = 12 en miles de euros al cuadrado."],
    ["Contracción","La directa pesa un cuarto. El predictor es 25,5 mil."],
    ["Precisión","El error cuadrático teórico es 4 × 12 / 16 = 3. La raíz es 1,73 mil bajo los supuestos."]
  ],
  casos:taller(["Peso local","Equilibrio","Poca muestra"],[[9,3],[4,4],[2,18]],(a,b)=>[
    `Estimación directa de 30 mil € y sintética de 24 mil. Varianzas conocidas A = ${a} y D = ${b} en miles de euros al cuadrado. Supón independencia y media sintética conocida.`,
    ["Predictor (miles €)",24+6*a/(a+b),"Suma a 24 la brecha ponderada."],
    ["Raíz del error cuadrático (miles €)",Math.sqrt(a*b/(a+b)),"Extrae la raíz de AD dividido por la suma."],
    "La directa gana peso cuando su propia varianza es pequeña.",
    `La directa pesa ${fmt(a/(a+b))}. El nivel combinado es ${fmt(24+6*a/(a+b))} mil.`,
    `La raíz de ${a*b}/${a+b} vale ${fmt(Math.sqrt(a*b/(a+b)))} mil euros.`
  ]),
  preguntas:[
    ["¿Cómo afectaría un auxiliar que omite una característica exclusiva de una zona?","Una predicción sintética sesgada puede arrastrar a las zonas con menos muestra. Revisaría residuos y variables locales."],
    ["¿Por qué informar del tamaño muestral incluso al publicar un predictor estable?","Permite distinguir la evidencia local del apoyo del modelo y valorar la sensibilidad a cambios de especificación."]
  ],
  test:[
    ["Con A fija, si D crece mucho, el error cuadrático con parámetros conocidos tiende a…",0,["A","Se depende de la predicción sintética."],["Cero","Persiste el efecto local."],["Infinito","La directa pierde peso."],["D","No se usa solo la directa."]],
    ["¿Qué falta en AD/(A + D) para un predictor empírico?",3,["El error de muestreo directo","Ya entra mediante D."],["La varianza del efecto local","Ya entra mediante A."],["La contracción","Se usó al derivarlo."],["La incertidumbre de estimar parámetros","El cálculo los considera conocidos."]]
  ]
},
{
  titulo:"¿Cuántas unidades quedan fuera de dos registros?",
  objetivo:"Aplicar un estimador de doble sistema y diagnosticar la dependencia entre fuentes.",
  modelo:[
    "Para dos registros de una población cerrada con tamaños A y B y coincidencias M, la independencia de captura sugiere que M/B aproxima A/N. El estimador básico del universo es AB/M para M positivo.",
    "Las unidades observadas al menos una vez son A + B − M. Restarlas al universo estimado ofrece una aproximación a las ausentes de ambos registros. Con pocas coincidencias la razón es inestable y el estimador básico puede presentar sesgo de muestra pequeña.",
    "El enlace debe ser fiable. Una dependencia positiva entre capturas eleva la coincidencia y tiende a infravalorar N. Estratificar por tamaño y rama ayuda con la heterogeneidad de captura, aunque puede dejar celdas muy escasas."
  ],
  aplicacion:"Directorio de establecimientos",
  analisis:[
    ["Cruce","A contiene 800 establecimientos, B contiene 600 y 480 aparecen en ambos."],
    ["Expande","El 80 % de B figura en A. El estimador de doble sistema da 800 / 0,8 = 1000."],
    ["Compara","La unión contiene 920 unidades. Se estiman otras 80 fuera de ambos registros bajo independencia."]
  ],
  casos:taller(["Cobertura alta","Cruce débil","Segundo registro amplio"],[[600,500],[600,400],[750,600]],(a,b)=>[
    `Una población cerrada tiene 800 unidades captadas en A y ${a} en B. Se identifican ${b} coincidencias válidas. Asume captura homogénea e independiente y usa el estimador básico sin corrección.`,
    ["Universo estimado",800*a/b,"Divide el producto de tamaños por las coincidencias."],
    ["Ausentes de ambos",800*a/b-800-a+b,"Resta la unión observada."],
    "Calcula primero cuántas unidades distintas se observan.",
    `La unión contiene ${800+a-b} unidades y el universo estimado es ${fmt(800*a/b)}.`,
    `La diferencia es de ${fmt(800*a/b-800-a+b)} unidades. El supuesto de independencia es decisivo.`
  ]),
  preguntas:[
    ["¿Qué efecto tienen enlaces falsos que elevan artificialmente M?","El estimador del universo cae a tamaños de registro constantes. Conviene analizar umbrales de enlace y auditar muestras."],
    ["¿Por qué una fuente que copia a la otra no permite estimar bien la cobertura?","La coincidencia refleja el mecanismo de copia. Se pierde la evidencia independiente sobre las unidades no observadas."]
  ],
  test:[
    ["Con 100 y 80 capturas y 40 en común, la unión contiene…",1,["200","Es el universo estimado."],["140","Se resta una coincidencia por unidad repetida."],["180","Se duplican registros."],["40","Es la intersección."]],
    ["Con M igual a cero el estimador básico…",3,["Da cero","Se divide por cero."],["Iguala la unión","No hay base para ello."],["Da el tamaño del registro grande","Falta identificar la cobertura."],["Queda indefinido","No hay solapamiento para estimar la razón."]]
  ]
},
{
  titulo:"¿Cómo se acumula la evidencia de que dos registros corresponden a la misma unidad?",
  objetivo:"Actualizar las posibilidades de enlace con patrones de acuerdo y distinguir la revisión manual.",
  modelo:[
    "Para un patrón de comparación, el modelo de Fellegi y Sunter enfrenta la probabilidad del patrón entre enlaces verdaderos con la correspondiente entre pares distintos. Su cociente mide la evidencia a favor del enlace.",
    "Con independencia condicional de los campos en ambas clases se multiplican razones, o se suman sus logaritmos. El código postal y el municipio suelen compartir información. Contarlos como pruebas independientes puede generar confianza excesiva.",
    "La probabilidad previa corresponde al conjunto de candidatos tras el bloqueo. Multiplica sus posibilidades previas por la razón conjunta y convierte el resultado a probabilidad. Los umbrales dependen del coste de unir unidades distintas o de perder coincidencias."
  ],
  aplicacion:"Pares ficticios de unidades estadísticas",
  analisis:[
    ["Previa","Entre los candidatos se espera un enlace por cada 99 pares distintos."],
    ["Acuerdos","Dos campos condicionalmente independientes aportan razones de 11 y 9. El producto es 99."],
    ["Posterior","Las posibilidades quedan en 1 a 1. La probabilidad es del 50 %, insuficiente para una regla automática del 95 %."]
  ],
  casos:taller(["Acuerdo débil","Dos indicios","Contradicción"],[[3,3],[9,9],[12,0.5]],(a,b)=>[
    `Entre candidatos ficticios la probabilidad previa de enlace es 10 %. Dos campos condicionalmente independientes dan razones de ${fmt(a,1)} y ${fmt(b,1)}. Calcula la evidencia conjunta y la probabilidad posterior.`,
    ["Razón conjunta",a*b,"Multiplica las razones de los campos."],
    ["Probabilidad de enlace (%)",100*a*b/(9+a*b),"Las posibilidades previas son uno a nueve."],
    "Una razón inferior a uno aporta evidencia en contra.",
    `La evidencia conjunta es ${fmt(a*b)}. Las posibilidades quedan en ${fmt(a*b)} a 9.`,
    `La probabilidad posterior alcanza el ${fmt(100*a*b/(9+a*b))} %. Contrasta con el umbral operativo.`
  ]),
  preguntas:[
    ["¿Qué problema introduce un bloqueo que excluye pares verdaderos?","Los pares descartados no llegan al clasificador. Hay que medir la cobertura del bloqueo sobre una referencia independiente."],
    ["¿Por qué un acuerdo en una categoría rara puede aportar más evidencia?","Si se mantiene la probabilidad entre enlaces verdaderos, el acuerdo casual entre pares distintos es menos probable y aumenta la razón."]
  ],
  test:[
    ["Una razón de evidencia igual a uno…",2,["Descarta el enlace","Eso exige más información."],["Confirma el enlace","La evidencia es neutra."],["Conserva las posibilidades previas","Multiplica por uno."],["Duplica la probabilidad","No cambia la razón."]],
    ["¿Qué operación permite agregar pesos logarítmicos bajo independencia condicional?",0,["Sumarlos","El logaritmo convierte productos en sumas."],["Multiplicarlos","Se multiplican razones originales."],["Tomar el máximo","Pierde señales."],["Restar siempre el segundo","Depende de su signo."]]
  ]
},
{
  titulo:"¿Se puede convertir la serie de horas con una matriz de puestos?",
  objetivo:"Construir matrices de transición específicas por magnitud y detectar saltos artificiales de productividad.",
  modelo:[
    "Una correspondencia entre clasificaciones permite varios destinos por origen. Cuando una rama se divide, la cuota de puestos de un destino puede diferir de su cuota de horas si la jornada media también difiere.",
    "Para cada magnitud suma los valores doblemente codificados por par de ramas y divide por el total de la fila de origen. Agrega después todos los orígenes que llegan al mismo destino. Una fila sin observaciones necesita una decisión explícita de imputación.",
    "Aplicar el mismo reparto a horas y puestos preserva la jornada media del origen en todas sus partes. El cierre agregado puede ser exacto mientras las jornadas por rama están sesgadas. Comprueba el puente en un periodo con ambas clasificaciones."
  ],
  aplicacion:"Una rama que se divide",
  analisis:[
    ["Puestos","De 100 puestos, 60 pasan a X y 40 a Y."],
    ["Horas","De 12.000 horas, 8400 corresponden a X y 3600 a Y. Las medias son 140 y 90 horas."],
    ["Audita","La matriz de puestos asignaría 7200 horas a X. El error de −1200 se compensaría en Y y el control total no lo detectaría."]
  ],
  casos:taller(["Jornada de X alta","Jornada de X baja","Proporciones iguales"],[[60,70],[45,30],[50,50]],(a,b)=>[
    `Una rama aporta 200 puestos y 24.000 horas. X absorbe el ${a} % de puestos y el ${b} % de horas según la doble codificación. Estima la jornada correcta y el error de horas en X si se usan pesos de puestos, estimado menos correcto.`,
    ["Horas por puesto en X",120*b/a,"Divide las horas de destino entre sus puestos."],
    ["Error de asignación (horas)",240*(a-b),"Aplica la diferencia de pesos al total de horas."],
    "La media de origen son 120 horas por puesto.",
    `X tiene ${2*a} puestos y ${240*b} horas. La jornada es ${fmt(120*b/a)}.`,
    `El reparto común atribuiría ${240*a} horas. El error es ${240*(a-b)} y se compensa en el otro destino.`
  ]),
  preguntas:[
    ["¿Por qué no basta una tabla de correspondencias entre códigos para reconstruir importes?","Indica destinos posibles, pero no la distribución cuantitativa de cada magnitud. Hace falta doble codificación o un supuesto contrastable."],
    ["¿Cómo separarías un cambio de clasificación de un cambio de actividad entre años?","Construiría una base doble en el periodo de solapamiento. Calcularía el salto de clasificación a fecha fija y la evolución en una misma clasificación."]
  ],
  test:[
    ["Si una rama recibe el 30 % de puestos y el 45 % de horas, su jornada frente al origen es…",3,["0,67 veces","Se invirtió el cociente."],["0,15 veces","Es la diferencia de pesos."],["Igual","Las cuotas difieren."],["1,5 veces","45 dividido entre 30."]],
    ["¿Qué control detecta un trasvase de horas compensado entre dos ramas?",1,["El total nacional","Permanece igual."],["Comparar jornadas por rama con la doble codificación","El error modifica los cocientes de destino."],["El número de filas","No valida importes."],["La suma de todos los puestos","No comprueba horas."]]
  ]
},
{
  titulo:"¿Cuánto VAB adicional permite justificar una discrepancia laboral?",
  objetivo:"Aplicar el método del insumo de trabajo tras homogeneizar fuentes y descontar cobertura previa.",
  modelo:[
    "La comparación entre oferta de trabajo y empleo observado en empresas requiere una unidad común. Ajusta la base residencial al concepto interior, incluye trabajos secundarios y compara horas efectivas del mismo periodo y actividad.",
    "Una diferencia positiva puede reflejar actividad sin cobertura, pero también errores muestrales o temporales. Antes de expandirla separa las horas ya cubiertas mediante otras imputaciones y documenta cada solapamiento.",
    "Multiplicar horas adicionales por producción por hora estima producción. Para obtener VAB hay que descontar consumos intermedios. Si el coeficiente disponible ya es VAB por hora, repetir la deducción infravalora el ajuste."
  ],
  aplicacion:"Conciliación de una rama",
  analisis:[
    ["Brecha","Tras armonizar fuentes aparecen 10.000 horas de diferencia. Ya se imputaron 2000 en otra partida."],
    ["Producción","Las 8000 restantes a 50 €/h darían 400.000 € de producción adicional bajo esa hipótesis."],
    ["VAB","Con consumos intermedios del 40 % el VAB sería 240.000 €. Una productividad distinta exige repetir el cálculo."]
  ],
  casos:taller(["Cobertura parcial","Más solapamiento","Mayor valor añadido"],[[2,40],[6,40],[4,25]],(a,b)=>[
    `Una brecha armonizada de 10 mil horas contiene ${a} mil ya imputadas. Supón que todo el resto corresponde a producción no cubierta de 50 €/h. Consumos intermedios del ${b} % de la producción.`,
    ["Producción adicional (miles €)",(10-a)*50,"Valora solo las horas sin imputación anterior."],
    ["VAB adicional (miles €)",(10-a)*50*(1-b/100),"Retén la fracción de valor añadido."],
    "Mil horas por euros por hora dan miles de euros.",
    `Quedan ${10-a} mil horas y ${(10-a)*50} mil euros de producción.`,
    `Los consumos intermedios son ${(10-a)*b/2} mil y el VAB asciende a ${(10-a)*(100-b)/2} mil.`
  ]),
  preguntas:[
    ["¿Qué harías con una brecha negativa?","Revisaría cobertura, errores, periodificación y doble contabilización. Evitaría convertir automáticamente el saldo en un ajuste negativo de producción."],
    ["¿Cómo acotarías la sensibilidad del ajuste a la productividad?","Aplicaría varios coeficientes compatibles con tamaño y actividad y mostraría resultados separados para horas, producción y VAB."]
  ],
  test:[
    ["Si se valoran 500 horas directamente a 30 € de VAB por hora, el VAB estimado es…",0,["15.000 €","El coeficiente ya es neto de consumos intermedios."],["500 €","Solo se contaron horas."],["30 €","Es el valor unitario."],["Menos de 15.000 € necesariamente","Se deducirían costes dos veces."]],
    ["¿Qué debe hacerse con horas incluidas en otra imputación?",2,["Duplicarlas","Inflaría la producción."],["Sumarlas otra vez","Es el mismo insumo."],["Excluir el solapamiento del nuevo ajuste","Cada hora se cubre una vez."],["Valorar siempre a la mitad","No corrige el doble cómputo."]]
  ]
},
{
  titulo:"¿Se compensan las revisiones entre dos entregas?",
  objetivo:"Relacionar el triángulo de revisiones con el error cuadrático a distintos horizontes.",
  modelo:[
    "Fija el trimestre de referencia. Para tres ediciones A, B y C de una misma tasa, las revisiones sucesivas son u = B − A y v = C − B. La revisión acumulada es u + v.",
    "Al promediar sus cuadrados sobre los mismos trimestres, el promedio de (u + v)² equivale a la suma de los promedios de u² y v² más dos veces la media de uv. Si los productos son negativos la segunda actualización compensa parte de la primera.",
    "La comparación requiere un panel equilibrado de trimestres y una definición estable. Mezclar revisiones ordinarias con una revisión de referencia introduce diferencias adicionales. La edición C es una referencia operativa, sujeta a posibles cambios futuros."
  ],
  aplicacion:"Dos trimestres y tres ediciones",
  analisis:[
    ["Primera revisión","De A a B se observan +0,2 y −0,2 puntos. Su media es cero y la de sus cuadrados 0,04."],
    ["Segunda revisión","De B a C hay −0,1 y +0,1 puntos. La media del producto uv es −0,02."],
    ["Acumulada","Resulta 0,04 + 0,01 − 0,04 = 0,01 puntos al cuadrado. La raíz acumulada vale 0,1 puntos."]
  ],
  casos:taller(["Compensación","Refuerzo","Corrección completa"],[[2,-1],[3,2],[4,-4]],(a,b)=>[
    `Para dos trimestres las revisiones A→B son ${a} y ${-a} décimas de punto. Las B→C son ${b} y ${-b} décimas en el mismo orden. Calcula la media del producto uv y la raíz cuadrática media de la revisión acumulada. Usa puntos porcentuales.`,
    ["Media del producto (pp²)",a*b/100,"Convierte a puntos antes de multiplicar."],
    ["Raíz acumulada (pp)",Math.abs(a+b)/10,"Suma cambios por trimestre antes de elevar al cuadrado."],
    "La raíz es no negativa.",
    `Los dos productos coinciden en ${fmt(a*b/100)} pp². Su signo indica si los cambios se compensan o refuerzan.`,
    `Las revisiones completas son ${fmt((a+b)/10)} y ${fmt(-(a+b)/10)} puntos. La raíz media cuadrática vale ${fmt(Math.abs(a+b)/10)}.`
  ]),
  preguntas:[
    ["¿Por qué una media de revisiones nula no garantiza estabilidad?","Se pueden cancelar cambios grandes de signo opuesto. La media absoluta y la raíz cuadrática conservan su magnitud."],
    ["¿Qué pierde un análisis que solo conserva la última serie descargada?","La información disponible en tiempo real en cada entrega. No puede reconstruir el primer avance ni aislar los distintos horizontes."]
  ],
  test:[
    ["Si B − A es +0,4 y C − B es −0,1 puntos, C − A vale…",1,["0,5","Sumaste módulos."],["0,3","Las diferencias son aditivas."],["−0,3","Se invirtió el orden."],["−0,04","Es el producto."]],
    ["Si todas las segundas revisiones deshacen exactamente las primeras, la raíz acumulada es…",3,["La suma de las raíces","Hay compensación."],["Dos veces la primera","Sería refuerzo."],["Siempre negativa","Una raíz cuadrática es no negativa."],["Cero","Cada cambio acumulado se anula."]]
  ],
  proyecto,fuentes:fuentes31
},
{
  titulo:"¿Cuánto detalle se pierde al proteger una tabla?",
  objetivo:"Comparar alternativas de publicación mediante una función de pérdida de información y controles de protección.",
  modelo:[
    "Antes de elegir una tabla publicable se identifican celdas que requieren protección y relaciones entre márgenes, periodos y otras publicaciones. La supresión primaria puede necesitar supresiones adicionales para garantizar la protección conjunta.",
    "Una vez validadas las alternativas por el equipo de confidencialidad, se puede comparar la utilidad perdida. Asigna un coste a cada celda según su importancia para los usuarios. La pérdida relativa es el peso oculto dividido por el peso total.",
    "Minimizar el número de celdas ocultas puede sacrificar márgenes valiosos. La pérdida ponderada solo ordena opciones que ya cumplen los criterios de protección. Debe revisarse al enlazar ediciones o publicar nuevas tablas."
  ],
  aplicacion:"Dos propuestas de difusión ya validadas",
  analisis:[
    ["Pesos","Diez celdas ordinarias pesan uno cada una y dos indicadores clave pesan cinco cada uno. Total de veinte."],
    ["Plan A","Oculta cuatro ordinarias. Pierde el 20 % del peso."],
    ["Plan B","Oculta un indicador clave. Pierde el 25 % pese a ocultar menos celdas. A conserva más utilidad con estos pesos."]
  ],
  casos:taller(["Márgenes prioritarios","Empate de utilidad","Mayor desagregación"],[[4,5],[6,6],[8,3]],(a,b)=>[
    `Una tabla ficticia contiene diez celdas ordinarias de peso uno y dos clave de peso ${b} cada una. Dos planes ya validados ocultan respectivamente ${a} ordinarias o una clave. Calcula la pérdida ponderada de cada plan.`,
    ["Pérdida A (%)",100*a/(10+2*b),"Divide el peso de las ordinarias ocultas por todo el peso."],
    ["Pérdida B (%)",100*b/(10+2*b),"Incluye el peso de una sola clave en el numerador."],
    "Las propuestas tienen el mismo denominador.",
    `El peso total es ${10+2*b}. A pierde ${a} unidades y B pierde ${b}.`,
    `Las pérdidas son ${fmt(100*a/(10+2*b))} % y ${fmt(100*b/(10+2*b))} %. Compara su sensibilidad a los pesos.`
  ]),
  preguntas:[
    ["¿Qué condición debe cumplirse antes de minimizar la pérdida de uso?","Todas las opciones candidatas deben superar la evaluación de protección del conjunto que se va a difundir."],
    ["¿Qué documentarías al suprimir una celda?","Una marca diferenciada de cero y dato ausente, el criterio metodológico general y una alternativa agregada si resulta segura."]
  ],
  test:[
    ["Una celda protegida sin cifra se debe interpretar como…",0,["Valor no difundido","Su magnitud no se publica."],["Cero estructural","No se deriva de la marca."],["Dato inexistente","Puede estar observado."],["Estimación negativa","El signo se desconoce."]],
    ["Con peso oculto 6 y total 30 la pérdida ponderada es…",2,["5 %","Se invirtió la razón."],["6 %","Falta el denominador."],["20 %","Se pierde una quinta parte."],["80 %","Es la utilidad conservada."]]
  ]
},
{
  titulo:"¿Qué proceso condiciona la fecha de difusión?",
  objetivo:"Identificar el camino crítico y distinguir duración de calendario de carga de trabajo.",
  modelo:[
    "Representa las dependencias entre operaciones como una red de tareas. Una actividad que necesita dos fuentes solo puede iniciarse cuando termina la última de ambas. Sus tiempos en paralelo se combinan mediante el máximo.",
    "El camino crítico determina la duración mínima del proceso bajo esas dependencias y recursos. Una tarea con holgura positiva admite cierto retraso sin modificar la fecha de salida. Si cambia un plazo, la rama crítica puede cambiar.",
    "El GSBPM sirve para clasificar y documentar procesos. La red de precedencias concreta cómo se ejecutan en una operación. Los bucles de revisión y las incidencias requieren registrar versiones y recalcular tiempos."
  ],
  aplicacion:"Dos fuentes para una entrega",
  analisis:[
    ["Recepción","Depurar una encuesta ocupa seis horas y validar un registro cuatro desde el mismo inicio."],
    ["Integración","Unir exige ambas fuentes y tarda dos horas. El análisis final requiere otras tres."],
    ["Calendario","La publicación está lista en once horas. El registro tiene dos horas de holgura. Reducir solo su duración no adelanta la entrega."]
  ],
  casos:taller(["Registro rápido","Cuello de botella","Llegada simultánea"],[[8,5],[4,9],[7,7]],(a,b)=>[
    `Dos equipos independientes arrancan juntos. Preparar la encuesta tarda ${a} horas y el registro ${b}. La integración requiere ambas salidas y ocupa dos horas. Tras ella, validar y difundir lleva tres más.`,
    ["Duración mínima (horas)",Math.max(a,b)+5,"Toma la rama más larga y suma el tramo común."],
    ["Holgura del registro (horas)",Math.max(0,a-b),"Calcula cuánto puede tardar de más el registro sin retrasar la integración."],
    "La holgura del registro es cero cuando termina el último o empata.",
    `Las dos fuentes están listas a las ${Math.max(a,b)} horas. La salida requiere ${Math.max(a,b)+5} en total.`,
    `El registro termina en la hora ${b}. Su holgura es ${Math.max(0,a-b)} horas.`
  ]),
  preguntas:[
    ["¿Qué ocurre si ambos procesos necesitan al mismo analista a tiempo completo?","La ejecución paralela deja de ser factible. Hay que nivelar recursos y recalcular el calendario."],
    ["¿Cómo evaluarías una automatización que ahorra horas fuera del camino crítico?","Separaría el ahorro de trabajo y costes del cambio en la fecha de difusión. Puede liberar recursos y absorber incidencias."]
  ],
  test:[
    ["Si dos tareas paralelas duran tres y ocho horas, ¿cuándo puede empezar su sucesora común?",3,["A las tres horas","Falta la segunda."],["A las once","Se han puesto en serie."],["A las cinco","Es la diferencia."],["A las ocho","Ambas han concluido."]],
    ["Una tarea crítica sin holgura se retrasa una hora y nada más cambia. La entrega…",1,["Se adelanta","No se acortó ninguna tarea."],["Se retrasa una hora","El retraso alcanza el final."],["Mantiene su fecha","Haría falta compensación."],["Se retrasa siempre dos horas","No se duplica el retraso."]]
  ]
},
{
  titulo:"¿Dónde fijar el umbral de revisión humana?",
  objetivo:"Comparar políticas de clasificación automática por coste esperado, capacidad y riesgo de error en agregados.",
  modelo:[
    "Una regla de clasificación selectiva acepta predicciones de alta confianza y deriva el resto a revisión. Si p es una probabilidad calibrada de acierto y el coste de error es L, aceptar genera una pérdida esperada de (1 − p)L.",
    "Con revisión perfecta de coste c conviene revisar si la pérdida evitada supera c. Si hay límite de capacidad y cada expediente ocupa el mismo tiempo, ordena por beneficio neto esperado positivo. Si el revisor también falla hay que descontar su pérdida residual.",
    "El coste puede reflejar el impacto sobre el empleo o el VAB de una rama. Mantén una muestra aleatoria auditada de expedientes aceptados para estimar errores fuera del circuito de revisión y vigila la calibración por periodo."
  ],
  aplicacion:"Clasificación de actividad con impacto desigual",
  analisis:[
    ["Unidad pequeña","Con confianza del 80 % y pérdida de 20 unidades, aceptar cuesta en esperanza 4."],
    ["Unidad grande","Con confianza del 95 % y pérdida de 200, aceptar cuesta 10. Revisar cualquiera cuesta 5."],
    ["Decide","Si hay un solo turno conviene revisar la grande. Su mayor confianza no compensa el impacto potencial del error."]
  ],
  casos:taller(["Alta exposición","Bajo riesgo","Punto de corte"],[[95,200],[90,30],[80,25]],(a,b)=>[
    `Un clasificador asigna una probabilidad calibrada de acierto del ${a} %. Una clasificación errónea cuesta ${b} unidades. La revisión perfecta cuesta cinco. Calcula la pérdida al aceptar y la ventaja neta de revisar.`,
    ["Pérdida esperada",(100-a)*b/100,"Pondera el impacto por la probabilidad de error."],
    ["Beneficio neto de revisar",(100-a)*b/100-5,"Descuenta el coste de intervención."],
    "La tasa de error es el complemento de la confianza.",
    `El error tiene una probabilidad del ${100-a} %. La pérdida esperada es ${fmt((100-a)*b/100)}.`,
    `La revisión ahorra en términos netos ${fmt((100-a)*b/100-5)} unidades. Cero implica indiferencia en coste esperado.`
  ]),
  preguntas:[
    ["¿Qué sesgo aparece al evaluar el clasificador solo con expedientes derivados?","La muestra se concentra en casos dudosos o de alto impacto. Haría falta auditar también aceptados y ponderar por probabilidades de selección."],
    ["¿Cómo comprobarías la estabilidad de la clasificación entre ediciones de CNAE?","Separaría cambios de taxonomía y cambios del modelo mediante una muestra de doble codificación, comparando errores por rama y su impacto en empleo y horas."]
  ],
  test:[
    ["Con acierto calibrado del 98 % y coste de error 500, la pérdida esperada es…",2,["490","Usa la probabilidad de acierto."],["2","Es el porcentaje de error."],["10","0,02 por 500."],["500","Supone error seguro."]],
    ["¿Qué valida la calibración de una confianza del 90 %?",0,["Cerca del 90 % de aciertos entre casos con esa confianza","Se compara frecuencia y probabilidad en datos independientes."],["El 90 % de cobertura automática","Mide otra cosa."],["Un ahorro del 90 %","Depende de los costes."],["Que nunca haya errores","La probabilidad admite fallos."]]
  ]
}
];
