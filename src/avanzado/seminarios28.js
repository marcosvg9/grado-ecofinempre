import {taller} from "./tallerAplicado.js";
import {fmt} from "./comun.js";
import proyecto,{fuentes28} from "./proyecto28.js";

export default [
{
  titulo:"¿Cuándo deja de responder la construcción al precio?",
  objetivo:"Resolver un equilibrio con desplazamientos simultáneos de demanda y oferta y un límite físico de producción.",
  modelo:[
    "Mide los cambios de cantidad q y precio p en puntos logarítmicos, cien veces el logaritmo del cociente final sobre inicial. Con demanda q = d − εp y oferta q = s + ηp, d y s desplazan las curvas. Las elasticidades ε en valor absoluto y η son positivas.",
    "Igualar cantidades da p = (d − s)/(ε + η). Sustituye para recuperar q. Que suban precio y cantidad puede ser compatible con un aumento de costes si la demanda se desplaza lo suficiente.",
    "Si el máximo cambio de cantidad es K, compara K con la cantidad sin restricción. Cuando el techo vincula, q = K y el precio se obtiene de la demanda. La diferencia respecto al precio mínimo de oferta a esa cantidad refleja escasez en el modelo."
  ],
  aplicacion:"Licencias limitadas a corto plazo",
  analisis:[
    ["Sin límite","Con d = 12, s = −3, ε = 1 y η = 2, el precio aumenta 5 puntos logarítmicos y la cantidad 7."],
    ["Aplica el límite","Si K = 4, la demanda absorbe el máximo a p = 8. La oferta sin techo querría crecer 13."],
    ["Recupera unidades","El aumento exacto de precio es 100 × (exp(0,08) − 1) ≈ 8,33 %. Los puntos logarítmicos son una aproximación al porcentaje."]
  ],
  casos:taller(["Suelo holgado","Techo activo","Costes al alza"],[[12,0,10],[18,3,7],[9,-6,6]],(d,s,k)=>[
    `En puntos logarítmicos, demanda q = ${d} − p y oferta q = (${s}) + 2p, limitada a q ≤ ${k}. Calcula el crecimiento de cantidad sin límite y el de precio con límite.`,
    ["Cantidad libre (puntos log)",(2*d+s)/3,"Iguala las curvas y sustituye el precio en la demanda."],
    ["Precio final (puntos log)",d-Math.min(k,(2*d+s)/3),"Resta a la demanda autónoma la cantidad factible."],
    "Comprueba si se alcanza el techo antes de aplicarlo.",
    `El precio libre es (${d} − (${s}))/3. La cantidad libre vale ${(2*d+s)/3}.`,
    `La cantidad efectiva es ${Math.min(k,(2*d+s)/3)} y el precio queda en ${d-Math.min(k,(2*d+s)/3)}.`
  ]),
  preguntas:[
    ["¿Por qué puede ser mayor la elasticidad a cinco años?","En ese plazo pueden tramitarse licencias, urbanizar suelo y finalizar proyectos. A meses vista gran parte de la capacidad ya está decidida."],
    ["¿Cómo distinguirías empíricamente un techo de una oferta poco elástica?","Buscaría evidencia de capacidad agotada y compararía respuestas ante cambios exógenos en el límite en mercados comparables, vigilando anticipación y desplazamientos."]
  ],
  test:[
    ["Con techo estrictamente vinculante, un pequeño aumento de demanda eleva…",2,["Solo la cantidad","La cantidad está acotada."],["Ambas variables","Sigue vinculando."],["Solo el precio","La demanda se ajusta al máximo."],["Solo la capacidad","La capacidad es exógena."]],
    ["Si ambos desplazamientos son de 6 puntos y el techo es holgado, el precio cambia…",1,["6 puntos","Es el cambio de cantidad."],["Cero","Se cancelan en el numerador."],["12 puntos","Importa la diferencia."],["Según el techo","Está inactivo."]]
  ]
},
{
  titulo:"¿Qué restricción impide cerrar la compra?",
  objetivo:"Separar la falta de ahorro previo del límite de cuota y calcular la liquidez necesaria.",
  modelo:[
    "Considera un precio P, una financiación máxima sobre el precio de fracción l y una cuota máxima M tras descontar otras deudas. Si cada mil euros prestados exigen a euros al mes, el préstamo máximo es el menor entre lP y 1000M/a.",
    "Si los gastos iniciales son una fracción g del precio y se pagan al contado, los fondos propios mínimos son (1 + g)P menos el préstamo máximo. La brecha de liquidez es el exceso positivo de esos fondos sobre el ahorro utilizable.",
    "Un plazo mayor puede relajar la cuota. Si el préstamo ya está limitado por la garantía, esa ampliación deja intacta la entrada mínima. Los límites de los ejercicios son supuestos de aula y dependen de la valoración que se tome como garantía."
  ],
  aplicacion:"Dos hogares ante un piso de 200.000 euros",
  analisis:[
    ["Garantía","Con un máximo del 80 %, el banco del ejemplo presta hasta 160.000 €. Los gastos supuestos del 8 % suman 16.000 €."],
    ["Ingresos","A 5 € por mil, un hogar con 700 € de cuota disponible alcanza 140.000 €. Otro con 900 € llega al límite de garantía."],
    ["Liquidez","El primero necesita 76.000 € y el segundo 56.000 €. Con 60.000 € disponibles solo el segundo cubre el desembolso."]
  ],
  casos:taller(["Ingresos ajustados","Garantía activa","Coincidencia"],[[650,65],[950,50],[800,60]],(m,h)=>[
    `Precio de 200 mil €, gastos al contado del 8 %, financiación máxima del 80 % y cuota de 5 € por mil. Se dispone de ${m} € mensuales y ${h} mil € ahorrados. Responde en miles de euros.`,
    ["Préstamo máximo (miles €)",Math.min(160,m/5),"Compara el límite por garantía y el de cuota."],
    ["Ahorro adicional (miles €)",Math.max(0,216-Math.min(160,m/5)-h),"Descuenta préstamo y ahorro de la factura completa. Usa cero si sobra."],
    "Trabaja con 216 mil euros de desembolso total.",
    `La cuota permite ${m/5} mil y la garantía 160 mil. Se elige el menor.`,
    `Los fondos exigidos son ${216-Math.min(160,m/5)} mil. Tras aplicar el ahorro faltan ${Math.max(0,216-Math.min(160,m/5)-h)} mil.`
  ]),
  preguntas:[
    ["¿Qué cambia si el porcentaje financiable se aplica al menor de precio y tasación?","Una tasación inferior reduce el límite de garantía. Si queda por debajo del límite por cuota, hay que aportar más fondos."],
    ["¿Puede mejorar la ratio de cuota mensual y empeorar el acceso?","Una bajada de tipos puede reducir la cuota mientras el precio sube. A porcentaje financiado fijo crece la entrada exigida."]
  ],
  test:[
    ["Si solo vincula la cuota, elevar ligeramente el porcentaje máximo financiable…",0,["Deja igual el préstamo máximo","Sigue mandando la renta."],["Reduce el préstamo","Relaja una restricción."],["Elimina los gastos","Se pagan al contado."],["Eleva siempre el préstamo","La cuota sigue limitando."]],
    ["Con un coste mensual de 6 € por mil, liberar 60 € mensuales amplía el límite por ingresos en…",3,["360 €","Se multiplicó en vez de dividir."],["60.000 €","Se omitió el factor seis."],["1000 €","Costaría seis euros."],["10.000 €","Diez miles a seis euros cada uno."]]
  ],
  proyecto,fuentes:fuentes28
},
{
  titulo:"¿Por qué falla la vuelta de logaritmos a euros?",
  objetivo:"Reconstruir precios medios hedónicos con factores de retransformación distintos por periodo.",
  modelo:[
    "En una regresión de logaritmos del precio, la exponencial de la media condicional del logaritmo da una media geométrica. Para obtener la media aritmética se necesita también la esperanza condicional de la exponencial del error.",
    "El método de Duan aproxima ese factor promediando exponenciales de residuos. Aplicar un factor común presupone que representa la distribución del error en los perfiles que se predicen. Con dispersión cambiante conviene estimarlo por grupos con tamaño suficiente.",
    "Para comparar el mismo perfil en dos fechas, multiplica la ratio de medias geométricas por el cociente de factores final e inicial. Un índice de medias geométricas y uno de expectativas en euros responden a preguntas diferentes."
  ],
  aplicacion:"La dispersión también cambia",
  analisis:[
    ["Predice","Para el mismo piso, las predicciones geométricas pasan de 180 a 189 mil euros. El crecimiento es del 5 %."],
    ["Corrige","Con factores de 1,02 y 1,04, las medias estimadas son 183,60 y 196,56 mil."],
    ["Compara","La variación aritmética alcanza el 7,06 %. Se debe comprobar que los residuos de cada periodo representan viviendas comparables."]
  ],
  casos:taller(["Mayor dispersión","Estabilidad","Compresión"],[[210,1.08],[220,1.05],[204,1.01]],(v,f)=>[
    `Para un perfil fijo, las predicciones geométricas pasan de 200 a ${v} mil €. Los factores de Duan son 1,05 y ${fmt(f)}. Calcula la media aritmética final y su variación respecto a la media aritmética inicial.`,
    ["Media final (miles €)",v*f,"Multiplica la predicción final por el factor final."],
    ["Variación (%)",100*(v*f/210-1),"Corrige también la base."],
    "La base corregida es 200 × 1,05.",
    `La nueva media es ${v} × ${fmt(f)} = ${fmt(v*f)} mil euros.`,
    `Divide entre 210, resta uno y pasa a porcentaje para obtener ${fmt(100*(v*f/210-1))} %.`
  ]),
  preguntas:[
    ["¿Cuándo se cancela el factor en la variación de un perfil?","Cuando coincide en las dos fechas. Sigue siendo necesario para estimar cada nivel en euros."],
    ["¿Por qué evitar predecir un ático de lujo en una zona donde solo se observan estudios?","El perfil queda fuera del soporte observado. Tanto la función hedónica como la distribución residual se estarían extrapolando."]
  ],
  test:[
    ["¿Qué se promedia para calcular el factor de Duan?",1,["Los residuos","Su media puede ser cero."],["Las exponenciales de los residuos","Recuperan el componente multiplicativo."],["Los precios sin ajustar","Mezclan perfiles."],["Los logaritmos del tiempo","No miden el error."]],
    ["Con predicción geométrica constante y factor creciente, la media aritmética estimada…",2,["Cae","El factor multiplica."],["Es constante","Cambió el factor."],["Aumenta","El precio es positivo."],["Se hace negativa","Ambos términos son positivos."]]
  ]
},
{
  titulo:"¿A qué precio de reventa se igualan comprar y alquilar?",
  objetivo:"Calcular un umbral de reventa mediante flujos incrementales descontados a dos años.",
  modelo:[
    "Compara viviendas que prestan el mismo servicio. Comprar con recursos propios exige un desembolso inicial P. Al final de cada año el propietario evita el alquiler R y paga costes específicos C. El ahorro anual neto es A = R − C.",
    "Con tasa anual r, al final del segundo año la compra habrá recuperado A(1 + r) + A más la reventa neta S. Para igualar la alternativa de invertir los fondos iniciales, S debe alcanzar P(1 + r)² − A(2 + r).",
    "Si vender cuesta una proporción f del precio de salida, divide S por 1 − f para hallar el precio bruto exigido. Trabaja con flujos y tasa coherentes en inflación. El descuento ya recoge el coste de oportunidad financiero."
  ],
  aplicacion:"Una estancia breve",
  analisis:[
    ["Capitaliza","Con 150 mil de desembolso y un 4 %, la alternativa acumula 162,24 mil."],
    ["Resta ahorros","Si el ahorro anual es 7 mil, los dos flujos valen 14,28 mil en la fecha de venta."],
    ["Exige una salida","Faltan 147,96 mil netos. Si vender absorbe el 3 %, hay que obtener 152,54 mil brutos."]
  ],
  casos:taller(["Sin comisión","Intermediación","Renta alta"],[[6,0],[6,4],[10,5]],(a,f)=>[
    `La compra al contado requiere 200 mil € hoy. Durante dos años ahorras ${a} mil netos al final de cada año. Tasa anual del 5 % y comisión de venta del ${f} %. Calcula la reventa de indiferencia.`,
    ["Reventa neta (miles €)",220.5-2.05*a,"Acumula todo en el segundo año."],
    ["Precio bruto (miles €)",(220.5-2.05*a)/(1-f/100),"El vendedor conserva una fracción del precio."],
    "Solo el primer ahorro devenga intereses.",
    `Los 200 mil se convierten en 220,50. Resta ${fmt(a*2.05)} para obtener ${fmt(220.5-2.05*a)} mil netos.`,
    `Divide el neto por ${fmt(1-f/100)}. El precio necesario asciende a ${fmt((220.5-2.05*a)/(1-f/100))} mil.`
  ]),
  preguntas:[
    ["¿Cómo introducirías una derrama al final del primer año?","Reduciría el ahorro de ese año y elevaría la reventa neta necesaria en la derrama capitalizada un periodo."],
    ["¿Por qué distinguir una reforma de mantenimiento de una mejora?","Ambas generan pagos, pero la mejora puede alterar el servicio y el precio de reventa. Habría que ajustar el comparable de alquiler."]
  ],
  test:[
    ["¿Qué flujo se capitaliza un año al comparar en la fecha 2?",3,["El desembolso inicial","Se capitaliza dos."],["La venta","Es contemporánea."],["El segundo alquiler evitado","Es contemporáneo."],["El primer ahorro anual","Transcurre un año."]],
    ["Si se necesitan 190 mil netos y vender cuesta el 5 %, el precio mínimo es…",0,["200 mil","El 95 % son 190."],["199,5 mil","Añadir el 5 % al neto queda corto."],["180,5 mil","Descuenta dos veces."],["190 mil","Falta la comisión."]]
  ]
},
{
  titulo:"¿Qué parte del valor depende de la venta futura?",
  objetivo:"Valorar rentas transitorias y una salida basada en el ingreso operativo del año siguiente.",
  modelo:[
    "El ingreso operativo neto parte de la renta potencial, descuenta vacancia e impagos y resta gastos de explotación. En el ejemplo se omiten inversiones adicionales, impuestos personales y financiación.",
    "Si se vende al cerrar el año 2 tras cobrar su renta, el comprador recibe desde el año 3. Con una tasa de capitalización de salida k, el valor terminal es el ingreso estabilizado del año 3 dividido por k. Se descuenta dos años.",
    "La rentabilidad exigida para descontar los flujos y la tasa de salida cumplen funciones distintas. Bajo crecimiento perpetuo constante g y riesgo estable, k = r − g requiere r mayor que g. Una salida tomada de comparables exige revisar su riesgo y crecimiento."
  ],
  aplicacion:"Estabilización de un edificio",
  analisis:[
    ["Proyecta","Los ingresos netos son 8 y 10 mil en años 1 y 2. Para el tercero se prevén 11 mil."],
    ["Vende","Capitalizar 11 al 5 % da 220 mil. En el año 2 se reciben en total 230 mil."],
    ["Actualiza","Con descuento del 10 %, el valor actual es 8/1,1 + 230/1,21 = 197,36 mil. La salida representa más del 90 % del valor."]
  ],
  casos:taller(["Rentabilidad exigente","Mercado estable","Mayor renta"],[[12,8],[12,6],[15,5]],(y,k)=>[
    `Ingresos netos de 9, 10 y ${y} mil € para los tres primeros años. Se vende al final del segundo a una tasa de salida del ${k} %. Descuenta al 10 % anual. Sin gastos de venta.`,
    ["Venta (miles €)",y*100/k,"Capitaliza el ingreso del año 3."],
    ["Valor actual (miles €)",9/1.1+(10+y*100/k)/1.21,"Suma el ingreso del año 2 a la venta y descuenta ambos."],
    "El primer cobro se descuenta solo un periodo.",
    `La venta vale ${y} / ${fmt(k/100)} = ${y*100/k} mil.`,
    `Actualiza 9/1,1 + ${10+y*100/k}/1,21 = ${fmt(9/1.1+(10+y*100/k)/1.21)} mil.`
  ]),
  preguntas:[
    ["¿Qué sesgo introduce sumar el ingreso del tercer año a la venta en este cálculo?","Se cuenta dos veces un flujo que corresponde al comprador y ya sustenta el precio terminal."],
    ["¿Cómo mostrarías la fragilidad de una valoración dominada por el valor terminal?","Presentaría el peso descontado de la salida y una tabla variando conjuntamente renta estabilizada y tasa de capitalización."]
  ],
  test:[
    ["Si k sube del 4 al 5 % con renta fija, la venta prevista cae…",2,["1 %","Es el cambio en puntos del tipo."],["25 %","Es el aumento relativo de k."],["20 %","El valor se multiplica por 4/5."],["5 %","Es el tipo final."]],
    ["¿Qué se resta para obtener el ingreso operativo del inmueble antes de deuda?",1,["El principal amortizado","Es financiación."],["Los gastos ordinarios de gestión","Son costes de explotación."],["Los dividendos","Son distribuciones."],["El precio del terreno","Es adquisición de un activo."]]
  ]
},
{
  titulo:"¿Quién absorbe el retraso de una promoción?",
  objetivo:"Actualizar cobros y pagos por separado y medir la pérdida de valor residual del suelo.",
  modelo:[
    "El valor máximo del suelo pagadero hoy es el valor actual de los cobros previstos menos los pagos distintos del suelo. A ese precio el valor actual neto del proyecto se anula con la rentabilidad exigida empleada.",
    "Un retraso desplaza algunos flujos y mantiene otros. Demorar un cobro un año reduce su valor presente en su antiguo valor actual multiplicado por r/(1 + r). Si se aplaza simultáneamente un pago, el ahorro financiero compensa parte de la pérdida.",
    "Un residual negativo indica que ni una cesión gratuita basta bajo esos supuestos. Si el suelo ya se compró, decide la continuidad con flujos evitables y el valor de su mejor uso alternativo. Evita duplicar una misma prima de riesgo en el margen y en la tasa."
  ],
  aplicacion:"Licencia pendiente",
  analisis:[
    ["Sitúa los pagos","Se pagan 20 mil hoy y 110 mil en un año. Al 10 % suman 120 mil actuales."],
    ["Fecha prevista","Se cobran 242 mil en dos años. Valen hoy 200 mil, dejando 80 mil para el solar."],
    ["Un año más","Sin mover pagos, el cobro vale ahora 181,82 mil y el residual cae a 61,82 mil. Al comprador del suelo le interesa saber si también puede aplazar la obra."]
  ],
  casos:taller(["Margen amplio","Equilibrio inicial","Sobrecoste"],[[363,110],[242,198],[242,220]],(v,c)=>[
    `Gastos de 20 mil € hoy y obra de ${c} mil al final del año 1. La venta por ${v} mil se prevé al final del año 2. Descuenta al 10 %. Halla el residual hoy y vuelve a calcularlo si solo la venta se retrasa al año 3.`,
    ["Residual inicial (miles €)",v/1.21-20-c/1.1,"Actualiza la obra un año y la venta dos."],
    ["Tras el retraso (miles €)",v/1.331-20-c/1.1,"Solo cambia el descuento de la venta."],
    "Conserva el signo aunque el proyecto resulte inviable.",
    `Los costes actuales suman ${fmt(20+c/1.1)} mil. La venta inicial vale ${fmt(v/1.21)} mil hoy.`,
    `El nuevo residual es ${v}/1,331 − ${fmt(20+c/1.1)} = ${fmt(v/1.331-20-c/1.1)} mil.`
  ]),
  preguntas:[
    ["¿Cómo cambia el residual si el coste de obra aumenta 11 mil pagaderos en un año al 10 %?","Cae 10 mil hoy, manteniendo el resto fijo."],
    ["¿Qué diferencia hay entre el retraso de una venta acordada y el aplazamiento voluntario de una promoción?","El segundo puede permitir incorporar nueva información y renunciar a construir. Ese derecho de decisión requiere valorar la opción de esperar."]
  ],
  test:[
    ["Al máximo precio residual y sin otros pagos, el VAN del promotor es…",0,["Cero","La tasa ya exige rentabilidad."],["El coste de obra","Ya se dedujo."],["La venta","Ignora pagos y tiempo."],["Siempre negativo","El residual iguala valores actuales."]],
    ["Con tipo positivo, aplazar solo un pago de cuantía fija hace que el residual…",3,["Disminuya","El pago pesa menos."],["Se anule","Depende del resto."],["Sea idéntico","El calendario importa."],["Aumente","Cae el coste actualizado."]]
  ]
},
{
  titulo:"¿Cuántas viviendas rotan aunque la vacancia no cambie?",
  objetivo:"Distinguir flujos brutos, variación neta y equilibrio de ocupación en un parque cerrado.",
  modelo:[
    "Considera un parque fijo N con dos estados, ocupado y vacante disponible. Si V viviendas empiezan vacantes, una fracción a de las ocupadas se vacía y una fracción b de las vacantes se ocupa. Cada vivienda se clasifica al principio y al final del periodo.",
    "El stock final es V + a(N − V) − bV. Con tasas constantes y a + b positivo, la proporción estacionaria es a/(a + b). La distancia a ella se multiplica por 1 − a − b en cada periodo. Hay convergencia si su valor absoluto es menor que uno.",
    "Un saldo nulo puede ocultar mucha rotación. Para aplicar el modelo separa las altas por construcción, bajas por demolición y pasos a uso estacional. Si se observan solo dos cortes, los cambios intermedios que se revierten quedan ocultos."
  ],
  aplicacion:"Una bolsa de alquiler de 1000 viviendas",
  analisis:[
    ["Cuenta las entradas","Con 100 vacantes, el 4 % de 900 ocupadas libera 36 viviendas."],
    ["Cuenta las salidas","El 36 % de 100 vacantes absorbe otras 36. Hay 72 viviendas que cambian de estado."],
    ["Comprueba","La vacancia sigue en el 10 %, que coincide con 4/(4 + 36). Una foto del stock pierde las transiciones."]
  ],
  casos:taller(["Absorción rápida","Mercado estable","Más salidas de hogares"],[[2,30],[4,36],[6,14]],(a,b)=>[
    `De 1000 viviendas, 100 inician el año vacantes. Se vacía el ${a} % de las ocupadas y se ocupa el ${b} % de las vacantes iniciales. Mantén constantes las tasas y el parque.`,
    ["Vacantes finales (viviendas)",100+9*a-b,"Aplica cada transición a su población de origen."],
    ["Vacancia estacionaria (%)",100*a/(a+b),"Iguala los dos flujos a largo plazo."],
    "Las tasas de transición usan denominadores distintos.",
    `Entran ${9*a} y salen ${b}. El siguiente stock es ${100+9*a-b}.`,
    `En equilibrio el porcentaje vacante es 100 × ${a}/${a+b} = ${fmt(100*a/(a+b))} %.`
  ]),
  preguntas:[
    ["¿Qué ocurre al duplicar ambas tasas si siguen siendo factibles y el parque parte del equilibrio?","La fracción estacionaria queda igual y se duplican los flujos entre estados."],
    ["¿Por qué una segunda residencia puede exigir un tercer estado?","Puede pasar meses sin ocupantes y permanecer fuera del mercado. Mezclarla con la oferta disponible altera la interpretación de la absorción."]
  ],
  test:[
    ["¿Qué dato permite medir la transición individual de vacante a ocupada?",1,["Dos totales nacionales","Solo informan del saldo."],["Registros enlazados de las mismas viviendas","Permiten seguir el estado inicial y final."],["La renta media","Es un precio."],["Las licencias","Informan sobre posibles altas."]],
    ["Si a + b = 1 en proporciones y las tasas son constantes, la fracción estacionaria se alcanza…",2,["Nunca","Se anula la distancia."],["En diez periodos","No hay tal retardo."],["En un periodo","El multiplicador de la distancia es cero."],["Solo con parque creciente","El modelo fija el parque."]]
  ]
},
{
  titulo:"¿Cómo se estima el servicio que produce una vivienda propia?",
  objetivo:"Construir una estimación estratificada de alquiler imputado y conciliar producción, VAB y consumo final.",
  modelo:[
    "Una vivienda ocupada por su propietario presta un servicio de alojamiento. Para estimarlo por equivalencia de alquiler, agrupa viviendas comparables por ubicación, superficie y calidad. Asigna a cada grupo una renta de mercado mensual homogénea, excluyendo suministros facturados por separado.",
    "Multiplica esa renta por los meses de servicio de las viviendas propias de cada estrato. Suma para obtener la producción imputada y su contrapartida en consumo final del hogar productor. El alquiler medio de los inquilinos puede ponderar los estratos de forma distinta.",
    "Resta los consumos intermedios propios de la actividad arrendadora para obtener el VAB. El consumo de capital fijo se deduce después para pasar a valor añadido neto. La adquisición del activo y la amortización del principal hipotecario quedan fuera del flujo de servicios."
  ],
  aplicacion:"Dos tamaños de vivienda",
  analisis:[
    ["Estratifica","Durante todo el año, 60 viviendas pequeñas tienen alquiler comparable de 500 € y 40 grandes de 900 €."],
    ["Expande","Se imputan 12 × (60 × 500 + 40 × 900) = 792.000 €. Usar una media simple de 700 daría 840.000 €."],
    ["Concilia","Con 92.000 € de consumos intermedios, el VAB es 700.000 €. El consumo final imputado sigue valorado en 792.000 €."]
  ],
  casos:taller(["Predominan las pequeñas","Mezcla equilibrada","Más superficie"],[[80,84],[50,96],[20,108]],(n,c)=>[
    `De 100 viviendas propias en servicio todo el año, ${n} son pequeñas y el resto grandes. Rentas mensuales comparables de 500 y 900 € respectivamente. Los consumos intermedios anuales son ${c} mil €. Responde en miles de euros.`,
    ["Consumo final imputado (miles €)",1080-4.8*n,"Pondera las rentas mensuales y anualiza."],
    ["VAB (miles €)",1080-4.8*n-c,"Descuenta los consumos intermedios de la producción."],
    "Cada pequeña genera 6 mil y cada grande 10,8 mil al año.",
    `La producción imputada es ${n} × 6 + ${100-n} × 10,8 = ${1080-4.8*n} mil. Coincide con el consumo final de estos servicios.`,
    `Al restar ${c} mil se obtiene un VAB de ${1080-4.8*n-c} mil euros.`
  ]),
  preguntas:[
    ["¿Qué comprobarías si apenas hay alquileres comparables en un estrato rural?","Revisaría cobertura y representatividad, probaría estratos próximos con ajustes explícitos y contrastaría la sensibilidad con una estimación por costes de uso."],
    ["¿Cómo aislarías el efecto del cambio de composición del parque sobre el servicio medio?","Mantendría fijos los alquileres por estrato y cambiaría solo los pesos de los meses de servicio. Documentaría el periodo de valoración."]
  ],
  test:[
    ["¿Qué pondera las rentas de referencia al estimar la producción imputada de vivienda propia?",3,["Las compraventas","Miden transacciones del activo."],["Las hipotecas","Excluyen viviendas sin deuda."],["Solo los contratos de alquiler","Su distribución puede ser distinta."],["Los meses de servicio de las viviendas propias","Recogen cantidad y duración."]],
    ["Con producción de 500, consumos intermedios de 70 y consumo de capital fijo de 40, el VAB es…",0,["430","Se restan 70."],["390","Es el valor añadido neto."],["460","Solo se restó depreciación."],["500","Es la producción."]]
  ]
}
];
