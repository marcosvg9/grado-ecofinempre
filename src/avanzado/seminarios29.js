import {taller} from "./tallerAplicado.js";
import {fmt} from "./comun.js";
import proyecto,{fuentes29} from "./proyecto29.js";

const mediaLog=(a,b)=>a*b===1 ? 100 : 100*(a*b-1)/Math.log(a*b);

export default [
{
  titulo:"¿Cuánta generación se pierde por averías y por vertidos?",
  objetivo:"Reconstruir la producción potencial y distinguir restricciones internas y de red.",
  modelo:[
    "Para atribuir pérdidas, empieza con la producción que habría permitido el recurso disponible con todas las máquinas operativas. Esta referencia puede ser inferior al máximo de placa incluso en ausencia de averías.",
    "Si la indisponibilidad elimina una fracción u de esa energía y la red recorta una fracción v de la restante, la entrega equivale al potencial por (1 − u)(1 − v). Sumar las dos fracciones exagera la pérdida en uv.",
    "La atribución depende del contrafactual. Una parada en horas sin recurso apenas resta energía. Para reconstruirla con datos horarios hacen falta previsiones de recurso y registros de limitaciones simultáneas."
  ],
  aplicacion:"El parte mensual de un parque",
  analisis:[
    ["Recurso","El máximo de placa son 2000 MWh y el recurso habría permitido 1000."],
    ["Indisponibilidad","Una avería elimina el 10 % del potencial. Quedan 900 MWh."],
    ["Red","Un recorte del 20 % sobre 900 deja 720. El factor de capacidad es 36 % y la pérdida frente al recurso es 28 %."]
  ],
  casos:taller(["Mantenimiento","Congestión","Pérdida doble"],[[10,5],[0,25],[20,15]],(a,b)=>[
    `En 100 horas una planta de 20 MW dispone de un potencial de 1200 MWh. Pierde el ${a} % de ese potencial por averías y el ${b} % del resto por red.`,
    ["Entrega (MWh)",1200*(1-a/100)*(1-b/100),"Aplica las dos fracciones conservadas en cadena."],
    ["Factor de capacidad (%)",60*(1-a/100)*(1-b/100),"Divide la entrega por 2000 y multiplica por cien."],
    "El recurso permite alcanzar como máximo el 60 % del valor de placa.",
    `Tras la primera pérdida quedan ${1200-12*a} MWh. Conserva el ${100-b} % y obtendrás ${fmt((1200-12*a)*(1-b/100))} MWh.`,
    `Cada punto de capacidad equivale a 20 MWh. El factor es ${fmt((60-.6*a)*(1-b/100))} %.`
  ]),
  preguntas:[
    ["¿Por qué una hora de avería al mediodía puede importar más que una nocturna en una planta solar?","Se pierde producción contrafactual solo cuando el recurso habría permitido generar."],
    ["¿Cómo auditarías dos partes que atribuyen el mismo corte a red y avería?","Cruzar horarios y asignar secuencialmente la pérdida sobre una única referencia de energía disponible."]
  ],
  test:[
    ["Dos pérdidas sucesivas del 10 % dejan…",1,["80 %","Se han sumado las pérdidas."],["81 %","Se conserva 0,9 al cuadrado."],["90 %","Falta un recorte."],["99 %","Solo se restó la interacción."]],
    ["¿Qué cociente mide el aprovechamiento del recurso estimado?",3,["Potencia entre horas","No es energía relativa."],["Potencia entre energía","Tiene dimensión temporal inversa."],["Horas entre potencia","No compara energías."],["Entrega entre potencial del recurso","Compara dos energías del mismo periodo."]]
  ]
},
{
  titulo:"¿Puede una interconexión eliminar la diferencia de precios?",
  objetivo:"Resolver el despacho de dos zonas y cuantificar la renta de congestión.",
  modelo:[
    "Una zona exportadora dispone de excedente a coste marginal bajo. La importadora cubre su demanda residual con generación más cara. Sin pérdidas, cada MWh transferido ahorra la diferencia de costes mientras ambas tecnologías sigan siendo marginales.",
    "Cuando el enlace se satura antes de igualar precios, el producto del flujo por la diferencia de precios zonales es la renta de congestión. Su destinatario depende del mecanismo de liquidación.",
    "El ahorro de costes compara dos despachos físicos. La renta se calcula con los precios finales. Coinciden con curvas planas y enlace saturado en este ejercicio, pero con costes crecientes el ahorro integra diferencias marginales cambiantes."
  ],
  aplicacion:"Dos zonas durante una hora",
  analisis:[
    ["Sin enlace","La zona B cubre 80 MWh a 90 €/MWh. A ofrece excedentes a 40 €/MWh."],
    ["Con enlace","Un límite de 30 MW permite importar 30 MWh. B produce 50 y sigue fijando 90."],
    ["Liquida","La renta asciende a 30 × 50 = 1500 €. Un MW adicional durante esa hora ahorraría otros 50 €."]
  ],
  casos:taller(["Enlace pequeño","Refuerzo","Precios próximos"],[[20,80],[50,100],[60,45]],(a,b)=>[
    `En una hora B necesita 100 MWh y produce localmente a ${b} €/MWh. A tiene excedente a 40 €/MWh. El enlace sin pérdidas admite ${a} MW. Ambas ofertas son divisibles y constantes.`,
    ["Generación local en B (MWh)",100-a,"Resta las importaciones máximas a la demanda."],
    ["Renta de congestión (€)",a*(b-40),"Multiplica la diferencia de precios por el flujo."],
    "Una hora convierte el límite de potencia en el mismo número de MWh.",
    `Se importa hasta el límite. Quedan 100 − ${a} = ${100-a} MWh locales.`,
    `El diferencial es ${b-40} €/MWh y la renta asciende a ${a*(b-40)} €.`
  ]),
  preguntas:[
    ["¿Qué cambia si aparecen pérdidas de transporte?","Hay que ajustar la energía recibida y comparar el coste por MWh entregado con el coste local evitado."],
    ["¿Puede caer la renta de congestión tras ampliar la red?","Sí. Si se igualan precios, desaparece el diferencial aunque el intercambio sea mayor."]
  ],
  test:[
    ["Con un flujo de 12 MWh y una brecha de 7 €/MWh, la renta es…",0,["84 €","Producto de flujo y diferencial."],["19 €","Se suman magnitudes incompatibles."],["7 €","Es el diferencial unitario."],["12 €","Es la cantidad física."]],
    ["Si el enlace sin pérdidas tiene capacidad libre y se permite arbitraje competitivo, una brecha positiva persistente…",2,["Es necesaria","Puede eliminarse."],["Mide la demanda","Es un precio relativo."],["Sugiere otra restricción","El arbitraje aprovecharía el margen."],["Garantiza flujo cero","Incentiva transferencias."]]
  ]
},
{
  titulo:"¿Vender a la media del mercado garantiza cubrir el coste nivelado?",
  objetivo:"Comparar el precio capturado con una referencia temporal y con el umbral de recuperación.",
  modelo:[
    "El precio capturado divide los ingresos de mercado por la energía vendida. Pondera cada precio por MWh producidos. Con periodos de igual duración, su diferencia respecto a la media simple es la covarianza poblacional entre precio y producción dividida por la producción media.",
    "Una tecnología muy presente en horas baratas puede capturar menos que el promedio. La correlación puede variar cuando se instala nueva capacidad semejante o se añade almacenamiento.",
    "Para comparar varios años con un coste nivelado hay que descontar ingresos y energía con la misma tasa y calendario. En una sola jornada el margen frente a un coste de referencia es ilustrativo y no determina por sí solo el VAN del proyecto."
  ],
  aplicacion:"Dos horas solares",
  analisis:[
    ["Observa","Se venden 8 MWh a 30 € y 2 a 90 €. El mercado promedia 60 €/MWh."],
    ["Pondera","Los ingresos de 420 € dan un precio capturado de 42 €/MWh, el 70 % de la media."],
    ["Contrasta","Con referencia de 50 €/MWh faltan 80 € para cubrir el coste equivalente de esos 10 MWh."]
  ],
  casos:taller(["Perfil solar","Producción plana","Perfil de punta"],[[8,50],[5,55],[2,70]],(a,b)=>[
    `De 10 MWh vendidos en dos horas, ${a} se producen a 30 €/MWh y el resto a 90 €/MWh. Compara los ingresos con una referencia uniforme de ${b} €/MWh.`,
    ["Precio capturado (€/MWh)",90-6*a,"Pondera por la energía de cada hora."],
    ["Margen total (€)",10*(90-6*a-b),"Multiplica el diferencial unitario por diez."],
    "La media temporal vale 60 pero el peso de producción cambia.",
    `Los ingresos suman ${900-60*a} €. Dividir por diez da ${90-6*a} €/MWh.`,
    `La referencia total son ${10*b} €. Quedan ${10*(90-6*a-b)} € de margen.`
  ]),
  preguntas:[
    ["¿Qué ocurre con el precio capturado al duplicar toda la producción a precios fijos?","Los pesos permanecen iguales y el precio capturado se mantiene. Los ingresos se duplican."],
    ["¿Cuándo falla una ratio de captura respecto a la media de mercado?","Si la media es cero la ratio queda indefinida. Con medias próximas a cero resulta más estable informar del diferencial en euros por MWh."]
  ],
  test:[
    ["Con producción constante por hora, la media ponderada…",3,["Es siempre mayor","No hay sesgo horario."],["Es siempre menor","No se concentran los pesos."],["Es el máximo","También se vende en horas baratas."],["Coincide con la simple","Los pesos son iguales."]],
    ["Una covarianza negativa y producción media positiva implican…",1,["Precio capturado negativo","El nivel puede seguir positivo."],["Descuento frente a la media","La diferencia es negativa."],["Ingresos nulos","No se deduce su nivel."],["Coste nivelado nulo","No se conocen costes."]]
  ]
},
{
  titulo:"¿Cuándo conviene reservar la batería para más tarde?",
  objetivo:"Valorar el coste de oportunidad de una descarga bajo una restricción de potencia.",
  modelo:[
    "Una batería cargada puede vender hoy o mantener energía para otra hora. El valor marginal del inventario depende de los precios futuros y de la potencia disponible en cada intervalo.",
    "Con una única carga y eficiencia de descarga constante, ordena las horas por ingreso neto por MWh almacenado. Asigna energía primero a la mejor hasta agotar su capacidad. Solo después utiliza la siguiente si supera el valor residual.",
    "Este razonamiento supone previsión perfecta, ausencia de nuevas recargas y costes lineales. La incertidumbre de precios o las penalizaciones por ciclos completos requieren comparar políticas de operación."
  ],
  aplicacion:"Dos ventanas de venta",
  analisis:[
    ["Inventario","Hay 10 MWh internos, rendimiento de salida del 90 % y capacidad para extraer 6 MWh internos cada hora."],
    ["Reserva","Con precios sucesivos de 60 y 100 conviene guardar 6 para la segunda y extraer 4 ahora."],
    ["Liquida","Se entregan 3,6 y 5,4 MWh. Los ingresos ascienden a 756 €, frente a 684 si se descarga primero al máximo."]
  ],
  casos:taller(["Pico tardío","Pico temprano","Empate"],[[40,90],[100,50],[70,70]],(a,b)=>[
    `Una batería tiene 10 MWh internos y puede extraer hasta 6 por hora. Entrega el 90 %. Los precios son ${a} y ${b} €/MWh. Sin recarga, coste ni valor terminal, calcula el ingreso óptimo y su ventaja frente a extraer 5 MWh cada hora.`,
    ["Ingreso máximo (€)",.9*(6*Math.max(a,b)+4*Math.min(a,b)),"Asigna seis unidades a la hora cara y cuatro a la barata."],
    ["Mejora (€)",.9*Math.abs(a-b),"Solo se desplaza una unidad interna."],
    "Los precios se aplican a la energía entregada.",
    `Vende 5,4 MWh a ${Math.max(a,b)} y 3,6 a ${Math.min(a,b)}. Ingreso de ${fmt(.9*(6*Math.max(a,b)+4*Math.min(a,b)))} €.`,
    `La pauta uniforme rinde ${fmt(4.5*(a+b))} €. La mejora es ${fmt(.9*Math.abs(a-b))} €.`
  ]),
  preguntas:[
    ["¿Cuál es el valor de ampliar la extracción máxima de la hora cara de seis a siete?","Si el inventario total no cambia, se desplaza otra unidad desde la hora barata y se gana la diferencia de precios por el rendimiento."],
    ["¿Por qué habría que incluir el estado final al comparar estrategias repetidas?","Un plan que vacía el inventario puede parecer superior por consumir existencias que otra estrategia conserva para mañana."]
  ],
  test:[
    ["Con rendimiento de salida del 80 %, un MWh interno vendido a 50 genera…",2,["50 €","Se ignoró la pérdida."],["62,5 €","Se invirtió el rendimiento."],["40 €","Se entregan 0,8 MWh."],["10 €","Es el valor perdido."]],
    ["Con los dos precios iguales y sin costes, toda pauta factible que vacíe la batería…",0,["Rinde lo mismo","Entrega la misma energía al mismo precio."],["Duplica ingresos","El inventario es fijo."],["Pierde toda la carga","Hay entregas útiles."],["Obliga a recargar","El horizonte termina vacío."]]
  ]
},
{
  titulo:"¿Cuánto del cambio de emisiones procede de la actividad?",
  objetivo:"Aplicar una descomposición logarítmica aditiva sin residuo a una identidad multiplicativa.",
  modelo:[
    "Si las emisiones E son producción Y por intensidad I, la variación de logaritmos cumple Δln E = Δln Y + Δln I. Los niveles tienen que ser positivos y mantener el mismo perímetro contable.",
    "La media logarítmica L es (E₁ − E₀)/ln(E₁/E₀). Multiplicar cada variación logarítmica por L transforma su contribución a unidades físicas. Cuando los extremos coinciden se usa el límite L = E₀.",
    "El método LMDI puede extenderse a energía por unidad de producto y emisiones por unidad de energía. Es una descomposición de identidad. Para interpretar mejoras técnicas conviene además controlar los cambios en la composición sectorial."
  ],
  aplicacion:"Expansión con intensidad decreciente",
  analisis:[
    ["Inicio","Una actividad emite 100 toneladas. La producción se duplica y la intensidad se reduce a la mitad."],
    ["Límite","La emisión final sigue en 100 y la media logarítmica vale 100."],
    ["Aportaciones","La escala aporta 100 ln(2) = 69,31 t. La intensidad aporta −69,31 t. La suma es cero."]
  ],
  casos:taller(["Expansión","Contracción","Compensación"],[[2,2],[0.5,0.5],[1.5,0.6666666666666666]],(a,b)=>[
    `Se parte de 100 t. La actividad se multiplica por ${fmt(a,1)} y la intensidad ${a===1.5?"por dos tercios":"por "+fmt(b,1)}. Calcula las dos aportaciones LMDI en toneladas.`,
    ["Escala (t)",mediaLog(a,b)*Math.log(a),"Si los factores son idénticos, se reparten el cambio a partes iguales."],
    ["Intensidad (t)",mediaLog(a,b)*Math.log(b),"Usa el logaritmo del factor de intensidad con la misma media."],
    "En ausencia de cambio total, usa el nivel inicial como media logarítmica.",
    `El nivel final es ${fmt(100*a*b)} t. La media logarítmica asciende a ${fmt(mediaLog(a,b))}.`,
    `Multiplica la media sin redondear por cada logaritmo. Se obtienen ${fmt(mediaLog(a,b)*Math.log(a))} y ${fmt(mediaLog(a,b)*Math.log(b))} t.`
  ]),
  preguntas:[
    ["¿Por qué una rama con emisiones iniciales nulas requiere tratamiento especial?","El logaritmo ordinario de cero no está definido. Debe justificarse un tratamiento por límites o separar las entradas."],
    ["¿Cómo interpretar una intensidad agregada menor al crecer los servicios?","Puede reflejar más peso de ramas poco intensivas incluso si cada rama mantiene su tecnología."]
  ],
  test:[
    ["Si dos factores se multiplican ambos por 1,1, las emisiones aumentan…",2,["10 %","Solo recoge un factor."],["20 %","Omite la interacción."],["21 %","El producto es 1,21."],["1 %","Es solo la interacción."]],
    ["Con niveles inicial y final iguales a 80, la media logarítmica extendida vale…",0,["80","Es el límite por continuidad."],["0","El cambio es cero."],["1","Es el cociente de niveles."],["160","Suma los extremos."]]
  ]
},
{
  titulo:"¿Conviene utilizar un derecho hoy o conservarlo?",
  objetivo:"Resolver una decisión de reducción intertemporal con almacenamiento de permisos y sin endeudamiento.",
  modelo:[
    "Con un límite acumulado de emisiones, reducir una tonelada adicional hoy libera un permiso para mañana. Si puede guardarse sin pérdida, comparamos el coste marginal actual con el coste marginal futuro descontado.",
    "En una solución interior el coste marginal futuro iguala al actual multiplicado por uno más el tipo de descuento. Si la empresa necesita usar mañana todos sus derechos y querría anticiparlos, la prohibición de endeudamiento puede impedir esa igualdad.",
    "Distingue los costes de reducir emisiones de las transferencias por comprar derechos. Una asignación inicial fija cambia las necesidades de tesorería y puede dejar activa la restricción de liquidez."
  ],
  aplicacion:"Decisión en dos años",
  analisis:[
    ["Hoy","Reducir una tonelada cuesta 50 € y permite guardar un derecho."],
    ["Mañana","Evitar la reducción futura ahorra 60 €. Descontados al 5 % valen 57,14 €."],
    ["Valor","Guardar el permiso aporta 7,14 euros hoy frente a utilizarlo, bajo certeza y sin caducidad."]
  ],
  casos:taller(["Derecho valioso","Indiferencia","Uso inmediato"],[[66,10],[55,10],[48,20]],(a,b)=>[
    `Reducir una tonelada hoy cuesta 50 €. Guardar el permiso ahorraría ${a} € dentro de un año. Descuento anual del ${b} %. Calcula el ahorro actualizado y el beneficio neto de guardarlo frente a usarlo.`,
    ["Ahorro actual (€)",a/(1+b/100),"Descuenta el coste evitado un periodo."],
    ["Valor neto (€)",a/(1+b/100)-50,"Resta la reducción que pagas hoy."],
    "La alternativa es emplear el permiso inmediatamente.",
    `Divide ${a} entre ${fmt(1+b/100)} para obtener ${fmt(a/(1+b/100))} €.`,
    `Después de pagar 50 € quedan ${fmt(a/(1+b/100)-50)} €. Un valor negativo favorece su uso inmediato.`
  ]),
  preguntas:[
    ["¿Cómo influye el riesgo de caducidad sin compensación?","Reduce el valor esperado de guardar. Con neutralidad al riesgo se pondera el ahorro por la probabilidad de poder utilizarlo."],
    ["¿Qué observación indicaría una posible restricción de endeudamiento?","Un precio presente superior al precio futuro descontado que persiste porque no se pueden adelantar derechos de mañana, tras controlar riesgo y costes."]
  ],
  test:[
    ["Un coste presente de 80 € al 5 % equivale dentro de un año a…",1,["76 €","Se descontó hacia atrás."],["84 €","80 por 1,05."],["85 €","El tipo es porcentual."],["80 €","Ignora el tiempo."]],
    ["Si solo se permite guardar permisos, ¿qué operación queda excluida?",3,["Reducir hoy","Es factible."],["Conservar excedentes","Está permitido."],["Usar una reserva previa","Es el objetivo de guardar."],["Usar hoy una asignación futura","Sería tomar prestado."]]
  ]
},
{
  titulo:"¿Cuánto cuesta repartir una obligación a partes iguales?",
  objetivo:"Calcular la pérdida de eficiencia de una cuota uniforme con costes convexos.",
  modelo:[
    "Dos instalaciones reducen a y b toneladas con costes totales a² y 2b². Sus costes marginales son 2a y 4b. Dado un objetivo conjunto Q, una transferencia pequeña hacia la planta con menor coste marginal abarata el cumplimiento.",
    "Sin límites de capacidad, igualar las pendientes e imponer a + b = Q da a = 2Q/3 y b = Q/3. El coste mínimo es 2Q²/3. Una obligación idéntica por planta cuesta 3Q²/4.",
    "La diferencia de costes mide el ahorro máximo de reasignar, antes de administrar el mecanismo. Un mercado con costes de verificación elevados puede agotar esa ventaja."
  ],
  aplicacion:"Una meta de 24 toneladas",
  analisis:[
    ["Cuota común","Doce por planta cuestan 144 + 288 = 432 euros."],
    ["Asignación eficiente","Dieciséis y ocho cuestan 256 + 128 = 384 euros. Las pendientes coinciden en 32 €/t."],
    ["Decisión","Se ahorran 48 euros antes de la gestión. Un coste adicional de 50 haría preferible la cuota en este ejemplo."]
  ],
  casos:taller(["Meta pequeña","Programa amplio","Gestión costosa"],[[12,5],[36,40],[18,30]],(a,b)=>[
    `Con costes a² y 2b² en euros hay que reducir ${a} t. La reasignación eficiente exige ${b} € adicionales de gestión frente a una cuota uniforme. No hay topes individuales.`,
    ["Reducción óptima de A (t)",2*a/3,"Iguala las dos pendientes."],
    ["Ahorro neto (€)",a*a/12-b,"Resta al ahorro bruto el coste de gestión."],
    "La ganancia bruta es la diferencia entre las dos funciones de coste total.",
    `A reduce ${2*a/3} y B reduce ${a/3}. El coste directo cae de ${3*a*a/4} a ${2*a*a/3} €.`,
    `El ahorro neto es ${a*a/12} − ${b} = ${a*a/12-b} €.`
  ]),
  preguntas:[
    ["¿Cuándo falla la igualdad simple de costes marginales?","Si una planta llega a su límite técnico o la reducción provoca daños locales distintos hay restricciones o beneficios adicionales."],
    ["¿Qué ocurriría al duplicar el objetivo con estas funciones?","Las cantidades óptimas se duplican y los costes y el ahorro bruto se cuadruplican."]
  ],
  test:[
    ["Con coste 2b², el coste marginal en b = 5 es…",0,["20","La derivada es 4b."],["50","Es el coste total."],["10","Es el coste medio."],["4","Es la segunda derivada."]],
    ["Si una política ahorra 90 € y exige 120 € extra de control, su ahorro neto es…",2,["210 €","Se sumaron ambos."],["30 €","Se invirtió el orden."],["−30 €","El control excede el ahorro."],["90 €","Falta el control."]]
  ]
},
{
  titulo:"¿Qué emisiones importadas terminan en la demanda interior?",
  objetivo:"Reconstruir una huella con insumos importados, reexportaciones y producción residente.",
  modelo:[
    "Parte de las emisiones de productores residentes y hogares. Para pasar a la huella de la demanda interior resta las emisiones residentes incorporadas en exportaciones y suma las emisiones extranjeras destinadas al consumo o inversión interiores.",
    "Si se parte del contenido extranjero de todas las importaciones, hay que descontar el que vuelve al exterior en exportaciones. Sumar importaciones brutas y restar solo emisiones domésticas exportadas sobreestima la huella.",
    "Una tabla multirregional permite seguir cadenas de producción y aplicar intensidades del país de origen. Aquí los contenidos se dan ya calculados y cada emisión se asigna una vez a su destino final."
  ],
  aplicacion:"Una planta de ensamblaje",
  analisis:[
    ["Residentes","Se emiten 150 kt y 40 de ellas se incorporan a exportaciones. Quedan 110 para demanda interior."],
    ["Exterior","Se importan productos con 80 kt extranjeras incorporadas. De ellas 30 vuelven a salir en bienes exportados."],
    ["Destino","La huella interior suma 110 + 50 = 160 kt, diez por encima de la cuenta residente."]
  ],
  casos:taller(["Importador neto","Centro exportador","Consumo importado"],[[50,10],[90,60],[20,5]],(a,b)=>[
    `Emisiones residentes de 200 kt CO₂e. Se exportan ${a} kt de origen residente. Las importaciones contienen 100 kt extranjeras, de las que ${b} salen incorporadas a exportaciones. Calcula el contenido extranjero retenido y la huella interior.`,
    ["Origen extranjero retenido (kt)",100-b,"Resta las emisiones extranjeras que vuelven a salir."],
    ["Huella (kt)",300-a-b,"Suma el contenido residente retenido."],
    "Separa el origen de la emisión del destino del producto.",
    `Se retienen ${100-b} kt extranjeras y ${200-a} de origen residente.`,
    `La huella es ${300-a-b} kt, con una diferencia de ${100-a-b} kt frente a la cuenta residente.`
  ]),
  preguntas:[
    ["¿Por qué una tabla de emisiones directas por rama no basta para calcular la huella?","Faltan los encadenamientos de insumos, los orígenes y la asignación a usos finales interiores y exteriores."],
    ["¿Qué riesgo tiene suponer igual tecnología en todos los países?","Una intensidad doméstica menor que la del proveedor infravaloraría el contenido importado para un producto comparable."]
  ],
  test:[
    ["Si se reexporta todo el contenido extranjero, su aportación a la huella interior es…",3,["El doble","Hay una sola emisión."],["Igual al bruto","Se ignora el destino."],["Negativa","No se resta dos veces."],["Cero","Nada se destina al interior."]],
    ["¿Qué permite convertir gases distintos en una unidad comparable para un horizonte dado?",1,["El precio eléctrico","Es una magnitud monetaria."],["Los potenciales de calentamiento global","Ponderan las masas respecto al CO₂."],["El tipo de cambio","Convierte monedas."],["La potencia nominal","Es capacidad de generación."]]
  ],
  proyecto,fuentes:fuentes29
}
];
