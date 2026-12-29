import seminarios from "./seminarios30.js";
const temas=[
{
  titulo: "Saldo vegetativo, migraciones y balance demográfico",
  nucleo: "¿Cómo puede crecer la población de un país donde las defunciones superan a los nacimientos?",
  requiere: "4.02 Estadística descriptiva y distribuciones",
  texto: [
    "El **saldo vegetativo** de la población residente es la diferencia entre nacimientos de madres residentes y defunciones de residentes durante un periodo. El saldo migratorio resta emigraciones a inmigraciones. Los primeros son sucesos vitales y los segundos, cambios de residencia habitual.",
    "La variación entre dos cifras de población se reconcilia mediante ΔP = nacimientos − defunciones + entradas − salidas + ajuste estadístico. El ajuste recoge diferencias de medición o revisión cuando los componentes proceden de fuentes distintas. Si calculas el saldo migratorio como residuo, puede incorporar ese ajuste.",
    "Las migraciones entre regiones del mismo país modifican cada población regional y se cancelan en el agregado nacional con cobertura homogénea. Un mismo saldo neto puede proceder de movimientos brutos muy distintos, con efectos diferentes sobre la estructura por edad y el mercado laboral."
  ],
  caso: "Cuánto saldo migratorio compensa las defunciones",
  pasos: [
    ["Usa la referencia","Según el INE, el saldo vegetativo de residentes en España en 2024 fue de −116.056 personas. Para el ejercicio supón un saldo migratorio de +150.000 y ajuste estadístico nulo."],
    ["Cierra el balance","El incremento sería −116.056 + 150.000 = 33.944 personas. Para mantener la población constante se necesitaría un saldo migratorio positivo de 116.056."],
    ["Introduce una discrepancia","Si los recuentos inicial y final mostrasen un crecimiento de 34.500, el ajuste sería 34.500 − 33.944 = 556 personas. Es una diferencia hipotética que habría que investigar."]
  ],
  errores: [
    ["Mezclar sucesos del territorio y de residentes","Alinea los universos antes de calcular el saldo. Los totales de sucesos inscritos en un país pueden incluir no residentes."],
    ["Confundir saldo e inmigración","Las 150.000 personas del supuesto son la diferencia neta entre entradas y salidas."]
  ],
  puente: "En el PIB por habitante se relaciona un flujo anual con una población media del periodo. Si cambia la población por revisión censal, el cociente puede variar aunque el PIB se mantenga idéntico.",
  preguntas: [
    ["¿Qué ocurre con el saldo nacional si una persona cambia Madrid por Málaga?","No hay migración exterior. La salida de una región coincide con la entrada en otra."],
    ["¿Cómo calcular el saldo migratorio necesario para crecer en 10.000 personas con saldo natural de −2.000 y sin ajuste?","Se necesitan 12.000 entradas netas."]
  ],
  test: [
    ["Con 800 nacimientos, 950 defunciones y 240 entradas netas, ¿cuál es la variación sin ajuste?",1,["−150","Ese es solo el saldo natural."],["+90","800 − 950 + 240 = 90."],["+390","Has cambiado el signo del saldo natural."],["+240","Faltan los sucesos vitales."]],
    ["Las entradas son 700 y las salidas 500. ¿Qué pasaría con el saldo si ambas se duplicaran?",3,["Sería cero","Los dos flujos siguen siendo diferentes."],["Seguiría en 200","Duplicar ambos flujos duplica su diferencia."],["Pasaría a 2.400","Es la suma de los flujos duplicados."],["Pasaría a 400","1.400 − 1.000 = 400."]]
  ],
  fuentes: [
    ["INE · Movimiento Natural de la Población 2024","https://www.ine.es/dyngs/Prensa/MNP2024.htm","Saldo vegetativo de residentes y distinción entre residencia y territorio."],
    ["Eurostat · Demographic balance and crude rates, demo_gind", "https://ec.europa.eu/eurostat/cache/metadata/en/demo_gind_esmspop_md.htm", "Reconstruye el saldo migratorio con ajuste estadístico por diferencia y distingue el resultado de los movimientos migratorios observados."]
  ]
},
{
  titulo: "Fecundidad, calendario e intensidad",
  nucleo: "Si las familias retrasan el primer hijo, ¿por qué puede caer el indicador anual aunque la descendencia final se mantenga?",
  requiere: "30.01 Saldo vegetativo, migraciones y balance demográfico",
  texto: [
    "La tasa específica de fecundidad de una edad divide los nacimientos de madres de esa edad entre la exposición de las mujeres de esa edad en años-persona. En la práctica puede aproximarse la exposición anual con la población media. La tasa bruta de natalidad utiliza en cambio a toda la población.",
    "El **indicador coyuntural de fecundidad** suma las tasas anuales por edad de un mismo periodo. Con intervalos quinquenales, suponiendo tasas constantes dentro de cada intervalo, multiplica cada tasa por cinco. Si las tasas vienen por mil, divide el resultado entre mil para obtener hijos por mujer.",
    "El indicador describe una generación ficticia sometida en todas las edades a las tasas actuales. La descendencia final de una cohorte real requiere seguirla a través del tiempo. El aplazamiento puede deprimir el indicador de periodo y dar lugar a una recuperación posterior, cuya magnitud no está garantizada."
  ],
  caso: "Una generación sintética con tres grupos",
  pasos: [
    ["Define los grupos","Las tasas anuales por mil mujeres son 30 entre 20 y 24 años, 90 entre 25 y 29, y 100 entre 30 y 34. Supón fecundidad cero en las demás edades y tasas uniformes en cada grupo."],
    ["Integra por edades","El indicador es 5 × (30 + 90 + 100)/1.000 = 1,10 hijos por mujer. El último grupo aporta 0,50 hijos por mujer."],
    ["Prueba un retraso","Si el grupo de 25 a 29 baja a 70 y los demás no cambian ese año, el indicador cae a 1,00. Para evaluar la recuperación de esa cohorte hay que observarla a edades superiores."]
  ],
  errores: [
    ["Sumar tasas quinquenales sin ponderar su amplitud","Una tasa anual del grupo se aplica durante cinco edades simples en esta aproximación."],
    ["Predecir los nacimientos solo con la fecundidad sintética","También importa cuántas mujeres hay en cada edad."]
  ],
  puente: "Una proyección de nacimientos ayuda a anticipar demanda de servicios educativos. El consumo público en educación dependerá además de escolarización, costes por alumno, cobertura y decisiones presupuestarias.",
  preguntas: [
    ["¿Qué puede explicar más nacimientos con tasas específicas constantes?","Una mayor exposición de mujeres en edades de fecundidad alta."],
    ["¿Cómo se distingue un indicador de periodo de uno de cohorte?","El primero combina edades observadas en una misma fecha. El segundo reúne observaciones de una generación a lo largo de los años."]
  ],
  test: [
    ["Una tasa de 80 por mil mujeres y año se mantiene en cinco edades. ¿Qué aporta al indicador?",2,["0,08 hijos por mujer","Correspondería a una sola edad."],["4 hijos por mujer","Hay que dividir entre mil."],["0,40 hijos por mujer","5 × 80/1.000 = 0,40."],["0,016 hijos por mujer","La amplitud multiplica la tasa."]],
    ["¿Qué mide la descendencia final de una cohorte?",0,["Hijos medios de una generación al terminar su etapa fértil","Sigue a la misma generación."],["Nacimientos anuales por habitante","Es una tasa bruta de natalidad."],["Edad media de las madres","Describe el calendario."],["Tasas por edad de un solo año sumadas","Define una medida de periodo."]]
  ],
  fuentes: [
    ["INE · Indicadores Demográficos Básicos","https://ine.es/metodologia/t20/metodologia_idb.pdf","Tasas por edad e indicador coyuntural de fecundidad."],
    ["Eurostat · Fertility indicators, demo_fer", "https://ec.europa.eu/eurostat/cache/metadata/en/demo_fer_esms.htm", "Distingue nacimientos, tasas específicas e indicador sintético. Repite el cálculo manteniendo fija la población expuesta por edad."]
  ]
},
{
  titulo: "Tablas de mortalidad y esperanza de vida",
  nucleo: "La esperanza de vida a los 65 años se calcula entre quienes ya han alcanzado esa edad.",
  requiere: "4.03 Probabilidad e inferencia: estimación e intervalos",
  texto: [
    "Una tabla de mortalidad sigue una generación teórica. Si lₓ personas llegan vivas a la edad exacta x y qₓ es la probabilidad condicional de morir antes de x + 1, las defunciones esperadas son dₓ = lₓqₓ. Sobreviven lₓ₊₁ = lₓ − dₓ.",
    "Los años-persona del intervalo, Lₓ, se aproximan por la media de supervivientes al inicio y al final si las muertes se distribuyen uniformemente en un año. La **esperanza de vida restante** eₓ es el total de años-persona desde x en adelante, Tₓ, dividido por lₓ. El grupo abierto de edades altas requiere un cierre apropiado.",
    "En una tabla de periodo se mantienen las condiciones de mortalidad por edad observadas en ese periodo. Una cohorte real experimentará las condiciones de años futuros. Para calcular la duración esperada de una pensión importan la edad de entrada y la supervivencia posterior de la población cubierta."
  ],
  caso: "Un año de la tabla a partir de los 65",
  pasos: [
    ["Sitúa la cohorte","Llegan 10.000 personas a los 65 años y q₆₅ = 0,02. La tabla proporciona T₆₆ = 186.200 años-persona. Supón muertes uniformes durante el año."],
    ["Calcula la exposición","Mueren 200 y llegan 9.800 a los 66. Entre ambas edades se acumulan (10.000 + 9.800)/2 = 9.900 años-persona."],
    ["Construye la esperanza","T₆₅ = 9.900 + 186.200 = 196.100. La esperanza restante es 19,61 años a los 65 y 186.200/9.800 = 19 años a los 66."]
  ],
  errores: [
    ["Restar 65 a la esperanza al nacer","Hay que condicionar a haber sobrevivido hasta los 65."],
    ["Usar defunciones por año-persona como probabilidad exacta","Una tasa central y una probabilidad tienen denominadores distintos. Convertirlas exige hipótesis sobre el momento de las muertes."]
  ],
  puente: "Los años esperados de percepción ayudan a proyectar prestaciones futuras. El flujo de prestaciones del año depende de quién tiene derecho durante ese año y de los importes reconocidos.",
  preguntas: [
    ["¿Cómo afecta duplicar todos los supervivientes de la tabla manteniendo las probabilidades?","Se duplican los años-persona, por lo que la esperanza de vida permanece igual."],
    ["¿Puede una generación vivir más que lo indicado por una tabla de periodo?","Sí, si las condiciones futuras de supervivencia mejoran suficientemente."]
  ],
  test: [
    ["Con lₓ = 5.000 y qₓ = 0,04, ¿cuántas personas llegan a x + 1?",3,["200","Es el número de defunciones."],["5.200","Las defunciones se restan."],["4.980","Eso supondría una probabilidad de 0,004."],["4.800","5.000 × 0,96 = 4.800."]],
    ["Si Tₓ = 60.000 años-persona y lₓ = 3.000, ¿cuánto vale eₓ?",1,["0,05 años","Has invertido la división."],["20 años","60.000/3.000 = 20."],["57.000 años","No se restan ambas magnitudes."],["3.000 años","Es el tamaño de la cohorte superviviente."]]
  ],
  fuentes: [
    ["INE · Tablas de mortalidad","https://www.ine.es/metodologia/t20/t2020319a.pdf","Probabilidades de muerte, población estacionaria y esperanza de vida."],
    ["Eurostat · Método de Sullivan", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3ASullivan_method", "Combina los años vividos de la tabla de mortalidad con la prevalencia por edad. Indica qué hipótesis necesitas para hablar de años en buena salud."]
  ]
},
{
  titulo: "Mortalidad comparada y estandarización por edad",
  nucleo: "Una región puede registrar más defunciones por habitante incluso cuando presenta menor mortalidad en todos los grupos de edad.",
  requiere: "30.03 Tablas de mortalidad y esperanza de vida",
  texto: [
    "La tasa bruta es una media de tasas por edad con pesos iguales a las proporciones de exposición de cada grupo. Comparar territorios con pirámides distintas combina dos dimensiones, la composición de la población y el riesgo observado a cada edad.",
    "La **estandarización directa** aplica a cada territorio los mismos pesos de edad. Multiplica sus tasas específicas por los pesos de una población estándar y suma los productos. Si las tasas de dos territorios se cruzan, el resultado de la comparación puede depender de la referencia elegida.",
    "En grupos pequeños, unas pocas defunciones pueden alterar mucho las tasas. La estandarización indirecta aplica tasas de referencia a las exposiciones locales y compara defunciones observadas con esperadas. Dos razones indirectas pueden incorporar ponderaciones distintas y requieren cautela al compararlas."
  ],
  caso: "Dos regiones con edades distintas",
  pasos: [
    ["Define los riesgos","Las tasas por mil de jóvenes y mayores son 1 y 20 en A, 2 y 25 en B. La exposición de mayores pesa un 40 % en A y un 10 % en B."],
    ["Calcula las tasas brutas","En A resulta 0,6 × 1 + 0,4 × 20 = 8,6 por mil. En B, 0,9 × 2 + 0,1 × 25 = 4,3 por mil. La tasa bruta de A duplica la de B."],
    ["Estandariza","Con un estándar del 80 % de jóvenes y 20 % de mayores, A obtiene 4,8 por mil y B 6,6 por mil. El orden se invierte al usar pesos comunes."]
  ],
  errores: [
    ["Presupuestar con la tasa estandarizada","Para estimar sucesos reales hay que usar la estructura de la población atendida."],
    ["Declarar causal la diferencia ajustada","La estandarización controla la estructura de edad elegida, pero pueden persistir diferencias sociales o de registro."]
  ],
  puente: "Para comparar costes sanitarios medios entre regiones se puede aplicar el mismo procedimiento a perfiles de gasto por edad. Para cerrar la cuenta de consumo sanitario hay que volver a los efectivos y al gasto efectivamente observado.",
  preguntas: [
    ["¿Por qué especificar el estándar utilizado?","Porque sus pesos determinan el valor de la tasa ajustada y, a veces, el orden de los territorios."],
    ["¿Qué significa una razón observados/esperados de 1,20?","Se observan un 20 % más de defunciones que las esperadas con las tasas de referencia."]
  ],
  test: [
    ["Con pesos comunes del 75 % y 25 % y tasas de 4 y 12 por mil, ¿qué tasa directa resulta?",0,["6 por mil","0,75 × 4 + 0,25 × 12 = 6."],["8 por mil","Das el mismo peso a ambos grupos."],["10 por mil","Inviertes los pesos."],["16 por mil","Sumas tasas sin ponderar."]],
    ["¿Qué conserva la estandarización directa?",2,["Los pesos originales de cada población","Se sustituyen por un estándar."],["Las defunciones totales observadas","La operación construye una comparación hipotética."],["Las tasas específicas de cada población","Se aplican a una estructura común."],["Una tasa bruta idéntica en cada región","Los riesgos por grupo pueden diferir."]]
  ],
  fuentes: [
    ["OMS · Age Standardization of Rates","https://cdn.who.int/media/docs/default-source/gho-documents/global-health-estimates/gpe_discussion_paper_series_paper31_2001_age_standardization_rates.pdf","Estandarización directa y elección de población de referencia."],
    ["Public Health Technical Guidance · Directly standardised rates", "https://fingertips.phe.org.uk/static-reports/public-health-technical-guidance/Standardisation/DSRs.html", "Revisa las condiciones para construir un intervalo de una tasa ajustada por edad y el papel de los estratos con pocas defunciones."]
  ]
},
{
  titulo: "Proyecciones por cohortes y componentes",
  nucleo: "¿A cuántos alumnos de hoy podemos esperar en el mercado laboral dentro de diez años?",
  requiere: "30.03 Tablas de mortalidad y esperanza de vida",
  texto: [
    "El método de **cohortes y componentes** desplaza a cada generación por edad y sexo, aplica probabilidades de supervivencia y añade los movimientos migratorios que correspondan a esa generación. En una aproximación anual, P(x+1,t+1) = P(x,t) × s(x,t) + M, donde M representa la contribución migratoria neta al cierre, ya ajustada por supervivencia y edad de llegada.",
    "La cohorte inicial del año siguiente requiere estimar nacimientos a partir de las exposiciones y tasas de fecundidad por edad. Hay que incorporar la supervivencia de los nacidos hasta la fecha de referencia y sus migraciones. El último grupo abierto acumula tanto supervivientes del propio grupo como quienes acceden a él.",
    "Una proyección describe qué ocurriría bajo unas hipótesis. Compara escenarios variando un supuesto cada vez para aislar su contribución y después varios para estudiar interacciones. A corto plazo, buena parte de la población de edades laborales futuras ya ha nacido."
  ],
  caso: "Seguir una generación durante dos años",
  pasos: [
    ["Fija la convención","Hay 20.000 personas de 18 años a comienzos de año. La supervivencia al siguiente escalón es 0,999. Se añaden 320 migrantes netos de la cohorte al cierre. El año siguiente la supervivencia es 0,998 y la migración neta al cierre es −100."],
    ["Avanza dos veces","A los 19 años quedan 20.000 × 0,999 + 320 = 20.300. A los 20 se proyectan 20.300 × 0,998 − 100 = 20.159,4 personas."],
    ["Contrasta escenarios","Sin migraciones se obtendrían 20.000 × 0,999 × 0,998 = 19.940,04. La diferencia es 219,36, porque los 320 incorporados el primer año también están expuestos a mortalidad el segundo."]
  ],
  errores: [
    ["Sumar toda la migración al final","Se perderían las exposiciones posteriores de quienes llegaron antes."],
    ["Redondear en cada paso","Los efectivos proyectados son valores esperados. Conserva decimales hasta la presentación final."]
  ],
  puente: "La proyección de personas por edad puede alimentar escenarios de empleo y consumo. Convertirla en puestos equivalentes requiere hipótesis adicionales sobre participación, ocupación, pluriempleo y horas trabajadas.",
  preguntas: [
    ["¿Cómo se maneja el grupo de 100 y más años?","Suma supervivientes de 99 y de 100 o más, con sus respectivas probabilidades y los ajustes migratorios."],
    ["¿Es una horquilla de escenarios un intervalo de confianza?","Solo cabe una interpretación probabilística si se ha especificado y estimado un modelo de incertidumbre adecuado."]
  ],
  test: [
    ["Con 1.000 personas, supervivencia 0,98 y saldo al cierre de −15, ¿cuál es el efectivo final?",3,["995","Has sumado las salidas netas."],["980","Falta la migración."],["965,3","Aplicas el saldo antes de la supervivencia."],["965","1.000 × 0,98 − 15 = 965."]],
    ["¿Qué información permite estimar nacimientos en una proyección por edades?",0,["Exposición y fecundidad específicas","Sus productos se suman por edad."],["Solo la población total","Falta la composición y el patrón de fecundidad."],["Solo el saldo migratorio","Faltan los nacimientos de la población ya residente."],["El número de hogares","No identifica las exposiciones relevantes."]]
  ],
  fuentes: [["INE · Proyecciones de población","https://www.ine.es/metodologia/t20/meto_propob_2024_2074.pdf","Metodología de la edición 2024–2074 y tratamiento de los fenómenos demográficos."]]
},
{
  titulo: "Envejecimiento, dependencia y apoyo económico",
  nucleo: "¿Cuántas personas en edad de trabajar hay por cada mayor y cuántas de ellas trabajan realmente?",
  requiere: "30.01 Saldo vegetativo, migraciones y balance demográfico",
  texto: [
    "Para reproducir el criterio de los indicadores básicos del INE, la **dependencia de mayores** es 100 × población de 65 o más años / población de 16 a 64 años. La dependencia juvenil usa como numerador a los menores de 16. Al compartir denominador, ambas suman la dependencia demográfica total.",
    "La razón potencial de apoyo es la inversa de la dependencia de mayores expresada como proporción. Cuenta personas de 16 a 64 por cada persona de 65 o más. Antes de comparar países comprueba los cortes de edad, pues usar de 15 a 64 o de 20 a 64 modifica los resultados.",
    "La edad aproxima etapas vitales. Hay mayores que trabajan, menores de 65 que cobran pensiones y adultos que estudian o cuidan a familiares sin remuneración. Para analizar la financiación hacen falta cotizantes, beneficiarios, bases y prestaciones. Para estudiar cuidados interesan también autonomía, salud y estructura de los hogares."
  ],
  caso: "Dos sociedades con la misma dependencia total",
  pasos: [
    ["Ordena por edades","En miles de personas, A tiene 150 menores de 16, 600 de 16 a 64 y 150 mayores de 64. B tiene 90, 600 y 210 respectivamente."],
    ["Calcula las razones","Ambas tienen 300/600 × 100 = 50 dependientes demográficos por cada 100 personas de 16 a 64. La dependencia de mayores pasa de 25 en A a 35 en B."],
    ["Invierte el indicador","En A hay 600/150 = 4 personas en edad laboral por mayor. En B hay 600/210 ≈ 2,86. Las mismas tasas totales admiten demandas distintas de educación y cuidados."]
  ],
  errores: [
    ["Dividir por la población total","Se obtiene el peso de los mayores en la población, una medida distinta de dependencia."],
    ["Interpretar edades como situación económica","Una estructura por edades no permite contar ocupados ni beneficiarios de una prestación."]
  ],
  puente: "Las transferencias sociales en especie incluyen servicios de educación y sanidad financiados por administraciones públicas para hogares. Un cambio de estructura por edad modifica la demanda potencial de esos servicios con población total constante.",
  preguntas: [
    ["¿Cómo se obtiene la razón de apoyo a partir de una dependencia de mayores de 40 por cien?","100/40 = 2,5 personas en el grupo de 16 a 64 por cada mayor."],
    ["¿Por qué una entrada de adultos jóvenes puede reducir la dependencia a corto plazo?","Aumenta el denominador si los demás grupos se mantienen constantes."]
  ],
  test: [
    ["Con 40 menores, 160 adultos de 16 a 64 y 40 mayores, ¿cuál es la dependencia total por cien?",2,["25","Corresponde a una de las dos dependencias parciales."],["33,33","Has dividido por toda la población."],["50","100 × (40 + 40)/160 = 50."],["80","Es el número de menores y mayores."]],
    ["En dos países con idéntica pirámide, ¿qué puede cambiar la razón de ocupados por mayor?",1,["El nombre de los grupos de edad","Cambiar una etiqueta deja iguales los recuentos."],["La tasa de empleo por edad","Modifica el número de ocupados."],["La unidad monetaria","La razón se mide en personas."],["Expresar todas las cifras en miles","El factor de escala se cancela."]]
  ],
  fuentes: [
    ["INE · Indicadores Demográficos Básicos","https://ine.es/metodologia/t20/metodologia_idb.pdf","Proporciones por edad y tasas de dependencia demográfica."],
    ["Demographic Research · Economic support ratios and the demographic dividend in Europe", "https://www.demographic-research.org/volumes/vol30/34/30-34.pdf", "Compara un cociente basado en edades con otro ponderado por los perfiles de renta y consumo. ¿Qué ocurre si cambia la edad de entrada al empleo?"]
  ]
},
{
  titulo: "Envejecimiento, participación laboral y horas trabajadas",
  nucleo: "La tasa de actividad agregada puede caer aunque aumente dentro de cada grupo de edad.",
  requiere: "3.03 Mercado de trabajo: paro, actividad y curva de Phillips",
  texto: [
    "La población activa reúne personas ocupadas y paradas según los criterios de la encuesta. La tasa de actividad de cada grupo divide activos por población del grupo. Su media ponderada por los pesos demográficos reproduce la tasa agregada si se cubre el mismo universo.",
    "Para aislar el **efecto composición**, aplica las tasas iniciales a los pesos finales. La diferencia respecto a la tasa inicial refleja la nueva distribución por edades. La distancia desde ese contrafactual hasta el resultado final recoge los cambios en tasas con ponderaciones finales. Invertir el orden reasigna la interacción entre ambos componentes.",
    "Para traducir población a volumen de trabajo, multiplica en cada grupo los efectivos por la participación, por uno menos la tasa de paro entre activos y por las horas efectivas medias por ocupado. Suma después las horas. Este escenario exige supuestos propios sobre empleo y jornada."
  ],
  caso: "Más actividad por grupo y menos en conjunto",
  pasos: [
    ["Fija la estructura","Hay 1.000 adultos. Al principio el grupo más joven representa el 70 % y el de mayor edad el 30 %, con tasas de actividad del 80 % y 40 %. Después los pesos son 60 % y 40 % y las tasas 82 % y 44 %."],
    ["Cambia solo los pesos","La tasa inicial es 0,7 × 80 + 0,3 × 40 = 68 %. Con la composición final y tasas antiguas resulta 64 %. El cambio de estructura aporta −4 puntos porcentuales."],
    ["Actualiza las tasas","La tasa final es 0,6 × 82 + 0,4 × 44 = 66,8 %. Las tasas aportan +2,8 puntos y el cambio neto es −1,2 puntos. Los activos pasan de 680 a 668."]
  ],
  errores: [
    ["Confundir participación y ocupación","La población activa incluye parados. Para estimar ocupados hace falta la tasa de paro correspondiente."],
    ["Atribuir causalidad a la descomposición","La variación dentro de cada grupo puede incluir efectos de cohorte, educación y coyuntura."]
  ],
  puente: "El ejercicio parte de personas residentes. Para compararlo con la CNTR hay que pasar al empleo interior, considerar empleos secundarios y distinguir personas, puestos y horas efectivas. Un cambio demográfico puede afectar de modo distinto a cada medida.",
  preguntas: [
    ["¿Cómo obtener una descomposición simétrica?","Promedia las contribuciones de los dos órdenes de sustitución, repartiendo el término de interacción por mitades."],
    ["¿Puede aumentar el total de horas con menos ocupados?","Sí, si las horas por ocupado crecen lo suficiente para compensarlo."]
  ],
  test: [
    ["De 500 adultos participa un 80 % y está en paro el 10 % de los activos. ¿Cuántos trabajan?",1,["400","Son los activos."],["360","500 × 0,8 × 0,9 = 360."],["350","Has restado el paro como porcentaje de toda la población."],["450","Has aplicado el paro a todos los adultos."]],
    ["¿Qué asegura que un cambio de pesos no altere la tasa agregada si las tasas de cada grupo permanecen fijas?",2,["Igual tamaño inicial de los grupos","Los pesos finales pueden variar."],["Una población total constante","Puede variar su composición."],["Tasas idénticas en todos los grupos","Cualquier media ponderada dará la misma tasa."],["Una tasa de paro común","El paro no determina la participación."]]
  ],
  fuentes: [
    ["Comisión Europea · 2024 Ageing Report, metodología","https://economy-finance.ec.europa.eu/system/files/2023-11/ip257_en_1.pdf","Proyecciones de participación, empleo y oferta laboral por edades."],
    ["Eurostat · Labour market, employment", "https://ec.europa.eu/eurostat/web/european-statistics-learning-hub/statistics-for-beginners/labour-market-employment", "Distingue denominadores de actividad y empleo. Antes de calcular horas totales, incorpora el desempleo y las horas medias por ocupado."]
  ]
},
{
  titulo: "Pensiones de reparto y sostenibilidad económica",
  nucleo: "¿Cómo se transmite el envejecimiento al gasto en pensiones en relación con el PIB?",
  requiere: "30.06 Envejecimiento, dependencia y apoyo económico",
  texto: [
    "En un esquema de reparto simplificado, los ingresos por cotizaciones son τ × b × C, donde τ es el tipo efectivo, b la base media anual y C el número medio de cotizantes. El gasto es p × N, con p igual a la prestación anual media por pensión y N el número medio de pensiones. Una persona puede percibir varias prestaciones.",
    "El tipo que equilibraría exclusivamente esos flujos es (N/C) × (p/b). Una mayor relación entre pensiones y cotizantes eleva la necesidad de financiación con p/b constante. Un sistema real también puede recibir transferencias presupuestarias, usar reservas o financiar prestaciones distintas con las cotizaciones.",
    "Para analizar el gasto sobre el PIB separa N/C, p/b y la masa de bases sobre el PIB, bC/PIB. El producto de los tres reproduce el gasto relativo. Las trayectorias dependen de actividad, empleo, salarios, topes, altas, bajas y revalorizaciones. La relación p/b agregada difiere de una tasa individual de sustitución al jubilarse."
  ],
  caso: "Un sistema de reparto estilizado",
  pasos: [
    ["Construye los flujos","Hay 2 millones de cotizantes con base anual media de 30.000 € y 800.000 pensiones de 15.000 € anuales. El PIB es 120.000 millones de euros. Supón que las cotizaciones consideradas se destinan íntegramente a esas pensiones."],
    ["Cierra la cuenta","Las bases suman 60.000 millones y el gasto 12.000 millones. El tipo de equilibrio es 12.000/60.000 = 20 %. El gasto representa 12.000/120.000 = 10 % del PIB."],
    ["Simula un aumento","Con 900.000 pensiones y el resto fijo, el gasto alcanza 13.500 millones y el tipo de equilibrio sube al 22,5 %. Si el tipo siguiera en el 20 %, faltarían 1.500 millones antes de otras fuentes de financiación."]
  ],
  errores: [
    ["Contar pensionistas en el denominador de una media por pensión","El número de pagos debe ser coherente con la magnitud media elegida."],
    ["Tomar el saldo contributivo por saldo público total","El presupuesto consolidado incluye otras operaciones y elimina transferencias entre administraciones."]
  ],
  puente: "En la distribución secundaria de la renta, las cotizaciones sociales y las prestaciones en efectivo son flujos distintos. Una transferencia interna entre administraciones cambia la financiación de cada subsector y se elimina al consolidar el conjunto.",
  preguntas: [
    ["¿Cuándo compensaría una base media más alta el aumento de pensiones?","Con tipo fijo, si la masa de bases creciera al menos tan deprisa como el gasto, partiendo del equilibrio."],
    ["¿Basta la dependencia demográfica para proyectar el tipo de equilibrio?","Faltan, entre otros datos, participación, empleo, cobertura de pensiones y relación entre prestación y base media."]
  ],
  test: [
    ["Hay una pensión por cada tres cotizantes y la prestación media es el 60 % de la base media. ¿Qué tipo equilibraría el modelo?",0,["20 %","0,60 × 1/3 = 0,20."],["60 %","Omites la relación entre pensiones y cotizantes."],["33,33 %","Omites la relación de importes medios."],["180 %","Has invertido la relación de efectivos."]],
    ["Si el gasto en pensiones y el PIB nominal aumentan ambos un 5 %, ¿qué pasa con el gasto sobre PIB?",3,["Sube cinco puntos","Se confunde una variación de nivel con una diferencia de ratios."],["Se reduce un 5 %","También aumenta el numerador."],["Aumenta un 10 %","Los factores se dividen."],["Se mantiene","El factor 1,05 se cancela."]]
  ],
  fuentes: [
    ["Comisión Europea · 2024 Ageing Report, España","https://economy-finance.ec.europa.eu/system/files/2024-04/2024-ageing-report-country-fiche-Spain.pdf","Descomposición de los determinantes del gasto en pensiones y escenarios de sensibilidad."],
    ["OCDE · Pensions at a Glance 2025, Finances of retirement-income systems", "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/component-43.html", "Separa el efecto de la demografía, el empleo y la prestación media. Distingue gasto sobre PIB de gasto por cotizante."]
  ]
}
];

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
});
