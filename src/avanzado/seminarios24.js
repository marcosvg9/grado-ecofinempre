import {taller} from "./tallerAplicado.js";
import {fmt} from "./comun.js";
import proyecto from "./proyecto24.js";
import {fuentes24} from "./impacto24.js";

export default [
{
  titulo:"Dos balances y un puente de valoración",
  objetivo:"Conciliar un producto y su margen comercial sin alterar la oferta agregada por una reclasificación.",
  modelo:[
    "La misma venta aparece a precios básicos en la producción y a precios de adquisición en el gasto. Llevar ambos lados a una valoración comparable requiere identificar márgenes comerciales y de transporte e impuestos netos sobre los productos, excluido el IVA deducible.",
    "En una matriz de valoración, la asignación del margen al bien lleva una contrapartida negativa en la fila del servicio de distribución correspondiente. La suma de esa reasignación es cero en el conjunto completo de productos. Los impuestos netos sí cambian el total al pasar a precios de adquisición.",
    "La identidad por producto contrasta oferta y usos. La identidad por rama contrasta producción con consumos intermedios y VAB. Corregir una compra intermedia para cerrar una fila cambia también el VAB de la columna compradora si mantienes fija su producción."
  ],
  aplicacion:"Conciliar un bien y la distribución",
  analisis:[
    ["Valora el bien","Con oferta básica 120, margen 15 e impuesto neto 5, los recursos comparables ascienden a 140."],
    ["Reasigna el servicio","Si el servicio comercial suma 22, quedan 7 en su fila tras asignar 15 al bien. Ambas filas suman 147, igual a 120 + 22 + 5."],
    ["Localiza la discrepancia","Si se conservan los 22 íntegros en servicios, el exceso de 15 es exactamente el margen duplicado. Revisa la matriz antes de imputar existencias."]
  ],
  casos:taller(["Margen habitual","Subvención neta","Venta directa"],[[12,4],[8,-3],[0,5]],(m,t)=>[
    `Un bien aporta 100 millones básicos y la distribución 20. Se asignan ${m} de margen al bien y ${t} de impuestos netos sobre él. Sin más ajustes, calcula los recursos del bien y la suma de ambas filas a precios de adquisición.`,
    ["Bien (millones)",100+m+t,"Suma el margen y respeta el signo fiscal."],["Ambas filas (millones)",120+t,"Retira el margen de la fila comercial."],
    "La reasignación del margen tiene dos asientos de signo contrario.",
    `Después del traspaso quedan ${20-m} millones en distribución. Súmalos al bien ya valorado.`,
    "El único cambio agregado respecto de 120 procede de los impuestos netos. Una subvención neta reduce los recursos a precios de adquisición."
  ]),
  preguntas:[
    ["Si aumentas un consumo intermedio en 3 con producción fija, ¿qué ocurre en la columna?","El VAB de esa rama disminuye en 3. Comprueba también el uso de la fila afectada."],
    ["¿Por qué distinguir el IVA deducible?","El comprador puede recuperarlo, por lo que incluirlo como coste de adquisición sobrevaloraría el uso."]
  ],
  test:[
    ["¿Cuánto suma la reasignación completa de márgenes entre productos?",2,["El total de impuestos","Es otro puente."],["El doble del margen","Eso duplicaría el servicio."],["Cero","Las contrapartidas se compensan."],["El valor del comercio minorista","El margen ya figura como producción."]],
    ["Con un impuesto de 3 y subvención de 7 sobre un producto, ¿qué ajuste fiscal aplicas?",0,["−4","Se resta la subvención."],["10","No se suman ambos importes."],["4","Invierte los signos."],["−7","Omite el impuesto."]]
  ]
},
{
  titulo:"La producción secundaria como problema de identificación",
  objetivo:"Resolver dos recetas tecnológicas compatibles con una tabla de origen y comparar los supuestos.",
  modelo:[
    "Sea V la matriz de oferta con productos por filas y ramas por columnas y U la de consumos intermedios en valoración compatible. Bajo tecnología de producto hay una receta por producto. Las compras de cada rama son la combinación de las recetas según su producción, de modo que U = AV.",
    "Si V es cuadrada e invertible, A = UV⁻¹. Si dos ramas fabrican casi la misma cesta, la inversión amplifica discrepancias de medición. Coeficientes negativos pueden revelar una incompatibilidad del supuesto con las fuentes. Recortarlos sin reconciliación altera balances.",
    "Bajo tecnología de rama, divide cada columna de U por su producción total y combina esas intensidades según las cuotas de cada rama en la oferta interna de cada producto. Así se conservan recetas de las ramas, incluso para producciones secundarias. La elección requiere evidencia sobre procesos."
  ],
  aplicacion:"Un mismo insumo para dos productos",
  analisis:[
    ["Escribe el sistema","La primera rama produce 80 de A y 20 de B. La segunda produce 20 de A y 80 de B. Sus consumos son 26 y 44. Las recetas cumplen 80a + 20b = 26 y 20a + 80b = 44."],
    ["Suma y resta","Se obtiene a + b = 0,70 y b − a = 0,30. Por tanto a = 0,20 y b = 0,50."],
    ["Cambia de supuesto","Las intensidades de rama son 0,26 y 0,44. Para A, la media por cuotas da 0,8 × 0,26 + 0,2 × 0,44 = 0,296. Ambos enfoques reparten el mismo consumo total de forma distinta."]
  ],
  casos:taller(["Recetas distintas","Igual intensidad","Incompatibilidad"],[[26,44],[30,30],[5,35]],(u,v)=>[
    `Dos ramas producen cestas (80, 20) y (20, 80) de A y B. Consumen respectivamente ${u} y ${v} de un insumo. Recupera los dos coeficientes bajo tecnología de producto. Admite signos negativos para diagnosticar el ajuste.`,
    ["Insumo por unidad de A",(4*u-v)/300,"Multiplica la primera ecuación por cuatro y resta la segunda."],["Insumo por unidad de B",(4*v-u)/300,"Elimina a de la segunda ecuación."],
    "Cada eliminación deja un coeficiente de 300.",
    `Las ecuaciones son 80a + 20b = ${u} y 20a + 80b = ${v}. La suma de las recetas debe ser ${fmt((u+v)/100)}.`,
    u*4<v?"El signo negativo exige revisar asignación, medición o tecnología antes de interpretar una necesidad física.":"Sustituye ambos valores en las dos ramas para recuperar sus compras."
  ]),
  preguntas:[
    ["¿Qué ocurre si las dos ramas producen siempre en la misma proporción?","Las columnas de oferta son proporcionales. No se identifican las dos recetas por separado."],
    ["¿Qué evidencia puede guiar un tratamiento híbrido?","Costes desglosados de establecimientos especializados y registros de procesos secundarios permiten repartir partidas concretas."]
  ],
  test:[
    ["En U = AV con V invertible, ¿qué operación recupera A?",1,["V⁻¹U","El orden de multiplicación importa."],["UV⁻¹","Cancela V por la derecha."],["VU","No elimina la oferta."],["U + V","Las matrices representan flujos distintos."]],
    ["Con cestas casi proporcionales, ¿qué riesgo aparece al invertir?",3,["Pérdida de toda la demanda final","La transformación usa oferta y consumos."],["Igualdad forzosa de recetas","No es una restricción del modelo."],["Desaparición del consumo intermedio","Los flujos siguen observados."],["Amplificar errores pequeños","La matriz está mal condicionada."]]
  ]
},
{
  titulo:"Cerrar la columna sin perder el origen",
  objetivo:"Conciliar insumos nacionales, compras importadas, impuestos y VAB por unidad de producción.",
  modelo:[
    "Divide cada compra básica de la columna j por la producción básica x de la rama compradora. Separa en dos matrices los insumos interiores y los importados. Si la producción es nula, el cociente carece de definición. Comprueba la cobertura antes de eliminar una rama.",
    "Si las compras están a precios básicos y ya se han reasignado márgenes, las sumas de ambas columnas más los impuestos netos sobre productos utilizados en consumos intermedios por unidad y la cuota de VAB deben sumar uno. Otros impuestos netos sobre la producción ya están en el VAB.",
    "Una caída del coeficiente monetario puede reflejar un abaratamiento del insumo frente al producto. Para medir sustitución física revisa precios relativos, composición de productos dentro de cada rama y posibles cambios de proveedor."
  ],
  aplicacion:"¿Se ha reducido la intensidad energética?",
  analisis:[
    ["Separa los componentes","Una rama produce 200 y adquiere 80 interiores, 30 importados y soporta 10 de impuestos netos sobre los consumos. Su VAB es 80."],
    ["Comprueba el cierre","Las cuotas son 0,40 + 0,15 + 0,05 + 0,40 = 1. Restar solo el coeficiente interior daría un VAB ficticio del 60 %."],
    ["Aísla el precio","Si el precio de la energía cae a la mitad con igual consumo físico y producción nominal constante, el coeficiente monetario energético también se reduce a la mitad."]
  ],
  casos:taller(["Cadena local","Mayor importación","Ayuda al insumo"],[[50,20,5],[30,60,10],[60,30,-5]],(d,m,t)=>[
    `Producción básica 200 millones. Compras interiores ${d}, importadas ${m} e impuestos netos sobre insumos ${t}, en millones. Calcula la intensidad importada y el peso del VAB.`,
    ["Importación directa (%)",m/2,"Divide las compras externas por la producción."],["VAB (%)",(200-d-m-t)/2,"Resta consumos a precios de adquisición."],
    "Expresa las dos cuotas sobre el mismo denominador.",
    `Los consumos a precios de adquisición ascienden a ${d+m+t} millones. Quedan ${200-d-m-t} millones de VAB.`,
    "La intensidad importada directa excluye los insumos importados que compran los proveedores nacionales."
  ]),
  preguntas:[
    ["¿Por qué el peso de importaciones en compras difiere de su coeficiente técnico?","El primero divide por compras y el segundo por producción. Cambia la base del cociente."],
    ["¿Qué compruebas antes de reemplazar un coeficiente ausente por cero?","Que se trate de un flujo realmente nulo con producción positiva, y que no sea un dato confidencial o sin cobertura."]
  ],
  test:[
    ["¿Dónde se incluyen los otros impuestos netos sobre la producción al cerrar la columna?",0,["En el VAB","Son parte de su distribución."],["En la matriz de importaciones","No son compras externas."],["En los márgenes de transporte","Son conceptos distintos."],["En el consumo final de hogares","La columna describe producción."]],
    ["Si compras y producción nominal se duplican, el coeficiente técnico monetario…",2,["Se duplica","También crece la base."],["Se reduce a la mitad","También crece el numerador."],["Se conserva","Ambos factores se cancelan."],["Pasa necesariamente a uno","Se mantiene el cociente inicial."]]
  ]
},
{
  titulo:"Bucles de suministros y convergencia",
  objetivo:"Resolver un sistema de dos ramas y cuantificar qué se pierde al truncar la cadena tras una ronda.",
  modelo:[
    "Supón que cada unidad de B compra a unidades de A y cada unidad de A compra b de B. No hay autoconsumos directos. Con pedido final d en A, las producciones satisfacen xA = d + a xB y xB = b xA.",
    "Al sustituir, xA = d/(1 − ab). El producto ab representa la fracción que vuelve a la rama inicial tras dos compras. Las rondas de A forman una progresión geométrica. En este sistema no negativo el radio espectral es la raíz de ab y la serie converge si ab es menor que uno.",
    "En general, una matriz invertible I − A puede tener inversa con valores negativos. Para interpretar la suma de rondas con A no negativa exige radio espectral inferior a uno. Como control numérico, resta de la solución los consumos calculados y la demanda final."
  ],
  aplicacion:"Volver a la rama inicial",
  analisis:[
    ["Primera ronda","Con pedido 90, a = 0,2 y b = 0,5, la primera necesidad de B es 45."],
    ["Sigue el retorno","B demanda 9 de A que a su vez requieren 4,5 de B. La razón de cada dos rondas es 0,1."],
    ["Cierra y contrasta","El total es 100 de A y 50 de B. Truncar tras la primera compra habría omitido 15. Se verifica 100 − 0,2 × 50 = 90."]
  ],
  casos:taller(["Sin retorno","Retorno moderado","Dependencia alta"],[[0,.5],[.4,.5],[.8,.75]],(a,b)=>[
    `Un pedido de 80 millones de A exige ${fmt(b)} de B por unidad de A. Cada unidad de B compra ${fmt(a)} de A. Sin otros consumos, resuelve los niveles totales.`,
    ["Producción A (millones)",80/(1-a*b),"Divide el pedido por uno menos el producto de coeficientes."],["Producción B (millones)",80*b/(1-a*b),"Aplica la intensidad de B a toda la producción de A."],
    "Reemplaza xB por su expresión en función de xA.",
    `Cada vuelta completa devuelve una fracción ${fmt(a*b)}. Se cumple ${fmt(1-a*b)} × xA = 80.`,
    "El valor de B debe cubrir todas las compras de A. Verifica que la oferta de B menos sus usos intermedios deja demanda final cero."
  ]),
  preguntas:[
    ["¿Por qué puede aparecer producción indirecta en la rama del pedido?","Los proveedores pueden comprar de vuelta a la rama inicial aunque su coeficiente diagonal sea cero."],
    ["¿Qué significa un residuo de sistema pequeño?","La solución satisface numéricamente las ecuaciones. Todavía se deben evaluar tecnología, restricciones y validez del escenario."]
  ],
  test:[
    ["Si ab = 0,25, ¿cuál es el radio espectral del sistema cruzado?",3,["0,25","Es la razón de dos rondas."],["0,75","Es el denominador de la solución."],["1,25","Suma el primer retorno a la unidad."],["0,50","Es la raíz de 0,25."]],
    ["¿Qué mide A²d en la expansión de Leontief?",1,["La demanda final inicial","Corresponde a d."],["La segunda ronda de compras","Aplica A a la primera."],["Toda la producción indirecta","Faltan las demás rondas."],["El valor añadido acumulado","Faltan las intensidades de valor añadido."]]
  ]
},
{
  titulo:"Del efecto por millón al multiplicador relativo",
  objetivo:"Distinguir trabajo asociado a un pedido, intensidad directa y cociente entre efectos totales y directos.",
  modelo:[
    "Construye un vector de intensidades e dividiendo los ETC de cada rama por su producción en millones. Si el empleo figura en miles, multiplica antes por mil. El producto de e como fila por la inversa interior L da el trabajo total por millón de demanda final de cada producto nacional.",
    "Para un pedido d, el efecto directo es e por d. El indirecto corresponde a e por (L − I)d. El multiplicador relativo de tipo I divide trabajo total por directo cuando el denominador es positivo. Dos ramas pueden intercambiar posiciones al pasar de ETC por millón a ese cociente.",
    "Un servicio con escasa plantilla directa puede comprar intensivamente otros servicios. En alquileres imputados incluso cabe trabajo directo nulo y trabajo indirecto positivo. El cociente queda indefinido. Incluir consumo inducido exigiría especificar renta disponible, ahorro, impuestos y contenido importado."
  ],
  aplicacion:"Una columna con trabajo directo escaso",
  analisis:[
    ["Obtén las intensidades","Si A usa 2 ETC por millón y B usa 10, un pedido de un millón de A exige directamente 2 ETC."],
    ["Aplica la columna","Con columna (1,2 y 0,4), el trabajo total es 2 × 1,2 + 10 × 0,4 = 6,4 ETC. La parte indirecta es 4,4."],
    ["Compara unidades","Dividir 6,4 entre 2 da 3,2 veces el trabajo directo. Multiplicar esa ratio por euros no produce ETC. Usa los 6,4 por millón para escalar el pedido."]
  ],
  casos:taller(["Subcontratación","Actividad intensiva","Servicio imputado"],[[2,4],[12,1],[0,2]],(d,i)=>[
    `Cada millón final necesita ${d} ETC directos y ${i} indirectos. Para un pedido de 5 millones calcula el total y la fracción indirecta del empleo asociado.`,
    ["Total (ETC)",5*(d+i),"Escala las dos intensidades por cinco."],["Cuota indirecta (%)",100*i/(d+i),"El denominador incluye el trabajo indirecto."],
    "La cuota es independiente del tamaño del pedido en este modelo lineal.",
    `El pedido requiere ${5*d} ETC directos y ${5*i} indirectos. Divide los segundos por la suma y multiplica por cien.`,
    d?"El multiplicador relativo, distinto de la cuota, divide el total por el directo.":"Aquí toda la carga es indirecta. El multiplicador relativo no está definido porque su denominador es cero."
  ]),
  preguntas:[
    ["¿Cómo cambiaría el ejercicio si el objetivo fueran horas?","Construiría una intensidad de horas efectivas por millón para cada rama y la aplicaría al mismo vector de producción."],
    ["¿Por qué no sumar remuneración de asalariados al VAB calculado?","Ya forma parte de su distribución. La suma contaría dos veces esa renta."]
  ],
  test:[
    ["Con 3 ETC directos y 9 totales por millón, ¿qué multiplicador relativo de tipo I resulta?",1,["Seis","Es el efecto indirecto en ETC por millón."],["Tres","Es el cociente de nueve entre tres."],["Nueve","Es el efecto total por millón."],["Un tercio","Es la cuota directa."]],
    ["¿Qué magnitud permite pasar de producción por rama a remuneración asociada?",3,["Sueldos medios por hogar","Falta la estructura productiva."],["PIB por habitante","Es un promedio poblacional."],["Número de contratos","No mide el coste salarial completo."],["D.1 por producción","Se aplica a cada rama por separado."]]
  ],
  proyecto,fuentes:fuentes24
},
{
  titulo:"Sensibilidad a la composición del impulso",
  objetivo:"Determinar cuándo una clasificación por encadenamientos cambia al sustituir el impulso uniforme por una cesta.",
  modelo:[
    "Sea L la inversa interior. Con una unidad final en cada rama, el vector de producción es la suma por filas. Si el presupuesto total es uno, reparte con un vector de pesos w que suma uno. El producto Lw conserva la composición del pedido y expresa la respuesta por unidad de presupuesto.",
    "En dos ramas, con cuota p para A, la respuesta de un proveedor i es LᵢB + p(LᵢA − LᵢB). La pendiente mide el cambio en su producción al desplazar una unidad de presupuesto de B a A. Igualando dos respuestas obtienes un umbral de cambio de orden si cae entre cero y uno.",
    "La suma de la columna ponderada mide producción acumulada por unidad final. Los índices normalizados de Rasmussen usan otra referencia. Al agregar ramas se alteran flujos internos y ponderaciones, de modo que conviene repetir la clasificación con distintas desagregaciones."
  ],
  aplicacion:"Un proveedor sensible a la cesta",
  analisis:[
    ["Lee la matriz","Con filas (1,4 y 0,2) y (0,4 y 1,2), un pedido unitario en A requiere 1,8 en total y uno en B requiere 1,4."],
    ["Encuentra el cruce","Con cuota p para A, las respuestas son 0,2 + 1,2p y 1,2 − 0,8p. Se igualan en p = 0,5."],
    ["Revisa la interpretación","Una cuota por encima de la mitad coloca a A en primer lugar. Un cambio de mezcla altera las necesidades aun con la misma tecnología."]
  ],
  casos:taller(["Prioridad B","Equilibrio","Prioridad A"],[[20],[50],[80]],p=>[
    `La inversa tiene filas (1,4 y 0,2) y (0,4 y 1,2). Reparte 100 millones finales, ${p} % en A y el resto en B. Obtén la respuesta de cada rama.`,
    ["Producción A (millones)",20+1.2*p,"Aplica la primera fila al vector de demanda."],["Producción B (millones)",120-.8*p,"Usa 0,4 para demanda de A y 1,2 para B."],
    "El total del pedido permanece constante al variar la cuota.",
    `La demanda se divide en ${p} y ${100-p}. El primer producto aporta 1,4 × ${p} a A y 0,4 × ${p} a B.`,
    `Añade la segunda columna por ${100-p}. Las producciones suman ${fmt(140+.4*p)} millones, incluidos consumos intermedios.`
  ]),
  preguntas:[
    ["¿Cómo interpretarías una pendiente negativa al variar p?","El proveedor vende más por unidad final de B que de A y pierde producción cuando el gasto pasa a A."],
    ["¿Qué significa un umbral de cruce de 1,2?","Está fuera de las cestas con ponderaciones no negativas que suman uno. No habría inversión del orden en ese intervalo."]
  ],
  test:[
    ["Si las dos entradas de una fila coinciden, ¿qué cambia en esa rama al redistribuir un presupuesto fijo?",0,["Nada","La pendiente es cero."],["Se duplica su producción","No aumenta el gasto."],["Desaparece su demanda derivada","El nivel puede ser positivo."],["Solo cambia el precio básico","Los precios se mantienen fijos."]],
    ["Con tres ramas, ¿qué peso recibe cada una en una cesta uniforme de un millón total?",2,["Un millón","Triplicaría el presupuesto."],["Tres millones","Confunde total y cuota."],["Un tercio de millón","Los pesos suman uno."],["La cuota de su producción","Sería otro escenario."]]
  ]
},
{
  titulo:"Qué conserva RAS y qué exige GRAS",
  objetivo:"Usar una razón cruzada como control de RAS y resolver el factor positivo de una fila con signos mixtos.",
  modelo:[
    "En RAS cada celda inicial se multiplica por un factor de fila y uno de columna. En una submatriz dos por dos positiva, la razón (x₁₁x₂₂)/(x₁₂x₂₁) conserva su valor porque los mismos factores aparecen arriba y abajo. Ajustar los márgenes conserva así una pauta de asociación.",
    "En GRAS, fijados los factores de columna, llama P a la suma positiva ya ponderada y N a la magnitud negativa ponderada con los inversos. Para una meta u se busca r positivo tal que Pr − N/r = u. Con P y N positivos la única raíz admisible es [u + √(u² + 4PN)]/(2P).",
    "Si P es cero y N positivo solo cabe una meta negativa con r = −N/u. Si N es cero y P positivo se requiere una meta positiva. Una fila nula exige meta cero. Tras ajustar las columnas vuelve a comprobar ambos márgenes y registra el máximo error absoluto."
  ],
  aplicacion:"Ajustar una fila con devoluciones",
  analisis:[
    ["Fija las columnas","Con factores de columna uno, la fila (10, −4) tiene P = 10 y N = 4. La meta es 18."],
    ["Resuelve la raíz","La ecuación es 10r² − 18r − 4 = 0. Las raíces son 2 y −0,2. Solo 2 preserva los signos."],
    ["Reconstruye","Los valores son 20 y −2. La fila cuadra. Comprueba las columnas porque una sola actualización puede alejarlas de sus metas."]
  ],
  casos:taller(["Meta positiva","Saldo cero","Saldo negativo"],[[15],[0],[-15]],u=>[
    `Con factores de columna unitarios, la fila original es (10, −10). En GRAS busca el factor positivo que permite alcanzar ${u} y el nuevo valor de la celda negativa.`,
    ["Factor de fila",(u+Math.sqrt(u*u+400))/20,"Resuelve 10r² − ur − 10 = 0 y conserva la raíz positiva."],["Celda negativa",-200/(u+Math.sqrt(u*u+400)),"Divide −10 por el factor."],
    "Aunque el saldo inicial sea cero, ambas partes tienen magnitud positiva.",
    `El discriminante es ${u*u+400}. Suma su raíz a ${u} y divide por veinte.`,
    "Multiplica la primera celda por el factor y divide la segunda por él. Verifica el saldo con signo."
  ]),
  preguntas:[
    ["¿Por qué no usar el cociente de la meta y el saldo inicial cuando este es cero?","El cociente no existe y oculta flujos positivos y negativos que sí pueden ajustarse por separado."],
    ["¿Qué comprueba una razón cruzada que cambia tras aplicar RAS puro a cuatro celdas positivas?","Sugiere redondeo, restricciones adicionales o un error de implementación. Los factores multiplicativos deberían cancelarse."]
  ],
  test:[
    ["¿Qué razón cruzada conserva RAS para filas (2, 4) y (3, 12)?",3,["Ocho","Es un producto de fila."],["Uno","Supondría independencia en esta tabla."],["Un medio","Invierte la razón definida."],["Dos","24 dividido por 12."]],
    ["En GRAS, si P = 0 y N = 8, ¿qué factor logra una meta de −4?",1,["0,5","Llevaría el saldo a −16."],["2","−8 dividido por dos es −4."],["−2","Cambiaría el signo."],["4","Dejaría un saldo de −2."]]
  ]
},
{
  titulo:"Rastrear valor añadido hasta la demanda final",
  objetivo:"Descomponer el gasto de un país por origen del valor añadido y detectar dobles cómputos transfronterizos.",
  modelo:[
    "En un sistema interpaíses, apila las ramas de todos los territorios. Para el consumidor final de destino c, el vector y recoge productos de cualquier origen. Multiplica por la inversa global para seguir también los insumos importados y las cadenas de retorno.",
    "Multiplica cada producción requerida por la ratio de VAB de su propia rama y suma por territorio productor. En un sistema mundial cerrado a precios básicos, sin partidas de valoración pendientes ni discrepancias, la suma recupera la demanda final. Si faltan países o impuestos sobre insumos, explica el residuo.",
    "El origen del VAB absorbido en un destino y el contenido del flujo bruto exportado desde un país responden a preguntas diferentes. Un insumo puede cruzar la frontera de ida y vuelta sin generar dos veces el mismo VAB. Para medir dependencia identifica tanto el productor último como el proveedor inmediato."
  ],
  aplicacion:"Una cadena de ida y vuelta",
  analisis:[
    ["Sigue la pieza","A produce un componente por 30 con recursos propios. B lo importa y añade 20. A lo recompra por 50 y añade 10 antes de venderlo a sus hogares por 60."],
    ["Asigna las rentas","A genera 40 y B genera 20. La absorción final de A contiene un tercio de VAB extranjero."],
    ["Concilia fronteras","El comercio bruto de la cadena suma 30 + 50 = 80. Los 30 iniciales cruzan dos veces y los 10 del acabado nunca cruzan. El saldo comercial de A es −20."]
  ],
  casos:taller(["Componente básico","Montaje exterior","Acabado interno"],[[20,30,10],[15,45,15],[10,10,60]],(a,b,c)=>[
    `A exporta un componente propio de ${a} millones a B. B añade ${b} y lo devuelve a A, que añade ${c} para consumo interno. Sin otros insumos ni impuestos, suma los cruces brutos y calcula el peso del VAB extranjero en el gasto final de A.`,
    ["Cruces brutos (millones)",2*a+b,"Suma el envío de ida y el valor íntegro de vuelta."],["VAB extranjero (%)",100*b/(a+b+c),"Solo el valor nuevo de B es extranjero para A."],
    "Separa la factura de importación del valor originado realmente en B.",
    `La factura de vuelta es ${a+b}. Incorpora ${a} de valor nacional que retorna. El consumo final asciende a ${a+b+c}.`,
    `El VAB de A asciende a ${a+c} y el de B a ${b}. La suma recupera el gasto sin duplicar la pieza.`
  ]),
  preguntas:[
    ["¿Por qué el último país expedidor puede no ser el principal origen del VAB?","Puede limitarse al ensamblaje o la distribución de componentes producidos en otros territorios."],
    ["¿Qué cambia al sustituir la inversa mundial por una interior?","La cadena se corta en los insumos importados. Pierdes las rondas extranjeras y posibles retornos de valor nacional."]
  ],
  test:[
    ["Si A exporta 40 y reimporta el mismo componente tras añadir B otros 10, ¿qué fracción de la factura de vuelta se originó en A?",2,["20 %","Es la aportación de B."],["40 %","Es el valor inicial confundido con porcentaje."],["80 %","Cuarenta sobre cincuenta."],["100 %","B también añadió valor."]],
    ["¿Qué vector usarías para estudiar el origen de las rentas absorbidas por hogares de C?",0,["Consumo final de esos hogares por origen","Activa las cadenas que abastecen ese gasto."],["Todas las exportaciones brutas de C","Pueden abastecer a otros países."],["Solo compras intermedias de C","Falta el destino final."],["Importaciones mundiales agregadas","Se pierde el consumidor de destino."]]
  ]
}
];
