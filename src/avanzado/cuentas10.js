import {industria,regional,turismo} from "./replicas10.js";

const cre=["INE · Contabilidad Regional de España, avance de 2025","https://www.ine.es/dyngs/Prensa/avCRE2025.htm","Edición del 30 de septiembre de 2026. PIB regional a precios corrientes y tasas de volumen. Incluye la partida extrarregional."];
const taller=(nombre,enunciado,a,b,pista,...solucion)=>({nombre,enunciado,negativos:true,campos:[a,b],pista,solucion});
function proyecto(nombre,archivos,encargo,cabecera,filas,nota){
  return {titulo:"Laboratorio · "+({"doble-deflactacion":"Precios de los insumos","pib-regional":"Reparto entre centros","cuenta-satelite":"Consumo de visitantes"})[nombre],atajo:"Simular y replicar",contenido:[
    {tipo:"escenarioCuentas",nombre},
    {tipo:"parrafos",items:[encargo]},
    {tipo:"tabla",cabecera,filas,nota},
    {tipo:"replica",archivos,nombre,bloque:null}
  ]};
}

export default [
{
  titulo:"Doble deflactación del VAB",
  requiere:"10.08 Índices encadenados, precios del año anterior y volumen",
  nucleo:"Una fábrica puede vender más y generar menos valor añadido. Para medir el cambio de volumen hay que valorar por separado lo que produce y lo que consume.",
  texto:[
    "Una planta vende componentes y compra acero, electricidad y servicios. El precio del acero se dispara, pero la empresa mantiene sus tarifas. ¿Ha bajado la producción física? Las facturas por sí solas dejan abierta la pregunta. La cuenta de producción registra el valor añadido bruto (B.1g) como producción (P.1) a precios básicos menos consumos intermedios (P.2) a precios de adquisición.",
    "Para obtener el **volumen** del año t a precios de t−1, valora las cantidades de cada flujo con los precios que le corresponden. Deflacta por producto, distinguiendo en lo posible origen, destino, calidad, márgenes e impuestos. Un índice de precios percibidos por el productor puede describir mal el coste del material importado que compra.",
    "La diferencia entre ambas valoraciones mide cuánto cambió el VAB manteniendo los precios del año anterior. Un cambio de precios relativos puede estrechar el margen corriente aun cuando esa diferencia permanezca constante. El deflactor implícito del VAB resume el resultado de los dos movimientos."
  ],
  seminario:{
    titulo:"Dos valoraciones y un eslabón de volumen",
    objetivo:"Reconstruir el VAB manufacturero y cuantificar el error de usar un único índice.",
    modelo:[
      "Llama P y C a los flujos corrientes y dP, dC a sus factores de precios, con base 1. Para el año t, V* = P/dP − C/dC. Si V₀ es el VAB corriente de t−1, la tasa de volumen es V*/V₀ − 1 y el factor de precios implícito es (P − C)/V*. Su producto con el factor de volumen recupera la variación nominal en forma de factor.",
      "El atajo (P − C)/dP se desvía de V* en C × (1/dC − 1/dP). Si los insumos se encarecen más que el producto, el atajo infravalora el volumen para C positivo. La igualdad es exacta cuando ambos factores coinciden.",
      "Otra lectura usa tasas de volumen. Con ponderaciones del año previo, gV = (P₀/V₀)gP − (C₀/V₀)gC. Para P₀ = 200 y C₀ = 120 los pesos son 2,5 y −1,5. Un error de un punto en gC mueve gV en sentido opuesto en 1,5 puntos. Con V₀ casi nulo, informa también de variaciones absolutas. Si vale cero, la tasa carece de denominador."
    ],
    aplicacion:"Contraste con Eurostat · manufacturas alemanas",
    analisis:[
      ["Fija el corte","En la tabla nama_10_a64, rama C, toma CP_MEUR para ambos años y PYP_MEUR para 2024. Las columnas de 2023 del laboratorio permiten calcular 2.389.495 − 1.597.232 = 792.263 millones de euros en 2023."],
      ["Resta a precios comparables","En 2024, a precios de 2023, 2.329.387 − 1.549.675 = 779.712. La tasa de volumen es −1,58 %. A precios corrientes, 2.338.449 − 1.545.293 = 793.156, un aumento del 0,11 %."],
      ["Explica el cambio de signo","El deflactor implícito sube un 1,72 %. Los factores sin redondear cumplen (779.712/792.263) × (793.156/779.712) = 793.156/792.263. Contrasta los saldos con B1G. Los datos publicados ya incorporan la valoración a precios previos."]
    ],
    casos:[
      taller("Francia","Manufacturas, millones de euros. En 2023 el VAB corriente fue 287.169,2. En 2024 la producción y el consumo intermedio a precios de 2023 fueron 968.055,4 y 668.592,3. Calcula el saldo y su tasa de volumen.",
        ["VAB a precios de 2023",299463.1,"Resta el consumo intermedio a la producción."],["Volumen (%)",100*(299463.1/287169.2-1),"Divide el saldo por 287169,2 antes de restar uno."],"Las dos partidas de 2024 ya comparten valoración.",
        "968.055,4 − 668.592,3 = 299.463,1. El incremento es 12.293,9 millones a precios de 2023.","El cociente entre ese incremento y 287.169,2 da un 4,28 % de crecimiento."),
      taller("Portugal","En 2024 la rama C registra 33.855,4 millones de VAB corriente. A precios de 2023 produce 126.408,3 y consume 93.457,0. Con las partidas de 2023 se obtiene 123.676,3 − 91.015,0 = 32.661,3. Descompón el crecimiento.",
        ["Volumen (%)",100*(32951.3/32661.3-1),"Calcula primero la diferencia de los dos flujos."],["Deflactor (%)",100*(33855.4/32951.3-1),"Divide el VAB corriente por el valor a precios anteriores."],"Trabaja con la diferencia calculada a partir de las partidas redondeadas.",
        "126.408,3 − 93.457,0 = 32.951,3. Los saldos B1G publicados son 32.661,2 en 2023 y 32.951,2 a precios de 2023 en 2024. Las partidas se redondean por separado y la discrepancia es compatible con esa precisión.","Usando la resta, el volumen aumenta un 0,89 % y el deflactor un 2,74 %. Guarda los dos saldos al auditar la tabla."),
      taller("Sensibilidad","Supuesto docente. La producción de partida es 500 y los consumos 400. La primera crece un 2 % en volumen y los segundos un 3 %. Revisa después el crecimiento de los consumos al 3,5 %.",
        ["Tasa inicial del VAB (%)",-2,"Calcula el cambio de cada flujo sobre su propia base."],["Revisión (puntos)",-2,"Resta la tasa inicial a la nueva tasa."],"Los pesos son 5 y −4.",
        "La primera estimación da 5 × 2 − 4 × 3 = −2 %.","La revisión de medio punto resta dos puntos. La tasa final es −4 %.")
    ],
    proyecto:proyecto("doble-deflactacion",industria,"**Entrega.** Explica en cinco líneas por qué Alemania y Francia presentan signos distintos en volumen. Ejecuta las réplicas y concilia los saldos de Portugal con B1G antes de atribuir una diferencia a un error estadístico.",
      ["Rama C","P.1 en 2023","P.2 en 2023","P.1 en 2024 a precios de 2023","P.2 en 2024 a precios de 2023"],
      [["Alemania","2.389.495","1.597.232","2.329.387","1.549.675"],["Francia","968.220,7","681.051,5","968.055,4","668.592,3"],["Portugal","123.676,3","91.015,0","126.408,3","93.457,0"]],
      "Eurostat, nama_10_a64, 18 de diciembre de 2026. Millones de euros. El CSV añade ambos flujos a precios corrientes de 2024.")
  },
  caso:"Acero más caro y volumen estable",
  pasos:[
    ["Partida","Supón 200 de producción y 120 de insumos en el año base. Al año siguiente las facturas ascienden a 231 y 156. Los precios respectivos suben un 10 % y un 20 %."],
    ["Doble deflactación","La producción en volumen es 231/1,10 = 210. Los consumos son 156/1,20 = 130. El saldo sigue en 80 aunque a precios corrientes haya caído a 75."],
    ["Contraprueba","Dividir 75 por 1,10 arroja 68,18 y simula una caída del 14,77 %. El atajo ha aplicado el precio de los componentes vendidos también a las compras de acero."]
  ],
  errores:[
    ["Restar niveles encadenados","Encadena el saldo a partir de sus propios eslabones. Las series de producción y consumos encadenadas por separado suelen perder aditividad fuera del entorno del año de referencia."],
    ["Tomar un índice de producción como VAB observado","Extrapolar el VAB por la producción presupone una relación estable en volumen. Revisa esa hipótesis si hay subcontratación o cambia la intensidad energética."]
  ],
  puente:"Al estimar la productividad de 10.09, una revisión de los consumos altera el numerador incluso con las mismas horas. Separa el cambio de volumen de la revisión del empleo.",
  preguntas:[
    ["¿Qué precio corresponde al consumo intermedio?","El de adquisición del usuario, con el tratamiento correspondiente de márgenes e impuestos deducibles."],
    ["¿Por qué puede caer el deflactor del VAB con ambos índices al alza?","La subida del coste de los insumos puede dominar en el saldo. En el ejemplo, 75/80 = 0,9375."],
    ["¿Cómo contrastarías un indicador trimestral de producción?","Compararía su crecimiento con el del VAB anual a precios previos y examinaría cambios de coeficientes técnicos."],
    ["¿Qué se encadena después de calcular V*?","El cociente de V* sobre el VAB corriente del año previo se aplica al nivel encadenado anterior."]
  ],
  test:[
    ["Con P = 120, C = 60 y factores 1,2 y 1, ¿qué volumen resulta?",1,["50","Has deflactado todo el saldo por 1,2."],["40","120/1,2 − 60 = 40."],["60","Es el saldo nominal."],["100","Es solo la producción."]],
    ["Si los insumos se encarecen más que el producto, deflactar todo por el índice de producción…",2,["Sobrevalora el volumen","Has invertido el signo del consumo."],["Siempre coincide","Haría falta igualdad de factores con consumos positivos."],["Infravalora el volumen","Resta un consumo demasiado alto."],["Elimina la variación de cantidades","Persiste la variación de los flujos."]],
    ["¿Qué par permite una resta aditiva para el eslabón anual?",0,["P.1 y P.2 a precios del año anterior","Ambos se valoran al mismo periodo de precios."],["Dos índices base 100","Faltan las escalas."],["P.1 corriente y P.2 en volumen","Se mezclan valoraciones."],["Dos tasas de crecimiento","Faltan los pesos y el saldo inicial."]],
    ["Si C₀/V₀ = 3 y gC se revisa en +0,2 puntos, con gP fijo, ¿cuánto cambia gV?",3,["+0,6 puntos","El consumo se resta."],["−0,2 puntos","El peso es tres."],["Cero","La revisión afecta al saldo."],["−0,6 puntos","La derivada es −3."]]
  ],
  fuentes:[
    ["Eurostat · National accounts aggregates by industry","https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64/default/table?lang=en","Filtra C, DE, FR y PT, años 2023 y 2024, operaciones P1, P2 y B1G."],
    ["Eurostat · Handbook on prices and volume measures in national accounts","https://ec.europa.eu/eurostat/documents/3859598/7152852/KS-GQ-14-005-EN-N.pdf#page=43","Doble deflactación, indicadores de volumen y calidad de los métodos."]
  ]
},
{
  titulo:"Contabilidad regional y distribución territorial del PIB",
  requiere:"10.07 Producción, VAB y PIB",
  nucleo:"La actividad se localiza donde se produce. Quien cobra la renta puede vivir en otra región. Esa diferencia cambia la lectura del PIB por habitante.",
  texto:[
    "Una sociedad domiciliada en Madrid tiene un centro productivo en Toledo y emplea a personas que residen en ambas provincias. Imputarlo todo al domicilio fiscal concentraría artificialmente la producción. La **unidad de actividad económica local** permite distinguir establecimientos y ramas dentro de una misma empresa. Comprueba qué trabajo y qué capital intervienen en cada lugar.",
    "La Contabilidad Regional de España (CRE) territorializa las cuentas nacionales. El VAB a precios básicos se asigna a las unidades productivas. Para obtener el PIB regional a precios de mercado se añaden los impuestos netos sobre los productos regionalizados. Por convención, el SEC distribuye las partidas suprarregionales entre regiones en proporción a su VAB a precios básicos. La recaudación en una oficina fiscal no determina el lugar de producción.",
    "El territorio económico incluye elementos que no se asignan a una comunidad o ciudad autónoma concreta, como los enclaves diplomáticos nacionales en el exterior. Se registran en el **territorio extrarregional**. Al conciliar el nivel nacional hay que incluir esa partida. Carece de población residente propia para construir un PIB por habitante comparable.",
    "El PIB por habitante divide actividad interior por población residente media. Con desplazamientos diarios de entrada, parte de la producción se genera con trabajo de residentes de otras regiones. Para estudiar recursos de los hogares, sigue remuneraciones y rentas de la propiedad hasta su residencia e incorpora impuestos, cotizaciones y prestaciones."
  ],
  seminario:{
    titulo:"Reparto, conciliación y contribuciones",
    objetivo:"Reconstruir el total nacional y distinguir tamaño, dinamismo y renta de los residentes.",
    modelo:[
      "**Estimación ascendente.** Suma producción y consumos de establecimientos de una misma rama. Cuando la información llega solo para el conjunto de la empresa, separa centros con un indicador local pertinente. Las horas pueden aproximar servicios intensivos en trabajo. Para una central eléctrica interesa también la generación medida.",
      "**Estimación descendente.** Para un total nacional X y un indicador auxiliar h, asigna Xᵣ = X × hᵣ/Σh. El cierre es exacto si las regiones cubren el universo y la suma del indicador es positiva. El método atribuye a todos la misma relación X/h. Si conoces una región directamente, resta su valor antes de repartir el resto y exclúyela del denominador.",
      "**Contribución nominal.** Con datos aditivos, aᵣ = 100 × (PIBᵣₜ − PIBᵣ₀)/PIB₀. Equivale al peso del periodo inicial multiplicado por la tasa regional en porcentaje. Suma las contribuciones y contrasta el resultado con el crecimiento nacional. Para volumen necesitas las valoraciones a precios del año anterior o un método compatible con el encadenamiento."
    ],
    aplicacion:"Cómo leer dos titulares sobre la CRE de 2025",
    analisis:[
      ["Tamaño y crecimiento","Madrid concentra 337.216/1.690.012 = 19,95 % del PIB corriente. Su crecimiento nominal es 5,82 %. Murcia crece más en volumen, un 3,8 % frente al 2,7 % madrileño. Ordenar por crecimiento y ordenar por tamaño responde a preguntas distintas."],
      ["Aportación al cambio","Madrid aporta 100 × (337.216 − 318.672)/1.598.588 = 1,16 puntos al crecimiento nominal nacional del 5,72 %. En Murcia el aumento de 2.530 millones aporta 0,16 puntos. Ambas contribuciones incorporan precios."],
      ["Control nacional","La suma de los 19 territorios en 2025 asciende a 1.688.498 millones. Al sumar 1.514 extrarregionales resulta 1.690.012. Para 2024 los importes redondeados suman 1.598.590 frente a 1.598.588 publicados. Conserva el total oficial y registra el residuo de −2 millones."]
    ],
    casos:[
      taller("Murcia","El PIB corriente de Murcia pasa de 42.310 a 44.840 millones entre 2024 y 2025. El nacional de 2024 es 1.598.588. Calcula el crecimiento nominal regional y su aportación al crecimiento nominal español.",
        ["Crecimiento regional (%)",100*2530/42310,"Usa el nivel regional de 2024."],["Aportación (puntos)",100*2530/1598588,"Cambia al denominador nacional inicial."],"Mantén el incremento de 2.530 en los dos cocientes.",
        "2.530/42.310 × 100 = 5,98 %. El 3,8 % que encabeza la nota mide volumen.","2.530/1.598.588 × 100 = 0,16 puntos. El tamaño inicial limita la contribución."),
      taller("Por habitante","En 2025 el PIB por habitante fue de 42.492 euros en el País Vasco y de 22.302 en Melilla. España registró 34.237. Calcula el índice vasco con España = 100 y la desviación porcentual de Melilla sobre España.",
        ["Índice del País Vasco",100*42492/34237,"En un índice, España vale 100."],["Brecha de Melilla (%)",100*(22302/34237-1),"Resta 100 al índice de Melilla."],"Una brecha por debajo de España lleva signo negativo.",
        "El índice vasco da 124,11. La diferencia relativa es del 24,11 %.","Melilla se sitúa un 34,86 % por debajo de la referencia. Para comparar poder de compra faltan, entre otras cosas, diferencias territoriales de precios."),
      taller("Empresa multirregional","Supuesto docente. Un grupo genera 150 millones de VAB. El centro C acredita 30. Para los centros A y B solo se conocen 600 y 400 miles de horas. Reparte el saldo según horas.",
        ["Centro A (millones)",72,"Descuenta el dato directo antes de repartir."],["Centro B (millones)",48,"Aplica la proporción de B al saldo."],"A y B comparten el 100 % del residuo.",
        "Quedan 120 millones. A recibe el 60 % y B el 40 %. El control suma 72 + 48 + 30 = 150.","Si B concentra equipos de alta productividad, la igualdad de VAB por hora entre A y B exige revisión.")
    ],
    proyecto:proyecto("pib-regional",regional,"**Entrega.** Reconcilia los dos ejercicios del avance de 2025 y ordena las comunidades por aportación nominal. Justifica por qué una región con crecimiento en volumen elevado puede aportar menos al crecimiento nominal que otra más grande.",
      ["Territorio","2024 (P)","2025 (A)","Volumen 2025 (%)"],
      [["Madrid","318.672","337.216","2,7"],["Murcia","42.310","44.840","3,8"],["País Vasco","91.174","95.508","1,9"],["España","1.598.588","1.690.012","2,6"]],
      "INE, CRE. Niveles en millones de euros corrientes. P indica provisional y A avance. El CSV contiene los niveles de las 17 comunidades, las dos ciudades autónomas, el territorio extrarregional y el total nacional.")
  },
  caso:"El efecto de los desplazamientos al trabajo",
  pasos:[
    ["Cuenta personas y producción","Ejemplo docente. Una región tiene 100.000 residentes. Trabajan en ella 40.000 vecinos y 10.000 personas de fuera. El PIB generado es de 2.500 millones de euros."],
    ["Elige la unidad","El PIB por residente es 25.000 euros. Por persona que trabaja en la región asciende a 50.000 euros. El segundo cociente aproxima productividad por ocupado interior. Para comparar jornadas distintas conviene usar horas."],
    ["Cambia la residencia","Si las 10.000 personas de fuera se mudan a la región sin cambiar empleo ni producción, el PIB por habitante cae a 22.727,27 euros. La producción por trabajador sigue en 50.000."]
  ],
  errores:[
    ["Promediar diecinueve cocientes","Ponderar por población recupera el componente territorializado. Para el cociente nacional añade al numerador el PIB extrarregional y utiliza la población nacional."],
    ["Interpretar convergencia con una sola foto","Una diferencia de niveles en euros corrientes no proporciona una trayectoria. Compara varios periodos, revisiones y cambios demográficos."]
  ],
  puente:"Al pasar de la CNTR a la CRE, alinea edición y frecuencia. Un total anual revisado puede alterar las aportaciones calculadas con una edición regional anterior. Documenta qué total actúa como referencia.",
  preguntas:[
    ["¿Qué unidad ayuda a distribuir una empresa con varias plantas?","La unidad de actividad económica local, identificada por su localización y actividad."],
    ["¿Qué falla si se reparte el VAB industrial solo por horas?","Se supone idéntico VAB por hora y pueden ignorarse diferencias de capital y tecnología."],
    ["¿Por qué incluir el territorio extrarregional?","Parte de la producción interior pertenece al territorio económico sin encajar en una región concreta."],
    ["¿Qué dato pedirías para aproximar recursos de los residentes?","La renta disponible de los hogares por habitante de la región de residencia."]
  ],
  test:[
    ["En el reparto de 120 millones con pesos 3 y 1, ¿qué obtiene el centro de peso 1?",2,["40","El denominador suma los dos pesos."],["90","Corresponde al otro centro."],["30","120 × 1/4 = 30."],["60","Eso supondría pesos iguales."]],
    ["¿Qué magnitud refleja directamente el trabajo utilizado en la producción regional?",0,["Horas en las unidades productivas de la región","Se alinean con la actividad interior."],["Población residente","Incluye personas que no trabajan."],["Ocupados residentes en cualquier destino","Algunos producen fuera."],["Declarantes de renta","El criterio fiscal no mide horas."]],
    ["Una región pesa el 8 % inicialmente y crece el 5 % nominal. ¿Cuánto aporta al crecimiento nominal?",3,["5 puntos","Falta ponderar."],["8 puntos","Es el peso inicial."],["0,04 puntos","Se ha desplazado una cifra decimal."],["0,4 puntos","0,08 × 5 = 0,4."]],
    ["Al conciliar las comunidades y ciudades con España falta una partida de 1.514 millones en 2025. ¿Qué compruebas primero?",1,["El IPC de Madrid","La conciliación es a precios corrientes."],["El territorio extrarregional","El avance incluye esa partida."],["La población europea","Se suman niveles de PIB."],["Los tipos de cambio","Todas las partidas están en euros."]]
  ],
  fuentes:[cre,["SEC 2010 · Capítulo 13","https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32013R0549","Cuentas regionales, valoración y asignación del saldo de impuestos y subvenciones sobre los productos."],["Eurostat · Regional economic accounts","https://ec.europa.eu/eurostat/cache/metadata/en/reg_eco10_esms.htm","Unidades locales, territorio extrarregional y límites del PIB regional por habitante."]]
},
{
  titulo:"Cuentas satélite y medición del turismo",
  requiere:"10.07 Producción, VAB y PIB",
  nucleo:"Un restaurante sirve a residentes y a visitantes. La cuenta satélite cruza lo que compra el visitante con quién lo produce y qué parte de ese valor se genera dentro de la economía.",
  texto:[
    "Una **cuenta satélite** reorganiza información económica en torno a un ámbito que atraviesa varias ramas. Algunas mantienen las fronteras del marco central y detallan sus operaciones. Otras ensayan ampliaciones, como valorar trabajo doméstico no remunerado. En ambos casos hace falta un puente que identifique qué ya estaba incluido, qué se reclasifica y qué se añade bajo otra definición.",
    "El turismo se identifica desde la demanda. Para clasificar a un visitante importa que viaje fuera de su entorno habitual, por menos de un año y con una finalidad principal distinta de ser contratado por una entidad residente en el lugar visitado. Puede viajar por negocios y puede regresar en el día. Vivir en España no impide hacer turismo dentro del país.",
    "Distingue **gasto** monetario y **consumo** turístico. El segundo incorpora otras operaciones, como los servicios imputados de alojamiento en viviendas vacacionales propias. El consumo turístico interior combina el componente interno y el receptor en la economía de referencia. El gasto de residentes en el extranjero exige identificar dónde se presta cada servicio.",
    "El VAB de las industrias turísticas engloba también servicios a clientes locales. El VAB directo turístico recoge la parte vinculada al consumo turístico interior, incluso en otras ramas. Al añadir los impuestos netos sobre productos atribuibles se llega al PIB directo turístico. En la tabla española aparece además el PIB turístico asociado a la demanda final. Conserva los nombres de las filas al comparar magnitudes."
  ],
  seminario:{
    titulo:"De los productos a las ramas productivas",
    objetivo:"Reconstruir una cuenta simplificada, interpretar sus límites y auditar una cifra ausente en la edición de avance.",
    modelo:[
      "Primero concilia oferta y utilización por producto. El gasto a precios de adquisición puede incluir importaciones, márgenes e impuestos netos. Separa esos elementos antes de atribuir producción interior a precios básicos. En una compra de un bien importado, el comercio local puede aportar un servicio de distribución.",
      "En un ejemplo con valoración homogénea, llama rᵢ a la fracción de oferta interior del producto i adquirida por visitantes y Sᵢⱼ a la producción del producto i en la rama j. Si aplicas la misma fracción a cada proveedor del producto, la producción atribuida es Tⱼ = Σᵢ rᵢ Sᵢⱼ. Contrasta ese supuesto con información de clientes cuando exista.",
      "Si cada rama usa el mismo coeficiente de valor añadido vⱼ para clientes visitantes y locales, el VAB directo estimado es Σⱼ vⱼ Tⱼ. Esta proporcionalidad puede fallar si cambian los servicios, las temporadas o los consumos intermedios según la clientela. Una estimación del efecto sobre proveedores requiere otro paso y supuestos adicionales sobre la cadena de suministros."
    ],
    aplicacion:"Lectura crítica de la Cuenta Satélite del Turismo de España",
    analisis:[
      ["Identifica la columna","La edición de diciembre de 2026 califica 2024 como provisional y 2025 como avance. En 2024 aparecen 312.044,1 millones de VAB de las industrias turísticas y 100.192,2 de VAB directo turístico. La distancia entre ellos tampoco identifica por sí sola el valor aportado a clientes locales, pues los perímetros de ramas difieren."],
      ["Construye el puente","En 2024 el PIB directo turístico es 109.412,5 millones. El paso desde el VAB directo supone 9.220,3 millones de impuestos netos atribuibles. En otra fila figuran 215.178,1 millones de PIB turístico. Dividir la segunda cifra por la primera no identifica un multiplicador causal."],
      ["Respeta las ausencias","En el avance de 2025 figuran 229.384,3 millones de PIB turístico y 2.970,9 miles de puestos en ramas características. La celda del PIB directo está vacía. La réplica conserva NA. El 13,6 % de PIB y el 12,8 % de puestos corresponden a universos distintos y su cociente no mide productividad relativa."]
    ],
    casos:[
      taller("Consumo interior","En 2025 el gasto turístico interior fue 198.294,7 millones y el consumo turístico interior, 225.140,7. Calcula la diferencia y su porcentaje sobre el consumo.",
        ["Diferencia (millones)",26846,"Resta el gasto al consumo."],["Peso en el consumo (%)",100*26846/225140.7,"Divide por el consumo total."],"Usa el concepto más amplio como denominador.",
        "225.140,7 − 198.294,7 = 26.846 millones.","La diferencia equivale al 11,92 % del consumo interior. Identificar sus componentes exige el desglose de la cuenta."),
      taller("PIB directo","En 2024 el VAB directo turístico fue 100.192,2 millones, el PIB directo turístico 109.412,5 y el PIB nacional 1.598.588. Calcula el ajuste neto y el peso del PIB directo.",
        ["Impuestos netos (millones)",9220.3,"Toma la diferencia entre PIB y VAB directos."],["Peso directo (%)",100*109412.5/1598588,"Divide por el PIB nacional de 2024."],"Respeta la palabra directo en ambas filas.",
        "109.412,5 − 100.192,2 = 9.220,3 millones.","El peso es 6,84 %. Redondeado a una décima da 6,8 %, frente al 13,5 % de la medida amplia publicada."),
      taller("Crecimiento y puestos","El PIB turístico pasa de 215.178,1 a 229.384,3 millones de euros y los puestos de las ramas características de 2.942,4 a 2.970,9 miles. Calcula ambas tasas de 2025.",
        ["PIB turístico corriente (%)",100*(229384.3/215178.1-1),"La base es 215178,1."],["Puestos (%)",100*(2970.9/2942.4-1),"Divide el aumento de 28,5 por el nivel inicial en miles."],"Cada serie tiene su propia unidad y su propia base.",
        "La demanda final asociada crece un 6,60 % en términos corrientes y los puestos aumentan un 0,97 %.","Los puestos pueden crecer y perder cuota si el empleo total crece más. Para estudiar productividad alinea cobertura, volumen y horas.")
    ],
    proyecto:proyecto("cuenta-satelite",turismo,"**Entrega.** Reconstruye las cuotas de PIB de 2024 y 2025. En una nota breve identifica qué cuota de 2025 sigue sin poder calcularse y qué error cometerías al sustituir la celda vacía por cero. Comprueba el efecto de redondear el porcentaje antes de recuperar un nivel.",
      ["Concepto","2024 (P)","2025 (A)"],
      [["Gasto interior","183.390,5","198.294,7"],["Consumo interior","211.459,5","225.140,7"],["PIB directo turístico","109.412,5","Sin dato"],["PIB turístico","215.178,1","229.384,3"],["PIB español","1.598.588","1.690.012"],["Puestos en ramas características (miles)","2.942,4","2.970,9"]],
      "INE, CSTE y CRE. Importes en millones de euros corrientes. El CSV conserva el dato ausente como campo vacío.")
  },
  caso:"Un hotel y un restaurante",
  pasos:[
    ["Prepara la oferta","Supuesto docente en miles de euros a precios básicos. El hotel produce 100 y el restaurante 200. Las proporciones adquiridas por visitantes son el 80 % y el 25 %. Los coeficientes de VAB son 0,60 y 0,40."],
    ["Aplica las cuotas","La producción atribuida suma 80 + 50 = 130. El VAB directo suma 80 × 0,60 + 50 × 0,40 = 68. El VAB conjunto de las dos ramas asciende a 140."],
    ["Pasa al PIB","Con 7 de impuestos netos atribuibles, el PIB directo es 75. Si el PIB de la economía es 500, representa el 15 %. Sumar 75 a 500 duplicaría actividad ya incluida."]
  ],
  errores:[
    ["Identificar turistas con todos los clientes de la hostelería","Aísla las ventas a visitantes y busca también las compras en transporte, cultura y otras actividades."],
    ["Llamar impacto causal a una cuota contable","Para estimar lo que ocurriría sin visitantes habría que modelizar usos alternativos de recursos y sustitución del gasto."]
  ],
  puente:"Al comparar la cuenta satélite con las ramas de la CNTR, verifica la edición de las cuentas anuales, los precios y la unidad laboral. Una cuota anual de puestos de ramas características no sirve como coeficiente fijo para obtener horas trimestrales directamente turísticas.",
  preguntas:[
    ["¿Puede ser visitante quien no pernocta?","Sí. El excursionista realiza una visita sin pernoctación y debe cumplir los demás criterios."],
    ["¿Dónde se refleja el alojamiento imputado en una vivienda vacacional propia?","Puede ampliar el consumo turístico más allá del gasto monetario observado."],
    ["¿Por qué evitar sumar el PIB turístico al nacional?","La actividad correspondiente ya está incluida en la producción de la economía."],
    ["¿Qué dato pedirías para medir productividad directa turística?","VAB directo en volumen y horas de trabajo con la misma delimitación, periodo y edición."]
  ],
  test:[
    ["Una persona come a diario junto a su oficina dentro del entorno habitual. ¿Qué ocurre con esa venta?",3,["Se registra como turismo receptor","No hay viaje de un no residente."],["Se excluye de la producción","El servicio existe."],["Es turística por la rama","La rama también sirve a locales."],["Cuenta en restauración y queda fuera de la demanda turística","El consumo se produce en el entorno habitual."]],
    ["Con producción 200, cuota visitante 25 % y coeficiente de VAB 40 %, ¿qué VAB se atribuye?",1,["50","Es producción atribuida."],["20","200 × 0,25 × 0,40 = 20."],["80","Incluye a todos los clientes."],["130","Suma magnitudes que se solapan."]],
    ["¿Cómo guardar el PIB directo turístico ausente del avance de 2025?",0,["Como dato ausente","La tabla no ofrece una estimación."],["Como cero","Afirmaría que no hubo actividad."],["Como 229.384,3","Esa fila tiene otra cobertura."],["Como el dato de 2024","Sería una imputación sin justificar."]],
    ["¿Qué permite pasar del VAB directo turístico al PIB directo turístico?",2,["Añadir empleo","Los puestos se miden en otra unidad."],["Sumar todo el gasto receptor","Duplicaría actividad."],["Añadir impuestos netos sobre productos atribuibles","Es el ajuste de valoración."],["Restar el VAB de todas las ramas","Se perdería la cobertura directa."]]
  ],
  fuentes:[
    ["INE · Cuenta Satélite del Turismo de España, 2021–2025","https://www.ine.es/dyngs/Prensa/CSTE2025.htm","Edición del 18 de diciembre de 2026. Consulta la tabla de aportación del turismo y las celdas vacías del avance."],
    ["Naciones Unidas y otros · Tourism Satellite Account, RMF 2008","https://unstats.un.org/unsd/publication/Seriesf/SeriesF_80rev1e.pdf#page=62","Tablas de oferta y consumo, industrias turísticas y agregados directos."],cre]
}
];
