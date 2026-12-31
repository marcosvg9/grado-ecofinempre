import {operacion,lotes,madera} from "../../avanzado/operaciones.js";

export default operacion("4.14",{
  requiere:"4.13 Programación lineal · 9.12 Fabricar o comprar",
  texto:["Decide si montar una línea antes de saber cuántas unidades producirá. La puesta en marcha cuesta F aunque se fabrique una sola pieza. Distribuir F entre unidades previstas y tratarlo como coste marginal altera la decisión cuando cambia la demanda.",
    "Introduce una variable binaria d para abrir y una cantidad entera n para producir. Impón 0 ≤ n ≤ Ud, donde U es la menor cota válida por capacidad o demanda. Para exigir producción positiva al abrir añade n ≥ d.",
    "La relajación sustituye los enteros por cantidades continuas. En maximización da una cota superior. Un plan entero factible ofrece la inferior. El algoritmo de ramificación y acotación descarta una rama cuando su techo ya no supera la mejor solución encontrada."],
  teoria:["De la relajación al plan ejecutable","Con dos artículos que consumen 4 y 5 horas y aportan 7 y 8 €, maximiza 7A + 8B con 4A + 5B ≤ 10. El techo continuo es 17,50 €, con A = 2,5. Redondear hacia abajo deja 14 €.",
    "Ramifica en A ≥ 3, imposible por capacidad, y A ≤ 2. Para cada B entero entre cero y dos, completa las horas con A. Obtienes 14, 15 y 16 €. Dos B alcanzan el óptimo. La brecha respecto a la cota continua es 1,50 €.",
    "Un U excesivo permite al modelo relajado pagar una fracción mínima de los costes de apertura. Un U demasiado bajo elimina planes posibles. Documenta el límite físico que utilizas."],
  ejemplo:["Un pedido de bastidores",["Relajación","Hay 55 pies³. Cada bastidor consume 12 y deja 50 €. La apertura cuesta 210 €. Con la línea abierta, 55/12 bastidores equivaldrían a un beneficio de 19,17 €."],["Enteros","Solo caben cuatro. Abrir genera 200 − 210 = −10 €."],["Alternativa","Mantener la línea cerrada deja cero. Se necesitan cinco bastidores vendidos y 60 pies³ para ganar dinero."]],
  base:["entera","trees",madera,lotes.map((y,i)=>["L"+(i+1),[12,16,20][i],y,50,700])],
  practica:["Cuándo merece la pena abrir","Cada pieza indivisible aporta 50 € y abrir cuesta 700 €. Calcula cuántas caben y el resultado condicionado a abrir. El taller puede rechazar el pedido.","¿Por qué puede aparecer un resultado negativo?","Se calcula el resultado si abres. El valor óptimo al decidir libremente es el máximo entre esa cifra y cero."],
  cuenta:["Consumo por pieza (pies³)|Madera (pies³)|Margen (€)|Fijo (€)","Piezas completas|Resultado si abres (€)","floor(y/x)|z*a-w",(x,y,z,w)=>[Math.floor(y/x),z*Math.floor(y/x)-w]],
  expresiones:["parte entera inferior de y / x","z × a − w"],
  control:["Consumo por pieza","pies³",8,30,(a,b)=>b>0?"Abre si puedes vender todas las piezas y no desplazas otros pedidos.":b===0?"El pedido cubre exactamente el coste de abrir.":"Rechaza el pedido si puedes evitar el coste de apertura."],
  experimento:"Localiza el salto entre cubrir el fijo y obtener margen positivo.",
  informe:["Negocia el rendimiento de L1. ¿Bastaría reducir el consumo de 12 a 11 pies³?","A 12 caben 13 y se pierden 50 €. A 11 caben 14 y se cubre el fijo. Para ganar hay que llegar a 15 unidades, como máximo 10,8 pies³ por pieza."],
  fallos:["Redondear toda la solución|Revalida cada restricción y considera mezclas alternativas.","Activar sin producir|La cota superior por sí sola permite d = 1 y n = 0."],
  puente:"Al evaluar inversiones en 7.03, estima flujos con turnos y vehículos enteros. Una ampliación de capacidad puede pasar años sin generar ventas suficientes.",
  dialogo:["¿Qué decide d?|La activación de la línea.","¿Para qué sirve la relajación?|Para acotar el óptimo entero y descartar ramas.","¿Por qué enumerar B basta en el ejemplo?|Para cada B conviene fabricar todo el A que quepa, porque tiene margen positivo.","¿Cuándo ignorar F?|Si el pago ya es irreversible y común a todas las opciones."],
  examen:[
    ["Con 57 pies³ y consumo de 11, caben…",2,"6|Exige 66.","5,18|Es la relajación.","5|Se consumen 55.","4|Todavía cabe otra pieza."],
    ["Si d = 0 y 0 ≤ n ≤ 50d, entonces…",0,"n = 0|El límite se anula.","n = 50|Requiere abrir.","n queda libre|La cota sigue vigente.","n ≥ 1|Sería incompatible."],
    ["El techo de una rama es 42 y ya se logran 44. Para maximizar conviene…",3,"Elevar el fijo|Cambia el problema.","Abandonar el plan de 44|Ya es factible.","Redondear a 43|Sobrepasa el techo.","Podar esa rama|No mejora el plan."],
    ["Margen 30 y apertura 90. ¿Cuándo aparece beneficio positivo?",1,"3 unidades|Solo cubren el fijo.","4 unidades|Dejan 30 € netos.","2 unidades|Faltan 30 €. ","1 unidad|Faltan 60 €."]
  ]
});
