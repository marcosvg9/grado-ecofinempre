// Las referencias remiten a la edición utilizada, también para los datos revisables.
export const cuenta="https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadPublica/CPE/rcasp/Documents/C.G.E.%202023.pdf";
export const liquidacion="https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadPublica/CPE/EjecucionPresupuestaria/Documents/LIQUIDACION%20ESTADO_2023%20%28INTERNET%29.pdf";
export const fuentesPGE={
 eurostat:["Eurostat · notificación de 22 de octubre de 2024 · fila Spain, 2020–2023","https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-22102024-ap"],
 constitucion:["Constitución Española · artículos 134 a 136","https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229#a134"],
 general:["Ley General Presupuestaria · arts. 38, 42–43, 50–58 y 73 · texto de diciembre de 2022","https://www.boe.es/buscar/act.php?id=BOE-A-2003-21614&p=20221224&tn=1"],
 ley:["Ley 31/2022 · artículos 1 a 3 y anexo I · texto original","https://www.boe.es/buscar/doc.php?id=BOE-A-2022-22128"],
 prorroga:["Hacienda · presupuestos prorrogados para 2024","https://www.sepg.pap.hacienda.gob.es/sitios/sepg/es-ES/presupuestos/pge/presupuestosejerciciosanteriores/paginas/ejercicio2024.aspx"],
 politicas:["Cuenta General 2023 · políticas de gasto · p. 22",cuenta+"#page=22"],
 gasto:["Cuenta General 2023 · capítulos de gasto · p. 23",cuenta+"#page=23"],
 ingreso:["Cuenta General 2023 · capítulos de ingreso · p. 24",cuenta+"#page=24"],
 saldo:["Cuenta General 2023 · resultado presupuestario · p. 25",cuenta+"#page=25"],
 consolidacion:["Cuenta General 2023 · homogeneización y eliminaciones · pp. 106–108 y 120",cuenta+"#page=106"],
 becas:["Liquidación del Estado 2023 · volumen I · programas · p. 70",liquidacion+"#page=70"],
 aplicacion:["Liquidación del Estado · detalle del servicio 18.08 · pp. 425–426",liquidacion+"#page=425"],
 estado:["Liquidación del Estado · ejecución, modificaciones y caja · pp. 15–16, 20, 43 y 79",liquidacion+"#page=15"],
 puente:["Cuenta General 2023 · conciliación del Estado con contabilidad nacional · p. 222",cuenta+"#page=222"],
 central:["Liquidación del Estado · contabilidad nacional · pp. 5–6 y 11–12",liquidacion+"#page=5"],
 administraciones:["IGAE · informe del cuarto trimestre de 2024 · columna de 2023, pp. 5–6","https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadNacional/Publicaciones/Documents/Cap_Trim/IT_4T_2024.pdf#page=5"]
};

export const capitulos=[
{
titulo:"El viaje de una beca",temas:["18.01","18.03"],fuentes:["ley","becas","politicas"],
pregunta:"Si las Cortes aprueban una beca, ¿cuándo llega el dinero a tu cuenta?",
texto:`Imagina que en septiembre te mudas para estudiar. Firmas el alquiler, adelantas la fianza y solicitas una beca. Alguien te enseña una partida de miles de millones y te dice que el dinero está ahí. Tu casero quiere saber algo mucho más concreto. ¿Podrás pagarle el lunes?
#Tres documentos sobre el mismo año
Los Presupuestos Generales del Estado (PGE) recogen planes de ingresos y gastos del sector público estatal. En los presupuestos limitativos, un crédito es una autorización para destinar hasta cierta cantidad a una finalidad conforme a unas reglas. Aquí la palabra crédito no significa que el banco te preste dinero. Una previsión de ingresos estima lo que se espera ingresar. Superarla y superar una autorización de gasto son cuestiones jurídicas distintas.
En el Boletín Oficial del Estado (BOE) vas a leer la ley que fijó el punto de partida. En la liquidación verás cómo terminó el ejercicio, el periodo anual de las cuentas. En la Cuenta General encontrarás además estados que reúnen entidades y eliminan operaciones entre ellas. La Intervención General de la Administración del Estado (IGAE) ofrece las dos últimas publicaciones.
Elegimos 2023 porque podemos seguir una ley propia hasta su cierre. Es un caso histórico. Todas las cantidades monetarias se expresan en euros de ese año, sin descontar la subida de precios. Un millón de euros se abrevia M€. Si un cuadro viene en miles de euros, divide entre mil para leerlo en M€. Si viene en euros, divide entre un millón.
=2.642.345 miles de € × 1.000 = 2.642.345.000 € = 2.642,345 M€
Esa fue la dotación definitiva del programa estatal 323M, Becas y ayudas a estudiantes, con la precisión del resumen de liquidación. Una familia concreta necesita saber además si reúne los requisitos, si la ayuda se ha concedido y si la transferencia ha llegado. Una suma nacional jamás identifica el saldo de tu cuenta.
#Un primer cierre a mano
!Supuesto|Un gestor dispone de 10.000 €. Compromete diez ayudas de 900 €. Al cierre, ocho estudiantes han acreditado las condiciones para reconocerles una obligación de pago y siete transferencias han salido. Suponemos que cada fase corresponde a esas mismas ayudas.
=Autorizado 10.000 → comprometido 9.000 → reconocido 7.200 → pagado 6.300 €
Puedes localizar cada euro de la diferencia. Quedan 1.000 sin comprometer, 1.800 comprometidos pendientes de reconocimiento y 900 reconocidos pendientes de pago. Solo la última cantidad es una obligación reconocida que sigue sin pagarse. Sumarlas y decir que el gestor debe 3.700 € a estudiantes confunde situaciones distintas.
#Tu misión
Recibes dos titulares sobre vivienda. Uno afirma que se ejecutó menos de la mitad. Otro dice que se pagó casi todo. Para juzgarlos, apunta siempre año, entidades incluidas, fase, unidad y denominador. Al terminar entregarás un informe que explique ambos y que separe estas cuentas del déficit de España.`,
reto:"En el ejemplo, ¿qué porcentaje del crédito se ha pagado? ¿Qué porcentaje de las obligaciones sigue pendiente? Escribe qué pondrías en una reclamación individual.",
sol:"6.300 / 10.000 = 63 %. Pendiente de pago queda 900 / 7.200 = 12,5 %. Pediría la resolución y el estado del pago de mi expediente. El promedio no permite saber si soy la octava persona.",
test:["¿Qué te garantiza por sí solo un crédito de 10.000 € para becas?",["Que cobrarás la ayuda","Que existe autorización presupuestaria para esa finalidad","Que el Tesoro ya pagó 10.000 €"],1,"Para identificar al beneficiario hace falta la resolución correspondiente. La salida de dinero se comprueba después."]},
{
titulo:"Quién decide y qué ocurre si no hay ley nueva",temas:["18.02","18.08"],fuentes:["constitucion","general","ley","prorroga"],
pregunta:"¿Puede un ministerio gastar en enero si las Cortes aún no han aprobado los nuevos presupuestos?",
texto:`Para contestar conviene dibujar un calendario. Durante un mismo mes la Administración puede estar pagando facturas de un ejercicio anterior, ejecutando el presupuesto del año y preparando el siguiente. El año en el que lees una noticia puede ser distinto del año al que corresponde el gasto.
#Antes del 1 de enero
El Gobierno elabora el proyecto. Parte de supuestos sobre empleo, salarios, precios y actividad. Si espera más asalariados, por ejemplo, puede prever mayores cotizaciones. Los centros gestores plantean programas, necesidades y objetivos. Una previsión optimista facilita que las cuentas previstas cuadren sobre el papel, pero la diferencia reaparecerá al liquidar si faltan ingresos.
El artículo 134 de la Constitución encarga a las Cortes Generales examinar, enmendar y aprobar los presupuestos. El Gobierno debe presentar el proyecto al Congreso al menos tres meses antes de que expiren los anteriores. Es el plazo de presentación. La Ley 31/2022, de 23 de diciembre, corresponde al ejercicio 2023. El número 31 identifica la ley dentro de su año y no una edición del presupuesto.
El Parlamento puede modificar propuestas. Hay límites a esa capacidad. El apartado 6 exige conformidad del Gobierno para tramitar proposiciones o enmiendas que impliquen aumentar créditos o reducir ingresos presupuestarios en el ámbito de esa regla. El apartado 7 impide que la propia ley presupuestaria cree tributos y condiciona su modificación a la habilitación de una ley tributaria sustantiva.
#El mecanismo de prórroga
Si comienza el nuevo ejercicio sin aprobación, opera la prórroga automática de los presupuestos anteriores hasta que se aprueben los nuevos. Hacienda publica para 2024 un ejemplo real de prórroga. Busca allí el presupuesto que corresponde al ejercicio prorrogado antes de comparar con 2023.
El artículo 38 de la Ley General Presupuestaria toma los créditos iniciales como referencia. Excluye los destinados a programas o actuaciones terminados y a obligaciones extinguidas. También contempla adaptar la estructura orgánica si cambia la organización administrativa. Copiar la columna definitiva de diciembre trasladaría al nuevo año modificaciones que quizá respondían a una necesidad puntual.
!Supuesto|Una oficina comenzó con 100 para actividad ordinaria y 20 para una actuación ya terminada. Recibió 15 adicionales durante el año. Si solo subsiste la actividad ordinaria y no hay más ajustes, la base que conservaríamos sería 100. El cierre anterior mostraba 135.
#Después del gasto
Los gestores responden de sus expedientes. La IGAE ejerce funciones de control interno y contabilidad. El Tribunal de Cuentas realiza la fiscalización externa y se relaciona con las Cortes. Comprueba qué documento tienes delante. Una cuenta rendida por la Administración y una fiscalización externa responden a preguntas diferentes.
Para juzgar una política necesitarás además indicadores. Puede acreditarse que una ayuda se concedió conforme a derecho y aun así ignorarse si redujo el abandono escolar. Primero pregunta si el pago estaba autorizado. Después investiga si consiguió su objetivo.`,
reto:"Una noticia asegura que en prórroga «todo sigue exactamente igual». Formula dos comprobaciones que permitan contrastarla.",
sol:"Compararía los créditos iniciales del ejercicio anterior con los prorrogados, identificando actuaciones agotadas y cambios de estructura. Después buscaría modificaciones del nuevo ejercicio y su ejecución. Dos bases iniciales iguales tampoco garantizan pagos iguales.",
test:["¿Qué columna consultarías primero para estudiar una prórroga?",["Créditos iniciales del año anterior","Pagos del último mes","Obligaciones reconocidas del año anterior"],0,"El artículo 38 parte de los iniciales y prevé exclusiones y adaptaciones."]},
{
titulo:"Abrir el BOE y repartir cien euros",temas:["18.01","18.03"],fuentes:["ley","consolidacion"],
pregunta:"¿De qué total salen los 39 euros de cada cien destinados a pensiones?",
texto:`Ve al artículo 1. Imagina una carpeta para el Estado, otra para sus organismos autónomos, otra para la Seguridad Social y otra para el resto de entidades con presupuesto limitativo que enumera la ley. El artículo 2 trabaja con ese grupo. Hay además entidades con presupuestos estimativos, como las sociedades mercantiles estatales. Sus previsiones de actividad tienen otra naturaleza. Sumarlas sin estudiar sus relaciones duplicaría operaciones.
#Leer de izquierda a derecha
Una política agrupa programas con una finalidad común. Educación engloba varias actuaciones, entre ellas becas. La clasificación económica agrupa en cambio según lo que se compra o transfiere. El artículo 2.Uno cruza ambas ideas. Para cada política presenta los créditos de los capítulos económicos I a VIII. Incluye activos financieros, por ejemplo la concesión de un préstamo. El capítulo IX, donde se devuelve principal de deuda, se aprueba aparte en el apartado Cinco por 97.557,495 M€.
@ley
Divide la línea de pensiones entre el total de la tabla. Multiplicar por cien convierte la fracción en una participación. Con los importes sin redondear obtienes 39,24 %. Si incluyes la amortización del capítulo IX en el denominador, el porcentaje cambia aunque ninguna pensión haya variado. Escribe el título completo de la tabla junto al resultado.
=190.687,246 / 485.985,812 × 100 ≈ 39,24 %
La partida de transferencias a otras administraciones alcanza 66.457,250 M€. Parte de lo que aparece como transferencia estatal financiará servicios prestados desde otros presupuestos. La sanidad y la educación gestionadas por las comunidades autónomas impiden leer estas dos líneas estatales como coste total de los hospitales y colegios españoles.
#La otra mitad de la ley
El artículo 2.Dos prevé derechos consolidados de 383.171,180 M€ no financieros y 6.756,314 M€ en activos financieros. Suman 389.927,494 M€. La resta respecto a los gastos I a VIII proporciona una brecha inicial de esa tabla. Aún incluye operaciones con activos y faltan ejecución y ajustes de contabilidad nacional. Guarda el cálculo para confrontarlo con los capítulos 9 a 12.
El artículo 3 estima beneficios fiscales por 45.268,750 M€. Son ingresos que se estima dejar de obtener respecto a un sistema de referencia debido a tratamientos tributarios específicos. Imagina que una deducción reduce la cuota de 500 a 400 €. El contribuyente conserva 100 sin recibir una transferencia. Si se elimina la deducción, puede cambiar su conducta. Tampoco se pueden sumar mecánicamente efectos que interactúan entre sí.
!Interpretación|Decir «se podrían recaudar exactamente 45.268,750 M€ adicionales» exigiría probar cómo responderían hogares y empresas y qué otras reglas cambiarían. El coste estimado de un tratamiento fiscal es un punto de partida para investigar.`,
reto:"Calcula la brecha inicial de los capítulos I a VIII. ¿Qué pasaría con ella si se concedieran 100 M€ más en préstamos sin variar los ingresos previstos?",
sol:"485.985,812 − 389.927,494 = 96.058,318 M€ de exceso de gasto previsto. Pasaría a 96.158,318 M€. Un préstamo recuperable aumenta la financiación que hay que conseguir aunque, en principio, se intercambia efectivo por otro activo financiero.",
test:["La cuota de pensiones del 39,24 % mide su peso en…",["El PIB","El gasto de todas las administraciones","Los créditos I a VIII del artículo 2.Uno"],2,"Su denominador es 485.985,812 M€. Cambiar los capítulos o las entidades cambia la pregunta."]},
{
titulo:"Cómo contar una transferencia una sola vez",temas:["18.05","18.06","18.07"],fuentes:["ley","consolidacion","politicas","ingreso"],
pregunta:"¿Por qué dos organismos pueden registrar el mismo dinero y tener razón los dos?",
texto:`El perímetro es la lista de entidades que incluyes en una cuenta. Para ver por qué manda tanto, dibuja tres columnas. Escribe Tesoro, organismo y familia. El Tesoro recauda 100, transfiere 40 al organismo y compra directamente bienes por 60. El organismo usa sus 40 para pagar una prestación a la familia. Suponemos que todo ocurre en el mismo ejercicio.
#Primero agrega, luego consolida
En la contabilidad individual del Tesoro aparecen gastos por 100. En la del organismo hay otros 40 de gasto. Agregar consiste en sumar esas dos columnas, así que obtienes 140. En ingresos aparecen los 100 recaudados y los 40 recibidos. Ambos registros permiten pedir cuentas a cada gestor.
Si el informe trata al Tesoro y al organismo como un conjunto, tacha la transferencia de 40 tanto en el gasto del primero como en el ingreso del segundo. Quedan 100 de ingresos externos y gastos por 60 en compras y 40 en prestaciones. Esta eliminación de relaciones recíprocas se llama consolidación.
=Agregado 140 − flujo interior 40 = consolidado 100
Si dejas al organismo fuera, el pago de 40 vuelve a cruzar la frontera de tu análisis. Pasaría lo mismo con una transferencia a una comunidad autónoma que queda fuera del grupo estatal. Importa identificar a la contraparte antes de decidir qué eliminar.
#Dos comprobaciones en documentos reales
En la ley, el artículo 2.Tres detalla 67.095,849 M€ de transferencias y libramientos internos presupuestados. Lee primero la fila de origen y después la columna de destino. Desde el Estado hacia la Seguridad Social figuran 48.920,291 M€. Si ya trabajas con una suma consolidada, restarle otra vez esa cantidad duplicaría el ajuste.
Para hacer una conciliación completa cambia al cierre, página 120 de la Cuenta General. Usa solo la fila de ingresos por transferencias corrientes. En millones y redondeando al final, los derechos agregados menos las eliminaciones explican la cifra consolidada del capítulo IV.
=60.604,130 − 46.091,978 ≈ 14.512,151 M€
En el total no financiero hay además una homogeneización. Consiste en ajustar la información de partida para que las entidades puedan combinarse con criterios comunes. Sigue la secuencia con los euros originales.
=448.188.786.048,27 + 3.974.854,99 − 60.854.359.754,35 = 387.338.401.148,91 €
#Por qué no unir columnas a ciegas
La memoria de consolidación describe ajustes incluso en créditos iniciales. La ley da 5.354,973 M€ para educación, mientras la fila 32 de la Cuenta General parte de 5.207,021 M€. Esa distancia entre documentos no se debe interpretar como un recorte durante el año. Para medir la modificación usa las columnas inicial y definitiva de la misma fila. Tampoco borres a mano la línea 00 de transferencias internas que aún figura en el estado publicado.`,
reto:"El Estado entrega 80 a un ayuntamiento. Este añade 20 de impuestos propios y paga 100 a un constructor privado. Calcula el gasto estatal, el municipal y el consolidado de ambos.",
sol:"El Estado registra 80 y el ayuntamiento 100. Sumados dan 180. Al consolidar elimino la transferencia de 80 y su ingreso recíproco. Quedan los 100 pagados al constructor externo. No elimino los impuestos de los vecinos.",
test:["¿Qué ajuste harías al consolidar las dos entidades?",["Eliminar todo el gasto del receptor","Eliminar el ingreso y el gasto recíprocos","Descontar la transferencia solo de los ingresos"],1,"La misma operación interna está a ambos lados. Si quitas solo uno alteras artificialmente el saldo."]},
{
titulo:"Ingresos, del impuesto al cobro",temas:["18.03","18.06"],fuentes:["ingreso","consolidacion"],
pregunta:"¿Cómo puede superarse la previsión de ingresos y quedar todavía dinero por cobrar?",
texto:`Una tienda cobra hoy una factura de diciembre. La venta y el cobro están relacionados, pero suceden en fechas distintas. En un presupuesto público encontramos una separación parecida. Un derecho reconocido recoge una cantidad que la entidad ha registrado a su favor. La recaudación mide cuánto ha entrado. Las normas concretas de reconocimiento dependen del ingreso.
#Lee los nueve capítulos de ingresos
El I reúne impuestos directos y cotizaciones sociales. Un impuesto directo puede recaer sobre la renta de una persona. Una cotización se relaciona con la protección social. Por eso atribuir toda esta fila al IRPF sería un error. El II comprende impuestos indirectos como el IVA. Por una compra de base 100 y tipo supuesto del 21 %, el cliente entrega 121. Los 21 de IVA repercutido no son el margen de la tienda. Para liquidar, esta tendrá en cuenta el IVA soportado deducible.
El III recoge, entre otros, tasas y precios públicos. El IV son transferencias corrientes recibidas. El V incluye rentas del patrimonio, como dividendos. Los tres pueden crecer por razones muy diferentes a una subida de impuestos. En el VI se venden inversiones reales, por ejemplo un inmueble. El VII reúne transferencias de capital recibidas para financiar operaciones como inversiones.
En el VIII, recuperar un préstamo transforma un derecho financiero en efectivo. En el IX, emitir deuda aporta efectivo y crea una obligación de devolverlo. Sumar ambos al rendimiento de los impuestos exageraría los recursos ordinarios disponibles.
@ingresos
#Trabaja con la misma fila
Desplázate a I–VII. La previsión inicial de 373.002,763 M€ cambia hasta 373.083,500. La primera sirve para evaluar el punto de partida y la segunda incorpora modificaciones. La columna de derechos reconocidos brutos necesita dos deducciones. Anulaciones y cancelaciones son categorías distintas de la cuenta. Ninguna de ellas equivale por sí sola a fraude ni a impago.
=588.197,845 − 199.794,473 − 1.064,970 ≈ 387.338,401 M€ de derechos netos
La tabla y el CSV calculan antes de redondear. Por eso, al operar con tres decimales impresos puede diferir la última cifra. De los derechos netos, 376.970,446 M€ se recaudaron en el ejercicio y quedaron 10.367,955 M€ pendientes. El exceso sobre la previsión definitiva fue 14.254,901 M€. Una comparación mira el presupuesto y otra mira el cobro.
#Un control que merece detenerse
Haz la misma resta de derechos netos menos previsión definitiva en el capítulo VIII. Con 3.705.787.988,68 € menos 7.923.859.717,03 € obtienes −4.218.071.728,35 €. Sin embargo, la última columna de la página 24 publica +447.660.046,04 €. La distancia es 4.665.731.774,39 € y se traslada al total I–IX. La tabla y el CSV conservan el dato publicado.
Para explicar la diferencia pediría el detalle de las previsiones de activos financieros y del tratamiento de los remanentes de tesorería. La fila por sí sola no acredita la causa. Esta diferencia no afecta a I–VII ni al cálculo del saldo a partir de derechos y obligaciones. Deja ambas cifras identificadas si trabajas con el VIII.
#Una pregunta que falta
Para atribuir una sorpresa a una subida de tipos necesitas separar cambios en la base gravada, normas, devoluciones y calendario. Además, el capítulo I mezcla distintos recursos. Como primer paso compara cada capítulo con su previsión definitiva. Encontrarás desviaciones con signos opuestos que en el total se compensan.`,
reto:"Calcula la desviación del capítulo II y compárala con el capítulo I. ¿Puedes afirmar que todos los grandes ingresos superaron el plan?",
sol:"En el II, 54.442,350 − 57.809,053 = −3.366,703 M€. El I supera su previsión en 19.904,619 M€. La suma no autoriza a generalizar. Para aislar la aportación del IVA pediría el desglose por conceptos y la información sobre devoluciones.",
test:["Hay 120 de derechos netos, se cobran 95 y se habían previsto 100. ¿Qué queda pendiente?",["5","20","25"],2,"120 menos 95 son 25. Los 20 de exceso sobre la previsión contestan otra pregunta."]},
{
titulo:"Del crédito inicial al pago material",temas:["18.02","18.03","18.08"],fuentes:["general","gasto","politicas"],
pregunta:"¿Por qué cambia un presupuesto que ya ha sido aprobado por ley?",
texto:`Imagina que un organismo debe reparar un edificio después de una inundación. Antes de contratar busca crédito adecuado para la finalidad y suficiente para el importe. Cuando falta alguna de esas condiciones, una necesidad urgente y un saldo bancario positivo no bastan por sí solos para autorizar el gasto.
#Cómo cambia el crédito
Una transferencia de crédito mueve dotación entre partidas dentro de los límites legales. Una generación puede aumentar crédito a partir de determinados ingresos. Una ampliación exige un crédito declarado ampliable y las condiciones previstas. Si el gasto inaplazable carece de crédito puede proceder un crédito extraordinario. Si la dotación existe pero es insuficiente y no ampliable, puede corresponder un suplemento. Una incorporación permite trasladar remanentes en los supuestos autorizados. Cada vía tiene requisitos, financiación y órgano competente.
El Fondo de Contingencia ayuda a financiar determinadas necesidades inaplazables no discrecionales que surgen durante el ejercicio. En la Cuenta General el capítulo V parte de 3.964,420 M€, se reduce en 3.050,092 y termina en 914,328. Observa el cero de obligaciones. Usar el fondo para dotar otra partida permite reconocer allí el gasto. Interpretar ese cero como prueba de que el fondo fue inútil sería precipitado.
@gastos
#Qué compra el gestor
Personal va al I. Suministros y servicios corrientes al II. Los intereses se incluyen en el III. Las transferencias corrientes, como prestaciones, están en el IV. El VI incluye inversión real directa. Si el gestor construye una biblioteca figura una inversión. Si transfiere fondos para que otra entidad la construya aparece una transferencia de capital en el VII. Una concesión de préstamo puede ir al VIII. Devolver el principal de deuda propia corresponde al IX.
#Qué ha sucedido ya
El artículo 73 distingue aprobación del gasto, compromiso, reconocimiento de la obligación, ordenación del pago y pago material. En un contrato sencillo, primero se autoriza el gasto concreto. Al adjudicar y formalizar se concreta el compromiso con un tercero. Tras acreditarse la entrega conforme procede reconocer lo que se debe. Finalmente se ordena y efectúa la transferencia. Puede haber fases acumuladas. La tabla pública no muestra cada acto del expediente.
=572.752,489 + 28.671,876 ≈ 601.424,364 M€ de créditos definitivos
Son los nueve capítulos de la Cuenta General. Se comprometieron 563.816,395 M€, se reconocieron obligaciones netas por 558.942,803 y se pagaron 541.746,673. Quedaron obligaciones pendientes por 17.196,131. El remanente de crédito, 42.481,561, se calcula restando obligaciones a créditos definitivos. No es dinero disponible en una cuenta bancaria. Tampoco da automáticamente permiso para gastarlo al año siguiente.`,
reto:"Se licita una obra por 12 M€, se firma por 10, se certifican y reconocen 6 y se pagan 5. Si 12 era todo el crédito definitivo, separa remanente, deuda reconocida pendiente y compromiso aún sin reconocer.",
sol:"Remanente de crédito 12 − 6 = 6 M€. Incluye 2 aún sin comprometer y 4 comprometidos sin reconocer. Pendiente de pago 6 − 5 = 1 M€. La diferencia total entre crédito y pagos es 7, que se explica por 2 + 4 + 1.",
test:["¿Qué resta produce el remanente de crédito?",["Crédito definitivo menos obligaciones netas","Compromisos menos pagos","Derechos menos obligaciones"],0,"Restar pagos al crédito incluiría también las obligaciones pendientes de pago."]},
{
titulo:"Abrir el expediente de las becas",temas:["18.03","18.08"],fuentes:["ley","becas","aplicacion","general"],
pregunta:"¿Cómo es posible que una tabla marque el 100 % y queden más de un millón de euros de crédito?",
texto:`Vuelve a tu alquiler de septiembre. Ahora vas a rastrear el dinero en el presupuesto individual del Estado. Deja a un lado las filas consolidadas de educación. En este ejercicio buscamos una finalidad mucho más precisa. En el anexo I de la ley localiza 323M, Becas y ayudas a estudiantes. Figuran 2.599.719,24 miles de euros de crédito inicial.
#Tres maneras de localizar un gasto
La clasificación orgánica responde a quién lo gestiona. La sección 18 corresponde en este ejercicio a Educación y Formación Profesional. Dentro de ella puedes bajar al servicio 08. La clasificación por programas identifica la finalidad con 323M. La económica concreta el tipo de operación. En 48200 el primer dígito indica transferencias corrientes. Unir las tres coordenadas permite buscar una aplicación presupuestaria. Anota también el año, porque la organización puede cambiar.
@becas
La primera fila procede del resumen por programas. La segunda acota un servicio. La tercera desciende a las becas generales universitarias y no universitarias. Nunca sumes esas tres filas. Hacerlo sería como contar simultáneamente los alumnos de un centro, de un curso de ese centro y de una de sus clases.
#Una lupa sobre el redondeo
En la página 70 la unidad son miles de euros. El crédito definitivo del programa fue 2.642.345 y se reconocieron 2.641.263. Calcula primero la diferencia en la unidad original y conviértela después.
=2.642.345 − 2.641.263 = 1.082 miles de € = 1,082 M€
=2.641.263 / 2.642.345 × 100 ≈ 99,959 % → 100,0 % con un decimal
Los pagos del programa ascendieron a 2.641.190 miles. La resta deja unos 73.000 € reconocidos pendientes de pago. El cuadro redondeado no permite conocer los céntimos ni los nombres. Mucho menos permite afirmar que todos los alumnos cobraron antes de pagar la primera mensualidad.
#Una aparente anomalía
En 48200 las obligaciones superan la dotación definitiva visible. Antes de concluir que existe infracción, comprueba el nivel de vinculación. La autorización puede limitar el conjunto de varias aplicaciones y hay excepciones que exigen mayor detalle. Consulta los artículos 42 y 43, las reglas específicas de la ley anual y el expediente de modificaciones. El hecho de que el servicio completo quede por debajo tampoco prueba por sí solo el cumplimiento de cada límite.
Para contestar al estudiante pediríamos las fechas de solicitud completa, resolución, reconocimiento y abono efectivo. Para evaluar el programa añadiríamos cuántos solicitantes elegibles quedaron sin ayuda, la mediana de días de espera y el porcentaje que abandonó los estudios.`,
reto:"Calcula cuánto creció la dotación del programa entre ley y cierre. Después estima el crédito definitivo del programa que queda fuera del servicio 18.08 en la tabla.",
sol:"2.642,345 − 2.599,71924 ≈ 42,626 M€ adicionales. Fuera de la segunda fila quedan aproximadamente 2.642,345 − 2.583,5357162 = 58,809 M€. La primera fila viene redondeada a miles. Pediría el resto del detalle por servicios antes de atribuir la diferencia.",
test:["Un resumen muestra que se ejecutó el 100,0 %. ¿Qué revisarías primero?",["El PIB","Las cantidades originales y el redondeo","La deuda pública total"],1,"El 99,959 % se presenta como 100,0 % con una cifra decimal. Sigue habiendo remanente."]},
{
titulo:"Vivienda, dos titulares y una sola cuenta",temas:["18.03","18.08"],fuentes:["politicas","consolidacion"],
pregunta:"¿Cómo pueden ser ciertos a la vez un 49,42 % de ejecución y un 98,70 % de pagos?",
texto:`Abre la página 22 de la Cuenta General. Vuelve al conjunto consolidado. Busca el código 26, Acceso a la vivienda y fomento de la edificación. Antes de mirar los porcentajes, copia las fases en orden. Todos los datos de este apartado salen de una sola fila. Hay 5.032,929 M€ de crédito definitivo, tras añadir 1.556,524 M€ a la base inicial.
@politicas
#Localiza la diferencia más grande
Al restar a los créditos definitivos los compromisos de 3.043,257 M€, quedan unos 1.989,671 M€ sin comprometer. Este es el mayor escalón entre el límite final y los pagos. Después hay unos 555,944 M€ comprometidos que aún no son obligaciones reconocidas. Juntos explican el remanente de 2.545,615 M€. Ninguno de los dos importes se obtiene sumando facturas reconocidas pendientes.
La fase siguiente registra 2.487,313 M€ de obligaciones y 2.454,935 M€ de pagos. La distancia es 32,378 M€. Por tanto, cualquier explicación que sitúe toda la diferencia en una tardanza en pagar obligaciones ya reconocidas choca con los importes observados.
=Obligaciones / crédito definitivo = 49,42 %
=Pagos / obligaciones = 98,70 %
Multiplica ambas fracciones antes de redondear. Las obligaciones se cancelan y queda pagos sobre crédito definitivo, cerca del 48,78 %. Si en cambio preguntas por obligaciones respecto al crédito inicial obtienes 71,55 %. Una ampliación de la base puede hacer caer una tasa de ejecución incluso con idéntico volumen de actividad reconocida.
#Compara situaciones distintas
Selecciona Industria y energía. Se reconoce un 76,25 % del crédito final y se paga un 47,85 % de lo reconocido. Aquí conviene investigar también el calendario de pagos. En Pensiones se reconoce un 99,85 %. El porcentaje pagado redondea al 100 % con dos decimales. Mira la cantidad pendiente antes de darla por cero.
#Lo que el cuadro no revela
Una modificación de diciembre y otra de enero ofrecen plazos de gestión muy distintos. Un programa que transfiere fondos a intermediarios puede figurar como pagado antes de que el hogar reciba nada. Para distinguir estas posibilidades pide las fechas e importes de las modificaciones, las convocatorias, las resoluciones, los convenios, los hitos de obra y la relación de destinatarios finales con datos personales protegidos.
Si el objetivo fuese lograr alquileres asequibles, mediría viviendas efectivamente ocupadas y el porcentaje de renta que se va en alquiler. Compararía hogares semejantes con distinta exposición al programa. Que el indicador mejore entre los participantes también podría deberse a que su situación de partida era diferente.`,
reto:"Redacta un titular con los dos porcentajes. Calcula qué cambiaría si se pagaran mañana todas las obligaciones reconocidas de vivienda sin reconocer ninguna más.",
sol:"«Vivienda reconoció el 49,42 % del crédito final de 2023 y pagó el 98,70 % de lo reconocido». Abonar unos 32,378 M€ llevaría el porcentaje acumulado de pago al 100 % y dejaría la ejecución en 49,42 %. Si se paga en enero, el cierre publicado de diciembre no cambia.",
test:["¿Dónde está la mayor diferencia en vivienda?",["Entre obligaciones y pagos","Entre compromisos y obligaciones","Entre crédito definitivo y compromisos"],2,"Quedan unos 1.989,671 M€ sin comprometer. Es más que los 555,944 y 32,378 M€ de los dos escalones siguientes."]},
{
titulo:"Cuadrar el resultado presupuestario",temas:["18.03","18.09","3.11"],fuentes:["saldo","ingreso","gasto"],
pregunta:"¿Cómo se pasa de un saldo negativo de 46.375 millones a otro de solo 290 millones?",
texto:`Vamos a cerrar las cuentas consolidadas sin cambiar de año ni de entidades. Llama saldo a los derechos reconocidos netos menos las obligaciones reconocidas netas. Conserva el signo. Un resultado negativo indica que las segundas son mayores. Aún no has restado cobros y pagos. Vamos a hacer cuatro restas pequeñas antes de sumar.
#Operaciones corrientes y de capital
Los capítulos I a V reúnen las operaciones corrientes. Distingue aquí un gasto corriente como pagar al personal del capítulo denominado «presupuesto corriente», que en otros cuadros quiere decir simplemente el presupuesto del ejercicio que se está liquidando. Los capítulos VI y VII recogen las operaciones de capital. La primera pareja de bloques da el saldo no financiero.
@saldos
=387.338,401 − 433.713,517 ≈ −46.375,115 M€
Conviene rehacer la suma de dos modos. Si agrupas por tipos de operación obtienes unos −16.036,866 M€ corrientes y −30.338,249 de capital. Si agrupas por ingresos y gastos y restas los dos totales I–VII llegas al mismo resultado con los céntimos originales. La diferencia de redondeo de un millar de euros surge al imprimir millones con tres decimales.
#Qué se hace con los activos y los pasivos
Supón que entregas 100 a cambio de un derecho exigible de cobro de 100. Tu cuenta bancaria baja y aumenta el importe que otros te deben. Esa es la intuición del capítulo VIII. En 2023 el saldo consolidado fue negativo en 19.554,420 M€. Los derechos por activos financieros fueron menores que las obligaciones de esa naturaleza. No puedes interpretar toda la diferencia como préstamos fallidos.
En el IX observa el otro lado de un préstamo. Emitir deuda aporta financiación. Amortizarla devuelve principal. Los derechos de 167.608,115 M€ frente a obligaciones de 101.969,079 M€ dan un saldo positivo de 65.639,036. Una refinanciación puede producir enormes flujos en ambos lados aunque su diferencia sea pequeña.
=−46.375,115 − 19.554,420 + 65.639,036 ≈ −290,499 M€
La financiación explica que el resultado presupuestario total quede cerca de cero. No ha aparecido una nueva fuente de impuestos ni han desaparecido los pagos futuros de deuda. Para estudiar cuánto gastas por encima de tus recursos no financieros vuelve a I–VII. Para calcular la necesidad de financiación con metodología europea faltan todavía otros pasos.
!Supuesto|Un hogar cobra 20.000 €, gasta 22.000 y pide prestados 2.000. Termina con la misma caja si cobra y paga todo. Sigue existiendo una distancia de 2.000 entre sus ingresos ordinarios y su gasto, y ahora debe devolver el préstamo. La analogía solo ilustra los flujos. El Estado tiene potestad tributaria y funciones económicas diferentes.`,
reto:"Elimina solo el capítulo IX del cálculo. ¿Cuál sería el saldo I–VIII? Explica por qué sería desacertado llamar ahorro al saldo positivo de IX.",
sol:"−46.375,115 − 19.554,420 ≈ −65.929,535 M€. El IX aporta financiación neta porque entra más por pasivos de lo que se amortiza. Eso conlleva compromisos futuros. Para hablar de ahorro corriente habría que mirar otro bloque.",
test:["¿Qué flujo puede reducir la brecha total sin mejorar I–VII?",["Emitir deuda","Cobrar más impuestos reconocidos este año","Reducir el gasto reconocido en suministros"],0,"La emisión entra en IX. Los otros dos cambios afectan directamente a las operaciones no financieras si varían los derechos o las obligaciones."]},
{
titulo:"La caja del Tesoro al cierre",temas:["18.02","18.09"],fuentes:["estado","ingreso","gasto"],
pregunta:"Si ya sabemos cuánto se debe, ¿para qué mirar los movimientos bancarios?",
texto:`Cambio de documento y de perímetro. Usa el volumen I de la liquidación de los presupuestos del Estado. Nos interesa solo el Estado para poder enlazar las cifras con su conciliación oficial. No arrastres los 46.375,115 M€ de la Cuenta General consolidada. Un cálculo válido puede volverse erróneo con solo copiar una cantidad de la tabla anterior.
#Dos columnas, dos relojes
Lee el bloque no financiero. Para el ejercicio 2023 aparecen 198.308,774 M€ de derechos netos y 239.108,352 de obligaciones netas. La diferencia es el saldo presupuestario no financiero del Estado. Si en lugar de esos importes eliges el efectivo que entra y sale por operaciones de ese ejercicio, el resultado cambia.
@caja
En ingresos quedan 8.272,194 M€ por recaudar del ejercicio. En gastos quedan 16.660,299 M€ por pagar. El segundo retraso contable es mayor. Si comienzas por el saldo reconocido y quieres llegar al movimiento de efectivo, resta lo pendiente de cobrar porque aún no ha entrado. Suma lo pendiente de pagar porque aún no ha salido.
=−40.799,578 − 8.272,194 + 16.660,299 = −32.411,473 M€
Este cálculo identifica diferencias de fase a 31 de diciembre. Para calificarlas de morosidad necesitarías conocer cuándo vencía cada importe. Una obligación reconocida el último día del año y pagada dentro de plazo en enero puede contribuir a la diferencia.
#Qué pasa con los años anteriores
En 2023 también entra dinero por derechos de ejercicios ya cerrados y se satisfacen obligaciones de esos ejercicios. La liquidación añade además un saldo de operaciones no presupuestarias. Sigue el signo del cuadro de caja. Estamos reconstruyendo el déficit de caja no financiero, no el saldo de todas las cuentas bancarias del Tesoro.
=−32.411,473 + 3.891,495 − 11.800,601 + 665,585 = −39.654,994 M€
Los 3.891,495 son cobros de ejercicios cerrados. Los 11.800,601 son pagos de cerrados. El último término es el saldo adicional de las operaciones no presupuestarias consideradas en ese cuadro. Si los sumases también como nuevos derechos y obligaciones de 2023 duplicarías hechos ya reconocidos.
#Decidir con qué dato trabajar
Para preparar la liquidez de la próxima semana pedirías vencimientos, saldos disponibles y calendario de cobros. Para evaluar el presupuesto aprobado mirarías ejecución. Para comparar con otros países necesitas que se apliquen criterios comunes incluso cuando las fechas de contabilización administrativa difieren.`,
reto:"Supón que 500 M€ de obligaciones reconocidas pendientes se hubieran pagado el 31 de diciembre. Mantén todo lo demás fijo. Recalcula ambos saldos de caja y el saldo reconocido.",
sol:"La caja de las operaciones del ejercicio pasa a −32.911,473 M€ y el saldo de caja ampliado a −40.154,994 M€. El reconocido sigue en −40.799,578 porque solo cambia la fecha del pago. La caja del año siguiente tendría que atender 500 M€ menos por ese concepto.",
test:["¿Cómo influye en la caja de 2023 cobrar un derecho reconocido en 2022?",["Crea un derecho nuevo en 2023","No afecta a la caja","Es un cobro de ejercicios cerrados"],2,"El dinero entra ahora. El derecho ya se registró en el ejercicio anterior."]},
{
titulo:"Del presupuesto al déficit europeo",temas:["18.09","13.01"],fuentes:["puente","central","estado"],
pregunta:"¿Por qué la contabilidad nacional mueve el saldo del Estado en 6.118 millones?",
texto:`El Sistema Europeo de Cuentas (SEC 2010) establece criterios comunes para describir la economía. Una de sus magnitudes compara recursos y empleos no financieros. Si los recursos superan a los empleos hay capacidad de financiación. En caso contrario hay necesidad de financiación. El procedimiento de déficit excesivo (PDE) utiliza magnitudes armonizadas para el seguimiento fiscal europeo.
#El tiempo económico
Devengo quiere decir atribuir el hecho económico al periodo en que se genera. Imagina una deuda de 1.200 € al 10 % anual simple, con intereses pagaderos el próximo junio. Si a diciembre han transcurrido seis meses completos, bajo ese supuesto se han generado 60 € de intereses, aunque el cupón se pague más tarde. Una conciliación debe comprobar qué parte de ese coste ya estaba recogida en el presupuesto.
Otro ejemplo es una entrega. Un pago por anticipado y la recepción del bien pueden caer en años distintos. En impuestos también pueden diferir el periodo de la actividad gravada, el reconocimiento administrativo y la recaudación. Finalmente, una operación presentada como inversión financiera puede tener naturaleza económica de transferencia si no existe una expectativa realista de recuperar la aportación.
#Reproduce la página 222
Usa el cuadro de conciliación de la Cuenta General. Se refiere al Estado y recoge la cuenta provisional de 2023 en millones enteros. Conserva los signos tal como están publicados. Un ajuste positivo hace menos negativo el saldo. Uno negativo aumenta la necesidad. Cada casilla del ejercicio añade un ajuste al cálculo. Desactivar una casilla es una prueba aritmética, no una alternativa admisible al SEC.
@puente
=198.309 − 239.108 = −40.799 M€ → con ajustes de +6.118 → −34.681 M€
En el capítulo anterior viste −40.799,578. Redondeado al millón más cercano daría −40.800. Aquí la IGAE presenta un cuadro con componentes en millones enteros cuya resta da −40.799. Respeta las convenciones de cada publicación. No fabriques un ajuste económico de un millón para forzar la igualdad.
#Qué se puede explicar
La diferencia por intereses reduce el saldo en 1.534 M€. Las aportaciones financieras reclasificadas lo reducen en 2.894. El ajuste a recaudación efectiva resta otros 4.381. A su vez aparecen partidas positivas. La línea residual de 8.403 es mayor que el ajuste neto completo porque hay compensaciones. El cuadro por sí solo no permite repartir ese resto entre motivos concretos.
Como comprobación independiente, la liquidación presenta para el Estado recursos no financieros de 274.131 M€ y empleos de 308.812 M€ en contabilidad nacional. Su diferencia reproduce −34.681. Los niveles cambian en ambos lados. Aplicar el ajuste neto solo a los impuestos daría una composición inventada.`,
reto:"Desactiva «Resto de ajustes». Calcula el ajuste neto que queda y el saldo intermedio. ¿Sería defendible presentar ese subtotal como la cifra oficial?",
sol:"6.118 − 8.403 = −2.285 M€. Sobre −40.799 da −43.084 M€. Es una prueba de sensibilidad a una línea agregada. Para explicar las causas pediría su desglose a la IGAE. La cifra publicada incluye el resto.",
test:["¿Qué ocurre al añadir −1.534 al saldo negativo?",["Disminuye la necesidad de financiación","Aumenta la necesidad de financiación","Solo cambia la deuda al vencimiento"],1,"Un ajuste negativo reduce el saldo. Por sí solo lo desplaza hacia un déficit mayor."]},
{
titulo:"Del Estado al conjunto de España",temas:["18.04","18.05","13.01"],fuentes:["central","administraciones","eurostat"],
pregunta:"¿Por qué en un mismo ejercicio aparecen déficits de 34.681 y 52.669 millones?",
texto:`Hasta aquí ajustamos el criterio contable del Estado. Ahora cambiamos la lista de entidades manteniendo la contabilidad nacional. En la edición utilizada, el Estado presenta un saldo de −34.681 M€. Otros organismos de la Administración central aportan conjuntamente +4.411. Por tanto, la Administración central en su conjunto termina con −30.270 M€. Sumar a esa cifra de nuevo los −34.681 contaría dos veces al Estado.
=Estado −34.681 + otros organismos 4.411 = Administración central −30.270 M€
Puedes comprobarlo por otra vía. Los recursos de la Administración central son 291.106 M€ y los empleos 321.376. Su diferencia da el mismo saldo. En cambio, restar únicamente los recursos del Estado a los empleos de la Administración central mezclaría dos grupos diferentes.
#Completa las cuatro piezas
@administraciones
Las comunidades autónomas, las corporaciones locales y los fondos de la Seguridad Social completan el cuadro. Se suman saldos con su signo. Si una administración realiza una transferencia a otra, el gasto de una y el recurso de la otra se compensan en la suma de saldos cuando están registrados de manera coherente. Para sumar niveles de gasto sin duplicaciones sí debes consolidar los flujos recíprocos.
Imagina una transferencia adicional de 500 M€ del centro a una comunidad. El centro empeora en 500 y la comunidad mejora en 500. Si no cambia ningún ingreso ni gasto frente al exterior, el conjunto mantiene su saldo. Si la comunidad emplea esos recursos en una compra adicional a un proveedor privado, sí cambia el total.
#Qué significa «del PIB»
El producto interior bruto (PIB) mide el valor generado por la producción dentro del territorio durante un periodo. Para compararlo con un déficit en euros corrientes usamos PIB nominal del mismo ejercicio. El cociente expresa el tamaño del desequilibrio en relación con la economía. No dice qué porcentaje del presupuesto quedó sin financiar.
=−52.669 / 1.498.324 × 100 = −3,515… % → −3,52 %
Un punto porcentual de ese PIB representa 14.983,24 M€. Una décima equivale a unos 1.498,324 M€. Si el PIB se revisa al alza y el déficit en euros permanece fijo, el porcentaje en valor absoluto disminuye.
#Deja rastro de la edición
Usamos la columna de 2023 del informe de la IGAE del cuarto trimestre de 2024 y la publicación de Eurostat de 22 de octubre de 2024. Ambas recogen 52.669 M€ de déficit y 1.498.324 de PIB. Eurostat redondea el porcentaje a una cifra decimal. Otras ediciones pueden incorporar revisiones. Para repetir el cálculo guarda la fecha de publicación además del año observado y comprueba si el signo se expresa como saldo o como magnitud del déficit.`,
reto:"Una comunidad reduce gastos externos en 600 M€ y simultáneamente recibe 400 M€ más del centro. Si todo lo demás se mantiene, ¿cómo varía cada saldo?",
sol:"La comunidad mejora en 1.000 M€. El centro empeora en 400. La mejora conjunta es de 600, por lo que el saldo de las administraciones pasa de −52.669 a −52.069 M€. Solo el primer movimiento cambia la relación del conjunto con terceros.",
test:["¿Qué cifra se suma al resto de subsectores para obtener el saldo nacional?",["−34.681 y −30.270 juntas","−40.799,578 del presupuesto estatal","−30.270 de la Administración central"],2,"La Administración central ya incluye al Estado. Los otros tres subsectores suman −22.399 M€."]},
{
titulo:"Deuda, intereses y decisiones fiscales",temas:["3.11","18.04","18.09"],fuentes:["eurostat","central","administraciones"],
pregunta:"¿Cómo creció la deuda en euros mientras bajaba su peso sobre la economía?",
texto:`El déficit es un flujo medido durante un periodo. La deuda es un saldo pendiente en una fecha. Piensa en un extracto bancario. El importe que debes a 31 de diciembre y la diferencia entre ingresos y gastos de todo el año responden a preguntas distintas. La deuda del PDE es bruta y consolidada. Incluye efectivo y depósitos, títulos de deuda y préstamos a valor nominal según esa metodología. Tener activos financieros no los descuenta automáticamente de esta medida.
@deuda
#Compara los dos últimos cierres
La deuda aumenta en 1.575.374 − 1.504.105 = 71.269 M€, aproximadamente un 4,74 %. El PIB pasa de 1.373.629 a 1.498.324 M€, un crecimiento nominal de alrededor del 9,08 %. Como el denominador crece más rápido, la ratio baja del 109,5 al 105,1 % en la tabla. Son 4,4 puntos porcentuales sobre las cifras publicadas con un decimal. No confundas crecimiento nominal con aumento de producción real. Los precios también influyen.
El déficit de 2023 explica 52.669 M€ de aquella variación de deuda. La diferencia de 18.600 M€ es el ajuste implícito entre déficit y variación de deuda que obtenemos de estas series. Puede haber adquisición de activos, movimientos de tesorería o efectos de valoración y otras diferencias. Para atribuir los 18.600 a causas concretas necesitaríamos la tabla oficial de conciliación de deuda. Este cálculo solo identifica la magnitud conjunta.
=Deuda final = deuda inicial − saldo con signo + otros ajustes
#Interés frente a principal
En un préstamo de 1.000 al 4 % anual con devolución íntegra al final de un año, el coste financiero es 40 y el principal devuelto es 1.000. La salida de efectivo es 1.040. Si se refinancia el principal mediante otra emisión, la deuda puede permanecer constante mientras se soportan intereses. La subida de los tipos de nuevas emisiones tarda en trasladarse al coste medio cuando hay títulos a tipo fijo pendientes de vencer.
Para medir el saldo primario retiramos el coste de los intereses del gasto. Solo para el Estado en contabilidad nacional, los 29.228 M€ de intereses llevan el saldo de −34.681 a −5.453 M€ antes de intereses. No apliques ese importe parcial al déficit de todas las administraciones.
#Tu decisión para el año siguiente
@laboratorio
El modelo parte de todas las administraciones. Modifica ingresos y gasto no financiero respecto a los niveles de 2023. El crecimiento nominal afecta aquí únicamente al denominador. Dejamos fuera efectos sobre empleo, consumo, recaudación inducida e intereses futuros. Los ajustes entre deuda y déficit se fijan por separado. Es un ejercicio contable de un año, sin pretensión de pronóstico.
Un aumento de gasto puede financiarse reasignando otra partida, recaudando más o asumiendo más déficit. Aunque dos combinaciones produzcan el mismo saldo, pueden afectar a hogares distintos. Para defender una propondrás quién soporta el coste, durante cuánto tiempo y con qué indicador revisarías la decisión.`,
reto:"Compara un aumento de gasto de 2.000 M€ sin ingresos adicionales con otro financiado mediante 2.000 M€ de ingresos extra. Mantén constantes el PIB y los ajustes. ¿Qué mide la diferencia?",
sol:"El primer saldo sería −54.669 M€ y el segundo −52.669. La deuda final del primer escenario sería 2.000 M€ mayor que la del segundo. Esto mide la diferencia mecánica de financiación. No calcula los efectos distributivos ni el crecimiento provocado por cada opción.",
test:["Si el PIB nominal crece más deprisa que la deuda positiva y ambos aumentan…",["La ratio deuda/PIB cae","El déficit es necesariamente cero","La deuda disminuye en euros"],0,"La fracción se reduce porque su denominador crece proporcionalmente más. Los dos últimos años de la tabla lo ilustran."]},
{
titulo:"Tu informe ante la comisión",temas:["18.08","18.09"],fuentes:["politicas","saldo","estado","puente","administraciones","eurostat"],
pregunta:"¿Recomendarías aumentar el crédito de vivienda solo con lo que has visto?",
texto:`La comisión dispone de cinco minutos. Una persona pide ampliar inmediatamente el presupuesto porque se pagó casi todo. Otra propone recortarlo porque se ejecutó menos de la mitad. Tu encargo es explicar qué mide cada cifra, qué información falta y qué decisión sería razonable mientras llega. Puedes defender opciones distintas si expones los supuestos y la evidencia que te haría cambiar de criterio.
#Primera página del informe
Abre con una frase que contenga año, política, perímetro, fase y unidad. A continuación justifica los dos porcentajes, localiza la mayor diferencia entre fases y separa una hipótesis de un dato comprobado. No llames ahorro a un remanente ni retraso irregular a una obligación pendiente sin examinar su vencimiento.
#Anexo de conciliación
@resumen
La tabla ordena las preguntas por documento. Las dos primeras filas no son el comienzo de una suma que termine en la última. Para pasar del consolidado al Estado hay que abrir otra cuenta. Para pasar de la caja a la contabilidad nacional regresa a los derechos y obligaciones del Estado y sigue la conciliación. En el anexo señala qué cambia en cada paso.
#Una propuesta que pueda verificarse
Imagina que dispones de 500 M€ adicionales para vivienda y debes elegir entre ampliar el crédito del programa o financiar una intervención alternativa. Explica si la dotación sería anual o recurrente. Identifica si financiarías compras, transferencias o préstamos recuperables. Si reasignas fondos, indica qué otro uso se sacrifica. Si los financias con deuda, explica qué supuestos haces sobre los ajustes y los intereses.
Diseña una prueba antes de comprometer el total. Por ejemplo, pide que se separen convocatorias abiertas al inicio y al final del año. Mide los días hasta la primera resolución y hasta el abono al destinatario. A igualdad de antigüedad, compara programas con condiciones similares. Para conocer el resultado final pide alquiler efectivo, ingresos del hogar y estabilidad residencial, con datos anonimizados. Documenta qué harías si la demanda elegible supera la oferta o si la ejecución se frena antes de comprometer el crédito.
#Cómo revisar tu entrega
Asigna dos puntos por cada criterio satisfecho. Primero, trazabilidad hasta tabla y edición. Segundo, denominadores correctos y diferencias entre fases. Tercero, perímetros y signos de la conciliación. Cuarto, coste y financiación de la propuesta. Quinto, indicador, plazo y evidencia que cambiaría la recomendación. Para cada criterio concede un punto si está incompleto y cero si falta. Revisa primero el criterio con menor puntuación.
@examen`,
reto:"Redacta entre 200 y 350 palabras. Incluye un titular, dos cálculos reproducibles, una comparación con el déficit nacional, una decisión sobre los 500 M€ y un dato que aún necesitas. Abre el modelo después de escribir.",
sol:"En 2023, la política 26 de la Cuenta General consolidada reconoció 2.487,313 M€ sobre 5.032,929 M€ de crédito definitivo, un 49,42 %. Se pagaron 2.454,935 M€, el 98,70 % de lo reconocido. El mayor salto se produce antes del compromiso, con unos 1.989,671 M€. No consta aquí cuántas familias recibieron la ayuda ni en qué fecha.\n\nEl saldo no financiero consolidado fue −46.375,115 M€. La cifra nacional de −52.669 M€ procede de otra cobertura y de la contabilidad nacional. Equivale al −3,52 % del PIB en la edición de la IGAE utilizada. No imputaría su diferencia a vivienda.\n\nAplazaría la ampliación general hasta identificar los proyectos maduros. En un mes pediría el calendario de modificaciones, la demanda elegible sin cubrir y las fechas de resolución y pago final. Si hubiera proyectos listos y falta demostrada de dotación, propondría transferencias adicionales de una sola vez por hasta 500 M€. Con ejecución completa, financiación mediante deuda, sin compensación ni otros efectos y suponiendo que todo fuese gasto adicional frente a terceros del conjunto público, el saldo nacional de referencia empeoraría hasta −53.169 M€.\n\nSi el problema fuera de tramitación, priorizaría resolver expedientes sobre aumentar la convocatoria. A los seis meses revisaría el tiempo mediano hasta el cobro y la proporción de beneficiarios que mantiene la vivienda. Una espera menor sin mejora residencial obligaría a revisar el diseño.",
test:["¿Qué comprobarías para saber si el programa alivió la carga de alquiler?",["Solo el porcentaje de crédito comprometido","Alquiler e ingresos de hogares con un grupo comparable","Solo el saldo nacional"],1,"Los datos financieros sirven para seguir el dinero. El resultado exige observar a los destinatarios y aproximar qué habría ocurrido sin la política."]}
];
