import {caso,ficha} from "../../avanzado/curso.js";

export default ficha("12.11",{
  titulo:"Cuentas financieras · instrumentos y matrices de quién a quién",
  requiere:"12.09 Cuentas de acumulación · 12.10 Resto del mundo",
  nucleo:"Dos sectores pueden mostrar la misma capacidad de financiación y asumir riesgos muy distintos. Identifica el instrumento, la contraparte y el motivo de la variación del saldo.",
  objetivo:"Construir una matriz sectorial, calcular B.9F y reconciliar la variación del balance con los flujos de financiación.",
  texto:[
    "La cuenta financiera registra adquisiciones netas de activos y contracción neta de pasivos. Una compra de bonos es positiva para el comprador y su venta negativa para el vendedor. Si el título ya existía, el emisor puede conservar su deuda intacta. El código F identifica la operación y AF la posición de balance.",
    "**F.1 a F.4.** F.1 agrupa oro monetario y derechos especiales de giro. El oro en lingotes mantenido como oro monetario carece de pasivo de contrapartida. F.2 incluye efectivo y depósitos. F.3 recoge valores representativos de deuda negociables, como letras y obligaciones. F.4 identifica préstamos, incluidos los hipotecarios. El plazo por sí solo no distingue un bono de un préstamo.",
    "**F.5 a F.8.** F.5 recoge participaciones en el capital y en fondos de inversión. F.6 incluye seguros, pensiones y garantías estandarizadas. F.7 agrupa derivados financieros y opciones de compra de acciones de empleados. F.8 recoge otras cuentas pendientes de cobro o pago, incluidos créditos comerciales y anticipos. Un proveedor que permite pagar a 60 días concede crédito comercial. Si un banco presta al cliente para cancelar esa deuda, cambia el instrumento y la contraparte.",
    "Para fondos de inversión, el hogar posee una participación frente al fondo. Los bonos de la cartera son activos del fondo. Una lectura de exposición económica final exige atravesar la cadena con información adicional y evitar sumar dos veces las mismas posiciones."
  ],
  metodo:"Del instrumento al saldo sectorial",
  modelo:[
    "Para cada instrumento bilateral construye Mᵢⱼ con el acreedor i en filas y el deudor j en columnas. La suma de la fila mide adquisiciones netas de activos y la columna, contracción neta de pasivos. B.9Fᵢ = Σⱼ Mᵢⱼ − Σⱼ Mⱼᵢ, sumando todos los instrumentos relevantes. Una amortización genera una entrada negativa en la celda original.",
    "En un conjunto cerrado de instrumentos emparejados, al incluir al resto del mundo los saldos suman cero. Consolidar elimina posiciones internas del agregado en ambos lados. Reduce los importes brutos sin cambiar el saldo neto cuando las dos caras coinciden.",
    "Para un activo, AF final − AF inicial = operaciones F + revalorizaciones + otras variaciones de volumen. Calcula B.9F solo con operaciones. Su diferencia con B.9 de la cuenta de capital exige revisar cobertura, devengo, valoración y fuentes. Nunca la cierres atribuyéndola por defecto a ganancias de capital."
  ],
  caso:"La intermediación cambia la matriz",
  pasos:[["Dibuja tres celdas","Los hogares colocan 65 en depósitos bancarios y compran 35 en bonos de nueva emisión empresarial. Los bancos prestan 65 a las empresas. El circuito representa el destino de un ahorro previo."],["Cierra filas y columnas","Hogares adquieren 100 y no contraen pasivos. Banca adquiere 65 y contrae 65. Empresas adquieren cero y contraen 100. Sus saldos son +100, 0 y −100."],["Consolida","Si agrupas hogares y banca, elimina el depósito interno de 65. Quedan dos créditos frente a empresas por un total de 100. El volumen de operaciones inicial de activo, 165, medía relaciones intermedias además de finales."]],
  aplicacion:"España · cuentas financieras del cuarto trimestre de 2025",
  analisis:[["Separa saldos y flujos","En la edición del Banco de España de abril de 2026 los activos financieros de hogares e ISFLSH aumentaron en 292,1 miles de millones durante 2025. Las operaciones de activo sumaron unos 95. Por diferencia quedan unos 197,1 para revalorizaciones, otros cambios y redondeo."],["Reconcilia porcentajes","La nota muestra operaciones de activo del 5,6 % del PIB y de pasivo del 2,1 %. Restar los porcentajes impresos da 3,5 puntos. El saldo publicado con los importes originales es del 3,6 % del PIB. Trabaja con valores sin redondear para cerrar."],["Sigue las contrapartes","Los hogares e ISFLSH fueron el principal proveedor neto de las instituciones financieras. El resto del mundo fue el principal proveedor de las administraciones públicas. Estas relaciones proceden del desglose bilateral. Con los totales por sector no podrías reconstruirlas de forma única."]],
  casos:[
    caso("Préstamos","Un banco concede 80 en préstamos a empresas y cobra 25 de principal. Obtiene 40 en depósitos netos de hogares. Si estas son sus únicas operaciones, calcula la adquisición neta de préstamos y B.9F del banco.",
      ["F.4 neto",55,"Resta las amortizaciones."],["B.9F",15,"Los depósitos son pasivos bancarios."],"Distingue principal de intereses.","F.4 = 80 − 25 = 55.","El banco adquiere 55 y contrae 40. Su saldo es 15."),
    caso("Conciliación","Una cartera empieza en 500 y termina en 570. Hubo compras por 60, ventas por 25 y una reclasificación de entrada por 5. Halla la operación neta y la revalorización.",
      ["Compra neta",35,"Descuenta las ventas."],["Revalorización",30,"Separa también la entrada por reclasificación."],"El cambio de saldo contiene tres componentes.","La compra neta es 35.","El cambio de 70 se descompone en 35 + 5 + 30."),
    caso("Deuda familiar","Según el Banco de España, la deuda de hogares e ISFLSH pasa de 696 a 723 miles de millones entre 2024 y 2025. Calcula la variación absoluta y relativa.",
      ["Variación (miles de millones)",27,"Usa final menos inicial."],["Variación (%)",2700/696,"La base es 696."],"Son posiciones de balance.","La diferencia es 27 y el incremento relativo 3,88 %.","Una deuda creciente puede perder peso si el PIB nominal crece más rápido. La diferencia de saldos tampoco mide por sí sola el endeudamiento neto.")
  ],
  practica:"Intermediación y balance",archivo:"cuentas-financieras",
  datos:[["Hogares e ISFLSH","Importe"],[["Aumento de activos en 2025","292,1"],["Operaciones de activo","95"],["Deuda al cierre de 2024","696"],["Deuda al cierre de 2025","723"]],"Banco de España, CFEE 2025T4. Miles de millones de euros, con la precisión de la nota."],
  encargo:"Reproduce el residual de activos y el cambio en la deuda. Explica qué serie pedirías para calcular B.9F sin usar la variación del stock.",
  resultado:"El residual es aproximadamente 197,1 miles de millones y la deuda sube un 3,88 %. Hace falta la contracción neta de todos los pasivos del mismo sector y periodo. La deuda publicada cubre solo parte de los instrumentos.",
  errores:[["Sumar títulos emitidos y títulos comprados","Son las dos caras de una misma emisión si coinciden instrumento y contraparte."],["Usar el nocional de un derivado en AF.7","El nocional sirve para calcular los pagos. El balance registra el valor del contrato según las reglas de valoración."]],
  puente:"Enlaza la capacidad de financiación de 12.09 con la reconciliación patrimonial de 13.10. Una compra de acciones con cargo a depósitos puede transformar el riesgo de un hogar y dejar intacto su B.9F.",
  preguntas:[["¿Cómo se clasifica una factura comercial pendiente?","En F.8, normalmente crédito comercial F.81."],["¿Qué cambia en una compraventa secundaria de bonos?","El titular cambia y el emisor puede mantener la misma deuda."],["¿Por qué consolidar?","Para eliminar relaciones internas y observar las posiciones del conjunto frente a terceros."],["¿Basta B.9F para identificar al acreedor?","Hace falta la matriz por contraparte e instrumento. Distintas redes producen los mismos saldos."]],
  test:[
    ["¿Qué registra un hogar al comprar participaciones de un fondo de bonos?",0,["F.5","Su contraparte es el fondo."],["F.3","El fondo posee esos bonos."],["F.4","No concede un préstamo."],["F.6","No se describe un derecho de seguro."]],
    ["¿En qué instrumento se registra una hipoteca bancaria ordinaria?",2,["F.1","Son activos de reserva específicos."],["F.2","Corresponde a efectivo o depósitos."],["F.4","Es un préstamo."],["F.7","La garantía no lo convierte en derivado."]],
    ["¿Qué movimiento eleva el saldo de acciones sin modificar B.9F por sí solo?",1,["Nueva emisión adquirida","Existe una operación."],["Subida de cotización","Es revalorización."],["Venta de títulos","Se registra desinversión."],["Amortización de un préstamo","Pertenece a otra categoría."]],
    ["Activos netos adquiridos por 8 y pasivos netos contraídos por 12 implican…",3,["20","Se restan."],["4","El signo está invertido."],["−12","Faltan los activos."],["−4","Hay necesidad de financiación."]]],
  fuentes:[
    ["Banco de España · CFEE 2025T4","https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/cuentas-financieras-4t2025.html","Edición del 10 de abril de 2026. Revisa las operaciones financieras netas bilaterales."],
    ["Eurostat · Financial instruments","https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3AFinancial_instruments","Categorías de instrumentos y contrapartidas."],
    ["SEC 2010 · Capítulos 5 y 7","https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32013R0549","Operaciones financieras y balances."]]
});
