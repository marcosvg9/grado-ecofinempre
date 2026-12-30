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
  ])
};
