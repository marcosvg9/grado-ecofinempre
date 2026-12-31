import {huella,suministro} from "./temasCadenas.js";
import seminarios from "./seminarios24.js";
const temas=[
  {
    titulo: "Tablas de origen y destino",
    nucleo: "El pan sale de la fábrica a un precio y llega al hogar a otro. Para cuadrar la fila hay que explicar la diferencia.",
    requiere: "10.07 Producción, VAB y PIB",
    texto: [
      "La **tabla de origen** cruza productos en filas con ramas productoras en columnas y añade las importaciones. Una rama puede fabricar varios productos y un mismo producto puede proceder de varias ramas.",
      "La **tabla de destino** sigue cada producto hasta sus usos intermedios y finales. Estos últimos incluyen consumo final, formación bruta de capital y exportaciones. Al pie de cada rama, el valor añadido bruto completa la diferencia entre producción y consumos intermedios.",
      "Para comparar la oferta a precios básicos con los usos a precios de adquisición se incorporan márgenes comerciales y de transporte e impuestos netos sobre los productos. Los márgenes se reasignan desde los servicios correspondientes para evitar contarlos dos veces."
    ],
    caso: "La fila del pan",
    pasos: [
      ["Reconstruye la oferta", "En millones, la producción básica vale 80, las importaciones 5, los márgenes 12 y los impuestos netos 3. Si los restaurantes compran 20 y los hogares 75, ¿cuánto queda para exportar sin otros usos?"],
      ["Cierra la fila", "La oferta comparable suma 80 + 5 + 12 + 3 = 100. Las exportaciones implícitas valen 100 − 20 − 75 = 5."],
      ["Contrasta el saldo", "Si las aduanas registran 4, revisa existencias, valoración y cobertura. El residuo depende de que todos los demás datos sean correctos."]
    ],
    errores: [["Sumar las importaciones al PIB", "Aumentan la oferta disponible, pero se deducen al calcular el PIB por el gasto."], ["Restar salarios como insumos", "La remuneración de asalariados forma parte del VAB."]],
    puente: "En la CNTR, contrasta una aceleración del consumo de bienes con la producción, las importaciones y la posible salida de existencias.",
    preguntas: [["¿Por qué aparece pan en dos destinos?", "Un restaurante lo transforma o sirve como insumo y un hogar lo consume como bien final."], ["¿Qué mide el saldo de una columna productiva?", "La producción menos los consumos intermedios mide el VAB de esa rama."]],
    test: [
      ["Un fabricante almacena mercancía recién producida. ¿Dónde aparece ese uso?", 0, ["En existencias", "La variación integra la formación de capital."], ["En consumo final", "Aún no la consume un hogar."], ["En exportaciones", "No consta venta a no residentes."], ["En consumo intermedio", "Todavía no se ha utilizado."]],
      ["¿Qué transforma un precio básico en uno de adquisición si no hay márgenes?", 2, ["Los salarios pagados", "Ya intervienen en el coste."], ["La depreciación del equipo", "Corresponde al capital fijo."], ["Impuestos netos sobre el producto", "Se añaden impuestos y se restan subvenciones al producto."], ["Los dividendos distribuidos entre socios", "Distribuyen rentas de la propiedad."]]
    ],
    fuentes: [
      ["Naciones Unidas · Handbook on Supply and Use Tables and Input-Output Tables with Extensions and Applications", "https://digitallibrary.un.org/record/3899713?ln=en", "Equilibrios por producto y matrices de valoración."],
      ["Eurostat · Manual of Supply, Use and Input-Output Tables", "https://ec.europa.eu/eurostat/web/products-manuals-and-guidelines/-/KS-RA-07-013", "Sigue un producto desde precios básicos hasta precios de adquisición. Comprueba por separado márgenes e impuestos netos."]
    ]
  },
  {
    titulo: "Construcción de tablas simétricas",
    nucleo: "Si una fábrica también repara maquinaria, ¿qué parte de su electricidad corresponde a las reparaciones?",
    requiere: "24.01 Tablas de origen y destino",
    texto: [
      "Una tabla **simétrica** usa la misma clasificación en los dos ejes del bloque intermedio. Puede ser producto por producto o rama por rama. La compra de acero por la automoción puede superar ampliamente el flujo inverso.",
      "Para obtener columnas por producto hay que asignar los insumos de las ramas a sus producciones principales y secundarias. La hipótesis de tecnología de rama aplica una receta común a toda la producción de cada rama. La de tecnología de producto mantiene la receta de cada producto con independencia de quién lo fabrique.",
      "La segunda hipótesis puede producir consumos negativos al descontar insumos atribuidos a producciones secundarias. Conviene revisar las fuentes, consultar estructuras de costes específicas y documentar las soluciones híbridas."
    ],
    caso: "El taller de la fábrica",
    pasos: [
      ["Reparte el consumo", "Una rama fabrica equipos por 90 y presta reparaciones por 30. Consume electricidad por 12. ¿Cómo se reparte bajo tecnología de rama?"],
      ["Aplica las cuotas", "Los equipos representan 90/120 = 0,75. Se les imputan 12 × 0,75 = 9 de electricidad. Las reparaciones absorben los 3 restantes."],
      ["Prueba otra fuente", "Si el consumo medido por separado en el taller costara 1, se reasignarían 2 a los equipos. El total seguiría en 12."]
    ],
    errores: [["Exigir flujos recíprocos iguales", "La simetría se refiere a las clasificaciones."], ["Truncar negativos sin compensación", "Cambiar una celda altera los balances marginales."]],
    puente: "Para relacionar la producción por ramas de la CNTR con una tabla por productos, identifica antes qué producción secundaria se ha reasignado.",
    preguntas: [["¿Qué informa un contador separado?", "Permite sustituir una imputación proporcional por evidencia directa para ese insumo."], ["¿Qué tecnología usaría una receta única para todas las reparaciones?", "La tecnología de producto, incluso si las realizan ramas distintas."]],
    test: [
      ["¿Qué bloque es simétrico por construcción?", 1, ["Productos por ramas", "Cruza dos clasificaciones."], ["Ramas por ramas", "Ambos ejes clasifican ramas."], ["Productos por hogares", "Los hogares son usuarios finales."], ["Ramas por ocupaciones", "El segundo eje describe puestos."]],
      ["Bajo tecnología de rama, un producto representa el 20 % del valor producido. ¿Qué cuota de energía recibe?", 3, ["El 80 % restante", "Corresponde a los demás productos."], ["Toda la energía", "Ignora el resto de la producción."], ["La mitad del gasto", "Presupone cuotas iguales entre dos productos."], ["El 20 %", "Se aplica su cuota de producción."]]
    ],
    fuentes: [
      ["Eurostat · Manual of Supply, Use and Input-Output Tables", "https://ec.europa.eu/eurostat/cache/metadata/Annexes/naio_10_n_esms_an_3.pdf", "Transformaciones A y B para tablas producto por producto."],
      ["Naciones Unidas · Handbook on Supply and Use Tables and Input-Output Tables", "https://unstats.un.org/unsd/nationalaccount/capdev/resources/details?resourceid=36&resourcetype=handbook", "Compara las hipótesis de tecnología de producto y de rama. Localiza la producción secundaria que obliga a elegir entre ambas."]
    ]
  },
  {
    titulo: "Matrices de coeficientes técnicos",
    nucleo: "Para conocer la receta de una rama, divide cada compra por la producción de quien compra.",
    requiere: "24.02 Construcción de tablas simétricas",
    texto: [
      "En la matriz de consumos intermedios Z, la celda zᵢⱼ recoge las ventas del proveedor i a la rama usuaria j. El **coeficiente técnico** aᵢⱼ = zᵢⱼ / xⱼ expresa el insumo directo requerido por unidad de producción de j.",
      "Si Z contiene solo flujos interiores, A describe los requerimientos nacionales. Separa los insumos importados para estudiar cuánto de un pedido se transmite dentro del país. La columna interior deja fuera también el VAB y los ajustes de valoración pertinentes.",
      "Un coeficiente monetario recoge cantidades y precios relativos. Si el mismo combustible cuesta el doble y el precio del producto permanece fijo, el coeficiente aumenta aunque se mantenga el consumo físico por unidad."
    ],
    caso: "Combustible para el transporte",
    pasos: [
      ["Elige el denominador", "El transporte produce por 200 y compra combustible nacional por 30 e importado por 10. Las refinerías locales producen por 150. Calcula ambos coeficientes de combustible."],
      ["Separa orígenes", "El coeficiente nacional es 30/200 = 0,15 y el importado 10/200 = 0,05. Para un pedido de 40 se requieren directamente 6 nacionales y 2 importados."],
      ["Delimita el supuesto", "La extrapolación mantiene constantes precios relativos y cuotas de aprovisionamiento. Una sustitución de proveedores alteraría el reparto."]
    ],
    errores: [["Dividir por 150", "Mide el peso de la venta en la producción del proveedor."], ["Tratar un cociente 0/0 como cero", "Sin producción positiva falta base para estimar la receta."]],
    puente: "Si la CNTR muestra una subida del deflactor energético, comprueba los precios relativos antes de atribuir un aumento de aᵢⱼ a menor eficiencia.",
    preguntas: [["¿Cómo se reconstruye Z a partir de A y x?", "Multiplica cada columna j por su producción xⱼ."], ["¿Por qué separar el origen?", "Aplicar a compras importadas la tecnología interior atribuiría actividad al país equivocado."]],
    test: [
      ["Una rama compra 12 y produce 300. ¿Cuál es el coeficiente?", 2, ["0,40", "Equivale a comprar 120."], ["25,00", "Invierte el cociente."], ["0,04", "12 dividido entre 300."], ["0,12", "Usa una base de 100."]],
      ["¿Qué representa Ax con A interior y x de producción efectiva?", 0, ["Usos intermedios interiores", "Suma por producto las necesidades de las ramas."], ["Ventas totales al exterior", "Las exportaciones son demanda final."], ["Consumo final de hogares", "Es un destino final."], ["Remuneración de asalariados", "Requiere coeficientes de renta."]]
    ],
    fuentes: [
      ["Eurostat · Manual of Supply, Use and Input-Output Tables", "https://ec.europa.eu/eurostat/cache/metadata/Annexes/naio_10_n_esms_an_3.pdf", "Matriz de insumos y separación de importaciones."],
      ["Naciones Unidas · Handbook on Supply and Use Tables and Input-Output Tables", "https://unstats.un.org/unsd/nationalaccount/capdev/resources/details?resourceid=36&resourcetype=handbook", "Construye una columna de coeficientes con insumos nacionales e importados separados. Verifica qué magnitud debe figurar en el denominador."]
    ]
  },
  {
    titulo: "La inversa de Leontief",
    nucleo: "Un pedido de transporte requiere energía. Producir esa energía también consume energía.",
    requiere: "24.03 Matrices de coeficientes técnicos",
    texto: [
      "La producción interior x cubre los consumos intermedios Ax y la demanda final de productos interiores y. Al reunir términos, (I − A)x = y. La **inversa de Leontief** L = (I − A)⁻¹ traduce la demanda final en producción bruta.",
      "Con A no negativa y radio espectral inferior a uno, L = I + A + A² + … La identidad recoge la entrega final, A los insumos inmediatos y A² los insumos que necesitan sus proveedores. Las rondas representan dependencias productivas sin fijar un calendario.",
      "Para un cambio de demanda basta resolver el sistema (I − A)Δx = Δy. Verifica después que Δx − AΔx reproduce el pedido. La comprobación algebraica deja abierta la cuestión de si existe capacidad disponible."
    ],
    caso: "Un pedido de transporte de 40 millones",
    pasos: [
      ["Plantea el sistema", "Producir una unidad de energía exige 0,2 de la propia energía. El transporte usa 0,2 de energía y 0,5 de transporte. Sin otros insumos interiores, calcula el aumento de producción E y T para entregar 40 de transporte."],
      ["Resuelve por sustitución", "T = 0,5T + 40 da T = 80. Después E = 0,2E + 0,2 × 80 da E = 20. La columna de L para transporte es (0,5, 2)."],
      ["Comprueba la entrega", "De 20 de energía se usan 4 + 16 y de 80 de transporte se usan 40 como insumo. Quedan los 40 pedidos, siempre que la oferta pueda ampliarse."]
    ],
    errores: [["Invertir cada celda", "La inversa matricial debe satisfacer (I − A)L = I."], ["Sumar el pedido a LΔy", "La identidad ya incluye la entrega final."]],
    puente: "Para simular exportaciones adicionales en la CNTR, usa su componente interior y explicita cómo distribuyes el pedido entre ramas y trimestres.",
    preguntas: [["¿Qué pierde la aproximación I + A?", "Omite los requisitos de segundo orden y siguientes."], ["¿Qué ocurre si A es nula?", "L coincide con I. Toda la producción se entrega a demanda final."]],
    test: [
      ["Con una rama que consume 0,25 de sí misma, ¿qué producción entrega 60 finales?", 3, ["45 unidades", "Descuenta el insumo del pedido."], ["60 unidades", "Omite el autoconsumo."], ["75 unidades", "Añade solo la primera ronda."], ["80 unidades", "80 − 0,25 × 80 = 60."]],
      ["¿Qué término recoge los insumos de los proveedores directos?", 1, ["La identidad I", "Recoge la entrega inicial."], ["La matriz A²", "Encadena dos compras."], ["La matriz A", "Recoge solo una compra."], ["La diferencia I − A", "Transforma producción en demanda final."]]
    ],
    fuentes: [
      ["Eurostat · Manual of Supply, Use and Input-Output Tables", "https://ec.europa.eu/eurostat/cache/metadata/Annexes/naio_10_n_esms_an_3.pdf", "Modelo de demanda de Leontief y resolución de (I − A)x = y."],
      ["Naciones Unidas · Handbook on Supply and Use Tables and Input-Output Tables", "https://unstats.un.org/unsd/nationalaccount/capdev/resources/details?resourceid=36&resourcetype=handbook", "Compara el efecto inicial de una unidad de demanda con el total tras las rondas de suministros y verifica la identidad matricial."]
    ]
  },
  {
    titulo: "Multiplicadores de producción, empleo y rentas",
    nucleo: "El mismo pedido puede medirse en producción bruta, puestos equivalentes o remuneración. Cada magnitud necesita su propio coeficiente.",
    requiere: "24.04 La inversa de Leontief",
    texto: [
      "La suma de la columna j de L mide la producción interior por unidad de demanda final de j. Cuenta sucesivamente el valor de los insumos y el de los productos que los incorporan. Para obtener VAB se ponderan las filas por el VAB por unidad de producción.",
      "Una fila e de puestos equivalentes a tiempo completo por millón producido genera el efecto eL. Si r mide remuneración por euro producido, rL expresa la renta salarial correspondiente. El multiplicador relativo de empleo divide el efecto total por el directo, siempre que este sea positivo.",
      "El modelo de **tipo I** recoge efectos directos e indirectos. Para incorporar el consumo inducido por los ingresos de los hogares hace falta modelar ese circuito y su ahorro, impuestos e importaciones."
    ],
    caso: "Del pedido a las nóminas",
    pasos: [
      ["Define las unidades", "Para entregar 40 millones de transporte se producen 20 de energía y 80 de transporte. Cada millón exige 3 y 2 puestos equivalentes, respectivamente. Las cuotas salariales son 0,4 y 0,3. Calcula los efectos."],
      ["Pondera las ramas", "El multiplicador de producción es (20 + 80)/40 = 2,5. El empleo suma 3 × 20 + 2 × 80 = 220 puestos equivalentes. La remuneración suma 8 + 24 = 32 millones."],
      ["Interpreta el cociente", "El empleo directo es 2 × 40 = 80. El multiplicador relativo es 220/80 = 2,75. Las horas pueden cubrirse con plantilla existente."]
    ],
    errores: [["Llamar PIB a los 100 millones", "La producción bruta acumula ventas intermedias."], ["Anunciar 220 contrataciones", "La carga de trabajo equivalente admite distintas formas de cobertura."]],
    puente: "Al comparar con empleo de la CNTR, armoniza el periodo de los coeficientes y distingue personas, puestos equivalentes y horas trabajadas.",
    preguntas: [["¿Cuántos puestos equivalentes por millón final resultan?", "220/40 = 5,5, una intensidad con unidades."], ["¿Cómo calcularías la renta de los asalariados indirectos?", "Resta a 32 la remuneración directa de 0,3 × 40. Quedan 20 millones."]],
    test: [
      ["¿Qué partida añade el canal de consumo inducido de los hogares?", 0, ["Consumo por nuevas rentas", "Vuelve a generar demanda."], ["Compras a proveedores inmediatos", "Ya están en A."], ["Insumos de segundo orden", "Ya están en A²."], ["El pedido final de partida", "Ya aparece en I."]],
      ["Un pedido genera 12 empleos directos y 6 indirectos. ¿Cuál es su multiplicador relativo?", 3, ["0,5", "Solo compara indirectos con directos."], ["2,0", "Divide directos entre indirectos."], ["18,0", "Es el efecto total en empleos."], ["1,5", "Se divide 18 entre 12."]]
    ],
    fuentes: [["Scottish Government · Supply, Use and Input-Output Tables Methodology Guide", "https://www.gov.scot/binaries/content/documents/govscot/publications/statistics/2019/08/input-output-latest/documents/sut-methodology-guide/sut-methodology-guide/govscot%253Adocument/SUT%252BMethodology%252BGuide%252Bv8.pdf", "Derivation of multipliers and effects. Distingue intensidades y multiplicadores relativos."]]
  },
  {
    titulo: "Encadenamientos hacia delante y hacia atrás",
    nucleo: "Una columna mide cuánto arrastra una rama al recibir un pedido. Una fila mide cuánto debe producir si crece la demanda final de todas.",
    requiere: "24.05 Multiplicadores de producción, empleo y rentas",
    texto: [
      "En los índices de **Rasmussen**, el encadenamiento hacia atrás parte de la suma de cada columna de L. Divide esa suma por la media de todas las sumas de columna. El resultado compara pedidos de igual importe dirigidos a distintas ramas.",
      "El encadenamiento hacia delante usa la suma de cada fila y la normaliza por la media de las sumas de fila. Mide la sensibilidad de un proveedor si todas las demandas finales aumentan una unidad. Ambos denominadores coinciden porque suman toda L y dividen por el número de ramas.",
      "Un índice superior a uno expresa una respuesta mayor que la media. La clasificación cambia con la agregación sectorial y con el tratamiento de importaciones. Una interrupción del suministro exige hipótesis adicionales sobre sustitución y racionamiento."
    ],
    caso: "¿Qué rama arrastra más producción?",
    pasos: [
      ["Lee las filas", "Con energía y transporte en ese orden, las filas de L son (1,25, 0,5) y (0, 2). Calcula los dos índices de energía."],
      ["Normaliza", "La referencia común es 3,75/2 = 1,875. Hacia atrás resulta 1,25/1,875 ≈ 0,67. Hacia delante resulta 1,75/1,875 ≈ 0,93."],
      ["Identifica el escenario", "Un pedido simultáneo de una unidad por rama requiere 1,75 de energía. Si solo crece el transporte, se necesitan 0,5. El escenario determina la lectura."]
    ],
    errores: [["Usar ventas observadas como ponderaciones implícitas", "La versión simple aplica impulsos unitarios."], ["Interpretar la fila como un corte de oferta", "La perturbación entra por la demanda final."]],
    puente: "Para explicar una variación concreta de la CNTR multiplica L por el vector observado de cambios de demanda. El impulso uniforme es una referencia comparativa.",
    preguntas: [["¿Qué valor medio tienen los índices normalizados?", "Uno, por construcción."], ["¿Qué rama tiene mayor arrastre en el ejemplo?", "Transporte, cuya columna suma 2,5 y supera la media de 1,875."]],
    test: [
      ["Una columna suma 2,4 frente a una media de 2. ¿Qué índice hacia atrás obtiene?", 1, ["0,4", "Es una diferencia."], ["1,2", "Se divide 2,4 entre 2."], ["0,83", "Invierte el cociente."], ["4,8", "Multiplica los valores."]],
      ["¿Cómo se calcula la respuesta de cada rama cuando la demanda final de todas aumenta una unidad?", 2, ["Dividir por la diagonal", "La diagonal mide efectos propios."], ["Sumar cada columna", "Compara pedidos aislados."], ["Sumar cada fila", "Equivale a L por un vector de unos."], ["Restar la matriz identidad", "Elimina entregas finales."]]
    ],
    fuentes: [
      ["CEPAL · Inter-industry linkages between sectors", "https://www.cepal.org/sites/default/files/events/files/training_caribbean_officers_trade_indicators_and_iot.pdf#page=73", "Índices de poder y sensibilidad de dispersión."],
      ["Eurostat · Manual of Supply, Use and Input-Output Tables", "https://ec.europa.eu/eurostat/web/products-manuals-and-guidelines/-/KS-RA-07-013", "Mantén constante el gasto total y cambia su reparto sectorial. Contrasta los multiplicadores antes de ordenar las ramas por importancia."]
    ]
  },
  {
    titulo: "Actualización de matrices con RAS y GRAS",
    nucleo: "Conocer los totales nuevos de compras y ventas deja abiertas muchas distribuciones entre proveedores y clientes.",
    requiere: "24.03 Matrices de coeficientes técnicos",
    texto: [
      "El método **RAS** parte de una matriz no negativa de referencia. Multiplica cada fila por su total objetivo dividido entre su suma actual y repite el cálculo por columnas. Como el segundo ajuste puede alterar las filas, alterna ambos hasta que los dos conjuntos de residuos sean pequeños.",
      "Los márgenes deben sumar lo mismo y ser compatibles con las posiciones que admiten flujos. Un cero inicial permanece a cero al multiplicar. Investiga si refleja imposibilidad económica, redondeo o falta de observación antes de fijarlo.",
      "Cuando hay signos mixtos, **GRAS** descompone la referencia en P − N, con P y N no negativas. En la formulación habitual, un factor positivo rᵢsⱼ multiplica la parte positiva y su inverso escala la magnitud negativa. Así se conservan los signos durante el ajuste."
    ],
    caso: "Un ciclo de ajuste",
    pasos: [
      ["Comprueba los márgenes", "Las filas iniciales son (10, 10) y (10, 30). Se buscan filas de 40 y 40 y columnas de 40 y 40. ¿Basta un ciclo de RAS?"],
      ["Escala por turnos", "Tras multiplicar las filas por 2 y 1, las columnas suman 30 y 50. Sus factores son 4/3 y 0,8. La primera fila pasa a (26,67, 16) y la segunda a (13,33, 24), con redondeo."],
      ["Mide el residuo", "Las filas suman 42,67 y 37,33. Hay que iterar sin redondear. Incluso al converger, los márgenes no identifican los intercambios reales."]
    ],
    errores: [["Detenerse al cuadrar columnas", "Las filas pueden haberse desajustado."], ["Eliminar desinversiones", "Un valor negativo puede tener sentido económico."]],
    puente: "Para ensayar una actualización con márgenes de la CNTR, usa importes aditivos y de igual cobertura. Conserva los flujos observados por separado y ajusta solo el resto.",
    preguntas: [["¿Qué ocurre con una fila nula y meta positiva?", "RAS no puede crear los flujos necesarios. Revisa las celdas admisibles."], ["¿Qué hace GRAS con −8 si el factor es 2?", "La magnitud se divide por 2 y la celda queda en −4."]],
    test: [
      ["Una fila suma 50 y debe sumar 45. ¿Qué factor aplica RAS?", 2, ["1,11", "Invierte el cociente."], ["0,10", "Es la reducción relativa."], ["0,90", "45/50 = 0,9."], ["−5,0", "Es la variación absoluta."]],
      ["¿Qué impide que una matriz cuadre sin revisar los objetivos?", 1, ["Valores iniciales decimales", "Se admiten fracciones."], ["Totales globales distintos", "Toda celda suma una vez por cada eje."], ["Una diagonal sin flujos", "Puede haber soporte suficiente fuera de ella."], ["Distinto número de columnas y filas", "También se ajustan matrices rectangulares."]]
    ],
    fuentes: [["Eurostat · Manual of Supply, Use and Input-Output Tables", "https://ec.europa.eu/eurostat/cache/metadata/Annexes/naio_10_n_esms_an_3.pdf", "Ajuste biproporcional de matrices."], ["Junius y Oosterhaven · The Solution of Updating or Regionalizing a Matrix with both Positive and Negative Entries", "https://ideas.repec.org/a/taf/ecsysr/v15y2003i1p87-96.html", "Generalización a matrices con signos mixtos."]]
  },
  {
    titulo: "Modelos multirregionales y comercio en valor añadido (TiVA)",
    nucleo: "El país que exporta el bien terminado puede haber generado solo una parte de su valor.",
    requiere: "24.05 Multiplicadores de producción, empleo y rentas",
    texto: [
      "Una tabla **multirregional** identifica cada rama por territorio. Los bloques diagonales de A registran compras locales y los demás registran entregas entre territorios. La inversa mundial permite seguir un pedido a través de varios cruces de frontera.",
      "Si v contiene coeficientes de VAB por unidad de producción, diag(v)Ly atribuye el valor añadido a las ramas de origen para una demanda final y. Al sumar por territorio se conserva la procedencia incluso cuando el último vendedor pertenece a otro país.",
      "Los indicadores **TiVA** distinguen el contenido nacional y extranjero de las exportaciones brutas y el origen del valor añadido absorbido por la demanda final. En cadenas con reexportaciones hay que elegir la medida según se estudie la frontera comercial o el consumidor último."
    ],
    caso: "Una pieza cruza dos fronteras",
    pasos: [
      ["Sigue la cadena", "A fabrica una pieza por 30 sin otros insumos. B la importa, añade trabajo y excedente y exporta el bien por 100 a un hogar de C. Sin impuestos ni márgenes, ¿qué valor genera cada país?"],
      ["Atribuye el origen", "A genera 30 y B genera 100 − 30 = 70. El contenido extranjero de la exportación de B es 30/100 = 30 %. C absorbe los 100."],
      ["Compara medidas", "Las exportaciones brutas de A y B suman 130. La pieza aparece dos veces. Si A también importase insumos, habría que rastrear su procedencia."]
    ],
    errores: [["Asignar 100 de VAB a B", "La pieza importada es consumo intermedio."], ["Usar el país de tránsito como origen", "El tránsito por sí mismo no identifica al productor."]],
    puente: "Las exportaciones de la CNTR son flujos brutos. Para aproximar su contenido nacional combina la composición por producto con coeficientes multirregionales de una edición compatible.",
    preguntas: [["¿Por qué aparece A en el consumo de C?", "La pieza se incorpora al bien que C compra a B."], ["¿Qué bloque recoge ventas de A a B?", "El situado en filas de proveedores de A y columnas de usuarios de B."]],
    test: [
      ["Se exportan 80 con un contenido extranjero del 25 %. ¿Cuánto valor nacional se incorpora?", 3, ["20", "Es el contenido extranjero."], ["80", "Es el valor bruto."], ["100", "Añade dos veces el contenido extranjero."], ["60", "80 × 0,75 = 60."]],
      ["¿Qué añade una tabla mundial al separar el origen de las importaciones?", 0, ["Proveedores por territorio", "Permite rastrear las cadenas exteriores."], ["Precios de equilibrio futuros", "El cálculo mantiene coeficientes dados."], ["Beneficios de cada empresa", "Las ramas agregan empresas."], ["Fechas de cada expedición", "Los flujos se agregan por periodo."]]
    ],
    fuentes: [
      ["OCDE · Trade in value-added", "https://www.oecd.org/en/topics/sub-issues/trade-in-value-added.html", "Tablas interpaíses e indicadores TiVA de exportaciones y demanda final."],
      ["Naciones Unidas · Handbook on Supply and Use Tables and Input-Output Tables", "https://unstats.un.org/unsd/nationalaccount/capdev/resources/details?resourceid=36&resourcetype=handbook", "Distingue origen del valor añadido, exportador directo y destino de la demanda final. Sigue un insumo que cruza dos fronteras."]
    ]
  }
];

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
}).concat([huella,suministro]);
