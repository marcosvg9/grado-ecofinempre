import {operacion,ciudades} from "../../avanzado/operaciones.js";

export default operacion("9.17",{
  requiere:"9.16 Localización de instalaciones · 4.13 Programación lineal",
  texto:["Dos almacenes tienen diez expediciones disponibles cada uno. Deben atender Lisboa y Barcelona con un solo destino por expedición. Madrid tiene menor distancia hacia ambas ciudades. El problema consiste en decidir dónde usar cada una de sus diez plazas.",
    "Introduce envíos no negativos por origen y destino. Cada fila suma la oferta cuando se expide todo, y cada columna debe cubrir la demanda. Minimiza la suma de kilómetros por envío multiplicados por la tarifa. Si la oferta excede la demanda, permite capacidad ociosa.",
    "Con ofertas y demandas enteras, la formulación clásica de transporte admite una solución extrema entera por la estructura de su matriz. Al introducir costes fijos por arco o mínimos de carga, la propiedad puede perderse."],
  teoria:["Un ciclo de intercambio que demuestra optimalidad","Sea t el número de envíos Madrid–Lisboa y x la demanda de Lisboa. Los demás son 10−t de Madrid a Barcelona, x−t de París a Lisboa y 10−x+t de París a Barcelona. La factibilidad exige máximo(0,x−10) ≤ t ≤ mínimo(10,x).",
    "Incrementar t en uno aumenta también París–Barcelona y reduce las otras dos rutas. La variación es 668 + 1.033 − 636 − 1.799 = −734 km. Conviene el mayor t factible. En un problema de dos por dos este es el único grado de libertad.",
    "El razonamiento se generaliza con potenciales de filas y columnas. Para costes cᵢⱼ, busca uᵢ + vⱼ ≤ cᵢⱼ con igualdad en las rutas usadas. Entonces los costes reducidos son no negativos y el coste primal coincide con el dual."],
  ejemplo:["Un error de asignación de 7.340 km",["Método voraz","Con diez pedidos por ciudad, la ruta más corta lleva los diez de Madrid a Barcelona. París sirve Lisboa. Total de 24.350 km."],["Intercambio","Cada par de envíos cruzados ahorra 734 km. Se pueden intercambiar diez pares."],["Plan óptimo","Madrid sirve Lisboa y París sirve Barcelona. El total baja a 17.010 km, con un ahorro de 7.340 km."]],
  base:["rutas","eurodist",ciudades+" Desde Madrid, Lisboa y Barcelona están a 668 y 636 km. Desde París, a 1.799 y 1.033 km. Diez viajes por origen.",[["Pocos",6],["Equilibrio",10],["Muchos",14]]],
  practica:["Resolver veinte expediciones","Distribuye exactamente veinte viajes. Con x pedidos en Lisboa y 20−x en Barcelona, calcula t óptimo y kilómetros totales de ida.","¿Por qué se reserva Madrid para Lisboa?","La ventaja de Madrid sobre París es de 1.131 km para Lisboa y 397 para Barcelona. Se prioriza la mayor ventaja comparativa."],
  cuenta:["Demanda de Lisboa","Madrid a Lisboa|Total (km)","min(10,x)|16690+766*x-734*a",x=>[Math.min(10,x),16690+766*x-734*Math.min(10,x)]],
  control:["Pedidos de Lisboa","viajes",0,20,(a,b,x)=>x<10?"Madrid aún puede atender otro pedido de Lisboa desplazando uno de Barcelona.":x===10?"Madrid agota su capacidad con Lisboa. Cambia el coste de sustituir el siguiente destino.":"París absorbe los pedidos adicionales de Lisboa."],
  experimento:"Sustituye un envío a Barcelona por otro a Lisboa por debajo y por encima de diez.",
  informe:["En el escenario Muchos, compara el coste óptimo con el de Equilibrio.","Madrid atiende diez pedidos de Lisboa. París atiende cuatro de Lisboa y seis de Barcelona. El total de 20.074 km supera en 3.064 al de equilibrio. Cada cambio adicional cuesta 766 km porque Madrid está saturado."],
  fallos:["Usar el mínimo de cada columna|Un origen puede quedar sobreasignado.","Imponer igualdad con oferta sobrante|Deja holgura o introduce un destino ficticio que valore la capacidad ociosa."],
  puente:"Al estudiar ventaja comparativa en 2.11, compara diferencias de coste de oportunidad. Una ventaja absoluta en ambas rutas no decide la asignación del recurso escaso.",
  dialogo:["¿Cuántas ecuaciones independientes hay en dos por dos equilibrado?|Tres. Una suma se obtiene de las restantes.","¿Qué indica un ciclo con coste negativo?|Si puede recorrerse con flujo positivo, hay una mejora factible.","¿Qué cambia si duplicas todas las tarifas?|El plan óptimo se conserva y el coste se duplica.","¿Cuándo haría falta elegir arcos con binarias?|Cuando usar una ruta implica un fijo de activación."],
  examen:[
    ["Con x = 14, París sirve a Lisboa…",3,"14|Supera su capacidad.","10|Desaprovecha la ventaja madrileña.","6|Son los pedidos a Barcelona.","4|Madrid ya cubre diez."],
    ["Al intercambiar un par factible se ahorran…",1,"397 km|Solo una ventaja.","734 km|1.131 menos 397.","1.131 km|Falta la otra ruta.","1.528 km|Suma las ventajas."],
    ["Si las dos ofertas son diez y se piden 22 viajes, el modelo sin faltantes es…",2,"Degenerado|Describe otro fenómeno.","Ilimitado|Hay cotas físicas.","Inviable|Faltan dos plazas.","Óptimo|No hay plan factible."],
    ["Un coste reducido cero en una ruta sin uso sugiere…",0,"Posible óptimo alternativo|Comprueba que exista movimiento factible.","Un ahorro seguro|El coste marginal sería nulo.","Un error en toda la matriz|Puede haber empate.","Demanda nula|No se deduce."]
  ]
});
