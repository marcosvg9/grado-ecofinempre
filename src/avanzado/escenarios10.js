export const escenarios = {
  "doble-deflactacion":{
    texto:"Mantén las facturas en 231 y 156 y la subida del precio de producción en el 10 %. ¿Con qué subida del precio de los insumos coinciden ambos métodos?",
    control:"Variación del precio de los insumos",min:-10,max:40,inicio:20,
    calcular:x=>[210-156/(1+x/100),75/1.1],
    etiquetas:["VAB por doble deflactación","VAB con un solo índice"],
    interpretar:x=>x===10?"Los precios relativos se mantienen. El atajo coincide con la doble deflactación.":x>10?"Con la misma factura, un mayor precio de los insumos implica menos cantidad comprada. El atajo infravalora el VAB.":"El atajo resta un volumen demasiado bajo de insumos y sobrevalora el VAB."
  },
  "pib-regional":{
    texto:"El centro C acredita 30 de los 150 millones. A reúne el 60 % de las horas de A y B. Cambia la productividad por hora de B respecto a A. ¿Cuándo recibe B la mitad del saldo?",
    control:"Productividad de B como porcentaje de la de A",min:50,max:200,inicio:100,
    calcular:x=>{const a=120*60/(60+40*x/100);return [a,120-a];},
    etiquetas:["VAB de A (M€)","VAB de B (M€)"],
    interpretar:x=>"El total de A y B sigue en 120 millones. "+(x===150?"B compensa exactamente sus menores horas con un 50 % más de VAB por hora.":"Cada hora en B pesa "+(x/100).toLocaleString("es-ES")+" veces lo que pesa una hora en A.")
  },
  "cuenta-satelite":{
    texto:"El hotel mantiene un VAB directo de 48. En el restaurante cambia solo la composición de los clientes. Su producción sigue en 200 y su VAB en 80. ¿Puede aumentar el VAB directo turístico con el VAB conjunto fijo?",
    control:"Ventas del restaurante a visitantes",min:0,max:100,inicio:25,
    calcular:x=>[48+80*x/100,140],
    etiquetas:["VAB directo turístico (miles de €)","VAB de ambas ramas (miles de €)"],
    interpretar:x=>"Cada punto adicional de ventas a visitantes reclasifica 800 euros de VAB. Quedan "+(92-80*x/100).toLocaleString("es-ES")+" miles de euros de VAB asociados al resto de clientes."
  }
};
