import seminarios from "./seminarios25.js";
const temas=[
{
  titulo: "Balanza comercial y tasa de cobertura",
  nucleo: "¿Puede aumentar el déficit en euros mientras mejora la cobertura de las importaciones?",
  requiere: "3.10 Economía abierta: tipo de cambio, balanza de pagos, Mundell-Fleming",
  texto: [
    "El saldo comercial de bienes B = X − M compara exportaciones e importaciones del mismo periodo en unidades monetarias. Con importaciones positivas, la **cobertura** C = 100X/M expresa cuántos euros exportas por cien importados. Por debajo del 100 % hay déficit.",
    "La identidad B = M × (C/100 − 1) separa tamaño y proporción. Si M crece mucho, la brecha relativa puede caer mientras aumenta la factura neta. Con X y M positivos la cobertura mejora cuando X crece más en términos porcentuales.",
    "Para cerrar un déficit con M fija, las exportaciones deben crecer 100(M/X − 1) %. Calcula la tasa sobre X. El complemento de la cobertura mide el déficit sobre M, que es otra base. En aduanas conviene identificar la valoración de los bienes y la cobertura de la declaración."
  ],
  caso: "Dos años de expansión comercial",
  pasos: [
    ["Acota","En millones de euros, el primer año X = 80 y M = 100. El segundo X = 170 y M = 200. Calcula saldo y cobertura. ¿Qué aumento adicional de X cerraría el déficit?"],
    ["Compara","Los saldos son −20 y −30 millones. La cobertura sube del 80 % al 85 %. En el segundo año faltan 30/170 × 100 ≈ 17,65 % de exportaciones adicionales."],
    ["Interpreta","El déficit relativo baja al 15 % de las importaciones. Al duplicarse las compras, esa fracción más pequeña representa diez millones más."]
  ],
  errores: [
    ["Sumar coberturas mensuales","Para el año divide los totales o pondera cada ratio por sus importaciones."],
    ["Confundir bienes y cuenta corriente","Quedan por incorporar servicios y rentas, además de los ajustes de perímetro."]
  ],
  puente: "El registro aduanero se ajusta al criterio de cambio de propiedad económica. También se corrige la valoración del transporte y seguro en las importaciones para obtener el agregado de bienes de las cuentas nacionales.",
  preguntas: [
    ["¿Qué ocurre si M es cero?","El saldo sigue definido. No se puede calcular la cobertura porque el divisor es cero."],
    ["¿Cómo mantienes la cobertura ante un aumento de M del 8 %?","Con X positiva, aumentando también X un 8 %."]
  ],
  test: [
    ["Con X = 120 y M = 150, ¿cuál es la cobertura?",0,["80 %","120/150 = 0,8."],["125 %","Has invertido el cociente."],["20 %","Es el déficit sobre las compras."],["25 %","Es el déficit sobre las ventas."]],
    ["Con exportaciones de 120 e importaciones de 150, ¿qué crecimiento de las ventas iguala las compras constantes?",2,["20 %","Divide por las compras."],["30 %","Se ha usado como base el valor de las compras."],["25 %","Faltan 30 sobre una base de 120."],["80 %","Corresponde a la cobertura inicial."]]
  ],
  fuentes: [
    ["Secretaría de Estado de Comercio · Informe mensual","https://comercio.gob.es/ImportacionExportacion/Informes_Estadisticas/Historico_Informes/Mensuales/2026/2026-09_Informe_Mensual_Comercio_Exterior.pdf#page=4","Cuadro de magnitudes declaradas, saldo y cobertura."],
    ["FMI · Manual de balanza de pagos y posición de inversión internacional, sexta edición", "https://data.imf.org/-/media/iData/External-Storage/Documents/73FBCD5B6CDE4D289C60B9B0CAA40622/en/2-bpm6.pdf", "Consulta el capítulo de bienes y servicios. Identifica qué ajuste de valoración necesitarías para pasar del registro aduanero a la balanza de pagos."]
  ]
},
{
  titulo: "Gravedad comercial y resistencia multilateral",
  nucleo: "¿Por qué puede caer el comercio entre dos socios aunque el coste de su ruta permanezca igual?",
  requiere: "2.11 Ventaja comparativa y ganancias del comercio",
  texto: [
    "Un modelo de **gravedad** explica el comercio bilateral a partir de la capacidad de oferta del exportador, el gasto del importador y las barreras que los separan. La distancia suele aproximar parte del coste, junto a idiomas, aduanas y conexiones logísticas.",
    "En una versión estructural con elasticidad de sustitución σ > 1, el flujo es proporcional a [τᵢⱼ/(ΠᵢPⱼ)] elevado a 1 − σ. El coste iceberg τ representa cuánto se envía por unidad entregada. Π y P resumen la dificultad de vender y comprar en mercados alternativos.",
    "Al abaratarse otra ruta, cambia el atractivo relativo de la primera. En un ejercicio parcial puedes fijar esas resistencias y las rentas. Para evaluar un acuerdo amplio debes volver a resolverlas. En datos de panel, los efectos fijos de exportador-año e importador-año absorben determinantes comunes a cada extremo."
  ],
  caso: "Una mejora portuaria",
  pasos: [
    ["Plantea","Una ruta mueve 81 millones. Su coste iceberg pasa de 1,50 a 1,35. Con σ = 3, fija rentas y resistencias. Calcula el flujo previsto."],
    ["Escala","La razón de costes es 1,35/1,50 = 0,9. El exponente es −2. El flujo asciende a 81/0,9² = 100 millones."],
    ["Revisa","El aumento del 23,46 % es condicional. Si otros puertos también se abaratan, la nueva cuota depende de los precios relativos."]
  ],
  errores: [
    ["Aplicar la elasticidad como cambio exacto","Para variaciones finitas usa la potencia del cociente de costes."],
    ["Eliminar el comercio cero al tomar logaritmos","El ajuste por pseudomáxima verosimilitud de Poisson permite conservar ceros al modelizar la media en niveles."]
  ],
  puente: "Un incremento hacia un socio puede desviar ventas antes dirigidas a otros destinos. Para calcular la demanda exterior agregada hay que sumar todos los flujos compatibles.",
  preguntas: [
    ["¿Qué valor toma τ si llega todo lo enviado?","Uno, bajo la convención iceberg."],
    ["¿Qué resume la resistencia multilateral entrante?","La dificultad del comprador para abastecerse desde el conjunto de orígenes."]
  ],
  test: [
    ["En la gravedad comercial estructural con elasticidad de sustitución σ = 5, ¿cuál es el exponente del coste relativo?",3,["−5","Olvida el uno del exponente."],["4","Invierte el signo."],["6","Suma en vez de restar."],["−4","Se calcula 1 − 5."]],
    ["En el modelo de gravedad, con σ = 2 y resistencias y rentas fijas, ¿qué ocurre si se duplica el coste iceberg τ?",1,["El flujo se reduce a la cuarta parte","Exigiría un exponente de −2."],["El flujo se reduce a la mitad","2 elevado a −1 vale 0,5."],["El flujo se duplica","Supone elasticidad positiva."],["El flujo permanece constante","El coste relativo ha cambiado."]]
  ],
  fuentes: [
    ["OMC · Gravedad estructural","https://www.wto.org/english/res_e/reser_e/structural_gravity_e.htm","Guía de análisis comercial, estimación y contrafactuales."],
    ["Santos Silva y Tenreyro · The Log of Gravity", "https://ideas.repec.org/p/cpr/ceprdp/5311.html", "Compara la estimación en logaritmos con la pseudomáxima verosimilitud de Poisson. Explica el papel de los flujos nulos y la heterocedasticidad."]
  ]
},
{
  titulo: "Relación real de intercambio y poder de compra",
  nucleo: "Un país puede exportar más toneladas y recibir menos importaciones a cambio.",
  requiere: "1.07 Números índice, tasas de variación y deflactación",
  texto: [
    "La **relación real de intercambio** mide el precio relativo de las exportaciones en términos de importaciones. Para índices de precios en moneda y base comunes, RRI = 100 Pₓ/Pₘ. Una subida permite adquirir más volumen importado por una unidad de volumen exportado.",
    "El poder de compra de las exportaciones en unidades de importación combina precios y cantidades. Su índice es Qₓ × RRI/100 si Qₓ tiene base 100. Para medir la variación exacta se multiplican factores de crecimiento.",
    "Un índice de valor unitario divide valor por cantidad. Si cambia la proporción de variedades caras, puede cambiar aun con precios de cada variedad constantes. Para estudiar una perturbación energética conviene separar productos y contrastar índices de precios comparables."
  ],
  caso: "Energía importada más cara",
  pasos: [
    ["Fija la base","Partiendo de índices 100, el precio de exportación sube un 5 %, el de importación un 20 % y el volumen exportado un 8 %. Calcula el nuevo poder de compra."],
    ["Combina","RRI = 100 × 105/120 = 87,5. El índice de poder de compra baja a 108 × 87,5/100 = 94,5."],
    ["Explica","El valor exportado crece un 13,4 % al multiplicar 1,05 por 1,08. Con la nueva factura unitaria de importación, su capacidad de compra cae un 5,5 %."]
  ],
  errores: [
    ["Restar tasas sin base","La variación relativa exacta se obtiene dividiendo factores."],
    ["Atribuir el saldo a los precios","También intervienen las cantidades importadas y exportadas."]
  ],
  puente: "Al pasar del PIB en volumen a la renta interior bruta real se considera la ganancia o pérdida de intercambio. Su cuantificación exige elegir un deflactor común para el saldo nominal.",
  preguntas: [
    ["¿Qué implica una RRI de 110?","El precio relativo de exportación supera en un 10 % al del año base."],
    ["¿Por qué podría caer la RRI con exportaciones más caras?","Porque los precios de importación aumentan proporcionalmente más."]
  ],
  test: [
    ["Con Pₓ = 120 y Pₘ = 150, ¿cuál es la RRI?",1,["125","Invierte los precios."],["80","100 × 120/150 = 80."],["70","Resta puntos al índice base."],["180","Multiplica índices reescalados."]],
    ["Con RRI = 80, ¿qué índice Qₓ permite mantener el poder de compra de la base?",0,["125","125 × 0,8 = 100."],["120","El resultado sería 96."],["100","El poder de compra quedaría en 80."],["80","Daría un índice de 64."]]
  ],
  fuentes: [
    ["Banco Mundial · Relación de intercambio","https://databank.worldbank.org/metadataglossary/world-development-indicators/series/TT.PRI.MRCH.XD.WD","Definición del indicador de mercancías basado en valores unitarios."],
    ["Naciones Unidas · SCN 2025, cap. 18, medidas de precio y volumen", "https://unstats.un.org/unsd/nationalaccount/docs/2025_SNA_Pre-edit.pdf", "Localiza el cálculo de las ganancias de intercambio y explica cómo influye el deflactor elegido en la renta interior real."]
  ]
},
{
  titulo: "Balanza de pagos y discrepancia estadística",
  nucleo: "¿Cómo se financia un país con déficit de bienes y superávit de servicios?",
  requiere: "12.10 El resto del mundo (S.2) y el puente con la balanza de pagos",
  texto: [
    "La **cuenta corriente** suma saldos de bienes, servicios, renta primaria y renta secundaria. La cuenta de capital añade transferencias de capital y operaciones con activos no financieros no producidos. Desde la óptica residente, la suma expresa capacidad si es positiva y necesidad si es negativa.",
    "En la cuenta financiera, CF = adquisición neta de activos financieros − aumento neto de pasivos por operaciones, siempre frente a no residentes. Un préstamo recibido desde el exterior aumenta los pasivos y resta en este saldo. Las reservas se cuentan entre los activos.",
    "Denota por CC y CK los saldos corriente y de capital. Bajo la convención EO = CF − (CC + CK), se cumple CC + CK + EO = CF. Los **errores y omisiones** concilian fuentes distintas. Su signo por sí solo no localiza el error."
  ],
  caso: "Cerrar tres cuentas",
  pasos: [
    ["Ordena","En millones, bienes −50, servicios +60, primaria −15, secundaria −5 y capital +3. Se compran activos netos por 13 y se contraen pasivos netos por 22. Calcula la discrepancia."],
    ["Cierra","CC = −50 + 60 − 15 − 5 = −10. CC + CK = −7. CF = 13 − 22 = −9. Por tanto EO = −9 − (−7) = −2."],
    ["Diagnostica","Ambas vías indican necesidad de financiación. Revisa calendarios y registros antes de interpretar los dos millones como una transacción concreta."]
  ],
  errores: [
    ["Clasificar los préstamos en capital","Los préstamos se registran en la cuenta financiera."],
    ["Sumar pasivos a los activos","Para obtener el saldo financiero resta la variación neta de pasivos."]
  ],
  puente: "El B.9 de la economía nacional expresa el mismo concepto de capacidad o necesidad. En la cuenta del resto del mundo la perspectiva del acreedor y del deudor se invierte.",
  preguntas: [
    ["¿Dónde se registra el gasto de un turista no residente?","En los ingresos de viajes, dentro de servicios, para la economía visitada."],
    ["¿Qué saldo resulta si CC = −4 y CK = 6?","Una capacidad de financiación de 2 por la vía no financiera."]
  ],
  test: [
    ["¿Qué partida integra la renta primaria?",2,["Desembolso íntegro de un préstamo","Es una operación financiera."],["Donación corriente a un familiar","Corresponde a renta secundaria."],["Intereses devengados","Remuneran un activo financiero, con los ajustes de servicios pertinentes."],["Importaciones de maquinaria","Son bienes."]],
    ["Si la adquisición neta de activos financieros es 12 y la emisión neta de pasivos es 17, ¿cuál es el saldo de la cuenta financiera?",3,["5","Invierte las dos variaciones."],["29","Suma las operaciones."],["17","Solo incluye pasivos."],["−5","12 − 17 = −5."]]
  ],
  fuentes: [
    ["Banco de España · Balanza de pagos","https://www.bde.es/webbe/es/estadisticas/recursos/glosario/conceptos/balanza-pagos.html","Transacciones por residencia y cuentas que las registran."],
    ["Banco de España · Cuenta financiera","https://www.bde.es/webbe/es/estadisticas/recursos/glosario/conceptos/cuenta-financiera.html","Activos, pasivos y categorías de inversión."]
  ]
},
{
  titulo: "Posición de inversión internacional y riesgo de valoración",
  nucleo: "Una economía con capacidad de financiación puede acabar el año con una posición exterior más deudora.",
  requiere: "25.04 Balanza de pagos y discrepancia estadística",
  texto: [
    "La **posición de inversión internacional neta** (PIIN) mide en una fecha los activos financieros exteriores menos los pasivos exteriores. Dos economías con el mismo saldo pueden tener posiciones brutas y necesidades de refinanciación muy distintas.",
    "Para reconciliar dos cierres añade al saldo inicial las transacciones financieras netas, las revalorizaciones por precios y tipos de cambio y los demás cambios de volumen. Cada ajuste lleva signo positivo si mejora la posición neta.",
    "Si la moneda local pierde valor, los activos en divisa valen más en moneda local, al igual que los pasivos en divisa. Mide la exposición por monedas e incorpora las coberturas pertinentes. Las revalorizaciones pueden dominar las operaciones del periodo."
  ],
  caso: "Una cartera con pérdidas de precio",
  pasos: [
    ["Abre","Al inicio hay activos de 600 y pasivos de 800 millones. El saldo financiero anual es +20. Los precios reducen activos en 45 y pasivos en 10. Los demás ajustes son cero."],
    ["Reconcilia","La PIIN inicial es −200. La revalorización neta es −45 − (−10) = −35. La posición final vale −200 + 20 − 35 = −215 millones."],
    ["Interpreta","Se deteriora en 15 millones aunque las operaciones la mejoran en 20. Si solo observaras los dos cierres, atribuirías a las transacciones un signo equivocado."]
  ],
  errores: [
    ["Llamar deuda a todos los pasivos","Las participaciones de capital también forman parte de la posición."],
    ["Tratar una caída bursátil como retirada de fondos","Una posición puede perder valor sin compraventas."]
  ],
  puente: "En la secuencia de cuentas financieras los balances se enlazan mediante operaciones, revalorizaciones y otros cambios en volumen. Una plusvalía por cotización queda fuera de las rentas de la propiedad.",
  preguntas: [
    ["¿Cómo afecta una caída de 8 del precio de los pasivos con todo lo demás fijo?","Mejora la posición neta en 8."],
    ["¿Qué riesgo oculta una PIIN nula?","Puede haber deuda a corto plazo respaldada por activos ilíquidos a largo plazo."]
  ],
  test: [
    ["Hay activos por 100 y pasivos por 130. ¿Cuál es la PIIN?",3,["30","Invierte el saldo."],["230","Suma ambos lados del balance."],["−130","Omite los activos."],["−30","Se restan los pasivos de los activos."]],
    ["La PIIN pasa de −30 a −22 con CF de +5. ¿Cuánto explican los restantes ajustes netos?",0,["+3","La variación es +8 y las operaciones suman +5."],["+8","Esa es la variación total."],["−3","Invierte la contribución residual."],["+13","Suma la operación en lugar de descontarla."]]
  ],
  fuentes: [
    ["Banco de España · Posición de inversión internacional","https://www.bde.es/webbe/es/estadisticas/recursos/glosario/conceptos/posicion-inversion-internacional.html","Conciliación de posiciones, transacciones y otros flujos."],
    ["FMI · Manual de balanza de pagos y posición de inversión internacional, sexta edición", "https://data.imf.org/-/media/iData/External-Storage/Documents/73FBCD5B6CDE4D289C60B9B0CAA40622/en/2-bpm6.pdf", "Reconcilia las posiciones inicial y final separando transacciones, variaciones de tipo de cambio y otros cambios de volumen."]
  ]
},
{
  titulo: "Tipo de cambio efectivo real y competitividad",
  nucleo: "¿Cuánto se encarece una economía frente a socios cuyas monedas evolucionan en direcciones distintas?",
  requiere: "25.03 Relación real de intercambio y poder de compra",
  texto: [
    "Fija la convención de **apreciación al alza**. Cada cotización expresa unidades de moneda extranjera por una unidad nacional. Agrega sus factores de variación mediante una media geométrica con pesos comerciales que suman uno.",
    "El tipo efectivo real multiplica el factor nominal por el índice nacional de precios dividido por la media geométrica de índices extranjeros. Un aumento indica encarecimiento relativo en esta convención. Con costes laborales unitarios se respondería a una pregunta de competitividad distinta.",
    "Las ponderaciones reflejan exposición comercial. Algunas metodologías incorporan la competencia en terceros mercados. Un índice con base cien permite seguir cambios respecto a una fecha. Para diagnosticar sobrevaloración hace falta una referencia de equilibrio adicional."
  ],
  caso: "Dos socios de igual peso",
  pasos: [
    ["Define","Las cotizaciones pasan a factores 1,21 y 1,00. Los precios nacionales aumentan un 2 % y los de ambos socios un 5 %. Parte de 100."],
    ["Agrega","El factor nominal es √(1,21 × 1) = 1,10. El índice efectivo real alcanza 100 × 1,10 × 1,02/1,05 ≈ 106,86."],
    ["Separa","La menor inflación nacional amortigua la apreciación nominal del 10 %. La apreciación real queda en torno al 6,86 %."]
  ],
  errores: [
    ["Confundir la dirección de la cotización","Convierte todas las monedas a la misma convención antes de combinar."],
    ["Leer 106 como un desajuste de equilibrio del 6 %","El índice compara con una base histórica."]
  ],
  puente: "Para construir un indicador basado en costes laborales unitarios, armoniza remuneración, volumen de producción y medida del empleo. Las variaciones de productividad pueden alterar el diagnóstico obtenido con IPC.",
  preguntas: [
    ["¿Qué ocurre con inflación idéntica en todos los países?","Coinciden los factores nominal y real de variación."],
    ["¿Qué significa un aumento según esta convención?","Una apreciación efectiva que encarece relativamente los productos nacionales con el deflactor elegido."]
  ],
  test: [
    ["Con tipo nominal estable e inflación nacional del 4 % y exterior nula, ¿cómo varía el índice real?",2,["−4 %","Invierte el sentido de apreciación."],["0 %","Solo observa el índice nominal."],["+4 %","El factor de precios es 1,04."],["+8 %","Duplica la variación nacional."]],
    ["Con pesos iguales y factores nominales 1,25 y 0,80, ¿qué factor efectivo se obtiene?",1,["1,025","Es la media aritmética."],["1,00","La raíz del producto es uno."],["0,80","Usa solo el segundo socio."],["1,25","Descarta el segundo socio."]]
  ],
  fuentes: [
    ["BPI · Tipos de cambio efectivos","https://data.bis.org/topics/EER","Definición de los índices nominales y reales y convención del signo."],
    ["BCE · Tipos de cambio efectivos del euro", "https://www.ecb.europa.eu/stats/balance_of_payments_and_external/eer/html/index.es.html", "Compara las ponderaciones comerciales y el deflactor elegido. Explica por qué dos medidas reales pueden diferir aun compartiendo cambio nominal."]
  ]
},
{
  titulo: "Moneda de facturación y transmisión cambiaria",
  nucleo: "¿Por qué una depreciación puede llegar solo en parte al precio de importación?",
  requiere: "25.06 Tipo de cambio efectivo real y competitividad",
  texto: [
    "Distingue el país de origen, la moneda de factura y la moneda del comprador. Un proveedor de un tercer país puede fijar el precio en dólares. Mientras mantenga la tarifa, el coste en euros sigue el precio del dólar en euros.",
    "El **traslado cambiario** se suele estimar como respuesta del logaritmo del precio al logaritmo del tipo de cambio en un horizonte dado. En el ejercicio se calcula un cociente de tasas simples. Si parte de la cesta se factura en euros a precio fijo, su efecto inmediato queda amortiguado.",
    "Al renegociar, los proveedores pueden ajustar márgenes o cambiar divisa. Distribución, impuestos y costes locales separan el precio de importación del precio final. Una cobertura financiera puede cambiar el flujo de caja de la empresa aunque la factura del bien siga igual."
  ],
  caso: "Contratos con precios rígidos",
  pasos: [
    ["Construye","Una cesta inicial de 100 € incluye 60 € facturados en dólares y 40 € en euros. Cada dólar cuesta ahora un 10 % más de euros. Mantén precios de factura y cantidades."],
    ["Convierte","La parte en dólares pasa de 60 a 66 €. El total sube a 106 €. El traslado en tasas simples es 6/10 = 0,60."],
    ["Acota","Ese 60 % coincide con el peso inicial expuesto bajo precios rígidos. Tras renegociar, el traslado puede cambiar aunque los pesos de partida sean los mismos."]
  ],
  errores: [
    ["Invertir la cotización a mano cambiando el signo","Si el precio del dólar sube un 10 %, el inverso cae un 9,09 %."],
    ["Usar el país de compra para imputar la divisa","Hay que observar la moneda en la que se fijó el precio."]
  ],
  puente: "Al deflactar importaciones conviene separar el encarecimiento en moneda nacional y el cambio en volumen. Con cantidades constantes, el aumento nominal de este ejercicio se explica por precios.",
  preguntas: [
    ["¿Qué dato permite medir la exposición contractual inicial?","La distribución del gasto por moneda de factura y las condiciones de revisión."],
    ["¿Por qué el consumidor puede observar un aumento menor?","El precio final puede incluir distribución local con precio estable y ajustes de margen."]
  ],
  test: [
    ["Un bien cuesta 200 dólares. El cambio pasa de 0,90 a 0,99 euros por dólar. ¿Cuál es su nuevo coste?",0,["198 €","200 × 0,99 = 198."],["180 €","Usa el cambio inicial."],["202,02 €","Divide por la cotización."],["220 €","Aplica la tasa al importe en dólares sin conversión."]],
    ["El 30 % del gasto está expuesto a un alza del 20 % del dólar. Con contratos fijos, ¿cuánto aumenta el total?",3,["14 %","Pondera por la parte protegida."],["20 %","Trata toda la cesta como expuesta."],["30 %","Es el peso en la cesta."],["6 %","0,30 × 20 % = 6 %."]]
  ],
  fuentes: [
    ["BCE · Moneda de facturación en el comercio internacional","https://www.ecb.europa.eu/pub/pdf/ire/focus/ecb.irebox202206_04~b626d9f2de.en.pdf","Elección de divisa y transmisión a los precios de importación."],
    ["FMI · Patterns of Invoicing Currency in Global Trade in a Fragmenting World Economy", "https://www.imf.org/en/publications/wp/issues/2025/09/12/patterns-of-invoicing-currency-in-global-trade-in-a-fragmenting-world-economy-570297", "Distingue el país suministrador de la moneda de facturación y justifica qué cambio bilateral usarías para medir la exposición."]
  ]
},
{
  titulo: "Protección efectiva y aranceles sobre insumos",
  nucleo: "Un arancel al producto terminado puede coexistir con una caída del valor añadido del fabricante.",
  requiere: "2.12 Política comercial: aranceles, cuotas y uniones aduaneras",
  texto: [
    "El arancel nominal grava el valor de un bien. La **protección efectiva** mide la variación proporcional del valor añadido unitario de una actividad frente al libre comercio, teniendo en cuenta los gravámenes de sus insumos.",
    "Sea P el precio mundial del producto e I el coste mundial de los insumos importados necesarios por unidad. Con aranceles t y s, respectivamente, el valor añadido pasa de P − I a P(1 + t) − I(1 + s). La protección efectiva es (Pt − Is)/(P − I), con P > I.",
    "Esta comparación supone precios mundiales dados, traslado íntegro del arancel, coeficientes fijos y ausencia de otros insumos intermedios. Si el fabricante sustituye proveedores o ajusta el margen, habrá que reconstruir la cuenta de costes."
  ],
  caso: "Ensamblaje de un equipo",
  pasos: [
    ["Plantea","El equipo vale 100 € y las piezas importadas 80 €. El arancel al equipo es del 10 % y el de las piezas del 15 %. Calcula la protección efectiva."],
    ["Calcula","Sin gravámenes quedan 20 €. Con ellos quedan 110 − 92 = 18 €. La protección efectiva es (18 − 20)/20 = −10 %."],
    ["Busca el umbral","Para mantener los 20 € iniciales, la carga sobre piezas debe igualar los 10 € de protección al equipo. El umbral es 10/80 = 12,5 %."]
  ],
  errores: [
    ["Restar tipos nominales","Los gravámenes se aplican sobre valores diferentes."],
    ["Llamar beneficio al valor añadido","Todavía hay que remunerar trabajo y capital y atender otras partidas."]
  ],
  puente: "Las tablas de origen y destino ayudan a identificar usos intermedios importados por rama. Antes de calcular márgenes se deben conciliar precios básicos y precios de adquisición.",
  preguntas: [
    ["¿Qué ocurre con un arancel uniforme t sobre ambos bienes?","El valor añadido se multiplica por 1 + t y la protección efectiva es t."],
    ["¿Por qué puede ser extrema la tasa?","Un valor añadido inicial pequeño amplifica cualquier cambio absoluto."]
  ],
  test: [
    ["Precio 100, piezas 50, arancel final 10 % y piezas libres. ¿Cuál es la protección efectiva?",1,["10 %","Es el arancel nominal."],["20 %","La mejora de 10 se divide por 50."],["5 %","Aplica el arancel al peso de las piezas."],["50 %","Es la participación inicial de los insumos."]],
    ["Un bien de precio P usa insumos por valor I, con P > I. Sus aranceles respectivos son t y s. ¿Cuándo es negativa la protección efectiva?",2,["Si t supera a s","Con aranceles no negativos y P > I, esto protege al fabricante."],["Si ambos tipos son iguales y positivos","La tasa efectiva coincide con ellos."],["Si I × s supera a P × t","El coste extra de insumos excede la protección en euros."],["Si los insumos están exentos y t es positivo","El valor añadido aumenta."]]
  ],
  fuentes: [
    ["Banco Mundial · Development, Trade, and the WTO","https://documents1.worldbank.org/curated/en/805981468763835259/pdf/Development-trade-and-the-WTO-a-handbook.pdf#page=181","Recuadro 17.1 sobre tasas nominales y efectivas de protección."],
    ["OMC · Tariff escalation and the Effective Rate of Protection, sección 4.2", "https://www.wto.org/english/res_e/reser_e/ersd201106_e.pdf", "Compara arancel nominal y protección efectiva cuando cambia el gravamen sobre un insumo. Comprueba el denominador de valor añadido."]
  ]
},
{
  titulo: "La OMC y la medición de barreras arancelarias",
  nucleo: "Una barrera que casi elimina las compras puede pesar muy poco en el arancel medio observado.",
  requiere: "25.08 Protección efectiva y aranceles sobre insumos",
  texto: [
    "En el marco de la OMC, un arancel **consolidado** expresa un compromiso de techo para una línea sujeta a consolidación. El tipo aplicado bajo el trato de nación más favorecida (NMF) puede ser menor. Las preferencias comerciales pueden reducir el tipo para orígenes que cumplan sus requisitos.",
    "La diferencia entre consolidado y aplicado NMF mide el margen arancelario en puntos porcentuales para líneas comparables. Al agregar, declara la cobertura de consolidación y cómo tratas aranceles específicos, que exigen equivalentes ad valorem para poder compararlos.",
    "La media simple da igual importancia a cada línea. La media ponderada emplea la participación en el valor importado. Las compras ya responden a la barrera, por lo que un tipo prohibitivo puede desaparecer de la media ponderada. Una cesta de pesos previos permite estudiar ese efecto."
  ],
  caso: "Dos líneas comerciales",
  pasos: [
    ["Define","Dos productos tienen tipos consolidados del 20 % y el 40 % y tipos aplicados NMF del 5 % y el 30 %. Se importan 90 y 10 millones sin preferencias. Calcula las dos medias aplicadas."],
    ["Pondera","La media simple es (5 + 30)/2 = 17,5 %. Con los pesos de las compras resulta 0,9 × 5 + 0,1 × 30 = 7,5 %."],
    ["Compara","Los márgenes por línea son 15 y 10 puntos. Si desaparecen las compras del segundo bien, la media ponderada cae al 5 % aunque nadie haya cambiado el arancel."]
  ],
  errores: [
    ["Tratar una línea sin consolidar como exenta","La ausencia de un techo consolidado no determina el tipo aplicado."],
    ["Equiparar media NMF y recaudación efectiva","Preferencias, exenciones y composición de orígenes pueden abrir una brecha."]
  ],
  puente: "Los derechos de importación recaudados se integran entre los impuestos sobre los productos. Para conciliarlos con el comercio exterior se necesita la base gravada por origen y producto.",
  preguntas: [
    ["¿Qué media refleja mejor una línea sin importaciones?","La simple le asigna el mismo peso que a cualquier otra línea incluida."],
    ["¿Qué información exige una preferencia?","Origen acreditado, producto y reglas del acuerdo aplicable."]
  ],
  test: [
    ["Tipo consolidado del 24 % y aplicado NMF del 9 %. ¿Qué margen hay?",2,["33 puntos porcentuales","Suma techo y tipo."],["9 puntos porcentuales","Confunde tipo y margen."],["15 puntos porcentuales","24 − 9 = 15."],["24 puntos porcentuales","Es el techo."]],
    ["¿Qué puede reducir la media ponderada sin cambios normativos?",0,["Comprar más en proporción en líneas de tipo bajo","Se redistribuyen los pesos hacia tipos menores."],["Duplicar todas las importaciones en igual proporción","Los pesos relativos se conservan."],["Cambiar únicamente el nombre de cada línea","Se mantienen tipos y ponderaciones."],["Aumentar el techo manteniendo tipos y pesos","La media aplicada permanece igual."]]
  ],
  fuentes: [
    ["OMC · Indicadores arancelarios","https://data.wto.org/dataset/wto_avgtarf","Cobertura de consolidación y medias simples y ponderadas."],
    ["OMC · Listas arancelarias consolidadas","https://www.wto.org/english/tratop_e/tariffs_e/cts_e.htm","Compromisos de los miembros a nivel de producto."]
  ]
},
{
  titulo: "Geopolítica económica y seguridad de suministro",
  nucleo: "¿Qué parte de la producción queda expuesta al cierre de un corredor comercial?",
  requiere: "25.02 Gravedad comercial y resistencia multilateral",
  texto: [
    "Una concentración alta de proveedores puede amplificar el efecto de conflictos o restricciones a la exportación. Para medirla calcula HHI = Σ sᵢ² con cuotas por origen en tanto por uno. El inverso 1/HHI equivale al número de orígenes de igual tamaño que producirían esa concentración.",
    "El riesgo depende también de la exposición al comercio, del plazo de sustitución, del inventario y de los corredores compartidos. Cuatro proveedores independientes jurídicamente podrían transportar su carga por el mismo estrecho.",
    "En una **prueba de tensión**, fija la duración del corte, las entregas alternativas y las existencias utilizables. Si un insumo carece de sustitutos y se usa en proporción fija, su disponibilidad limita físicamente la producción. El escenario cuantifica consecuencias condicionales, sin asignar probabilidad al conflicto."
  ],
  caso: "Una fábrica y tres orígenes",
  pasos: [
    ["Simula","La planta importa 100 piezas mensuales de tres países en proporción 60/30/10. Necesita una pieza por equipo. Falla el mayor origen durante un mes. Hay 15 piezas en almacén y 10 entregas adicionales posibles."],
    ["Mide","HHI = 0,6² + 0,3² + 0,1² = 0,46. Equivale a unos 2,17 proveedores iguales. Quedan 40 + 15 + 10 = 65 piezas para 100 equipos."],
    ["Localiza el límite","Se pierden como mínimo 35 equipos respecto al plan si no hay más alternativas. Si el corte dura otro mes y se agota el inventario, solo habría 50 piezas con las mismas entregas."]
  ],
  errores: [
    ["Confundir concentración y probabilidad","El HHI mide reparto de cuotas, sin información sobre la frecuencia de cortes."],
    ["Reutilizar inventarios en meses sucesivos","Una reserva consumida debe reponerse antes de volver a contar con ella."]
  ],
  puente: "La reducción de existencias permite sostener el consumo intermedio aunque caigan las importaciones. Para estimar el efecto en el PIB deben contabilizarse la variación de existencias, el valor añadido y las posibles sustituciones.",
  preguntas: [
    ["¿Qué HHI tienen cuatro orígenes iguales?","4 × 0,25² = 0,25."],
    ["¿Por qué conviene estudiar cada producto crítico?","Un componente barato pero imprescindible puede quedar oculto en la cifra total de compras."]
  ],
  test: [
    ["Con cuotas del 70 % y del 30 %, ¿cuánto vale el HHI en escala 0–1?",1,["0,40","Es la diferencia de cuotas."],["0,58","0,49 + 0,09 = 0,58."],["0,21","Es el producto de cuotas."],["0,70","Es la cuota máxima."]],
    ["Se necesitan 80 piezas. Llegan 45 y quedan 20 utilizables en almacén. ¿Cuál es la brecha mínima sin más entregas?",3,["35","Olvida las reservas."],["55","Suma el inventario al déficit."],["65","Es la disponibilidad."],["15","80 − 45 − 20 = 15."]]
  ],
  fuentes: [
    ["Comisión Europea · Análisis de sistemas de materias primas","https://rmis.jrc.ec.europa.eu/uploads/Final_2015_MSA_Report.pdf#page=141","Concentración y evaluación del riesgo de suministro."]
  ]
}
];

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
});
