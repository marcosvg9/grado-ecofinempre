import seminarios from "./seminarios28.js";
const temas=[
{
  titulo: "Oferta de vivienda, suelo disponible y elasticidad",
  nucleo: "Un mismo aumento de demanda puede traducirse en viviendas nuevas en una ciudad y en subidas de precios en otra.",
  requiere: "1.03 Elasticidades y sus aplicaciones",
  texto: [
    "La oferta de servicios residenciales depende del **parque** existente, de las viviendas disponibles para uso habitual y de su localización. El suelo urbanizable, los permisos, las infraestructuras y los plazos de construcción condicionan la velocidad a la que se amplía esa oferta.",
    "En un modelo local de cambios logarítmicos, la cantidad demandada cambia en a − ηp y la ofrecida en εp. El impulso autónomo a desplaza la demanda, p es el cambio logarítmico del precio y η y ε son elasticidades en valor absoluto. El equilibrio exige p = a/(η + ε).",
    "Cuanto más rígida sea la oferta, mayor parte del ajuste recae en precios. Esa comparación mantiene fijo el desplazamiento de la demanda. Para estimar empíricamente la elasticidad de oferta hay que aislar variaciones de demanda que no alteren directamente los costes de construir."
  ],
  caso: "Dos mercados ante una nueva universidad",
  pasos: [
    ["Define","La demanda aumenta seis puntos logarítmicos a precio constante. Su elasticidad absoluta es 0,5. La elasticidad de oferta vale 0,25 en el centro y 1,5 en la periferia."],
    ["Resuelve","En el centro, p = 6/0,75 = 8 puntos logarítmicos y la cantidad sube 0,25 × 8 = 2. En la periferia, p = 6/2 = 3 y la cantidad aumenta 1,5 × 3 = 4,5."],
    ["Convierte","Ocho puntos logarítmicos equivalen a 100 × (exp(0,08) − 1) ≈ 8,33 %. El ejercicio trata ambos mercados por separado e ignora el traslado de demanda entre zonas."]
  ],
  errores: [
    ["Contar licencias como viviendas disponibles","Una autorización puede tardar años en convertirse en una vivienda terminada."],
    ["Deducir la elasticidad de dos observaciones","La oferta y la demanda pueden desplazarse a la vez."]
  ],
  puente: "La producción de vivienda se genera durante la construcción. Un alza del valor del suelo existente puede elevar precios de compraventa sin aumentar el volumen de construcción de la CNTR.",
  preguntas: [
    ["¿Qué ocurre si ε = 0 y η es positiva?","La cantidad ofrecida queda fija y el precio absorbe el desplazamiento de la demanda."],
    ["¿Por qué cambia la elasticidad con el horizonte?","A largo plazo pueden completarse obras y habilitarse suelo que a corto plazo permanece indisponible."]
  ],
  test: [
    ["La demanda aumenta cuatro puntos logarítmicos a precio constante. Las elasticidades de oferta y demanda valen uno en valor absoluto. ¿Cuántos puntos logarítmicos sube el precio de equilibrio?",2,["4","Ignora el ajuste de la oferta."],["8","Multiplica por la suma de elasticidades."],["2","4/(1 + 1) = 2."],["0","Elasticidades iguales no anulan el impulso."]],
    ["Para un mismo aumento de demanda, ¿qué causa una mayor elasticidad de oferta en este modelo?",0,["Menor alza del precio","Crece el denominador de a/(η + ε)."],["Mayor aumento del precio","Invierte el efecto de la elasticidad."],["Misma subida de precios en todas las zonas","Ignora las diferencias de oferta."],["Menos viviendas que antes del cambio","Con oferta creciente el nuevo equilibrio aumenta la cantidad."]]
  ],
  fuentes: [
    ["OCDE · The Price Responsiveness of Housing Supply in OECD Countries","https://www.oecd.org/en/publications/the-price-responsiveness-of-housing-supply-in-oecd-countries_5kgk9qhrnn33-en.html","Medición de la respuesta de la oferta y diferencias entre países."],
    ["OCDE · Brick by Brick, Promoting Housing Affordability", "https://www.oecd.org/en/publications/brick-by-brick_b453b043-en/full-report/component-4.html", "Compara restricciones físicas y de planeamiento. Explica cómo cambiarían los efectos de una misma demanda adicional sobre precios y cantidades."]
  ]
},
{
  titulo: "Accesibilidad de la vivienda y ratio precio/renta",
  nucleo: "Si la vivienda sube un 10 % y la renta un 5 %, ¿cuánto empeora realmente la relación entre ambas?",
  requiere: "1.07 Números índice, tasas de variación y deflactación",
  texto: [
    "Para una vivienda de precio P y un hogar con renta disponible anual Y, **P/Y** indica cuántos años de renta íntegra equivale a pagar su precio. El cociente carece de información sobre ahorro previo, entrada exigida, tipo hipotecario y gastos de compra.",
    "Con precios y rentas nominales comparables, la tasa de variación de P/Y es (1 + gₚ)/(1 + gᵧ) − 1. Usa tasas decimales interanuales del mismo periodo. Restarlas da una aproximación cuya precisión disminuye cuando el denominador cambia mucho.",
    "Si solo cuentas con índices, dividirlos y reescalar a 100 en una fecha común permite estudiar la evolución relativa. Para expresar el indicador en años hacen falta niveles monetarios coherentes. El esfuerzo financiero mensual requiere además calcular pagos de deuda sobre ingresos."
  ],
  caso: "Una vivienda y dos años de renta observada",
  pasos: [
    ["Parte del nivel","Una vivienda pasa de 240.000 a 264.000 € y la renta anual del hogar de 40.000 a 42.000 €. Calcula el esfuerzo relativo antes y después."],
    ["Divide","Al inicio se necesitan 240.000/40.000 = 6 años de renta. Al final son 264.000/42.000 ≈ 6,286 años. El aumento relativo es 1,10/1,05 − 1 ≈ 4,76 %."],
    ["Interpreta","La diferencia asciende a 0,286 años de renta, unos 3,43 meses. El tiempo real para ahorrar depende de cuánto ingreso pueda reservar el hogar."]
  ],
  errores: [
    ["Confundir un índice 120 con 120 años","Indica un nivel un 20 % superior al periodo fijado en 100."],
    ["Restar el crecimiento de los salarios reales a precios nominales","El numerador y el denominador deben estar en bases monetarias compatibles."]
  ],
  puente: "La renta disponible de los hogares incorpora ingresos de la propiedad, impuestos y transferencias. Para aproximar la renta media por hogar hay que dividir el agregado por un recuento compatible de hogares. La mediana requiere información distributiva adicional.",
  preguntas: [
    ["¿Cuándo queda estable la ratio precio/renta?","Cuando precio y renta crecen a la misma tasa y la renta final sigue siendo positiva."],
    ["¿Puede subir la cuota hipotecaria con P/Y constante?","Sí. Un mayor tipo de interés o un plazo más corto pueden elevar la cuota para el mismo préstamo."]
  ],
  test: [
    ["Si P crece un 8 % e Y un 2 %, ¿cómo varía P/Y?",1,["+6,00 %","La resta solo aproxima el cambio."],["+5,88 %","100 × (1,08/1,02 − 1) ≈ 5,88."],["+10,00 %","Suma las tasas en vez de dividir factores."],["−5,56 %","Invierte el cociente."]],
    ["¿Qué se necesita para traducir una ratio indexada a años de renta?",3,["Un tipo de interés hipotecario de referencia","Se usa para cuotas, no para recuperar la escala."],["La inflación del último mes","Falta conocer el nivel de partida."],["El número anual de compraventas","No aporta la relación de precios y rentas monetarias."],["Una ratio en años en la fecha base","Permite multiplicar el nivel inicial por la variación relativa."]]
  ],
  fuentes: [
    ["OCDE · Precio de la vivienda","https://www.oecd.org/es/data/indicators/housing-prices.html","Relación de precios de vivienda con renta disponible por habitante."],
    ["INE · Índice de Precios de Vivienda, cuarto trimestre de 2024","https://www.ine.es/dyngs/Prensa/IPV4T24.htm","Tasas anuales para vivienda nueva y de segunda mano que usa el laboratorio."]
  ]
},
{
  titulo: "Precios hedónicos y cambio de composición",
  nucleo: "La media de las ventas puede subir sin que se encarezca ninguna vivienda comparable.",
  requiere: "4.05 Regresión lineal simple y múltiple por MCO",
  texto: [
    "La mezcla de pisos vendidos cambia según la superficie, el barrio y la antigüedad. Para medir precios a calidad constante se puede estimar una **regresión hedónica** que explique el logaritmo del precio mediante características observadas y una variable indicadora del periodo.",
    "En ln P = a + bX + δD + u, D vale uno en el segundo periodo. Manteniendo X fija, la razón entre precios ajustados en escala geométrica es exp(δ). El cambio porcentual exacto es 100[exp(δ) − 1]. Recuperar una media aritmética exige considerar la distribución del error al volver a niveles.",
    "El coeficiente temporal resume una variación común si los precios implícitos de las características son estables. Una reforma interior no registrada, cambios de cobertura o escaso solapamiento entre barrios pueden contaminar el resultado. Examina residuos y estimaciones por segmento."
  ],
  caso: "Más metros en las compraventas recientes",
  pasos: [
    ["Plantea","Un modelo estima b = 0,006 por metro cuadrado y δ = 0,04. Dos pisos idénticos salvo fecha y superficie difieren en diez metros a favor del vendido después."],
    ["Separa","La diferencia predicha en logaritmos es 0,006 × 10 + 0,04 = 0,10. El segundo precio ajustado por el modelo es un 10,52 % mayor. A igual superficie el cambio es 100[exp(0,04) − 1] ≈ 4,08 %."],
    ["Contrasta","El factor de superficie exp(0,06) multiplica al factor temporal exp(0,04). Sumar sus porcentajes omite la interacción."]
  ],
  errores: [
    ["Tomar el precio por metro como ajuste completo","Dos inmuebles de la misma superficie pueden diferir en barrio, estado y equipamiento."],
    ["Leer el coeficiente de una piscina como beneficio causal","Su presencia puede correlacionarse con calidad no observada."]
  ],
  puente: "Un índice a calidad constante ayuda a separar precios y volumen. El IPV incluye transacciones de vivienda usada, por lo que su cobertura difiere de la inversión residencial de nueva producción.",
  preguntas: [
    ["¿Qué mide δ si D distingue dos periodos?","Una diferencia condicional en el logaritmo del precio, controlando por las características incluidas."],
    ["¿Por qué importa el soporte común?","Sin viviendas de características comparables, la comparación temporal depende mucho de la extrapolación funcional."]
  ],
  test: [
    ["Si el coeficiente temporal de un modelo hedónico de logaritmo del precio es ln(1,12), ¿qué aumento corresponde a calidad constante?",3,["11,33 %","Es aproximadamente 100δ, antes de transformar."],["112 %","Confunde el índice con la variación."],["1,12 %","Interpreta el factor como porcentaje de aumento."],["12 %","exp(δ) = 1,12."]],
    ["Si cada tipo de vivienda conserva su precio y crece el peso del tipo caro, ¿qué sucede con la media simple de ventas?",2,["Permanece estable por definición","Las ponderaciones de las ventas cambian."],["Baja al vender más viviendas caras","El mayor peso empuja la media hacia arriba."],["Sube por composición","Se pondera más el precio alto."],["Mide exactamente la inflación de cada tipo","Cada tipo conserva su precio en el supuesto."]]
  ],
  fuentes: [
    ["Eurostat y otros · Handbook on Residential Property Prices Indices","https://ec.europa.eu/eurostat/documents/3859598/5925925/KS-RA-12-022-EN.PDF.pdf/df645fcf-7d99-4926-ad20-3263980954da#page=55","Capítulo 5 sobre regresiones hedónicas y calidad."],
    ["FMI · Residential Property Price Index, Practical Compilation Guide", "https://www.imf.org/-/media/files/data/guides/rppi/rppi-guide.pdf", "Contrasta un índice hedónico con la evolución de los precios medios. Controla las características antes de atribuir la variación a los precios."]
  ]
},
{
  titulo: "Alquilar o comprar y coste de uso del capital",
  nucleo: "¿Por qué un propietario sin hipoteca sigue soportando un coste económico por habitar su vivienda?",
  requiere: "7.01 Valor temporal del dinero: capitalización y descuento",
  texto: [
    "El capital invertido tiene un rendimiento alternativo. En una comparación anual simplificada, el **coste de uso** es P × (r + m + d + t − g), con precio P, rendimiento alternativo r, mantenimiento m, depreciación física d, tributos recurrentes t y apreciación esperada a calidad constante g.",
    "Los tipos deben ser coherentes en inflación y fiscalidad. La depreciación recoge el deterioro residual tras el mantenimiento. Si la apreciación prevista ya incorpora el envejecimiento del inmueble, descontar además toda la depreciación contaría dos veces el mismo efecto.",
    "Compara el coste anual con el alquiler de una vivienda equivalente y ajusta por gastos que cubra cada parte. La amortización del principal reduce deuda, aunque absorbe liquidez. Para horizontes cortos cobran especial importancia las comisiones de compra y venta y el riesgo de mudanza."
  ],
  caso: "Una vivienda pagada con fondos propios",
  pasos: [
    ["Especifica","Precio 250.000 €, rendimiento alternativo nominal exigido 4 %, mantenimiento 1 %, deterioro residual 0,5 %, tributos 0,5 % y apreciación esperada 2 %. Supón costes de transacción nulos."],
    ["Calcula","El coste de uso es 250.000 × (0,04 + 0,01 + 0,005 + 0,005 − 0,02) = 10.000 € al año, unos 833,33 € mensuales."],
    ["Revisa","Si la apreciación esperada cae a cero, el coste asciende a 15.000 € anuales. Frente a un alquiler comparable de 12.000 €, la ordenación se invierte."]
  ],
  errores: [
    ["Sumar intereses al coste de oportunidad de todo el precio","Con financiación separa la parte ajena de la propia y aplica a cada una su coste."],
    ["Dar por segura la revalorización","Es una expectativa que puede fallar. Evalúa varios escenarios."]
  ],
  puente: "Las cuentas nacionales imputan a la vivienda ocupada por su propietario un servicio de alojamiento. El alquiler equivalente de mercado y el coste privado esperado de mantener el activo pueden diferir.",
  preguntas: [
    ["¿Por qué no se añade el principal amortizado al coste de uso?","Porque sustituye efectivo por una reducción del pasivo, aunque restringe el presupuesto mensual."],
    ["¿Qué ocurre al aumentar la movilidad prevista?","Hay menos años para repartir los costes de adquisición y venta."]
  ],
  test: [
    ["Si la apreciación anual esperada sube un punto porcentual con un precio de 300.000 €, ¿cómo cambia el coste de uso anual manteniendo lo demás fijo?",0,["Disminuye 3.000 €","El término de apreciación se resta y 0,01 × 300.000 = 3.000."],["Aumenta 3.000 €","Cambia el signo de la apreciación."],["Disminuye 300 €","Aplica una décima de punto."],["Se mantiene constante","El modelo incluye la apreciación esperada."]],
    ["¿Qué coste sigue presente tras cancelar toda la hipoteca?",1,["Los intereses futuros del préstamo cancelado","El contrato ya se ha extinguido."],["El rendimiento alternativo de los fondos propios","El capital inmovilizado conserva un uso alternativo."],["La amortización mensual del principal anterior","La deuda se saldó."],["La comisión de apertura de una nueva hipoteca obligatoria","No se ha planteado contratar otro préstamo."]]
  ],
  fuentes: [
    ["Himmelberg, Mayer y Sinai · Assessing High House Prices","https://www.nber.org/papers/w11643","Coste de uso, apreciación esperada y comparación con rentas de alquiler."],
    ["Damodaran · DCF Valuation Package", "https://pages.stern.nyu.edu/adamodar/pdfiles/eqnotes/dcfval.pdf", "Lleva los pagos de alquiler, los gastos de propiedad y la reventa a la misma fecha. Prueba cómo cambia el umbral al variar el descuento."]
  ]
},
{
  titulo: "Valoración por rentas y tasa de capitalización",
  nucleo: "¿Qué diferencia de valoración provoca medio punto adicional de rentabilidad exigida por el mercado?",
  requiere: "7.09 Valoración de empresas: descuento de flujos y múltiplos",
  texto: [
    "El **ingreso operativo neto** de un edificio parte de las rentas potenciales, descuenta vacancia e impagos esperados y resta gastos ordinarios asumidos por la propiedad. Se calcula antes del servicio de la deuda. Distingue gastos recurrentes de reformas extraordinarias.",
    "La tasa de capitalización relaciona el ingreso neto estabilizado del año siguiente con el precio. Si el flujo distribuible coincide con ese ingreso y crece a tasa constante g a perpetuidad, V = ingreso₁/(r − g), con rentabilidad requerida r superior a g. Bajo esas hipótesis, la tasa de capitalización es r − g.",
    "Un edificio vacío durante una reforma requiere proyectar explícitamente desembolsos, plazos y recuperación de ocupación. Aplicar directamente la tasa de un inmueble estabilizado a su máxima renta potencial ignora el coste de llegar a esa situación."
  ],
  caso: "Un edificio con rotación de inquilinos",
  pasos: [
    ["Estima","Las rentas potenciales del próximo año son 120.000 €. La merma por desocupación e impagos es del 5 % y los gastos operativos ascienden a 24.000 €. La tasa de capitalización comparable es del 4,5 %."],
    ["Capitaliza","El ingreso neto es 120.000 × 0,95 − 24.000 = 90.000 €. El valor estimado asciende a 90.000/0,045 = 2.000.000 €."],
    ["Somete a tensión","Con una tasa del 5 % y el mismo ingreso, el valor cae a 1.800.000 €, un 10 % menos. El efecto es inverso y no lineal."]
  ],
  errores: [
    ["Capitalizar la renta bruta","La tasa debe proceder de comparables que utilicen la misma definición del ingreso."],
    ["Restar dos veces la vacancia","Si la previsión de cobros ya descuenta los meses vacíos, aplicar otra merma duplicaría el ajuste."]
  ],
  puente: "Para pasar del alquiler cobrado al valor añadido hay que identificar consumos intermedios. El ingreso operativo privado puede deducir remuneraciones de asalariados que forman parte del valor añadido en las cuentas nacionales.",
  preguntas: [
    ["¿Puede aumentar el valor sin cambiar la renta inicial?","Sí. Una tasa de capitalización menor elevaría la valoración para un mismo ingreso."],
    ["¿Por qué se excluye el principal de la hipoteca?","Se está valorando el activo antes de repartir sus flujos entre acreedores y propietarios."]
  ],
  test: [
    ["Con 60.000 € netos anuales y tasa del 6 %, ¿qué valor resulta?",1,["3.600 €","Se multiplica en lugar de capitalizar."],["1.000.000 €","60.000/0,06 = 1.000.000."],["100.000 €","Aplica un 60 % como tasa."],["3.600.000 €","Confunde el porcentaje con un multiplicador."]],
    ["Si r = 7 % y g = 2 % en la perpetuidad creciente, ¿qué tasa capitaliza el flujo del próximo año?",0,["5 %","7 − 2 = 5 puntos porcentuales."],["9 %","El crecimiento se resta."],["7 %","Sería el caso sin crecimiento."],["2 %","Es la tasa de crecimiento, no el diferencial."]]
  ],
  fuentes: [
    ["Aswath Damodaran · Valuing Real Estate","https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch26.pdf","Rentas, tasas de capitalización y descuento de flujos inmobiliarios."],
    ["Damodaran · Terminal Value", "https://pages.stern.nyu.edu/adamodar/New_Home_Page/littlebook/terminalvalue.htm", "Aísla el peso del valor terminal sobre la valoración total. Repite el cálculo con una tasa de salida un punto mayor."]
  ]
},
{
  titulo: "Valor residual del suelo y viabilidad de una promoción",
  nucleo: "¿Qué parte de una bajada del precio de venta puede absorber el valor del terreno?",
  requiere: "7.03 Criterios de inversión: VAN, TIR y sus trampas",
  texto: [
    "El **método residual** parte de lo que se espera ingresar por el desarrollo terminado. Resta los costes de ejecución, honorarios y otras cargas, y reserva la remuneración requerida por el promotor. Lo que queda determina el precio máximo del terreno compatible con esas hipótesis.",
    "En un modelo estático, todas las cifras deben expresarse en una fecha comparable. Un margen del 20 % sobre ventas y un recargo del 20 % sobre costes generan beneficios distintos. En un modelo dinámico se descuentan cobros y pagos según calendario, evitando cobrar dos veces la misma prima de riesgo.",
    "El valor del suelo absorbe el efecto conjunto de la edificabilidad, el producto inmobiliario permitido y los costes de transformación. Si cambia el número de viviendas permitido, revisa también las zonas comunes, las obligaciones urbanísticas, la duración de obra y la demanda prevista."
  ],
  caso: "Una parcela para veinte viviendas",
  pasos: [
    ["Fija el proyecto","Supón veinte unidades a 250.000 € cada una. Los costes sin terreno suman 3,5 millones. El margen objetivo es el 20 % de las ventas. Todas las magnitudes están en una fecha común."],
    ["Calcula","Las ventas suman 5 millones y el margen requerido es 1 millón. El residual para la parcela es 5 − 3,5 − 1 = 0,5 millones de euros, equivalentes a 25.000 € por vivienda."],
    ["Revisa precios","Si las ventas bajan un 5 %, el margen exigido se reduce a 0,95 millones. El residual pasa a 4,75 − 3,5 − 0,95 = 0,30 millones, un 40 % menos."]
  ],
  errores: [
    ["Confundir superficie de parcela y techo edificable","El valor por metro de suelo y por metro construido emplea denominadores diferentes."],
    ["Interpretar un residual negativo como precio observado","Señala que el proyecto no alcanza el umbral exigido, dadas las hipótesis."]
  ],
  puente: "El terreno sin mejoras es un activo no producido. Las obras de urbanización y mejora que cumplen los requisitos de inversión sí generan producción y pueden formar parte de la formación bruta de capital fijo.",
  preguntas: [
    ["¿Qué dato falta si solo conocemos superficie de suelo y precio por metro vendido?","La superficie comercializable permitida y viable, además de los costes de desarrollarla."],
    ["¿Por qué reacciona tanto el residual a las ventas?","Es la diferencia entre magnitudes grandes y gran parte de los costes puede permanecer fija."]
  ],
  test: [
    ["Ventas de 10 millones, costes sin suelo de 7 y margen del 15 % sobre ventas. ¿Qué residual queda?",3,["3 millones","Falta el margen del promotor."],["1,95 millones","Aplica el 15 % a costes sin suelo."],["8,5 millones","Falta descontar la construcción."],["1,5 millones","10 − 7 − 1,5 = 1,5."]],
    ["Con precios constantes y margen fijo sobre ventas, ¿qué hace un sobrecoste de obra de 50.000 € en el modelo estático?",2,["Suma 50.000 € al valor del suelo","El coste adicional reduce el importe disponible."],["Reduce el residual en el porcentaje de margen","El margen se calcula sobre ventas constantes."],["Resta 50.000 € al residual","La diferencia cae euro por euro."],["Deja inalterado el precio máximo del terreno","El criterio exige recuperar los costes."]]
  ],
  fuentes: [
    ["RICS · Valuation of development property","https://www.rics.org/content/dam/ricsglobal/documents/to-be-sorted/valuation-of-development-property---first-edition.pdf","Valoración residual, costes y sensibilidad del proyecto."],
    ["Damodaran · DCF Valuation Package", "https://pages.stern.nyu.edu/adamodar/pdfiles/eqnotes/dcfval.pdf", "Desplaza un año los cobros sin alterar los costes ya incurridos. Mide cuánto se reduce el máximo que permite pagar el proyecto por el suelo."]
  ]
},
{
  titulo: "Parque residencial, vacancia y usos de la vivienda",
  nucleo: "¿Cuántos hogares adicionales puede alojar un municipio con cien viviendas clasificadas como vacías?",
  requiere: "28.01 Oferta de vivienda, suelo disponible y elasticidad",
  texto: [
    "El parque al cierre es el parque inicial más terminaciones y conversiones de otros usos a vivienda, menos demoliciones y salidas hacia otros usos. La identidad requiere un territorio y una definición de vivienda constantes. Una compraventa de segunda mano cambia el propietario y deja intacto el recuento.",
    "Las viviendas principales, las de uso ocasional y las desocupadas satisfacen funciones distintas. La **vacancia** puede responder a búsqueda de inquilino, rehabilitación, localización o desajuste de tamaño. Una clasificación estadística por consumo eléctrico no identifica por sí sola disponibilidad para alquiler inmediato.",
    "Para estimar la oferta movilizable, filtra por estado, situación de uso y localización. Aplica las proporciones sucesivamente si están condicionadas al filtro anterior. Una vivienda desocupada y habitable tampoco garantiza que el propietario acepte alquilarla al precio considerado."
  ],
  caso: "De las viviendas censadas a las disponibles",
  pasos: [
    ["Actualiza","Un municipio empieza con 2.000 viviendas, termina 80, convierte 10 locales en viviendas y demuele 30. Al cierre se identifican 100 viviendas vacías."],
    ["Calcula","El parque asciende a 2.000 + 80 + 10 − 30 = 2.060. Las vacías representan 100/2.060 ≈ 4,85 %. Si 60 están habitables y la mitad de estas se ofrece en alquiler, quedan 30."],
    ["Delimita","Las 30 equivalen al 1,46 % del parque. La cifra depende de la hipótesis de puesta en alquiler y de la habitabilidad, y aún falta comprobar la demanda local."]
  ],
  errores: [
    ["Sumar viviendas vendidas a las terminadas","Una vivienda recién construida y vendida entraría dos veces."],
    ["Equiparar poco consumo eléctrico con abandono","Una segunda residencia puede tener un uso estacional. Hay que revisar el criterio estadístico."]
  ],
  puente: "El parque es un stock físico. La inversión en vivienda es un flujo valorado monetariamente que incluye mejoras importantes aunque no aumente el número de unidades residenciales.",
  preguntas: [
    ["¿Qué efecto tiene convertir una oficina en dos viviendas sobre el parque residencial?","Añade dos unidades residenciales si antes no existía ninguna en esa oficina."],
    ["¿Por qué conviene separar las zonas de un municipio?","Una unidad vacía puede estar lejos del área donde se concentra la demanda insatisfecha."]
  ],
  test: [
    ["Con 80 viviendas vacías entre 4.000, ¿cuál es la tasa de vacancia?",2,["0,02 %","Falta convertir el cociente a porcentaje."],["5 %","Correspondería a 200 viviendas vacías."],["2 %","100 × 80/4.000 = 2."],["98 %","Es la fracción complementaria."]],
    ["¿Qué operación incrementa directamente el número de viviendas del parque?",1,["Revender un piso a otra familia","Solo cambia la titularidad."],["Dividir una vivienda en dos unidades independientes","Hay una unidad adicional tras la división."],["Alquilar una vivienda desocupada","Cambia su uso, no su existencia física."],["Sustituir el ascensor de un edificio","Mejora el edificio manteniendo las unidades."]]
  ],
  fuentes: [
    ["INE · Censos de Población y Viviendas 2021","https://www.ine.es/prensa/censo_2021_jun.pdf","Clasificación de viviendas mediante consumo eléctrico y registros."],
    ["OCDE · Affordable Housing Database, HM1.1 Housing Stock and Construction", "https://www.oecd.org/content/dam/oecd/en/data/datasets/affordable-housing-database/hm1-1-housing-stock-and-construction.pdf", "Revisa el tratamiento de segundas residencias y viviendas vacantes antes de comparar países. Distingue el parque a una fecha de las entradas y salidas anuales."]
  ]
},
{
  titulo: "Vivienda, alquiler imputado e inversión en las cuentas nacionales",
  nucleo: "¿Puede una compraventa de 300.000 € generar solo unos miles de euros de inversión agregada?",
  requiere: "12.09 Cuentas de acumulación: capital, transferencias y capacidad de financiación",
  texto: [
    "La vivienda es un activo producido que proporciona servicios de alojamiento durante años. Para los hogares propietarios que habitan su vivienda se estima un **alquiler imputado**. Contabilizar ese servicio permite comparar economías con proporciones distintas de alquiler y propiedad.",
    "En una venta de vivienda usada entre residentes, la adquisición del edificio por uno se compensa con la disposición del otro al agregar la economía. El terreno se registra separadamente como activo no producido. Los costes de transmisión que cumplen la definición del SEC sí se incorporan a la inversión.",
    "Una mejora sustancial que amplía la vida útil o capacidad de la vivienda puede constituir inversión. Distingue esa mejora del mantenimiento ordinario. La contratación de una hipoteca y la devolución de principal se registran como operaciones financieras."
  ],
  caso: "Un piso usado con reforma integral",
  pasos: [
    ["Separa","Un residente compra a otro una vivienda usada por 300.000 €. El terreno vale 80.000 €. Hay 9.000 € de intermediación pagada por el comprador y 21.000 € de mejoras capitalizables, sin otros gastos."],
    ["Consolida","En el total de la economía, el edificio aporta 220.000 − 220.000 = 0 € netos por el intercambio. El terreno queda fuera de la formación bruta de capital fijo. Se suman 9.000 + 21.000 = 30.000 € de inversión."],
    ["Interpreta","Los 30.000 € son inversión en este supuesto. El efecto sobre el PIB depende también de las importaciones y del resto de componentes. El servicio anual de alojamiento se registra aparte."]
  ],
  errores: [
    ["Imputar toda la compra al PIB del trimestre","Buena parte puede corresponder a activos ya existentes y al terreno."],
    ["Sumar alquiler imputado y cuota hipotecaria como alojamiento","La cuota contiene amortización y costes financieros con tratamiento propio."]
  ],
  puente: "Para conciliar registros notariales con la inversión residencial de la CNTR hay que identificar vivienda nueva, suelo, mejora, costes de transmisión y momento de producción. El valor escriturado tiene otra cobertura.",
  preguntas: [
    ["¿Por qué se imputa alojamiento a propietarios ocupantes?","Para registrar el servicio consumido aunque no se observe un alquiler pagado entre dos unidades."],
    ["¿Qué cambia al pasar una vivienda usada de un sector residente a otro?","Cada sector puede registrar una adquisición o disposición, que se compensan para el total nacional salvo costes de transmisión."]
  ],
  test: [
    ["Dos residentes intercambian una vivienda usada por 180.000 € con 6.000 € de gastos capitalizables y sin obras. ¿Qué formación bruta de capital fijo agregada genera la operación?",0,["6.000 €","Los gastos permanecen tras compensar adquisición y disposición."],["186.000 €","Suma la compra sin restar la venta."],["180.000 €","Confunde el precio del activo con la inversión agregada."],["0 €","Ignora los servicios de transmisión capitalizables."]],
    ["¿Qué flujo corresponde al uso de una vivienda propia habitada por su dueño?",3,["Amortización del préstamo pendiente","Es una reducción del pasivo financiero."],["Plusvalía anual del terreno","Es una ganancia de tenencia."],["Precio total de mercado del edificio","Es un valor de balance."],["Servicio de alquiler imputado","Se estima el servicio que produce y consume el hogar."]]
  ],
  fuentes: [
    ["Eurostat · SEC 2010, capítulo 3","https://ec.europa.eu/eurostat/esa2010/chapter/view/3/","Producción para uso final propio, activos existentes y costes de transmisión."],
    ["Eurostat y OCDE · Methodological Manual on Purchasing Power Parities, vivienda", "https://ec.europa.eu/eurostat/documents/3859598/19689410/KS-GQ-24-011-EN-N.pdf", "Identifica los estratos de viviendas comparables y distingue el servicio anual de alojamiento del valor de adquisición del inmueble."]
  ]
}
];

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
});
