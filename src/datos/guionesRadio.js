// Cada marca corresponde al MP3 editado, con las pausas de la narración.
function episodio(duracion,filas){
  return {duracion,capitulos:filas.map(([inicio,titulo,texto])=>({inicio,titulo,texto}))};
}
export default {
  "3.14":episodio(64.49,[
    [0,"La noticia","Te dicen que la economía crecerá este año, aunque la producción se quede quieta desde enero. ¿Cómo encajan esas dos cosas?"],
    [7.9,"Cuatro trimestres","Imagina una economía cuya producción trimestral pasa de noventa y siete a noventa y nueve, luego a ciento uno y termina en ciento tres."],
    [19.9,"Dos referencias","Haz la media de esas cuatro cifras. Sale cien. Y fíjate en el punto de partida del nuevo año. Estamos ya en ciento tres."],
    [30.75,"El arrastre","Si repetimos ese último nivel durante cuatro trimestres, la media anual pasa de cien a ciento tres. Ahí tienes un crecimiento del tres por ciento."],
    [42.75,"Una caída en enero","Ahora baja la producción a ciento dos en el primer trimestre y déjala ahí. Y aun así, la media anual sube un dos por ciento."],
    [52.49,"El titular","Antes de escribir que la economía se acelera, compara el último trimestre con el anterior. ¿Cuánto del crecimiento anual venía ya del año pasado?"]
  ]),
  "3.16":episodio(71.25,[
    [0,"La llamada del banco","El banco llama a dos vecinos. Ambos deben ciento veinte mil euros. A uno le sube el tipo de interés. Al otro, de momento, nada."],
    [12,"El contrato","Uno revisa su hipoteca variable hoy. El otro firmó a tipo fijo. Para aislar el efecto, imaginemos que el capital pendiente se mantiene constante."],
    [24,"Un punto","El tipo de la primera hipoteca sube un punto porcentual. Sobre ciento veinte mil euros, eso supone mil doscientos euros más de intereses al año."],
    [36,"La cuota","Son cien euros mensuales de intereses adicionales. Ojo, si la hipoteca también amortiza capital, el cambio de la cuota requiere otro cálculo."],
    [48,"La compra","Supón que el primer vecino absorbe cuarenta euros reduciendo su ahorro. Sesenta euros de ajuste en el consumo de cada mes."],
    [59.25,"Los plazos","Para pasar de estos dos vecinos al conjunto del país, pregunta cuántos préstamos se revisan ahora, quién tiene ahorros y quién cobra más intereses."]
  ]),
  "18.09":episodio(64.39,[
    [0,"El pedido","El último día de diciembre, un ayuntamiento recibe y acepta material de oficina. La empresa cobra en febrero. ¿En qué año situarías el gasto?"],
    [10.3,"La tesorería","Ponte primero en el lugar de quien lleva la caja. Si miras únicamente los pagos de diciembre, esa factura todavía no aparece."],
    [17.7,"El devengo","Ahora piensa en el momento de la entrega. El material se consume en diciembre. El gasto corresponde a ese año y queda una deuda con el proveedor."],
    [29.7,"Dos facturas","Hagamos números. El ayuntamiento paga noventa mil euros en el año. De ellos, diez mil liquidan una factura pendiente del año anterior."],
    [40.74,"La conciliación","Retira esos diez mil y añade veinte mil por el material recibido y pendiente de pago. Si no hay más ajustes, el gasto devengado asciende a cien mil euros."],
    [52.39,"Febrero","En febrero sale el dinero y se cancela la deuda. Si vuelves a contar la compra como gasto, ¿cuántas veces habrás registrado el mismo material?"]
  ]),
  "3.11":episodio(67.9,[
    [0,"La discusión","En una tertulia, alguien dice que la deuda ha aumentado. Otra persona responde que ha bajado. ¿Y si los dos tienen razón?"],
    [8.9,"El balance inicial","Piensa en un país que debe cien millones de euros. Su producción anual, medida a precios corrientes, también vale cien millones."],
    [19.9,"Los intereses","El coste medio de la deuda es del tres por ciento. El presupuesto, antes de intereses, está equilibrado. Supongamos que no hay otros ajustes."],
    [31.9,"El denominador","Para pagar los intereses, el país se endeuda en tres millones. Mientras tanto, su producción nominal aumenta un cinco por ciento."],
    [43.9,"La división","Divida ciento tres entre ciento cinco. La deuda se acerca al noventa y ocho por ciento de la producción anual. Ha subido en euros y ha bajado en proporción."],
    [55.9,"Otra economía","Ahora cambia solo el crecimiento nominal. Si fuese del uno por ciento, ¿qué superávit antes de intereses necesitarías para mantener constante la proporción?"]
  ]),
  "11.04":episodio(68.82,[
    [0,"El escaparate","Imagina una tienda en Estados Unidos durante la Gran Depresión. El tendero baja los precios. ¿Te parece una buena noticia para quien tiene deudas?"],
    [8.85,"La crisis","Tras el inicio de la contracción en mil novecientos veintinueve, llegaron varias oleadas de pánico bancario. Hoy vamos a aislar un mecanismo concreto."],
    [20.95,"Una panadería","Pensemos en una panadería ficticia. Debe cien dólares y vende cada barra a diez centavos. Para ingresar cien dólares necesita vender mil barras."],
    [32.83,"El precio baja","Ahora el precio de la barra cae a ocho centavos. La deuda sigue siendo de cien dólares. Para ingresar esa cantidad hacen falta mil doscientas cincuenta barras."],
    [44.82,"La asimetría","El precio ha caído un veinte por ciento y las barras necesarias han aumentado un veinticinco por ciento. Y eso antes de pagar la harina o los salarios."],
    [56.82,"La explicación","Si varias empresas intentan vender más a la vez y recortan sus compras, la situación puede empeorar. ¿Qué cambiaría si la deuda también se redujese un veinte por ciento?"]
  ]),
  "11.06":episodio(66.58,[
    [0,"La gasolinera","En octubre de mil novecientos setenta y tres, varios países árabes exportadores de petróleo impusieron un embargo a Estados Unidos. Imagina que diriges una fábrica."],
    [11.34,"El barril","Entre el momento anterior al embargo y enero del año siguiente, el precio del barril pasó de dos dólares con noventa centavos a once con sesenta y cinco."],
    [23.44,"La fábrica","Para hacer cuentas redondas, supongamos que el coste de tu combustible se multiplica por cuatro. Antes gastabas diez dólares en energía por cada cien de coste total."],
    [35.44,"El coste unitario","Si mantienes el consumo de energía por pieza, esos diez dólares pasan a cuarenta. Los otros noventa siguen igual. Fabricar la misma pieza cuesta ahora ciento treinta dólares."],
    [47.44,"La respuesta","¿Y si consigues gastar la mitad de combustible por pieza? El coste total baja a ciento diez."],
    [54.58,"Del coste al precio","Antes de trasladar esa subida al precio de venta, piensa en el margen, en la competencia y en lo que cuesta adaptar la fábrica. ¿Quién acaba pagando el ajuste?"]
  ]),
"23.12":episodio(75.245,[
    [0,"El pedido de harina","Es lunes y gestionas una panadería. Pronto tendrás que pedir la harina de la semana que viene. Tienes dos modelos para prever cuántos sacos vas a necesitar. ¿Con cuál te quedas?"],
    [12.69,"El sobre cerrado","Primero, ajustas los dos modelos con el historial del año pasado. Reservas enero y dejas febrero en un sobre cerrado para evaluar tu elección."],
    [23.24,"Cuánto cuesta equivocarse","Imagina que te cuestan lo mismo un saco de más y uno de menos. Decides comparar los errores en valor absoluto. Así evitas que un exceso compense una falta."],
    [36.72,"La elección de enero","En enero gana el segundo modelo y anotas tu decisión. Ahora sí, abrimos el sobre. Dentro están los resultados de dos semanas de febrero."],
    [47.9,"Las dos semanas","En esas dos semanas, el primer modelo se equivocó en dos sacos cada vez. El segundo acertó de pleno la primera semana, pero en la segunda se desvió en tres."],
    [61.9,"Un envío urgente","El segundo sigue ganando por medio saco de media. ¿Y si un fallo grande te obliga a pagar un envío urgente? Prueba a elevar los errores al cuadrado. ¿Cambia el ganador?"]
  ]),
  "4.03":episodio(82.79,[
    [0,"Una ventaja pequeña","Volvamos a la panadería. Tu modelo ha ganado por medio saco de media en febrero. Con solo dos semanas de prueba, ¿te fiarías de esa ventaja?"],
    [11.12,"Dos papeles","Coge dos papelitos. En el primero, apunta los errores absolutos de ambos modelos en la primera semana, dos y cero. En el segundo, los de la segunda semana, dos y tres."],
    [25.1,"Con devolución","Mete los papeles en una taza. Saca uno, anota las dos cifras y devuélvelo antes de sacar el siguiente. Acabas de hacer una réplica de lo que llamamos bootstrap por pares."],
    [39.25,"Semanas repetidas","Hay cuatro secuencias igual de probables. Si repites la primera semana, el segundo modelo gana por dos sacos. Si repites la segunda, pierde por uno."],
    [51.85,"El resultado mixto","En las dos secuencias mixtas, vuelve a ganar por medio saco. Gana en tres de las cuatro. Eso no quiere decir que tenga un setenta y cinco por ciento de probabilidades de ganar en marzo."],
    [66.16,"Semanas conectadas","¿Y si una huelga de reparto dura varias semanas? Conviene extraer bloques de semanas consecutivas para conservar parte de esa dependencia. Con solo dos semanas, antes de sacar conclusiones, ampliaría la prueba."]
  ]),
  "4.15":episodio(66.1,[
    [0,"La ventanilla","En una oficina de empleo quieren saber cuántas personas encontrarán trabajo tras un curso. Solo han terminado diez. ¿Qué dirías si seis ya tienen contrato?"],
    [11.43,"La primera cifra","La proporción observada es del sesenta por ciento. Ahora bien, diez personas son muy pocas. Imagina que dispones de información anterior."],
    [21.5,"El punto de partida","Tu distribución previa es una beta con parámetros dos y dos. Está centrada en la mitad. Le das un peso equivalente a cuatro observaciones."],
    [32.7,"Llegan los datos","Sumas los seis contratos al primer parámetro y los cuatro casos restantes al segundo. Obtienes una beta con parámetros ocho y seis."],
    [43.32,"La predicción","¿Qué probabilidad asignas a que la siguiente persona encuentre trabajo? Si los casos son comparables e independientes dado el parámetro, divides ocho entre catorce."],
    [54.35,"La pregunta pendiente","Sale algo más del cincuenta y siete por ciento. Pero cuidado. Para decir que el curso funciona, aún falta saber qué habría ocurrido sin él."]
  ]),
  "20.06":episodio(64.2,[
    [0,"La lista de espera","Volvamos a la oficina de empleo. Esta vez hay más solicitudes que plazas. Para acceder al curso hace falta sacar setenta puntos en una prueba."],
    [9.48,"A ambos lados","Imagina a dos aspirantes. Una saca sesenta y nueve coma nueve. La otra, setenta coma uno. Solo la segunda entra en el curso."],
    [20.4,"El salto","Al acercarte al corte desde abajo, la tasa estimada de empleo llega al cuarenta por ciento. Desde arriba, al cincuenta y dos."],
    [30.8,"La comparación","La diferencia son doce puntos porcentuales. ¿Se la puedes atribuir al curso? Necesitas que, sin el programa, la tasa evolucionara de forma continua."],
    [41.94,"La beca","Y ahora descubres algo. Quien alcanza los setenta puntos recibe también una beca de transporte. La beca podría facilitar la búsqueda de trabajo."],
    [52.6,"El alcance","En ese caso, el salto recoge el efecto conjunto cerca del corte. Antes de extrapolar, pregunta qué otras reglas cambian justo en el mismo sitio."]
  ]),
  "3.13":episodio(66.1,[
    [0,"El consejo","Imagina que hoy tienes voto en el banco central. La inflación está en el tres por ciento. El objetivo es el dos. ¿Qué tipo propones?"],
    [11.54,"La referencia","Toma una regla de Taylor sencilla. Supón que el tipo real neutral es del uno por ciento. Añade la inflación actual. Ya tienes cuatro."],
    [22.8,"Los precios","La inflación supera el objetivo en un punto. La regla añade la mitad de esa desviación. De momento, llevas cuatro y medio."],
    [33.16,"La actividad","Pero la economía produce un dos por ciento menos que su potencial. Multiplicas esa brecha por un medio. Toca restar un punto."],
    [43.58,"El voto","El resultado es un tipo nominal del tres y medio por ciento. ¿Qué pasaría si la brecha fuese cero? Volverías al cuatro y medio."],
    [54.68,"El matiz","La dificultad está en que nadie observa directamente el producto potencial. Antes de votar, yo pediría otra estimación de la brecha. ¿Cambiaría tu decisión?"]
  ]),
  "23.03":episodio(69.2,[
    [0,"La sorpresa","Es jueves. El banco central acaba de subir los tipos medio punto. En la mesa de análisis te preguntan cuánto de esa subida ha sido una sorpresa."],
    [10.67,"La víspera","Ayer el mercado ya esperaba una subida de un cuarto de punto. La decisión supera esa previsión en veinticinco puntos básicos."],
    [20.52,"El modelo","Imagina que has identificado una perturbación monetaria. En tu modelo, una sorpresa de un punto reduce la producción un cero coma ocho por ciento al cabo de un año."],
    [33.95,"La escala","Si la respuesta es lineal, divide esa caída entre cuatro. Para nuestra sorpresa, obtienes una caída del cero coma dos por ciento."],
    [44.4,"La referencia","¿Significa eso que dentro de un año la producción será menor que hoy? No necesariamente. Comparas con la trayectoria que habría seguido sin esa perturbación."],
    [56.3,"Otra noticia","Durante la rueda de prensa también se anunció una revisión del crecimiento. ¿Puedes separar el efecto de los tipos del efecto de esa noticia? Ahí empieza la identificación."]
  ]),
  "26.03":episodio(63.60,[
    [0,"La pregunta del comité","Al cerrar la sesión, el comité de riesgos te hace una pregunta. Si mañana tenemos un mal día, ¿cuánto podríamos perder?"],
    [10.03,"El umbral","Ordena las pérdidas de cien sesiones, de menor a mayor. En el puesto noventa y cinco aparece una pérdida de diez mil euros."],
    [18.6,"Cinco días difíciles","Ese es nuestro umbral histórico al noventa y cinco por ciento. Quedan cinco días peores. ¿Qué pasó en esas cinco sesiones?"],
    [29.25,"Mirar la cola","En cuatro perdimos doce mil euros cada día. En la última, treinta y dos mil. En total, ochenta mil euros."],
    [40.43,"Dos cifras","Divide entre cinco. La pérdida media en esa cola fue de dieciséis mil euros. Ahora puedes dar al comité dos cifras distintas."],
    [51.36,"El día extremo","Imagina que en la peor sesión hubiéramos perdido el doble. El umbral seguiría en diez mil. ¿Cuánto cambiaría la media de los cinco peores días?"]
  ]),
  "26.04":episodio(65.40,[
    [0,"El sobre cerrado","Hoy vas a comprobar si el modelo de riesgos funciona. Antes de abrir la sesión, escribe el límite previsto y guárdalo en un sobre."],
    [9.38,"La excepción","Al cierre, abre el sobre. Si la pérdida supera lo que habías escrito, marca una cruz en el calendario. Acabas de registrar una excepción."],
    [20.82,"La referencia","Hazlo durante quinientas sesiones. Con un nivel de confianza del noventa y cinco por ciento, esperarías unas veinticinco cruces si el modelo está bien calibrado."],
    [32.1,"Dos calendarios","Dos equipos te entregan sus calendarios. Los dos tienen veinticinco cruces. En el primero están repartidas a lo largo de los dos años."],
    [42.01,"La racha","En el segundo aparecen todas seguidas. La proporción de excepciones es idéntica, pero durante semanas el modelo ha llegado tarde al riesgo."],
    [53.6,"Qué comprobar","Además de contar las cruces, mira qué ocurre al día siguiente de cada una. ¿Es más frecuente volver a superar el límite después de haberlo superado ayer?"]
  ]),
  "10.11":episodio(70.60,[
    [0,"El reparto","Imagina tres hogares. El primero gasta seiscientos euros al mes. El segundo, mil. Y el tercero, mil cuatrocientos. La media es de mil euros."],
    [11.58,"La propuesta","El ayuntamiento propone retirar una décima parte de cada gasto y repartir lo recaudado a partes iguales entre los tres hogares."],
    [21.35,"Las cuentas","Entran sesenta euros del primero, cien del segundo y ciento cuarenta del tercero. Salen cien euros para cada hogar. Las cuentas cuadran."],
    [32.7,"Después del reparto","El primero gana cuarenta euros. El segundo se queda como estaba. El último pierde cuarenta. La distancia entre los extremos baja de ochocientos a setecientos veinte euros."],
    [46.07,"La desigualdad","Todas las distancias se reducen un diez por ciento y la media se mantiene. Así que el índice de desigualdad de Gini también cae un diez por ciento."],
    [58.16,"La unidad de análisis","Antes de recomendar la medida, pregunta cuántas personas viven en cada casa. Si una familia tiene cuatro miembros y otra solo uno, ¿compararías directamente sus gastos?"]
  ]),
  "20.10":episodio(64.58,[
    [0,"La propuesta","Tu municipio estudia abrir una línea de autobús. Ponemos todas las cifras en euros de hoy. Prestar el servicio cuesta cien mil euros."],
    [8.42,"El tiempo","El estudio de movilidad estima un ahorro total de ocho mil horas. ¿Qué valor tendría que tener cada hora para justificar el proyecto solo con ese ahorro?"],
    [17.99,"El umbral","Divide cien mil entre ocho mil. Necesitas doce euros y medio por hora. Ese es el umbral que te interesa discutir con el equipo."],
    [29.14,"El escenario central","Si valoras cada hora en quince euros, el ahorro suma ciento veinte mil. Al descontar el coste del servicio, quedan veinte mil euros de beneficio social neto."],
    [41.78,"La taquilla","Alguien propone sumar también la venta de billetes. Cuidado. Si viajeros y operador están dentro del análisis, lo que paga uno lo recibe el otro."],
    [53.29,"La decisión","Ahora imagina que el autobús ahorra solo seis mil horas. Mantén los quince euros por hora y vuelve a hacer las cuentas. ¿Cambiarías tu recomendación?"]
  ]),
  "9.12":episodio(69.4,[
    [0,"El pedido","Una fábrica necesita mil piezas. El proveedor cobra nueve euros por cada una. En tu informe, fabricar la pieza cuesta once. ¿Firmas el pedido?"],
    [11.23,"El desglose","Antes de firmar, pide el desglose. Siete euros son materiales y mano de obra que te ahorras si compras fuera. Los otros cuatro son alquiler."],
    [22.58,"La nave","Aunque encargues las piezas al proveedor, seguirás pagando la nave. Con la máquina parada, fabricar te ahorra dos euros por pieza. Dos mil en total."],
    [34.8,"La segunda oferta","Ahora llama otro cliente. Si liberas la máquina, puedes aceptar su pedido. Después de cubrir sus costes, te dejaría tres mil euros."],
    [45.1,"La decisión","Comprar las piezas te cuesta dos mil euros más, pero te permite ganar tres mil con el otro pedido. El saldo a favor de comprar es de mil euros."],
    [56.31,"Qué comprobar","Antes de recomendarlo, comprueba los plazos del proveedor. Y hazte una pregunta. ¿Cuánto margen tendría que dejar el nuevo pedido para que te diera igual fabricar o comprar?"]
  ]),
  "7.09":episodio(64.39,[
    [0,"El informe","Te pasan una valoración de empresa. Casi todo el valor viene de los años para los que ya no hay un presupuesto detallado. ¿Por dónde empezarías a revisar?"],
    [10.31,"La perpetuidad","Imagina que el primer flujo del año que viene es de seis millones de euros. A partir de ahí, se espera que crezca un dos por ciento cada año."],
    [20.15,"La distancia","Con un coste de capital del ocho por ciento, resta dos puntos y te quedan seis. Divide los seis millones entre cero coma cero seis."],
    [30.39,"Un punto más","Obtienes cien millones de euros. Ahora sube el coste de capital al nueve por ciento. El mismo negocio vale unos ochenta y seis millones."],
    [41.92,"La inversión","Alguien propone elevar el crecimiento para recuperar la valoración anterior. Pregunta cuánto habrá que reinvertir para crecer más."],
    [51.65,"La comprobación","Si los proyectos nuevos rinden lo mismo que cuesta financiarlos, crecer más puede dejar el valor intacto. Compruébalo cambiando a la vez el crecimiento y la reinversión."]
  ]),
  "31.01":episodio(65.11,[
    [0,"El último cuestionario","Hoy te queda presupuesto para una entrevista más. Trabajas con dos grupos de municipios del mismo tamaño. ¿A cuál le darías esa última entrevista?"],
    [10.45,"La muestra","Ya has entrevistado a diez hogares en cada grupo. En el primero, los gastos se parecen mucho. En el segundo hay diferencias enormes."],
    [20.4,"La dispersión","Para concretar, imagina que la desviación típica del segundo grupo es el doble que la del primero. ¿Dónde ganarías más precisión?"],
    [31.52,"La varianza","Con los mismos tamaños y costes, mira las varianzas. Si duplicas la desviación típica, multiplicas la varianza por cuatro."],
    [41.17,"El beneficio","Añadir la entrevista al segundo grupo reduce la varianza de la media estimada cuatro veces más que añadirla al primero. Esa es la comparación que importa."],
    [53.16,"El coste","Ahora imagina que llegar al segundo grupo cuesta cinco veces más. Si pudieras repartir un presupuesto amplio, ¿en qué grupo ganaría más precisión cada euro adicional al principio?"]
  ]),
  "31.02":episodio(70.62,[
    [0,"El titular","Una encuesta estima un gasto medio de ciento cuarenta euros. Antes de publicar el titular, miras quién ha contestado. Y encuentras una sorpresa."],
    [11.14,"Quién responde","Ocho de cada diez respuestas vienen de ciudades. Las otras dos, de zonas rurales. Pero en la población cada grupo representa la mitad."],
    [21.65,"Las dos medias","El gasto medio en las ciudades es de ciento cincuenta euros. En las zonas rurales, de cien. Con las respuestas tal como llegan, obtienes ciento cuarenta."],
    [34.12,"El ajuste","Usa ahora el reparto de la población. La mitad de ciento cincuenta más la mitad de cien. El resultado baja a ciento veinticinco euros."],
    [45.06,"La pregunta","¿Ya puedes publicar tranquilo? Imagina que, dentro de las zonas rurales, solo contestan los hogares que más gastan. Su media podría seguir siendo demasiado alta."],
    [57.45,"El límite","Ajustar los pesos corrige la mezcla de los dos grupos. Para saber si también hay sesgo dentro de cada uno, necesitarás otra fuente o volver a contactar con quienes no respondieron."]
  ]),
  "6.04":episodio(239.01,[
    [0,"Un viernes de lluvia","El viernes por la tarde empieza a llover. Estás a punto de anunciar el precio de las entradas de un festival al aire libre. Llamas a la persona que lleva las cuentas y le haces una pregunta muy sencilla. Si vendemos quinientas entradas, ¿nos llega para pagar el festival?"],
    [15.76,"Los costes del recinto","Te pide un minuto. El alquiler del recinto, el escenario y los contratos de los artistas suman seis mil euros. Ese dinero está comprometido aunque se vendan pocas entradas. Además, por cada persona que venga habrá que pagar ocho euros de seguro, personal de apoyo y materiales."],
    [34.45,"Qué deja una entrada","Vamos a probar con una entrada de veinte euros. En cuanto vendes la primera, ingresas veinte, pero ya sabes que ocho se van a ir en atender a esa persona. Te quedan doce para cubrir los seis mil de partida. A esos doce euros los llamamos margen de contribución."],
    [53.14,"El punto de equilibrio","Haz la cuenta conmigo. Divide los seis mil euros de costes fijos entre los doce que aporta cada entrada. Salen quinientas entradas. Justo las que habíamos planteado. En el gráfico, la línea de ingresos se cruza con la de costes en ese punto. Aún no has ganado nada."],
    [72.71,"Una plaza más","Ahora entra una persona más. El escenario sigue siendo el mismo y no hace falta ampliar el recinto. La entrada número quinientos uno te deja doce euros de beneficio adicional. Pero cuidado. Si para abrir otra zona hubiera que contratar a un segundo equipo, tendrías que rehacer la cuenta."],
    [93.26,"El colchón de ventas","A veinte euros, el equipo comercial espera vender seiscientas entradas. Son cien más de las que necesitas para cubrir costes. Si el pronóstico se cumple, ganarás mil doscientos euros. Antes de celebrar el resultado, piensa qué pasaría si subieras el precio. ¿Seguirían viniendo las mismas personas?"],
    [113.47,"La curva de demanda","El equipo comercial te propone una regla para este ejercicio. Cada vez que subas un euro el precio, perderás cincuenta ventas. Y si bajas un euro, ganarás cincuenta. Es una hipótesis de trabajo. Para saber si se cumple de verdad, necesitaríamos información sobre cómo responde el público."],
    [132.26,"Entradas a dieciocho","Empecemos por la opción que más llena el recinto. Si cobras dieciocho euros, vendes setecientas entradas. Cada una aporta diez euros. En total, siete mil. Descuenta los seis mil fijos y te quedan mil euros. Has vendido cien entradas más que antes y ganas doscientos euros menos."],
    [153.86,"Entradas a veintidós","¿Y si hacemos lo contrario? A veintidós euros vendes quinientas. El margen por persona sube a catorce. Multiplica catorce por quinientas y vuelves a tener siete mil euros para cubrir costes fijos. Dos precios, dos públicos de tamaños distintos y exactamente el mismo beneficio."],
    [175.42,"La diferencia entre vender y ganar","Mira ahora el centro de la curva. A veinte euros consigues el mayor beneficio de las cuatro propuestas. En cambio, a dieciocho euros es cuando más facturas. ¿Cómo puede ser? Con la entrada barata ingresas seiscientos euros más, pero atender a esas cien personas adicionales cuesta ochocientos."],
    [196.91,"Si vuelve a llover","Volvamos al viernes de lluvia. Imagina que, a cualquier precio, vendes cien entradas menos de las previstas. A veinte euros te quedarías justo en el punto de equilibrio. A veintidós, te faltarían cuatrocientos euros. El precio que parecía protegerte porque dejaba más margen por persona también tiene su riesgo."],
    [218,"Tu primera decisión","Te toca decidir. Elige un precio y una previsión de ventas. Si quieres seguir mi ejemplo, deja la entrada en veinte euros y mantén las seiscientas ventas. Guarda tu decisión. En la próxima clase llega la factura del escenario y vamos a descubrir cuánto dinero tienes disponible para pagarla."]
  ]),
  "7.08":episodio(236.86,[
    [0,"La llamada del proveedor","El escenario está montado. Los técnicos acaban de probar el sonido y el responsable del recinto te llama. Quiere saber a qué hora vas a pagarle. Abres la aplicación del banco. Tienes cuatro mil euros. Entonces recuerdas una cláusula del contrato con la plataforma de venta de entradas."],
    [18.86,"Cuándo entra el dinero","La plataforma te liquidará la taquilla al día siguiente del festival. Y hoy tienes que pagar todos los costes. Antes de seguir, recupera tu decisión de la clase anterior. Yo voy a usar la entrada de veinte euros y las seiscientas ventas previstas. Tú puedes tener otras cifras."],
    [38.95,"La factura completa","En mi ejemplo, el festival ingresará doce mil euros. Primero tengo que pagar seis mil de costes fijos y otros cuatro mil ochocientos por atender al público. Son diez mil ochocientos en total. Con los cuatro mil que tengo en el banco, ¿cuánto dinero me falta hoy?"],
    [58.31,"El descubierto que no puedes tener","Me faltan seis mil ochocientos euros. Mañana, en cuanto cobre, tendré dinero de sobra. Pero el banco solo me presta cinco mil. Incluso agotando el crédito me quedarían mil ochocientos euros por conseguir. Vamos a ver qué alternativa nos ofrece la plataforma para resolver el problema."],
    [76.21,"La oferta de anticipo","Puedes pedir que te adelante una parte de la taquilla, en bloques del diez por ciento. Por cada cien euros que adelantes, te entregará noventa y ocho. Se queda dos de comisión. El resto de la taquilla lo recibirás mañana, sin comisión adicional. ¿Cuánto pedirías por adelantado?"],
    [96.27,"Una primera prueba","De los doce mil euros en entradas solicitas mil doscientos. La plataforma descuenta veinticuatro y te transfiere mil ciento setenta y seis. Sigue faltando dinero. Al llegar al límite del crédito te quedan seiscientos veinticuatro euros sin cubrir. Hace falta otro bloque."],
    [116.9,"El segundo bloque","Pide ahora el veinte por ciento. La plataforma descuenta cuarenta y ocho euros de comisión y te adelanta dos mil trescientos cincuenta y dos. Solo tienes que pedir prestados cuatro mil cuatrocientos cuarenta y ocho. Esta vez el banco sí llega."],
    [132.94,"El coste de llegar a tiempo","En este contrato ficticio, el crédito cuesta un uno por ciento del dinero utilizado por toda la operación. Por los cuatro mil cuatrocientos cuarenta y ocho euros pagarás cuarenta y cuatro euros con cuarenta y ocho céntimos. Añade la comisión de la plataforma. Financiar el festival cuesta algo más de noventa y dos euros."],
    [155.78,"El día después","Llega la liquidación. Cobras los nueve mil seiscientos euros que quedaban pendientes. Devuelves al banco el préstamo y los intereses. En la cuenta quedan cinco mil ciento siete euros con cincuenta y dos céntimos. Recuerda que empezaste con cuatro mil. La diferencia es lo que has ganado después de financiarte."],
    [179.09,"¿Y si lo adelantas todo?","Hay quien prefiere olvidarse del banco y adelantar toda la taquilla. Es una opción cómoda. En mi ejemplo pagarías doscientos cuarenta euros en comisiones. Compáralos con los noventa y dos euros y pico de antes. La tranquilidad de tener todo el dinero hoy también tiene un precio."],
    [196.88,"Una regla para decidir","En este caso, el anticipo es más caro que el crédito. Por eso empiezo por buscar el menor anticipo que permita pagar a tiempo sin superar el límite del banco. Si cambian las tarifas, hay que volver a comparar. Y si las ventas aún son inciertas, me interesa conservar un colchón."],
    [214.68,"La reunión de cierre","Ahora vuelve a tus cifras. Elige el anticipo, comprueba si puedes pagar y prepara una explicación de un minuto para tus socios. Diles cuánto ganáis, cuánto tenéis que pedir al banco y qué harías si vendierais cien entradas menos. Son tres preguntas distintas. Una buena decisión tiene que responder a las tres."]
  ])
};
