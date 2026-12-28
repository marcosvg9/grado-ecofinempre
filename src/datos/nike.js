// Cada capítulo incluye una pregunta de aplicación y una solución razonada.
export const lecciones=[
{
titulo:"Del producto al negocio",temas:["9.02","9.04","9.07"],
pregunta:"¿Cómo puede una empresa vender casi 46.310 millones de dólares y perder el 44 % de su beneficio en un año?",
texto:`Imagina que diriges las finanzas de Nike. Un distribuidor te ofrece comprar hoy diez mil pares con descuento. Tu equipo digital cree que podrá venderlos a precio completo en tres meses. Si aceptas, renuncias a margen. Si esperas, inmovilizas dinero y te arriesgas a que cambie la moda. Al final del caso tendrás que defender una decisión ante el consejo.
#Cómo investigar esta historia
Usaremos los ejercicios fiscales cerrados el 31 de mayo de 2024 y de 2025. Un ejercicio es el periodo de doce meses que cubren las cuentas. El de 2025 empezó en junio de 2024. Leeremos el informe publicado en julio de 2025 como analistas que reconstruyen ese cierre. Todas las cantidades empresariales están en millones de dólares salvo indicación expresa.
!Dato|El episodio sobre Nike plantea si una acción que ha caído puede seguir siendo cara. Vamos a separar tres preguntas. ¿Qué pasó con el negocio? ¿Qué explicaciones resisten los datos? ¿Cuánto habría que esperar que gane en el futuro para justificar un precio?
#De distribuir a diseñar
En 1971 Phil Knight y Bill Bowerman aún operaban como Blue Ribbon Sports, distribuidora de zapatillas japonesas. Encargar calzado con identidad propia y adoptar el símbolo diseñado por Carolyn Davidson cambió qué podían controlar. Un distribuidor negocia qué vende. Una marca también decide qué atributos quiere que el comprador reconozca al volver a la tienda.
En 2025 fabricantes independientes situados sobre todo fuera de Estados Unidos producían prácticamente todo el calzado y la ropa del grupo. Nike coordina diseño, pedidos, publicidad y distribución. Un pedido realizado meses antes de conocer la demanda traslada parte del riesgo a la decisión de compra. Externalizar la fabricación sigue dejando a Nike expuesta a errores de previsión.
#¿De dónde sale la ventaja?
Imagina dos pares que duran lo mismo. Si un corredor paga más por uno porque conoce su ajuste, confía en él o lo asocia con un atleta, la marca ha reducido su incertidumbre o ha añadido valor simbólico. El patrocinio intenta construir esa asociación. Para medir su rendimiento habría que comparar las ventas adicionales con lo que habría ocurrido sin la campaña.
La escala reparte un diseño de 1 millón entre muchos pares. Con 100.000 pares cuesta 10 dólares por par. Con 500.000 cuesta 2. Un rival especializado puede responder concentrándose en un segmento, por ejemplo corredores de montaña. La distribución internacional amplía el mercado y añade riesgo cambiario. Si se cobran 100 euros y el euro pasa de 1,10 a 1,05 dólares, los ingresos convertidos bajan de 110 a 105 aunque el cliente pague lo mismo.
!Hipótesis|Si la marca conserva poder de precio, debería poder vender una proporción alta sin rebajas. Busca la tasa de venta a precio completo, la repetición de compra y el margen por modelo. Un ingreso agregado por sí solo no permite observar esas tres cosas.`,
reto:"Un patrocinio cuesta 2 millones. Cada par adicional aporta 25 dólares después de los costes que varían con la venta. ¿Cuántos pares hacen falta?",
sol:"2.000.000 ÷ 25 = 80.000 pares adicionales para cubrir el coste. Si la campaña desplaza ventas de otro modelo de Nike, resta la contribución perdida. Atribuirle todas las ventas del modelo promocionado exageraría su rendimiento."
},{
titulo:"La economía de un par",temas:["2.05","6.01","9.08"],
pregunta:"¿Cuántas zapatillas más hay que vender para que compense una rebaja del 20 %?",
texto:`!Supuesto|Este pequeño negocio usa euros sin IVA y cifras inventadas. Vende 1.000 pares al mes a 120 €. Cada par cuesta 25 € de fabricación, 5 € de transporte de entrada y 10 € de otros costes directos. El envío al cliente y la comisión añaden 15 € por venta. El alquiler, la plantilla y la campaña mensual suman 40.000 € fijos.
#Sigue un euro desde la venta
El ingreso es lo que la empresa obtiene por vender. El coste de ventas recoge aquí lo que costó disponer del producto vendido. El par aún en la estantería figura como existencias. Pagarlo reduce caja, pero su coste pasa a resultados al venderlo, salvo deterioro previo.
=Precio 120 − coste del producto 40 = beneficio bruto 80 € por par
Dividimos 80 entre 120 para obtener el margen bruto del 66,67 %. Dividir 80 entre 40 daría el recargo sobre coste del 200 %. Cambiar el denominador cambia la pregunta.
=80 − 15 de envío y comisión = 65 € de contribución
La contribución es lo que queda para pagar los costes fijos y luego generar beneficio. A 1.000 pares quedan 65.000 − 40.000 = 25.000 €. El beneficio operativo por par es ahora 25 €, pero variará con el volumen porque el alquiler se reparte entre más o menos pares.
#El punto muerto
Si q representa los pares vendidos, el resultado es 65 × q − 40.000. Al igualarlo a cero y despejar q obtenemos 615,38. Hay que vender 616 pares enteros para evitar pérdidas. Este cálculo supone capacidad suficiente y un coste unitario estable.
#Qué cambia con la promoción
Al descontar el 20 %, el precio baja a 120 × 0,80 = 96 €. Cada par aporta 96 − 40 − 15 = 41 €. Para conservar los 25.000 € de resultado necesitamos (40.000 + 25.000) ÷ 41 = 1.585,37. Redondeamos hacia arriba a 1.586 pares. La demanda tendría que crecer al menos un 58,6 %.
!Interpretación|Si hay que contratar otro turno al superar 1.400 pares, añade su coste antes de aprobar la oferta. Si el producto ya está comprado y caducará comercialmente mañana, compara lo que ingresarías liquidándolo ahora con lo que recuperarías esperando. El coste histórico ya pagado no cambia entre esas dos opciones.`,
reto:"La promoción eleva el volumen un 30 %. Calcula ventas y resultado. ¿Qué diría un director que solo mirase la facturación?",
sol:"1.300 × 96 = 124.800 €, frente a 120.000 €. La facturación sube un 4 %. El resultado baja a 1.300 × 41 − 40.000 = 13.300 €, un 46,8 % menos. Un incentivo ligado únicamente a ingresos premiaría esta operación."
},{
titulo:"Tiendas propias o distribuidores",temas:["9.04","9.08"],
pregunta:"Si vender directamente permite cobrar el precio final, ¿por qué compartirlo con una tienda?",
texto:`En el canal mayorista Nike vende a un comercio que después vende al consumidor. La primera operación aparece en las ventas de Nike. La segunda mide la salida del producto de la tienda. Si el comercio acumula cajas este año, puede recortar sus pedidos el año próximo aunque sus clientes sigan comprando al mismo ritmo.
En NIKE Direct la marca vende por sus canales digitales y tiendas propias. Puede observar búsquedas, devoluciones y repetición. También asume captación, entregas individuales y parte del coste de mantener una red comercial. Una tienda multimarca aporta tráfico de personas que aún no han decidido qué zapatilla comprar.
!Supuesto|Un mayorista paga 75 € y servirle cuesta 40 + 3 €. Aporta 32 €. En venta directa se cobran 120 € y se gastan 40 + 15 + 18 € entre producto, entrega y captación. Quedan 47 €. Si operar la web exige 150.000 € fijos adicionales al año, trasladar 10.000 ventas del mayorista a la web solo cubre ese coste adicional de 15 € por par.
#Qué muestran las cuentas
!Dato|En la marca NIKE, las ventas directas pasaron de 21.519 a 18.783 millones. Las mayoristas pasaron de 27.758 a 25.883. El total de la marca pasó de 49.322 a 44.714. Fuente documental en el apartado 7 del informe, tabla de ingresos por canal.
=Directo → (18.783 − 21.519) ÷ 21.519 = −12,71 %
=Mayorista → (25.883 − 27.758) ÷ 27.758 = −6,75 %
Las dos líneas suman 44.666 en 2025. Quedan 48 en otras partidas de la marca. El grupo consolidado incluye además Converse y ajustes corporativos. Mezclar ventas de la marca con ingresos del grupo distorsionaría la cuota calculada.
#Cómo comprobar una causa
La caída directa es más intensa. Eso admite varias explicaciones, entre ellas menos tráfico digital, productos menos atractivos o una reducción deliberada de referencias. La dirección menciona menor tráfico en Direct y medidas para reducir la oferta de ciertos modelos. Son explicaciones de la dirección que debemos contrastar.
!Hipótesis|Prueba una recuperación selectiva de distribuidores en ciudades comparables. Mide el cambio de contribución total en ciudades piloto y réstale el cambio en ciudades de control. Si sube 8 allí y 3 en el control, la diferencia es 5. Comprueba que antes evolucionaban en paralelo y que ninguna recibió una campaña exclusiva.`,
reto:"¿Qué parte de la caída en dólares de la marca procede de Direct? ¿Podemos atribuir esa caída a cerrar puntos de venta externos?",
sol:"La marca pierde 49.322 − 44.714 = 4.608. Direct pierde 2.736, alrededor del 59,4 % de la caída. Es una descomposición contable. Para atribuir una causa faltan fechas, ciudades comparables, precios y disponibilidad por modelo."
},{
titulo:"La cuenta de resultados",temas:["5.05","5.10"],
pregunta:"¿Dónde quedaron los 46.309 millones de ventas del ejercicio 2025?",
texto:`La cuenta de resultados resume ingresos y gastos durante un periodo. Lee cada línea como una pregunta sobre la anterior. Los importes de coste en la tabla se presentan positivos para que se vea cuánto se resta. Las dos partidas financieras y diversas fueron ingresos netos en ambos años.
@cuentas
#Reconstruye 2025 con una calculadora
=46.309 − 26.519 = 19.790 de beneficio bruto
Por cada 100 dólares vendidos se consumieron 57,27 en coste de ventas. Quedan 42,73 para sostener la estructura, financiarse, pagar impuestos y remunerar al propietario.
=19.790 − 4.689 − 11.399 = 3.702 de resultado operativo calculado
Creación de demanda incluye publicidad y promoción. Los gastos generales sostienen las operaciones. Calculamos un subtotal antes de intereses, otros resultados e impuestos para aislar la actividad. Nike utiliza también un EBIT que incorpora otros ingresos netos. Al comparar fuentes comprueba siempre la definición.
=3.702 + 107 + 76 = 3.885 antes de impuestos
=3.885 − 666 = 3.219 de beneficio neto
En el informe los intereses aparecen entre paréntesis en una línea de gastos. Restar un gasto negativo equivale a sumar un ingreso. El tipo efectivo se obtiene dividiendo 666 entre 3.885, un 17,14 %. El margen neto divide 3.219 entre ventas, un 6,95 %. Cada indicador responde a una pregunta distinta.
#La comparación que importa
En 2024 el mismo subtotal operativo era 22.887 − 4.285 − 12.291 = 6.311. Los gastos generales bajaron 892 mientras la creación de demanda subió 404. El ahorro conjunto de 488 amortiguó la pérdida bruta de 3.097. El resultado operativo cayó 2.609.
=−2.609 − 54 de intereses a favor − 152 de otros ingresos + 334 de menores impuestos = −2.481
Así llegamos de 5.700 a 3.219. El beneficio se redujo un 43,53 % pese a que las ventas bajaron un 9,84 %. Cuando los gastos se ajustan más despacio que los ingresos, la caída se amplifica. Es una manifestación del apalancamiento operativo. Con dos ejercicios no podemos clasificar todo el gasto como fijo.`,
reto:"Calcula el margen operativo de ambos años con el subtotal del capítulo. ¿Bastaría con recuperar las ventas de 2024 al margen operativo de 2025?",
sol:"6.311 ÷ 51.362 = 12,29 % y 3.702 ÷ 46.309 = 7,99 %. Con el segundo margen y 51.362 de ventas se obtendrían unos 4.106 millones, lejos de los 6.311 iniciales. Recuperar volumen y recuperar rentabilidad son objetivos distintos."
},{
titulo:"Anatomía de la caída",temas:["5.05","6.01"],
pregunta:"¿Qué parte del deterioro bruto se explica por vender menos dólares y qué parte por ganar menos en cada dólar?",
texto:`#Primero mide el margen
El beneficio bruto es ventas multiplicadas por margen bruto. Para recuperar el margen dividimos el beneficio entre ventas. En 2024 sale 22.887 ÷ 51.362 = 44,5602 %. En 2025 sale 19.790 ÷ 46.309 = 42,7347 %. La diferencia es de −1,8255 puntos porcentuales. Un punto porcentual son cien puntos básicos.
La variación relativa del margen se calcula de otra forma. Dividir 42,7347 entre 44,5602 y restar uno da aproximadamente −4,10 %. Usa puntos para la resta de tasas y porcentajes para la variación relativa.
#Construye un año intermedio imaginario
Conserva el margen inicial y cambia solo los ingresos. Opera con los cocientes completos y redondea únicamente el resultado final.
=46.309 × (22.887 ÷ 51.362) = 20.635,37
@puente
El primer salto recoge la variación de ingresos valorada al margen antiguo. Los ingresos combinan precio, cantidad, moneda y composición. Llamarlo efecto de unidades induciría a error. El segundo salto recoge el cambio de margen sobre las ventas finales. Si cambiásemos antes el margen, repartiríamos de otra forma el efecto conjunto.
#Lo que explica la dirección
!Dato|En el apartado Gross Margin, Nike estima impactos aproximados en puntos básicos. Precio medio, descuentos y mezcla de canales restan 180. Otros costes, incluidas reservas de obsolescencia, restan 90. Converse resta 20 y divisas 10. Compensan parcialmente el menor coste de producto con 80, la logística con 20 y los cargos de reestructuración del año anterior con 10.
La suma da −190 puntos básicos. La tabla publicada muestra 44,6 % y 42,7 %. Restar estos márgenes redondeados da −1,9 puntos. Con los importes en millones sale −1,8255. Mantén visibles las dos precisiones. Los impactos de la dirección son aproximados y no permiten aislar exactamente el coste de los descuentos.
!Interpretación|Los 845,37 millones son la diferencia con un escenario de margen constante. Eliminar promociones podría hacer caer la demanda. Para decidir si una rebaja destruye valor hay que medir también las unidades que dejarían de venderse.`,
reto:"¿Cuánto añadiría recuperar 50 puntos básicos de margen con las ventas de 2025 constantes?",
sol:"50 ÷ 10.000 = 0,005. Multiplica 46.309 × 0,005 = 231,545 millones de beneficio bruto adicional. Para llegar al beneficio neto aún habría que considerar los gastos de conseguir esa mejora y los impuestos."
},
{
titulo:"Inventario, balance y caja",temas:["5.10","6.08","7.08"],
pregunta:"Si Nike ganó 3.219 millones, ¿por qué su efectivo bajó de 9.860 a 7.464?",
texto:`#Una fotografía al cierre
El balance describe lo que la empresa controla y cómo lo financia en una fecha. El activo agrupa recursos, el pasivo agrupa obligaciones y el patrimonio representa la parte residual de los propietarios. El 31 de mayo de 2025 Nike tenía 36.579 de activos y 13.213 de patrimonio. Por diferencia debía 23.366 en pasivos de todo tipo, incluidos proveedores y alquileres.
Las partidas corrientes se espera convertirlas en dinero o liquidarlas generalmente en el próximo año o ciclo operativo. El activo corriente de 23.362 frente al pasivo corriente de 10.566 deja un fondo de maniobra de 12.796. La razón corriente es 23.362 ÷ 10.566 = 2,21. Puede haber dificultades si se cobra tarde y las facturas vencen mañana.
#¿Cuánto tarda en salir el producto?
Nike cerró con 7.489 de inventario frente a 7.519 al inicio. Apenas cambió mientras caían las ventas. Para comparar magnitudes valoradas al coste usamos el coste de ventas del ejercicio.
=Inventario medio ≈ (7.519 + 7.489) ÷ 2 = 7.504
=Rotación ≈ 26.519 ÷ 7.504 = 3,53 vueltas al año
=Días de inventario ≈ 365 × 7.504 ÷ 26.519 = 103,3 días
Dos cierres pueden ocultar picos estacionales. Para detectar obsolescencia pediríamos unidades por antigüedad, talla y modelo. Un par agotado en una región puede coexistir con exceso de otra talla en otra región.
#Del devengo al efectivo
Vender a crédito reconoce un ingreso y un derecho de cobro. Hasta que pague el cliente, la venta no aporta efectivo. La depreciación distribuye el coste de un equipo entre los años de uso. Se suma de vuelta al conciliar porque el pago ocurrió al adquirirlo.
=3.219 + 775 de depreciación y amortización − 288 de impuestos diferidos + 709 de remuneración en acciones + 33 de deterioros y otros + 37 de divisas = 4.485
=4.485 − 257 de clientes + 120 de existencias − 224 de otros activos − 426 de pasivos = 3.698 de caja operativa
Son ajustes del estado de flujos. El ajuste de inventario de 120 difiere de la resta simple de balances de 30. El balance convertido a dólares también puede cambiar por divisas u otros movimientos sin cobro. Para repartir la diferencia haría falta una conciliación específica.
#¿Qué se podía repartir?
=3.698 − 430 de inversión material = 3.268 de caja libre simplificada
En 2024 eran 7.429 − 812 = 6.617. En 2025 se pagaron 2.300 de dividendos y 2.985 de recompras. Quedaron 968 tras dividendos y faltaron 2.017 para cubrir también las recompras con esta medida de caja. La variación total de efectivo fue −2.396. Los otros −379 netos incluyen el resto de inversiones, financiación y efecto cambiario.
!Interpretación|En este ejercicio los dividendos pagados equivalían al 71,45 % del beneficio. Para contrastar cualquier afirmación sobre dividendos superiores al beneficio hay que igualar periodos y distinguir pagos históricos, dividendos anunciados y previsiones. La caja libre anterior incluye efectos financieros. Para valorar el negocio usaremos un flujo antes de remunerar a los acreedores.`,
reto:"A coste de ventas constante, ¿cuánta inversión media en existencias representa recortar diez días? ¿Es beneficio anual recurrente?",
sol:"26.519 × 10 ÷ 365 ≈ 726,55 millones. Alcanzar el nuevo nivel podría liberar caja una vez si cobros y pagos acompañan. Mantenerlo evita volver a inmovilizar esa cantidad. Si faltan tallas, se pueden perder ventas."
},{
titulo:"De la empresa a la acción",temas:["7.09","8.05"],
pregunta:"¿Cómo puede bajar el precio de una acción y subir su PER al mismo tiempo?",
texto:`Una acción es una fracción de propiedad. Multiplicar su cotización por las acciones en circulación da la capitalización bursátil. El precio al que se intercambia una pequeña parte sirve para valorar el conjunto. Una caída de capitalización no supone una salida equivalente de dinero de la caja de Nike.
#Qué gana cada acción
El beneficio por acción o BPA diluido distribuye el beneficio atribuible entre la media ponderada de títulos, incorporando el posible efecto de instrumentos dilutivos como opciones. Nike publica 1.487,6 millones de acciones medias diluidas en 2025.
=3.219 ÷ 1.487,6 ≈ 2,16 dólares por acción
En 2024 eran 3,73. La media diluida bajó desde 1.529,7. Las recompras pueden amortiguar el descenso por acción al reducir el denominador, aunque consumen caja. Para valorar todas las acciones al cierre usaremos en cambio 290 millones de clase A más 1.186 de clase B, redondeados como en el balance.
#El precio que se paga por cada dólar de beneficio
El PER divide la cotización por el BPA. Equivale al múltiplo del beneficio anual que representa el precio. No indica los años garantizados para recuperar el dinero. Los beneficios cambian y parte se reinvierte.
!Dato|El apartado 5 del informe recoge recompras a un precio medio de 72,39 dólares en marzo de 2025 y 56,01 en abril. Son medias de transacciones de Nike. No equivalen a cierres bursátiles ni miden la rentabilidad total con dividendos.
!Supuesto|Para aislar el mecanismo, compara dos precios ficticios de 90 y 60 dólares con los BPA de 2024 y 2025. El PER pasa de 90 ÷ 3,73 = 24,13 a 60 ÷ 2,16 = 27,78. El precio baja un tercio, pero el beneficio por acción cae aún más. A 60 dólares, mantener un PER de 20 exigiría un BPA de 3.
#Valor de las operaciones y valor del propietario
Si compras un negocio con deuda aceptas obligaciones. Si recibes caja excedente puedes usarla. Por eso, en una aproximación sencilla, el valor de empresa es capitalización más deuda financiera menos caja disponible e inversiones líquidas. Para pasar del negocio al accionista invierte los signos.
=Con un precio supuesto de 60 → 60 × 1.476 = 88.560 de capitalización
=88.560 + 7.961 + 5 − 7.464 − 1.687 = 87.375 de valor de empresa
El EBITDA aproxima el resultado antes de intereses, impuestos, depreciaciones y amortizaciones. Tomando nuestro subtotal operativo, 3.702 + 775 = 4.477. El múltiplo ilustrativo valor de empresa sobre EBITDA es 87.375 ÷ 4.477 = 19,52 veces. El EBITDA omite la necesidad de renovar equipos y financiar inventario. Dos empresas con el mismo múltiplo pueden generar distinta caja.
!Interpretación|Una trampa de valor aparece cuando el precio parece bajo respecto al beneficio antiguo, pero la capacidad futura de ganar dinero ha empeorado de forma persistente. Contrasta la recuperación implícita con márgenes, producto y demanda antes de aceptar esa explicación.`,
reto:"Si el BPA recuperase 3,73 pero el mercado solo pagase 16 veces el beneficio, ¿qué precio resultaría? ¿Volvería automáticamente al precio ficticio inicial?",
sol:"3,73 × 16 = 59,68 dólares. Para volver a 90 haría falta recuperar también el múltiplo inicial o aumentar más el beneficio. Una mejora operativa puede coincidir con una valoración bursátil más exigente."
},{
titulo:"Valorar el negocio paso a paso",temas:["7.04","7.05","7.09"],
pregunta:"¿Cuánto vale hoy el dinero que podría generar Nike durante décadas?",
texto:`#El valor del tiempo
Si 100 dólares hoy crecen al 9 % anual, dentro de un año son 109 y dentro de dos son 118,81. Descontar invierte esa operación. Dividimos un cobro futuro entre (1 + tasa) elevado al número de años que faltan. Así podemos sumar flujos de fechas distintas en dólares de una misma fecha.
#Qué tasa usar
La empresa obtiene recursos de accionistas y prestamistas. El coste medio ponderado del capital, WACC, combina la rentabilidad exigida por ambos según sus pesos de mercado. Si los intereses son deducibles y hay beneficios suficientes, se ajusta el coste de deuda por el ahorro fiscal.
!Supuesto|Imagina un 80 % de capital propio que exige un 10 % y un 20 % de deuda al 6,25 % con impuesto del 20 %. WACC = 0,80 × 10 % + 0,20 × 6,25 % × (1 − 0,20) = 9 %. Son supuestos de clase. Una estimación profesional requeriría precios de mercado, riesgo y condiciones de crédito a la fecha elegida.
#El primer año del escenario central
Partimos de las ventas reales de 2025 y proyectamos cinco años en dólares nominales. Suponemos cobros al final de cada año. El escenario central plantea una recuperación inmediata del margen bruto al 44 % y gastos operativos del 34 % de ventas. El margen operativo implícito del 10 % está entre los dos ejercicios estudiados.
=Ventas del año 1 = 46.309 × 1,03 = 47.698,27
=Resultado operativo = 47.698,27 × (0,44 − 0,34) = 4.769,83
=Resultado operativo después de impuestos = 4.769,83 × 0,80 ≈ 3.815,86
El flujo libre para la empresa, FCFF, parte de ese resultado. Suma amortizaciones, resta inversión en activos y resta el aumento de capital circulante operativo. Agrupamos inversión en activos menos amortización más aumento de circulante en una reinversión neta del 2 % de ventas. Es una simplificación que se puede modificar.
=FCFF del año 1 = 3.815,86 − 953,97 = 2.861,90 con cifras sin redondear
=Valor hoy = 2.861,90 ÷ 1,09 ≈ 2.625,59
No restamos intereses al calcular el FCFF porque la tasa ya remunera a los prestamistas. Repetir el proceso hasta el año 5 da 11.760,07 de valor presente explícito.
#Qué ocurre después del quinto año
La fórmula de perpetuidad creciente resume todos los flujos desde el año 6. Si el último FCFF es 3.221,09 y crece al 2 % anual indefinidamente, el primer flujo posterior será 3.285,51. Ese crecimiento debe ser inferior al WACC y compatible con la reinversión y el tamaño de la economía.
=Valor terminal en el año 5 = FCFF₅ × (1 + g) ÷ (WACC − g) = 46.935,87
=Valor terminal hoy = 46.935,87 ÷ 1,09⁵ = 30.505,10
=Negocio = 11.760,07 + 30.505,10 = 42.265,17
=Accionistas = 42.265,17 + 1.185 de caja neta = 43.450,17
=Por acción = 43.450,17 ÷ 1.476 ≈ 29,44 dólares
!Supuesto|Tratamos toda la caja y las inversiones temporales como excedentes, mantenemos alquileres en gastos y excluimos sus pasivos financieros del ajuste. Usamos acciones al cierre sin dilución futura. Si el negocio necesitara retener 1.000 de efectivo, habría que restar 1.000 ÷ 1.476 = 0,68 dólares por título.
#Qué significa el margen de seguridad
Es la diferencia entre valor estimado y precio, dividida por el valor estimado. Si calculas 30 y observas un precio hipotético de 24, la distancia es (30 − 24) ÷ 30 = 20 %. Una estimación demasiado optimista puede consumir toda esa distancia. El ejercicio sirve para discutir supuestos y no establece un precio objetivo actual.`,
reto:"¿Qué proporción del valor del negocio central depende de los flujos posteriores al año 5? ¿Por qué importa?",
sol:"30.505,10 ÷ 42.265,17 ≈ 72,18 %. Casi tres cuartas partes proceden del tramo más incierto. Cambia el WACC y el crecimiento perpetuo por separado antes de defender una cifra."
},{
titulo:"Laboratorio de escenarios",temas:["7.04","7.05","7.09"],
pregunta:"¿Qué tendría que cambiar para justificar 60 dólares por acción?",
texto:`!Supuesto|Los tres escenarios parten del cierre fiscal de 2025. El prudente combina contracción y presión sobre márgenes. El central recupera parte de la rentabilidad. El favorable combina expansión, mayor margen y financiación más barata. Son experimentos sin probabilidades asignadas.
Selecciona Central y mueve solo el margen bruto del 44 % al 45 %. Observa cuánto llega al accionista. Restablece Central y sube el WACC un punto. Ahora los flujos operativos siguen iguales. Lo que cambia es su valor presente.
@modelo
#Haz una valoración inversa
Conserva el crecimiento, WACC y demás supuestos centrales. El negocio debe valer 60 × 1.476 − 1.185 = 87.375. Si todos los flujos son proporcionales a las ventas y mantenemos las tasas, el margen de flujo necesario es 6 % × 87.375 ÷ 42.265,17 ≈ 12,40 %. El 6 % inicial sale de (44 % − 34 %) × 0,80 − 2 %.
Despeja el margen operativo necesario. Suma dos puntos de reinversión y divide entre 0,80. Resulta aproximadamente un 18 %. Con gastos del 34 %, el margen bruto tendría que rondar el 52 %. Compara con el 42,73 % observado. También podrías combinar otras tasas de crecimiento o descuento. El precio por sí solo no identifica una única historia.`,
reto:"Prueba un margen bruto del 52 % con el resto del escenario central. Explica qué evidencia necesitarías antes de defender este resultado.",
sol:"El modelo se aproxima a 60 dólares por acción. Habría que explicar una mejora superior a nueve puntos respecto al cierre de 2025. Pide datos de descuentos, costes de proveedor y composición por producto. Si la mejora requiere más publicidad, modifica también los gastos."
},{
titulo:"El consejo de administración",temas:["7.08","9.04"],
pregunta:"¿Cómo recuperarías rentabilidad sin sacrificar la caja ni la presencia de la marca?",
texto:`!Supuesto|Tienes 10.000 pares ya pagados a 40 € cada uno. Un distribuidor ofrece 68 € por par hoy y servirlo cuesta 3 €. La alternativa directa exige pagar hoy 80.000 € de campaña. Dentro de tres meses cobrarías 110 € por cada par vendido a precio completo, con 15 € de coste de entrega. El resto se liquida a 35 € netos. Usa un coste trimestral del 2 %.
#Tu informe al consejo
Calcula el valor de aceptar hoy y de esperar si vendes el 60 % o el 75 % a precio completo. Encuentra la proporción que iguala ambas opciones. Después decide. Incluye dos cifras reales de Nike, una limitación del modelo y una señal que te haría cambiar de opinión.
@decision
#Compara con la actuación descrita por Nike
El informe de 2025 recoge descuentos en Direct, descuentos y mayores devoluciones en mayoristas para reducir la oferta de productos concretos. Al mismo tiempo la creación de demanda aumentó en 404 millones. Estas medidas son compatibles con liberar inventario y apoyar la marca. Las cuentas agregadas no permiten saber qué habría ocurrido con otra combinación.
!Interpretación|Una respuesta defendible propone un piloto por modelo y ciudad. Vigila contribución después de devoluciones, porcentaje vendido sin descuentos, días de inventario y caja. Define una fecha de revisión. Si mejora el canal propio a costa de ventas más rentables del distribuidor, mide el efecto conjunto antes de extender la prueba.
#Evaluación final
Responde sin consultar las soluciones. Puedes corregir cada elección y volver al capítulo que explica el razonamiento.
@test`,
reto:"¿Cómo trasladarías este diagnóstico a otra empresa de consumo sin copiar los supuestos de Nike?",
sol:"Elige dos ejercicios comparables. Reconcilia primero ventas y resultado, después inventario y caja. Identifica los canales y sus costes específicos. Estima la reinversión con sus propias cuentas. Finalmente calcula qué margen exige un precio hipotético y explica qué observación refutaría tu hipótesis."
}];
