import seminarios from "./seminarios29.js";
const temas=[
{
  titulo: "Potencia, energía y factor de capacidad",
  nucleo: "Dos parques con los mismos megavatios instalados pueden entregar cantidades de electricidad muy distintas.",
  requiere: "1.07 Números índice, tasas de variación y deflactación",
  texto: [
    "La **potencia** mide un ritmo de producción. La energía suma ese ritmo a lo largo del tiempo. Un generador a 30 MW durante media hora entrega 15 MWh. Para intervalos de duración desigual, multiplica cada potencia media por sus horas antes de sumar.",
    "El **factor de capacidad** divide la energía efectivamente generada por la que se habría generado a potencia nominal durante todo el periodo. Para una instalación estable es E/(P × horas). Si se incorpora capacidad a mitad de año, suma la potencia disponible en el parque instalado de cada tramo multiplicada por su duración, contando también las horas de parada de esas instalaciones.",
    "La producción anual depende del recurso, de las averías, del mantenimiento y de las restricciones de red. Dos plantas que generan lo mismo pueden aportar cantidades muy diferentes durante las horas de máxima demanda. El factor anual por sí solo no mide la garantía de suministro."
  ],
  caso: "Ampliar una planta en un año bisiesto",
  pasos: [
    ["Parte el año","Un parque tiene 50 MW durante las primeras 4.392 horas y 100 MW durante las 4.392 restantes. Entrega 164.700 MWh netos. Las potencias son también netas. Calcula su utilización."],
    ["Construye el denominador","El máximo teórico es (50 + 100) × 4.392 = 658.800 MWh. El factor es 164.700/658.800 = 25 %."],
    ["Mide el sesgo","Aplicar los 100 MW finales al año completo daría un 18,75 %. Se contarían horas de funcionamiento de instalaciones que aún no existían."]
  ],
  errores: [
    ["Confundir potencia y producción","Un MW sostenido durante tres horas produce tres MWh."],
    ["Excluir horas sin viento","La falta de recurso reduce el factor observado. Suprimir esas horas cambiaría el indicador."]
  ],
  puente: "Los MWh ayudan a estimar el volumen de electricidad producido. La instalación de turbinas nuevas es inversión y se registra separadamente de la energía que producirán durante su vida útil.",
  preguntas: [
    ["¿Qué son las horas equivalentes de una planta estable?","La energía dividida por su potencia nominal. Expresan el tiempo que habría requerido esa generación a plena potencia."],
    ["¿Cómo agregas los factores de varias plantas?","Ponderando por su energía máxima teórica en el periodo, con el mismo criterio bruto o neto."]
  ],
  test: [
    ["¿Qué entrega una máquina a 12 MW durante 15 minutos?",0,["3 MWh","12 × 0,25 = 3."],["48 MWh","Has dividido por el tiempo."],["12 MWh","Corresponde a una hora completa."],["180 MWh","Debes convertir minutos a horas."]],
    ["Un parque de 20 MW produce 60 MWh en 10 horas. ¿Cuál es su factor?",2,["3 %","El cociente 60/20 son horas equivalentes."],["60 %","El denominador es 200 MWh."],["30 %","60/(20 × 10) = 0,30."],["33,3 %","La fracción relevante es 60/200."]]
  ],
  fuentes: [
    ["EIA · Capacity factor","https://www.eia.gov/tools/glossary/index.php?id=Capacity_Factor","Definición del cociente entre generación y producción máxima en el mismo periodo."],
    ["EIA · Measuring electricity", "https://www.eia.gov/energyexplained/electricity/measuring-electricity.php", "Convierte una potencia constante y un tiempo de funcionamiento en energía. Distingue una reducción de horas disponibles de una limitación de producción."]
  ]
},
{
  titulo: "Mercado eléctrico y precio marginal",
  nucleo: "¿Por qué puede cambiar el precio de toda la energía casada al aumentar el consumo en un solo MWh?",
  requiere: "2.06 Competencia perfecta y equilibrio de la industria",
  texto: [
    "En una subasta simplificada de precio uniforme se ordenan las ofertas de venta por precio creciente. Con demanda fija y ofertas divisibles, se aceptan cantidades hasta cubrir el consumo. Si la última oferta aceptada entra parcialmente, su precio fija el **precio marginal** en este modelo.",
    "Cuando la demanda pasa de un escalón de la oferta al siguiente, cambia el precio cobrado por todas las unidades aceptadas. El ingreso de una central menos su coste variable deja un margen para cubrir costes fijos. El beneficio requiere descontar también esos costes y tener en cuenta las coberturas contratadas.",
    "La casación real incorpora intercambios entre zonas, límites de interconexión y condiciones de oferta más complejas. El consumidor puede tener pactado otro precio y paga además otros componentes. Para interpretar una serie de precios hay que identificar zona, periodo y mercado."
  ],
  caso: "Un incremento pequeño de demanda",
  pasos: [
    ["Ordena las ventas","En una hora se ofrecen 40 MWh a 10 €/MWh, otros 30 a 45 y otros 40 a 90. Compara demandas de 69 y 71 MWh sin congestión."],
    ["Casa las dos horas","Con 69 MWh entran 40 y 29, a 45 €/MWh. Con 71 entran 40, 30 y 1, a 90 €/MWh. El pago pasa de 3.105 a 6.390 €."],
    ["Distingue pago y coste","Si las ofertas reflejan costes variables, los dos MWh adicionales cuestan 45 + 90 = 135 €. La diferencia de pagos de 3.285 € incluye el nuevo precio de los primeros 69 MWh."]
  ],
  errores: [
    ["Promediar las ofertas aceptadas","La media ponderada mide otro concepto. En el modelo cada unidad casada recibe el precio marginal."],
    ["Equiparar margen y beneficio","Faltan costes fijos y posibles liquidaciones de contratos financieros."]
  ],
  puente: "Con el mismo volumen de generación, una subida de precios puede elevar el valor corriente de la producción eléctrica. Para medir el VAB de la rama también se necesitan los precios y cantidades de sus consumos intermedios.",
  preguntas: [
    ["¿Qué pasa si aparece una oferta barata adicional?","Puede desplazar a la oferta marginal y bajar el precio, o dejar el mismo escalón marginal."],
    ["¿Por qué una hora de precio elevado puede aportar poco al promedio pagado?","El precio medio de compra pondera cada hora por la energía adquirida y la exposición contractual puede ser reducida."]
  ],
  test: [
    ["Hay 50 MWh a 20 €/MWh y 30 a 60. ¿Qué precio uniforme cubre 65 MWh?",1,["20 €/MWh","Faltan 15 MWh a ese precio."],["60 €/MWh","La segunda oferta entra parcialmente."],["40 €/MWh","Es la media simple de ofertas."],["80 €/MWh","Los precios ofertados no se suman."]],
    ["Una unidad vende 10 MWh a 70 €/MWh y su coste variable es 45 €/MWh. ¿Qué margen obtiene?",3,["700 €","Es el ingreso bruto."],["450 €","Es el coste variable."],["25 €","Es el margen por MWh."],["250 €","10 × (70 − 45) = 250."]]
  ],
  fuentes: [
    ["OMIE · Curvas agregadas de oferta y demanda","https://www.omie.es/es/market-results/daily/daily-market/aggragate-suply-curves","Contrasta las curvas de oferta y demanda del mercado diario con el modelo escalonado."],
    ["ACER · Cross-zonal electricity trade capacities and congestion management, 2024", "https://www.acer.europa.eu/sites/default/files/documents/Publications/ACER_2024_MMR_Crosszonal_electricity_trade_capacities.pdf", "Compara los precios a ambos lados de una interconexión. Calcula en qué punto la capacidad disponible deja de permitir intercambios adicionales."]
  ]
},
{
  titulo: "Coste nivelado de la electricidad y valor de la producción",
  nucleo: "Una planta barata por MWh puede generar justo cuando el precio es más bajo.",
  requiere: "7.03 Criterios de inversión: VAN, TIR y sus trampas",
  texto: [
    "El **coste nivelado de la electricidad** (LCOE) es el precio constante por MWh que igualaría el valor presente de ingresos y costes para la producción prevista. Resuelve la ecuación sumando los costes descontados y dividiendo por la suma de los MWh descontados con la misma tasa.",
    "El descuento de los MWh aparece al sacar el precio constante de la expresión de los ingresos actualizados. La magnitud física producida permanece intacta. Incluye inversión, operación, combustible si procede y desmantelamiento neto del valor residual. Combina precios constantes con tasa real o precios corrientes con tasa nominal.",
    "Para valorar el proyecto calcula también el precio capturado, ponderando cada precio por la energía vendida en ese intervalo. Si producción y precios tienden a moverse en sentido opuesto, la media temporal puede sobrevalorar los ingresos. El coste de integrar la planta en la red puede recaer en terceros."
  ],
  caso: "Un proyecto de dos años",
  pasos: [
    ["Fija la convención","La inversión inicial es 21.000 €. Al cierre de cada uno de los dos años se entregan 200 MWh y se pagan 1.000 € de operación. La tasa real es del 5 % y el valor residual es cero."],
    ["Iguala valores presentes","El factor de renta es 1/1,05 + 1/1,05² ≈ 1,85941. El LCOE es (21.000 + 1.000 × 1,85941)/(200 × 1,85941) ≈ 61,47 €/MWh."],
    ["Prueba un precio","A 60 €/MWh el flujo neto anual es 11.000 €. El VAN vale 11.000 × 1,85941 − 21.000 ≈ −546,49 €. El precio no cubre el coste de capital supuesto."]
  ],
  errores: [
    ["Dividir por la energía sin actualizar","Con descuento positivo y producción futura se subestimaría el precio de equilibrio."],
    ["Usar el LCOE como oferta horaria","El coste medio de vida útil incluye inversión ya comprometida. La decisión de producir una hora adicional tiene otros costes relevantes."]
  ],
  puente: "El desembolso inicial puede formar parte de la formación bruta de capital fijo. En la producción posterior, la operación corriente y el consumo de capital fijo se distinguen, aunque ambos influyan en la evaluación del proyecto.",
  preguntas: [
    ["¿Cómo afecta una reducción de vertidos a costes constantes?","Aumenta la energía vendible y baja el coste por MWh entregado si las ventas adicionales no requieren otros desembolsos."],
    ["¿Cómo compararías dos plantas con distinta hora de producción?","Con precios y generación simultáneos para calcular los ingresos de cada perfil y con costes de conexión comparables."]
  ],
  test: [
    ["Costes actualizados de 90.000 € y energía actualizada de 1.500 MWh. ¿Qué LCOE resulta?",3,["16,67 €/MWh","Has invertido la razón y cambiado de escala."],["90 €/MWh","Esto exigiría 1.000 MWh."],["135 €/MWh","Hay que dividir costes entre energía."],["60 €/MWh","90.000/1.500 = 60."]],
    ["Se vende 1 MWh a 100 € y 3 MWh a 20 € cada uno. ¿Cuál es el precio capturado?",0,["40 €/MWh","160 € entre 4 MWh."],["60 €/MWh","Promedias horas sin ponderarlas."],["80 €/MWh","Es la diferencia entre precios."],["160 €/MWh","Es el ingreso total en euros."]]
  ],
  fuentes: [
    ["Departamento de Energía de EE. UU. · Levelized Cost of Energy","https://www.energy.gov/sites/prod/files/2017/12/f46/levelized-cost.pdf","Coste de generación a lo largo de la vida de un proyecto."],
    ["EIA · Levelized cost and avoided cost of electricity", "https://www.eia.gov/TODAYinenergy/detail.php?id=35552", "Compara el coste unitario con el valor de la electricidad en las horas en que se genera. Explica por qué el precio medio anual puede inducir a error."]
  ]
},
{
  titulo: "Almacenamiento, arbitraje y flexibilidad",
  nucleo: "Una batería que compra barato y vende caro puede perder dinero incluso antes de recuperar la inversión.",
  requiere: "29.02 Mercado eléctrico y precio marginal",
  texto: [
    "La potencia de descarga limita los MW que puede entregar una batería en un instante. La capacidad energética utilizable limita los MWh por ciclo. Con ambas medidas en el punto de entrega, la duración a plena potencia es el cociente entre energía y potencia.",
    "El **rendimiento de ciclo completo** η divide la energía que sale entre la que entra, comparando estados de carga iguales al principio y al final. Para entregar una unidad hay que comprar 1/η unidades. Si el coste por MWh entregado por desgaste es c, el umbral de venta es precio de compra/η + c.",
    "El arbitraje compite con otros usos. Reservar potencia para responder a un desvío de la red puede impedir vender toda la energía en la hora más cara. Un modelo de varias horas debe respetar el estado de carga y valorar la energía restante al cierre."
  ],
  caso: "El valor de desplazar una compra",
  pasos: [
    ["Cierra un ciclo","Se compran 100 MWh a 40 €/MWh, con rendimiento de ciclo del 80 %. El desgaste cuesta 5 €/MWh entregado. Se vende a 65 €/MWh y hay capacidad suficiente."],
    ["Calcula el margen","Se entregan 80 MWh. El margen es 80 × 65 − 100 × 40 − 80 × 5 = 800 €. El umbral es 40/0,8 + 5 = 55 €/MWh."],
    ["Comprueba la duración","Con potencia de descarga de 20 MW hacen falta al menos cuatro horas para colocar los 80 MWh. Si el precio alto dura una hora, el cálculo de ingresos exige revisar el resto de precios."]
  ],
  errores: [
    ["Aplicar dos veces el rendimiento","Si ya expresa el ciclo completo, basta aplicarlo una vez a la energía comprada."],
    ["Valorar toda la capacidad cada hora","Después de descargar queda menos energía disponible para la hora siguiente."]
  ],
  puente: "El margen de arbitraje aproxima una parte del resultado económico. Para estimar el VAB hacen falta las operaciones efectivas de la unidad y distinguir los servicios comprados del desgaste del activo.",
  preguntas: [
    ["¿Cuándo bastaría una pequeña diferencia de precios?","Con rendimiento cercano al 100 %, escaso desgaste y suficiente duración de la oportunidad."],
    ["¿Por qué exigir igual carga inicial y final?","Una descarga de energía acumulada antes del periodo inflaría la eficiencia estimada."]
  ],
  test: [
    ["¿Qué debe comprarse para entregar 90 MWh con rendimiento del 75 %?",2,["67,5 MWh","Has aplicado el rendimiento a la salida."],["90 MWh","Omites las pérdidas."],["120 MWh","90/0,75 = 120."],["112,5 MWh","El 25 % se pierde sobre la entrada."]],
    ["¿Cuánto dura una batería de 24 MWh entregables a 8 MW constantes?",1,["192 horas","Debes dividir, no multiplicar."],["3 horas","24/8 = 3."],["8 horas","Es la cifra de potencia."],["0,33 horas","Has invertido el cociente."]]
  ],
  fuentes: [
    ["EIA · Utility-scale batteries and pumped storage","https://www.eia.gov/todayinenergy/detail.php?id=46756","Medición del rendimiento de ciclo de distintas tecnologías de almacenamiento."],
    ["EIA · Energy storage for electricity generation", "https://www.eia.gov/energyexplained/electricity/energy-storage-for-electricity-generation.php", "Reconstruye el balance entre energía comprada y vendida. Calcula el diferencial necesario para cubrir las pérdidas de un ciclo."]
  ]
},
{
  titulo: "Intensidad energética y descomposición de Kaya",
  nucleo: "¿Puede crecer la producción y caer la intensidad energética mientras las emisiones siguen aumentando?",
  requiere: "3.09 Crecimiento económico: Solow, capital humano y productividad",
  texto: [
    "La identidad de **Kaya** expresa el CO₂ energético como población × PIB real por habitante × energía por unidad de PIB real × CO₂ por unidad de energía. Al cancelar los factores se recuperan las emisiones. Elige un perímetro común y documenta si la energía es primaria o final.",
    "Para comparar años, multiplica los factores de crecimiento. En logaritmos, si todos los niveles son positivos, las diferencias se suman exactamente. Una reducción de la intensidad energética puede reflejar mayor eficiencia dentro de las ramas o un desplazamiento hacia ramas menos intensivas.",
    "Hay desacoplamiento relativo si las emisiones crecen más despacio que un PIB creciente. Si las emisiones caen mientras el PIB crece, el desacoplamiento es absoluto. La identidad permite localizar el cambio, pero identificar el efecto de una política requiere un contrafactual."
  ],
  caso: "Cuando la escala domina al ahorro",
  pasos: [
    ["Fija la base","Las emisiones energéticas son 100 Mt de CO₂. Al año siguiente la población crece un 1 %, el PIB real por habitante un 4 %, la intensidad energética cae un 3 % y el CO₂ por unidad de energía un 1 %."],
    ["Compón los cambios","El PIB aumenta un 5,04 %. Las emisiones son 100 × 1,01 × 1,04 × 0,97 × 0,99 ≈ 100,87 Mt."],
    ["Busca el umbral","Para mantener las emisiones, el factor de carbono debería ser 1/(1,01 × 1,04 × 0,97) ≈ 0,9815. Haría falta una caída de aproximadamente el 1,85 %."]
  ],
  errores: [
    ["Medir la intensidad con PIB nominal","La inflación podría aparentar un aumento de eficiencia aunque la producción física no cambie."],
    ["Sumar tasas ordinarias","Los términos cruzados se pierden y pueden alterar incluso el signo cerca del umbral."]
  ],
  puente: "Una serie de volumen del PIB permite separar el crecimiento económico de la variación de precios. Al desagregar por ramas, comprueba los efectos de la composición y la falta de aditividad de los volúmenes encadenados.",
  preguntas: [
    ["¿Qué ocurre si se duplica el PIB y se reduce a la mitad la intensidad energética?","El consumo energético permanece constante."],
    ["¿Puede bajar la intensidad al externalizar una industria pesada?","Sí. Las importaciones pueden sustituir producción local y desplazar las emisiones al exterior."]
  ],
  test: [
    ["El PIB real crece un 10 % y la energía cae un 1 %. ¿Qué ocurre con la energía por unidad de PIB?",1,["Cae un 11 %","La resta de tasas es aproximada."],["Cae un 10 %","0,99/1,10 = 0,90."],["Cae un 1 %","Omites el crecimiento del PIB."],["Sube un 9 %","Has multiplicado en lugar de dividir."]],
    ["Si el PIB sube un 4 % y las emisiones suben un 2 %, ¿qué se observa?",3,["Desacoplamiento absoluto","Las emisiones aumentan."],["Intensidad constante","Los factores de crecimiento difieren."],["Menor consumo energético","Se desconoce el contenido de carbono."],["Desacoplamiento relativo","Las emisiones crecen menos que el PIB."]]
  ],
  fuentes: [
    ["IPCC · AR5, grupo III, capítulo 5","https://www.ipcc.ch/site/assets/uploads/2018/02/ipcc_wg3_ar5_chapter5.pdf","Factores de cambio de las emisiones y descomposición de Kaya."],
    ["Our World in Data · Kaya identity, drivers of CO₂ emissions", "https://ourworldindata.org/grapher/kaya-identity-co2?country=~OWID_WRL&time=1960..latest", "Contrasta los factores de actividad e intensidad en el gráfico. Comprueba si el producto de los cambios relativos reproduce el cambio total."]
  ]
},
{
  titulo: "Precio del carbono y derechos de emisión",
  nucleo: "Un derecho recibido gratis puede influir en el coste de producir un MWh adicional.",
  requiere: "2.10 Fallos de mercado: externalidades, bienes públicos, información",
  texto: [
    "Una emisión impone costes a terceros. Un impuesto por tonelada fija un precio explícito y la cantidad emitida depende de la respuesta de los agentes. Un mercado de derechos con un tope fijo limita la cantidad en el modelo básico y deja que el intercambio determine el precio.",
    "Un derecho negociable utilizado para producir deja de poder venderse. Si la asignación gratuita es fija e independiente de la producción actual, ese **coste de oportunidad** existe aunque la empresa no pagara por el derecho al recibirlo. Si la asignación varía con la actividad, el incentivo puede cambiar.",
    "Para comparar tecnologías añade al coste variable sin carbono el precio del derecho multiplicado por las toneladas emitidas por MWh. El precio que iguala ambos costes depende del ahorro de emisiones y de la diferencia de costes inicial. Esta comparación mantiene constantes combustible y rendimiento."
  ],
  caso: "Dos centrales ante un mismo precio",
  pasos: [
    ["Compara tecnologías","La central A cuesta 35 €/MWh y emite 0,8 t de CO₂/MWh. B cuesta 55 €/MWh y emite 0,3. Ambas afrontan el mismo precio p por tonelada."],
    ["Halla el cruce","35 + 0,8p = 55 + 0,3p implica p = 20/0,5 = 40 €/t. En ese punto las dos cuestan 67 €/MWh."],
    ["Cambia el orden","Con 60 €/t, A cuesta 83 €/MWh y B cuesta 73. Con capacidad libre y sin otras restricciones, B resulta más barata en el margen."]
  ],
  errores: [
    ["Confundir euros por tonelada con euros por MWh","Se necesita la intensidad de emisiones de cada planta."],
    ["Identificar el precio del permiso con el daño climático","El precio depende del tope y de los costes de cumplimiento, que pueden diferir del daño marginal."]
  ],
  puente: "El coste de oportunidad es útil para modelizar decisiones. Su cálculo no basta para imputar un pago en las cuentas nacionales. Deben distinguirse la adquisición de derechos, su entrega y las operaciones efectivamente registradas.",
  preguntas: [
    ["¿Importa una asignación gratuita fija para el patrimonio de la empresa?","Sí. Recibe un activo con valor, aunque utilizarlo implique renunciar a venderlo."],
    ["¿Cuándo no cambia el orden de dos centrales por el carbono?","Si emiten lo mismo por MWh y afrontan el mismo precio, sus costes aumentan igual."]
  ],
  test: [
    ["Una planta emite 0,4 t/MWh y el permiso vale 75 €/t. ¿Qué coste añade?",0,["30 €/MWh","0,4 × 75 = 30."],["75 €/MWh","Presupones una tonelada por MWh."],["187,50 €/MWh","Has dividido por la intensidad."],["3 €/MWh","Has desplazado un decimal."]],
    ["En un sistema básico de derechos negociables con tope fijo, ¿qué determina el mercado?",2,["El volumen de derechos emitidos","El regulador establece la oferta total."],["El daño futuro exacto","La negociación no estima ese daño."],["El precio de los derechos","Se ajusta según oferta y demanda."],["El impuesto legal por tonelada","Ese es otro instrumento."]]
  ],
  fuentes: [
    ["Comisión Europea · About the EU ETS","https://climate.ec.europa.eu/areas-action/carbon-markets/about-eu-ets_en","Funcionamiento del límite de emisiones y del intercambio de derechos."],
    ["ICAP · Flexibility Provisions", "https://icapcarbonaction.com/en/flexibility-provisions", "Compara la posibilidad de guardar derechos y la de usarlos anticipadamente. Señala qué restricción cambia el coste de emitir hoy."]
  ]
},
{
  titulo: "Coste marginal de reducción y diseño de políticas",
  nucleo: "¿Cuánto se ahorra al repartir un objetivo ambiental según los costes de cada instalación?",
  requiere: "29.06 Precio del carbono y derechos de emisión",
  texto: [
    "El **coste marginal de reducción** mide cuánto cuesta evitar una unidad adicional de contaminación. Para un objetivo conjunto y un contaminante de efecto independiente del lugar, desplazar parte del esfuerzo desde la fuente cara a la barata reduce el coste total mientras sus costes marginales difieran.",
    "Si los costes son convexos y diferenciables y ninguna fuente alcanza su límite, el óptimo iguala costes marginales. La suma de reducciones debe cumplir el objetivo. Si una planta agota su capacidad de reducción antes de igualarlos, se fija su límite y se reasigna el resto.",
    "Un precio común por emitir puede descentralizar ese reparto si las plantas responden al coste marginal. El ejercicio determina cómo alcanzar una meta al menor coste. Para juzgar la ambición de la meta habría que comparar costes y daños evitados, atendiendo también a su distribución."
  ],
  caso: "Reducir treinta toneladas entre dos fábricas",
  pasos: [
    ["Plantea el problema","Las fábricas reducen a y b toneladas con costes totales de a² y 2b² euros. Ambas pueden reducir hasta 30 toneladas. Minimiza la suma sujeta a a + b = 30."],
    ["Iguala costes marginales","2a = 4b implica a = 2b. Por tanto, a = 20 y b = 10. Cada tonelada adicional costaría 40 € en el margen en cualquiera de las dos."],
    ["Compara con el reparto igual","El coste mínimo es 20² + 2 × 10² = 600 €. A partes iguales costaría 15² + 2 × 15² = 675 €. Se ahorran 75 € para el mismo objetivo."]
  ],
  errores: [
    ["Multiplicar el último coste marginal por todas las toneladas","Cuando es creciente, las primeras unidades cuestan menos que la última."],
    ["Permitir intercambios sin considerar el lugar","Para un contaminante local, la exposición y el daño por tonelada pueden diferir entre emplazamientos."]
  ],
  puente: "Los recursos empleados en reducir emisiones pueden ser consumos intermedios o inversión. Al estimar su coste social, evita sumar los pagos por derechos y los ingresos correspondientes como si ambos consumieran recursos reales.",
  preguntas: [
    ["¿Qué ocurre en el ejemplo si A solo puede evitar 12 toneladas?","A reduce 12 y B las 18 restantes. El coste marginal de A queda por debajo del de B porque el límite impide trasladarle más esfuerzo."],
    ["¿Qué mide el multiplicador de la restricción de reducción?","El incremento marginal del coste mínimo al endurecer en una unidad la meta, con el signo según la convención adoptada."]
  ],
  test: [
    ["Reducir una tonelada adicional cuesta 20 € en A y 50 € en B. Con costes localmente constantes, ¿qué ahorra trasladar una tonelada de B a A?",3,["70 €","Has sumado ambos costes."],["20 €","Es el coste añadido en A."],["50 €","Es el coste evitado en B."],["30 €","El ahorro neto es 50 − 20."]],
    ["Si reducir q toneladas cuesta 3q² euros, ¿cuál es el coste marginal en q = 4?",1,["48 €/t","48 € es el coste total."],["24 €/t","La derivada es 6q."],["12 €/t","Es el coste medio."],["27 €/t","Es el incremento discreto de cuatro a cinco toneladas."]]
  ],
  fuentes: [
    ["US EPA · Tools of the Trade","https://www.epa.gov/sites/default/files/2016-03/documents/tools.pdf","Comercio de emisiones, costes de control y diseño de programas."],
    ["Banco Mundial e ICAP · Emissions Trading in Practice", "https://documents.worldbank.org/curated/en/230501617685724056/pdf/Emissions-Trading-in-Practice-A-Handbook-on-Design-and-Implementation.pdf", "Compara una reducción uniforme con otra que iguala costes marginales. Mantén fijo el objetivo agregado para medir el ahorro."]
  ]
},
{
  titulo: "Cuentas ambientales y huella de las importaciones",
  nucleo: "El lugar donde se emite, la residencia de quien emite y el destino del producto responden a tres preguntas distintas.",
  requiere: "12.01 Unidades institucionales, residencia y sectorización",
  texto: [
    "Un inventario territorial registra emisiones conforme a su cobertura geográfica y a sus reglas específicas. Las **cuentas de emisiones a la atmósfera** siguen a las unidades residentes de la economía, incluso cuando operan fuera. Para pasar de un marco al otro se necesitan partidas de enlace, especialmente en el transporte internacional.",
    "En una conciliación simplificada suma las emisiones de residentes en el exterior y resta las de no residentes dentro. Los inventarios reales pueden requerir otros ajustes de cobertura. Atribuir las emisiones por rama permite relacionarlas con la actividad productiva de las cuentas nacionales.",
    "La **huella de la demanda final** reasigna emisiones a los usos que las originan a lo largo de las cadenas de producción. Bajo perímetros coherentes se añaden emisiones incorporadas en importaciones y se restan las asociadas a exportaciones. Se requieren datos o hipótesis sobre tecnologías extranjeras y un tratamiento consistente de las emisiones directas de hogares."
  ],
  caso: "Tres cifras para una misma economía",
  pasos: [
    ["Acota el perímetro","Un registro territorial simplificado suma 90 kt de CO₂. Incluye 7 kt de no residentes y deja fuera 12 kt emitidas por residentes en el exterior. Se supone que no hay otros ajustes."],
    ["Pasa a residencia","Las cuentas de residentes recogen 90 − 7 + 12 = 95 kt. La diferencia de 5 kt nace de la cobertura de las unidades."],
    ["Atribuye a demanda","Con 30 kt incorporadas en importaciones y 18 en exportaciones, medidas de forma compatible, la huella interior es 95 + 30 − 18 = 107 kt. Esos flujos incorporados ya incluyen efectos indirectos."]
  ],
  errores: [
    ["Tratar toda emisión en el extranjero como importada","Un transportista residente puede emitir fuera al prestar sus propios servicios."],
    ["Sumar importaciones y omitir exportaciones","La huella interior excluiría mal las emisiones destinadas al consumo de otras economías."]
  ],
  puente: "La clasificación por ramas facilita enlazar emisiones físicas y tablas de origen y destino. Para estimar una huella con la inversa de Leontief, distingue los coeficientes de producción interior de los importados y añade, cuando corresponda, las emisiones directas de los hogares.",
  preguntas: [
    ["¿A qué economía se asignan las emisiones de una aerolínea residente cuando opera fuera en las cuentas por residencia?","A la economía donde reside la unidad que opera el vuelo."],
    ["¿Cómo podría bajar la emisión residente con una huella constante?","Si se sustituye producción local por importaciones con igual contenido de emisiones para la misma demanda."]
  ],
  test: [
    ["Se observan 80 kt interiores, 6 de ellas de no residentes, y 10 de residentes fuera. Sin otros ajustes, ¿cuántas corresponden a residentes?",2,["76 kt","Se han invertido los signos."],["96 kt","Las 6 kt ya están en el total interior."],["84 kt","80 − 6 + 10 = 84."],["74 kt","Faltan las de residentes fuera."]],
    ["¿Qué información permite diferenciar las emisiones incorporadas de dos proveedores internacionales que venden el mismo importe?",0,["Sus intensidades y cadenas de suministro","El mismo valor puede proceder de tecnologías distintas."],["El importe total facturado","La facturación ya es idéntica."],["La moneda de facturación","La moneda no identifica la tecnología."],["El saldo comercial agregado","No permite separar sectores y orígenes."]]
  ],
  fuentes: [["Eurostat · Air pollution statistics, air emissions accounts","https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Air_pollution_statistics_-_air_emissions_accounts","Cuentas de emisiones y conexión con los inventarios."],["Eurostat · Residence principle","https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3AResidence_principle","Delimitación de las unidades económicas residentes."]]
}
];

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
});
