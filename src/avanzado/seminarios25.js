import {taller} from "./tallerAplicado.js";
import {fmt} from "./comun.js";
import proyecto,{fuentes25} from "./proyecto25.js";

export default [
{
  titulo:"¿Cuánto del cambio del saldo procede de los precios?",
  objetivo:"Descomponer exactamente la variación del saldo y reconocer la influencia del año de valoración.",
  modelo:[
    "Para un producto homogéneo, el valor es precio por cantidad. Al variar ambos aparecen dos términos directos y uno cruzado. Valorar cantidades a precios iniciales deja la interacción en el efecto precio. Usar precios finales la desplaza al efecto cantidad.",
    "Promedia los dos órdenes. El efecto precio es la variación del precio multiplicada por la cantidad media de ambos periodos. El efecto volumen es la variación de cantidad por el precio medio. Al sumar se recupera exactamente el cambio de valor, incluso si una de las tasas es negativa.",
    "Calcula por separado las dos contribuciones de cada flujo. Resta las de importaciones a las de exportaciones. Esta identidad en valores corrientes exige productos comparables y aditivos. Aplicarla directamente a niveles encadenados puede dejar un residuo sin interpretación económica."
  ],
  aplicacion:"Una factura energética que crece con menos toneladas",
  analisis:[
    ["Valora las dos compras","De 10 unidades a 6 euros se pasa a 8 a 9 euros. La factura sube de 60 a 72."],
    ["Reparte la interacción","El precio aporta 3 × 9 = 27. El volumen aporta −2 × 7,5 = −15. Al tratarse de compras, los efectos en el saldo son −27 y +15."],
    ["Cierra el balance","Si las ventas aumentan 20 solo por volumen, el saldo mejora 8. El efecto precio es −27 y el efecto volumen neto suma 35."]
  ],
  casos:taller(["Encarecimiento","Abaratamiento","Expansión"],[[8,15],[12,8],[14,12]],(q,p)=>[
    `Las exportaciones permanecen fijas. Se importaban 10 unidades a 10 euros y se pasa a ${q} unidades a ${p} euros. Reparte el cambio del saldo con medias de ambos periodos.`,
    ["Precio en el saldo (€)",-(p-10)*(q+10)/2,"Cambia el signo del aumento del precio por la cantidad media."],
    ["Volumen en el saldo (€)",-(q-10)*(p+10)/2,"Multiplica la caída de unidades por el precio medio."],
    "Un aumento de la factura resta al saldo.",
    `La cantidad media vale ${(q+10)/2} y el precio medio ${(p+10)/2}. Multiplica cada media por el cambio de la otra variable e invierte el signo.`,
    `Ambos componentes deben sumar 100 − ${q*p} = ${100-q*p} euros.`
  ]),
  preguntas:[
    ["¿Qué ocurre con la interacción al invertir el orden de valoración?","Cambia de componente. La media de los órdenes distribuye la mitad a cada factor."],
    ["¿Qué revisarías si crece el valor unitario sin cambios en las tarifas?","Las cuotas de variedades y destinos. Un desplazamiento hacia productos caros eleva la media sin inflación individual."]
  ],
  test:[
    ["Una menor cantidad importada a precio fijo positivo aporta al saldo un efecto…",1,["Nulo","Ha cambiado el gasto."],["Positivo","Disminuye la factura."],["Negativo","Sería así para ventas."],["Indeterminado con déficit","El nivel previo no cambia el signo."]],
    ["Si precio y cantidad aumentan en 2 y 6 unidades, ¿cuánta interacción recibe cada factor en el reparto simétrico?",3,["Doce","Es el término completo."],["Ocho","Suma los cambios."],["Tres","Es la mitad del cambio de cantidad."],["Seis","Se reparte el producto por igual."]]
  ]
},
{
  titulo:"Gravedad con ceros y efectos fijos",
  objetivo:"Convertir un coeficiente de gravedad en una variación porcentual y delimitar qué comparación identifica el parámetro.",
  modelo:[
    "Escribe la media condicional del flujo como la exponencial de una suma de efectos de exportador por año, importador por año, pareja y una variable de acuerdo comercial multiplicada por β. Los dos primeros grupos absorben oferta, gasto y resistencias multilaterales que varían con el tiempo.",
    "Los efectos de pareja captan diferencias bilaterales permanentes. En ese diseño, la distancia constante queda absorbida y el efecto del acuerdo requiere variación temporal diferenciada entre parejas. Las tendencias previas y la selección de socios siguen importando para una lectura causal.",
    "El estimador de pseudomáxima verosimilitud de Poisson trabaja con flujos en niveles y admite ceros observados. Su condición de primer orden pondera predictores por flujo menos media prevista. La consistencia exige una media condicional bien especificada y condiciones de identificación. No requiere que cada euro siga una distribución de Poisson."
  ],
  aplicacion:"Del coeficiente al comercio previsto",
  analisis:[
    ["Interpreta el factor","Con β = ln(1,25) el flujo previsto se multiplica por 1,25. El cambio exacto es 25 %, superior a la aproximación 100β."],
    ["Examina los ceros","Un cero declarado entra como observación. Una celda sin declaración requiere investigar cobertura. Añadir uno antes de tomar logaritmos hace depender el ajuste de las unidades."],
    ["Acota el contrafactual","Mantener fijos los efectos estimados produce una comparación parcial. Una reforma general exige recalcular la reasignación de gasto y las resistencias."]
  ],
  casos:taller(["Acceso preferente","Fricción","Sin variación"],[[.2],[-.3],[0]],b=>[
    `Un flujo previsto de 80 millones experimenta un cambio de ${fmt(b)} en el predictor lineal con enlace exponencial. Mantén constantes los demás términos.`,
    ["Cambio exacto (%)",100*Math.expm1(b),"Resta uno al factor exponencial antes de pasar a porcentaje."],["Nuevo flujo (millones)",80*Math.exp(b),"Multiplica la media original por la exponencial del cambio."],
    "El cambio está en logaritmos de la media condicional.",
    `El multiplicador es exp(${fmt(b)}) ≈ ${fmt(Math.exp(b),6)}. Conserva toda su precisión al multiplicar por 80.`,
    "El nivel previsto sigue siendo positivo incluso ante una caída fuerte del predictor."
  ]),
  preguntas:[
    ["¿Qué comparación desaparece al incluir un efecto fijo de pareja?","La variación permanente entre parejas, incluida la distancia invariable."],
    ["¿Por qué agrupar errores por pareja en un panel?","Los shocks bilaterales pueden persistir entre años. Revisaría además si la política se asigna a un nivel más agregado."]
  ],
  test:[
    ["Con enlace exponencial, ¿qué factor produce β = ln(2) en una variable que pasa de cero a uno?",0,["2","La exponencial deshace el logaritmo."],["0,693","Es el coeficiente."],["1,693","Es una aproximación lineal."],["0,5","Invierte el cambio."]],
    ["¿Qué tratamiento inicial merece un flujo sin declaración?",2,["Imputar siempre cero","Ausencia de información y de comercio difieren."],["Duplicar el año previo","Presupone estabilidad."],["Verificar cobertura","Primero hay que clasificar la ausencia."],["Aplicar un logaritmo","La observación sigue faltando."]]
  ]
},
{
  titulo:"Ganancia de intercambio y renta real",
  objetivo:"Cuantificar cuánto poder adquisitivo se gana o pierde frente a una valoración a precios del periodo base.",
  modelo:[
    "Trabaja con dos periodos y deflactores expresados como factores respecto de una base común. El saldo en volumen es X/Px − M/Pm. Deflactar el saldo nominal completo por un precio común P responde a otra cuestión, cuántas unidades de la cesta elegida representa el saldo.",
    "La ganancia de intercambio es (X − M)/P − (X/Px − M/Pm). Al elegir P = Pm, los términos de compras se cancelan y queda X/Pm − X/Px. Es la diferencia entre lo que permiten comprar las ventas y su volumen.",
    "En un marco aditivo de precios constantes, sumar esa ganancia al PIB en volumen aproxima la renta interior bruta real bajo el numerario elegido. Para una serie encadenada trabaja enlace por enlace y documenta el deflactor común. La elección altera el resultado si el comercio está desequilibrado."
  ],
  aplicacion:"Exportaciones constantes y energía cara",
  analisis:[
    ["Deflacta cada flujo","Con ventas de 120, compras de 150, Px = 1,2 y Pm = 1,5, ambos volúmenes valen 100."],
    ["Mide el poder de compra","Las ventas compran 80 unidades de la cesta importada. La pérdida de intercambio es 20 pese al equilibrio en volumen."],
    ["Cambia la unidad","Con Px como numerario el saldo real común pasa a −25. El signo coincide en este caso y la magnitud cambia."]
  ],
  casos:taller(["Deterioro","Mejora","Precios paralelos"],[[1.5],[1],[1.2]],m=>[
    `Ventas corrientes de 180 millones, deflactor exportador 1,2 e importador ${fmt(m)}. Usa el precio de importación como numerario.`,
    ["Poder de compra (millones base)",180/m,"Divide las ventas nominales por el factor importador."],["Ganancia real (millones base)",180/m-150,"Resta el volumen de ventas a su poder de compra."],
    "Los dos cálculos usan el mismo valor corriente y deflactores distintos.",
    `El volumen de ventas es 180/1,2 = 150. La cesta comprable vale 180/${fmt(m)}.`,
    "Un resultado negativo representa menos capacidad de compra por unidad exportada."
  ]),
  preguntas:[
    ["¿Qué desaparece algebraicamente al usar Pm como precio común?","Se cancelan los dos términos de importaciones, valorados con idéntico deflactor."],
    ["¿Cuándo deja de importar la elección del precio común para el saldo corriente deflactado?","Cuando el saldo nominal es cero, dividirlo por cualquier deflactor positivo sigue dando cero."]
  ],
  test:[
    ["Con idénticos deflactores de ambos flujos y ese mismo numerario, ¿qué ganancia de intercambio surge?",3,["El saldo comercial","Puede ser distinto de cero."],["El volumen exportado","Falta comparar valoraciones."],["La inflación común","Se elimina al deflactar."],["Cero","Coinciden las dos medidas del saldo."]],
    ["¿Qué mide X/Pm si X son ventas nominales?",1,["El volumen físico vendido","Requeriría Px."],["Capacidad de compra exterior","Se expresa en la cesta importada."],["La tasa de cobertura","Necesita compras nominales."],["El deflactor nacional","Es un nivel real."]]
  ]
},
{
  titulo:"Partida doble y revisión de una discrepancia",
  objetivo:"Reconstruir las contrapartidas de una operación exterior y rastrear una revisión entre cuentas.",
  modelo:[
    "Una exportación a crédito genera un ingreso corriente y la adquisición de un activo financiero frente al comprador no residente. Si ambos registros se reconocen al transferirse la propiedad económica, aumentan por igual la cuenta corriente y la financiera.",
    "Al cobrar en un depósito exterior se sustituye crédito comercial por depósito. Cambia la composición de los activos. Contar otra vez el ingreso duplicaría la operación. La contrapartida puede quedar registrada por otra unidad si interviene un banco residente.",
    "Con errores y omisiones EO = CF − CC − CK, la variación del residuo es ΔCF − ΔCC − ΔCK. Un residuo pequeño puede esconder errores compensados. La conciliación requiere seguir fechas, residencia, cobertura y valoración de las fuentes."
  ],
  aplicacion:"Del devengo al cobro",
  analisis:[
    ["Registra la venta","En marzo una empresa vende por 30 a crédito al exterior. Tanto CC como CF aumentan en 30."],
    ["Registra la liquidación","En abril el crédito cae en 30 y el depósito exterior aumenta en 30. La adquisición neta agregada se anula."],
    ["Reconstruye el desfase","Si la fuente financiera omite el crédito y solo capta el depósito de abril, EO sería −30 en marzo y +30 en abril para esas partidas. El total bimestral oculta el problema."]
  ],
  casos:taller(["Registro simultáneo","Fuente comercial adelantada","Corrección financiera"],[[12,12],[12,0],[0,9]],(c,f)=>[
    `Antes de revisar, CC = 20, CK = 3 y CF = 18 millones. Se añaden ${c} millones a CC y ${f} a CF. Calcula el nuevo saldo no financiero y EO.`,
    ["CC + CK (millones)",23+c,"Añade capital una vez al saldo corriente revisado."],["EO (millones)",f-c-5,"Resta el nuevo saldo no financiero a la cuenta financiera revisada."],
    "El residuo inicial es −5 y la cuenta de capital queda fija.",
    `La cuenta financiera revisada vale ${18+f}. La corriente pasa a ${20+c} y se añaden tres de capital.`,
    `El cambio del residuo es ${f} − ${c}. Una revisión de igual cuantía en ambas cuentas lo deja intacto.`
  ]),
  preguntas:[
    ["¿Qué información buscarías ante residuos mensuales opuestos?","Fechas de devengo y cobro, créditos comerciales y desfases de incorporación de las fuentes."],
    ["¿Por qué un cobro exterior puede dejar CF sin cambios?","Un aumento de depósitos puede compensar exactamente la reducción de otro activo exterior."]
  ],
  test:[
    ["Se añade una exportación de 7 ya recogida en CF. ¿Cómo varía EO?",2,["Aumenta en 7","La revisión es corriente."],["Permanece fijo","Solo cambiaría así con contrapartida simultánea."],["Disminuye en 7","Se resta la corrección corriente."],["Disminuye en 14","La venta se registra una sola vez."]],
    ["¿Qué instrumento nace al vender a un no residente con pago aplazado por el proveedor?",0,["Crédito comercial","Existe un derecho de cobro."],["Inversión de cartera en acciones","No se adquiere capital."],["Transferencia de capital","Hay contraprestación."],["Activo de reserva oficial","Es un crédito privado."]]
  ]
},
{
  titulo:"Exposición neta por moneda y efecto denominador",
  objetivo:"Separar la revalorización cambiaria de la variación de la PIIN en porcentaje del PIB.",
  modelo:[
    "Agrupa activos y pasivos por moneda de denominación y valora cada grupo en moneda nacional al cambio inicial. Si se mantienen cantidades y precios en divisa, multiplica la exposición neta por el cambio proporcional de la cotización nacional por unidad extranjera.",
    "Si también cambia el precio en divisa, el factor conjunto es el producto de ambos factores. Aparece un término cruzado. Para aislar los efectos fija un orden o reparte la interacción y comprueba que la suma recupera la revalorización total.",
    "La ratio PIIN/PIB también cambia por el PIB nominal. Una descomposición exacta usa primero el cambio de posición dividido por el PIB inicial y después la posición final por la diferencia entre inversos de los dos PIB. Las coberturas mediante derivados requieren su propia valoración."
  ],
  aplicacion:"Una posición deudora que mejora en porcentaje",
  analisis:[
    ["Calcula la exposición","En dólares hay activos por 90 y pasivos por 40, ambos en euros iniciales. Un alza del 10 % del euro por dólar aporta 5 a la PIIN."],
    ["Actualiza el nivel","Si el saldo total inicial era −60 y solo cambia esa moneda, el saldo final es −55."],
    ["Separa la escala","Con PIB de 200 y 220, la ratio pasa de −30 % a −25 %. El cambio de posición explica 2,5 puntos y el denominador otros 2,5."]
  ],
  casos:taller(["Larga en divisa","Corta en divisa","Exposición compensada"],[[90,40],[40,90],[60,60]],(a,p)=>[
    `La PIIN inicial total es −60 millones. Incluye activos de ${a} y pasivos de ${p} millones en una divisa que se encarece un 10 % en euros. Solo cambia el tipo de cambio. El PIB final es 250 millones.`,
    ["Revalorización neta (millones)",(a-p)/10,"Aplica el 10 % al activo menos el pasivo en divisa."],["PIIN final (% del PIB)",(-60+(a-p)/10)/2.5,"Actualiza el nivel antes de dividir por el PIB final."],
    "Las posiciones en divisa ya están incluidas en la PIIN inicial.",
    `La exposición neta de esa moneda asciende a ${a-p}. Su décima parte se suma a −60.`,
    "Una posición deudora agregada puede ganar valor si la exposición a la moneda que se aprecia es positiva."
  ]),
  preguntas:[
    ["¿Por qué un activo puede revalorizarse sin ingreso financiero nuevo?","La cotización cambia el valor del saldo existente. La variación por precio o divisa se separa de las transacciones."],
    ["¿Qué omite la exposición neta agregada por moneda?","Los vencimientos y la distribución entre sectores. Dos posiciones opuestas pueden pertenecer a unidades sin acceso mutuo a liquidez."]
  ],
  test:[
    ["Un activo en divisa sube un 10 % y la divisa otro 10 % en euros. ¿Cuánto sube su valor en euros?",1,["20 %","Falta el producto cruzado."],["21 %","El factor es 1,1 al cuadrado."],["1 %","Es solo la interacción."],["0 %","Ambos cambios se refuerzan."]],
    ["Si el PIB nominal crece y la PIIN negativa queda fija, su ratio sobre PIB…",3,["Se hace más negativa","La base aumenta."],["Se vuelve positiva","El signo se conserva."],["Permanece constante","Cambió el denominador."],["Se acerca a cero","Cae la magnitud relativa."]]
  ]
},
{
  titulo:"Aportaciones bilaterales al cambio de competitividad",
  objetivo:"Descomponer un índice geométrico en contribuciones logarítmicas y recuperar su variación ordinaria.",
  modelo:[
    "Con apreciación al alza, el factor bilateral real es el factor de moneda extranjera por unidad nacional multiplicado por el cociente entre el crecimiento de precios nacionales y extranjeros. Usa índices de precios homogéneos y el mismo periodo para cada variación.",
    "Tomar logaritmos convierte el producto geométrico en suma. Con pesos fijos que suman uno, cada socio aporta su peso por el cambio logarítmico bilateral. La inflación nacional entra una sola vez en el agregado porque es común a todos.",
    "Multiplica los logaritmos por cien para expresarlos en puntos logarítmicos. Recupera la variación porcentual con 100 × [exp(suma de puntos/100) − 1]. Cuando cambian las ponderaciones, calcula enlaces por tramos. Un índice de nivel 110 solo indica distancia respecto de la base elegida."
  ],
  aplicacion:"Dos movimientos de signo opuesto",
  analisis:[
    ["Construye los factores","Un socio tiene factor real 1,10 y otro 1/1,10. Con pesos iguales sus logaritmos se compensan exactamente."],
    ["Cambia los pesos","Si el primer socio pesa 75 %, el factor agregado es la raíz de 1,10, aproximadamente 1,04881."],
    ["Contrasta la lectura","Una apreciación puede coincidir con mejores ventas gracias a calidad, composición o demanda exterior. Repite con costes laborales unitarios para estudiar sensibilidad al deflactor."]
  ],
  casos:taller(["Mercado dominante","Equilibrio","Mayor depreciación"],[[75],[50],[20]],w=>{
    const a=10*w/100-10*(1-w/100);
    return [`Dos socios registran cambios reales bilaterales de +10 y −10 puntos logarítmicos. El primero pesa ${w} %. Calcula la variación logarítmica y la porcentual del agregado.`,
      ["Puntos logarítmicos",a,"Pondera ambos cambios con signos opuestos."],["Variación ordinaria (%)",100*Math.expm1(a/100),"Divide los puntos entre cien antes de exponenciar."],
      "La suma ponderada es exacta en logaritmos.",
      `Las aportaciones son ${fmt(w/10)} y ${fmt(-(100-w)/10)} puntos logarítmicos.`,
      "Convierte la suma en factor mediante la exponencial y resta uno. Los cambios ordinarios y logarítmicos difieren salvo en cero."];
  }),
  preguntas:[
    ["¿Qué ocurre si inviertes la cotización sin cambiar la fórmula?","Cambias el signo del componente nominal. Debes invertir también el uso del factor para conservar la convención."],
    ["¿Para qué incorporar terceros mercados en los pesos?","Dos productores pueden competir intensamente en un destino aunque comercien poco entre ellos."]
  ],
  test:[
    ["Con pesos normalizados, ¿qué coeficiente recibe la inflación nacional común en la suma logarítmica?",0,["Uno","Los pesos suman uno."],["El número de socios","Duplicaría la inflación común."],["Cero","Solo se anula con idéntica inflación externa."],["El mayor peso","Todos participan."]],
    ["¿Qué factor bilateral compensa exactamente a 1,25 con pesos iguales?",2,["0,75","Compensa diferencias aritméticas."],["1,25","Refuerza la variación."],["0,80","Su producto es uno."],["0,25","Es la subida del primer factor."]]
  ]
},
{
  titulo:"Transmisión en frontera y precio de venta",
  objetivo:"Distinguir exposición contractual, respuesta del coste importado y traslado al cliente.",
  modelo:[
    "Separa la cuota de compras facturadas en moneda extranjera de la fracción del coste total que representan todas las importaciones. El producto de ambas cuotas mide la exposición inicial del coste cuando los contratos restantes se mantienen fijos en moneda local.",
    "Si la divisa se encarece un x y el proveedor reduce el precio en divisa una fracción r, el coste en moneda nacional cambia por (1 + x)(1 − r) − 1. Con cantidades constantes, multiplica ese cambio por la exposición inicial para hallar la variación del coste total.",
    "Supón que el distribuidor traslada una fracción del incremento monetario del coste a su precio. Divide los euros repercutidos por el precio original de venta. Igualar porcentaje de traslado y elasticidad del precio final ignoraría la diferencia entre coste y precio de partida."
  ],
  aplicacion:"De la factura al margen",
  analisis:[
    ["Lee el contrato","De 80 euros de coste, 40 se pagan en dólares. El dólar sube 10 % y el proveedor descuenta 5 %. La parte expuesta aumenta 4,5 %, es decir, 1,80 euros."],
    ["Reparte la subida","Si se traslada la mitad, un precio inicial de 100 pasa a 100,90. El margen unitario cae de 20 a 19,10."],
    ["Distingue horizontes","Tras renovar el contrato pueden cambiar descuentos, moneda, cantidades y proveedor. Estimar causalmente el traslado exige aislar perturbaciones simultáneas de costes y demanda."]
  ],
  casos:taller(["Margen absorbente","Traslado parcial","Traslado íntegro"],[[0],[50],[100]],r=>[
    `Precio de venta inicial 120 euros y coste 90, con 60 facturados en divisa. La divisa sube 20 % y el proveedor rebaja su precio en divisa 10 %. Repercutes el ${r} % del aumento monetario del coste. Sin impuestos ni otros cambios.`,
    ["Nuevo precio (€)",120+4.8*r/100,"Aplica la repercusión al aumento del coste expuesto."],["Margen unitario final (€)",25.2+4.8*r/100,"Resta el coste actualizado al precio nuevo."],
    "Combina el tipo de cambio y el descuento multiplicando factores.",
    "La parte expuesta se multiplica por 1,2 × 0,9 = 1,08. El coste total aumenta 4,80 euros.",
    `El precio incorpora ${fmt(4.8*r/100)} euros adicionales. El resto del incremento recae sobre el margen.`
  ]),
  preguntas:[
    ["¿Por qué la procedencia geográfica predice mal la exposición cambiaria?","Un proveedor puede facturar en la moneda del cliente o en una tercera moneda."],
    ["¿Cómo separar el efecto de una cobertura financiera?","Registraría el coste comercial y el resultado del instrumento por separado, con importes y vencimientos compatibles."]
  ],
  test:[
    ["Si las importaciones pesan el 40 % del coste y la mitad se factura en dólares, ¿qué parte del coste queda expuesta al dólar?",3,["40 %","Incluye otras monedas."],["50 %","Es la proporción dentro de las compras externas."],["90 %","Las cuotas están anidadas."],["20 %","Multiplica ambas proporciones."]],
    ["Si se repercute todo el incremento monetario del coste a igual volumen, ¿qué queda constante?",1,["El precio final","Aumenta con el coste."],["El margen en euros por unidad","Precio y coste aumentan por igual."],["El margen porcentual sobre ventas","Cambia su denominador."],["La factura en moneda nacional","Es el origen del incremento."]]
  ]
},
{
  titulo:"Protección efectiva con varios insumos",
  objetivo:"Hallar el arancel sobre el producto que compensa el encarecimiento de insumos y estudiar el signo de la protección.",
  modelo:[
    "Normaliza el precio mundial del producto a uno. Si los insumos importados representan cuotas aᵢ de ese precio, el valor añadido inicial por unidad es 1 − Σaᵢ. Suponemos que todo el consumo intermedio está incluido en esas cuotas.",
    "Con traslado íntegro y tecnología fija, el cambio de valor añadido es el arancel final t menos la suma de aᵢtᵢ. Dividir por el valor añadido inicial da la protección efectiva. La neutralidad se obtiene cuando t iguala la carga ponderada de insumos.",
    "El diferencial se amplifica al dividir por una base pequeña. Si cambian las cantidades, las exenciones o los márgenes de los proveedores, hay que reconstruir la cuenta de costes. La tasa mide un incentivo bajo supuestos específicos y deja fuera el efecto sobre consumidores."
  ],
  aplicacion:"Una planta con dos componentes",
  analisis:[
    ["Reconstruye el coste","Un producto de 100 requiere componentes de 50 y 30. El valor añadido inicial es 20."],
    ["Identifica la carga","Con derechos del 12 % y 10 %, el coste sube 6 + 3 = 9. El arancel neutral sobre el producto es 9 %."],
    ["Evalúa una reforma","Con arancel final del 6 %, el valor añadido cae de 20 a 17. La protección efectiva es −15 % aunque el producto esté gravado."]
  ],
  casos:taller(["Protección negativa","Neutralidad","Escalada"],[[4],[8],[14]],t=>[
    `Precio mundial 100 euros. Usa componentes de 40 y 20 euros gravados al 15 % y al 10 %. El producto final soporta un ${t} %. Traslado íntegro y cantidades fijas.`,
    ["VAB protegido (€)",32+t,"Resta al precio protegido ambos costes con derechos."],["Protección efectiva (%)",100*(t-8)/40,"Compara el nuevo VAB con los 40 euros iniciales."],
    "Los derechos sobre componentes suman ocho euros.",
    `El precio interior es ${100+t} y los componentes pasan a 46 y 22 euros. La variación del VAB es ${t-8} euros.`,
    "El porcentaje se calcula sobre el VAB sin protección. Usar el precio bruto infravaloraría la magnitud del efecto."
  ]),
  preguntas:[
    ["¿Qué cambia si se devuelve todo el derecho de un componente?","Su carga efectiva se anula bajo devolución completa sin costes ni retrasos. Baja el arancel final neutral."],
    ["¿Por qué se exige valor añadido inicial positivo para esta interpretación?","Con base cero la tasa no existe y con base negativa se invierte la lectura del signo."]
  ],
  test:[
    ["Un insumo pesa 60 % del precio mundial y paga 10 %. Si es el único, ¿cuál es el arancel final neutral?",2,["10 %","Es el arancel del insumo."],["4 %","Pondera por la cuota de VAB."],["6 %","La carga es 0,6 por 0,1."],["16 %","No se suman los porcentajes."]],
    ["¿Qué aumenta al reducirse el VAB inicial manteniendo fija una ganancia positiva en euros?",0,["La tasa efectiva","Se divide por una base menor."],["El arancel legal necesariamente","Puede seguir igual."],["La ganancia monetaria","Se ha mantenido fija."],["El número de insumos","No se deduce."]]
  ]
},
{
  titulo:"Arancel observado y composición de las compras",
  objetivo:"Separar variaciones de los tipos legales y cambios de pesos en el arancel medio.",
  modelo:[
    "El arancel medio ponderado suma el tipo de cada línea multiplicado por su cuota de importación. Los pesos responden a precios, demanda y al propio arancel. Una barrera que elimina compras deja de influir en la media corriente.",
    "Para aislar un cambio normativo, aplica los tipos nuevos a las cuotas iniciales. La diferencia respecto de la media inicial es el efecto de tipos. La diferencia entre la media final y esa cesta intermedia recoge la composición valorada a tipos finales.",
    "El resultado depende del orden de sustitución. La carga recaudada sobre el valor importado puede diferir por exenciones, preferencias y regímenes especiales. Si hay derechos específicos en euros por kilo, construir equivalentes porcentuales requiere valores unitarios comparables."
  ],
  aplicacion:"Una media que baja tras una subida",
  analisis:[
    ["Forma la base","Dos líneas pesan la mitad y pagan 0 % y 20 %. La media es 10 %."],
    ["Congela la cesta","Si el segundo tipo sube al 30 %, la media a pesos iniciales pasa al 15 %. La política aporta cinco puntos."],
    ["Actualiza las cuotas","Si la segunda línea cae al 20 % de las compras, la media observada baja al 6 %. La composición resta nueve puntos. La caída neta de cuatro puntos no identifica una liberalización."]
  ],
  casos:taller(["Desplazamiento","Pesos fijos","Mayor presencia"],[[10],[40],[70]],p=>[
    `La línea A pesa inicialmente 40 % y su tipo pasa del 10 al 25 %. La línea B sigue exenta. A termina con cuota del ${p} %. Calcula el efecto de tipos a pesos iniciales y el de composición a tipos finales.`,
    ["Tipos (puntos porcentuales)",6,"Pondera los quince puntos de subida por la cuota antigua."],["Composición (puntos porcentuales)",(p-40)/4,"Aplica el 25 % a la variación de cuota."],
    "Construye tres medias consecutivas cambiando primero el tipo.",
    `La media inicial es 4 %, la intermedia 10 % y la final ${fmt(p/4)} %. Resta medias consecutivas.`,
    "Los componentes deben explicar toda la diferencia. Una contracción de la línea gravada compensa parte o toda la subida."
  ]),
  preguntas:[
    ["¿Qué comparabilidad exige una cesta fija entre dos nomenclaturas?","Una correspondencia de líneas y una regla explícita para aperturas, fusiones y productos nuevos."],
    ["¿Por qué varía el equivalente porcentual de un derecho fijo por kilo?","Su denominador es el precio por kilo. Al bajar el precio, aumenta la carga relativa del mismo derecho."]
  ],
  test:[
    ["¿Qué media puede dejar de reflejar una línea prohibitiva sin compras?",1,["La simple con todas las líneas","Cada línea conserva su peso."],["La de pesos corrientes","La línea recibe peso cero."],["La de pesos iniciales positivos","La línea sigue ponderando."],["La media simple de techos","Usa compromisos y no flujos."]],
    ["Un derecho de 2 euros por kilo sobre un valor de 8 euros por kilo equivale a…",3,["4 %","Invierte el cociente."],["16 %","Multiplica magnitudes."],["20 %","Usa el precio con derecho incluido."],["25 %","Se divide dos entre ocho."]]
  ]
},
{
  titulo:"Riesgos comunes entre proveedores",
  objetivo:"Medir la concentración por corredor y explicar qué cobertura adicional exige depender de una misma ruta.",
  modelo:[
    "Si dos orígenes con cuotas a y b comparten una ruta que puede cerrarse por completo, agruparlos eleva su contribución al HHI desde a² + b² hasta (a + b)². La diferencia es 2ab. El cálculo exige que los grupos de rutas sean disjuntos.",
    "Para un proveedor que reparte sus envíos entre varias rutas, distribuye primero su volumen. Las cuotas de corredor se obtienen sumando las partes asignadas a cada uno. Si los mismos envíos atraviesan varios puntos críticos en serie, modela la unión de los cortes para evitar duplicidades.",
    "En un balance agregado, la necesidad de reserva es el volumen interrumpido menos las entregas alternativas utilizables, con mínimo cero. Una reserva suficiente en volumen puede llegar tarde. Para verificar continuidad, acumula déficits por fecha y compara el máximo con las existencias iniciales y la capacidad de retirada."
  ],
  aplicacion:"Proveedores distintos, una terminal",
  analisis:[
    ["Mide por empresa","Tres suministradores aportan 40, 35 y 25 %. El HHI de empresas es 0,345."],
    ["Agrupa la ruta común","Los dos primeros usan la misma terminal. El índice por ruta es 0,75² + 0,25² = 0,625. La diferencia de 0,28 coincide con 2 × 0,40 × 0,35."],
    ["Simula el cierre","Con consumo diario de 100, perder esa terminal durante cuatro días elimina 300 unidades. Una entrega adicional de 80 al inicio del último día reduce la necesidad acumulada a 220 al cierre, pero al final del tercer día ya se necesitaban 225."]
  ],
  casos:taller(["Concentración moderada","Ruta dominante","Cuotas iguales en la ruta"],[[20,30],[50,30],[40,40]],(a,b)=>[
    `Tres orígenes aportan ${a} %, ${b} % y ${100-a-b} %. Los dos primeros comparten terminal y el tercero utiliza otra. Calcula ambos índices en escala de cero a uno.`,
    ["HHI por origen",(a*a+b*b+(100-a-b)**2)/10000,"Eleva al cuadrado cada una de las tres cuotas."],["HHI por terminal",((a+b)**2+(100-a-b)**2)/10000,"Agrupa antes de elevar al cuadrado."],
    "El aumento del índice es dos veces el producto de las cuotas que se agrupan.",
    `La primera terminal concentra ${a+b} % y la segunda ${100-a-b} %. Convierte a tanto por uno.`,
    `El HHI de terminales supera al de orígenes en ${fmt(2*a*b/10000)}. Ese incremento mide concentración compartida, no probabilidad de cierre.`
  ]),
  preguntas:[
    ["¿Qué información permite estimar el máximo déficit acumulado?","Consumo, entregas, existencias iniciales y límites de retirada por día, junto con los plazos de reposición."],
    ["¿Qué error supone sumar los volúmenes expuestos a dos estrechos consecutivos?","Se contarían dos veces las cargas que atraviesan ambos. Hay que restar su intersección."]
  ],
  test:[
    ["Al agrupar dos cuotas positivas en una ruta común, el HHI…",0,["Aumenta","Aparece el término cruzado positivo."],["Disminuye siempre","Hay menos grupos independientes."],["Sigue igual","Cambian los cuadrados."],["Se hace necesariamente uno","Puede haber otras rutas."]],
    ["Si el déficit acumulado llega a 70 y termina en 40, ¿qué reserva mínima evita faltantes con retirada libre y máximo acumulado de 70?",2,["Cuarenta","Solo cubre el saldo final."],["Treinta","Es la recuperación posterior."],["Setenta","Cubre el máximo de la trayectoria."],["Ciento diez","Suma saldos acumulados."]]
  ],
  proyecto,fuentes:fuentes25
}
];
