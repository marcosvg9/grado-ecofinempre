import guiones from "./datos/guiones.js";
import nuevos from "./datos/magistrales.js";

export const audios={...guiones,...nuevos};
export const cursos={
  consejo:{titulo:"De la caja al consejo de administración",pasos:[
    {id:"6.11",titulo:"El circulante",corte:2,
      pregunta:"Clientes aumenta 50.000 €, existencias 30.000 € y proveedores 20.000 €. ¿Cuánto dinero adicional queda comprometido?",
      opciones:["100.000 €","60.000 €","40.000 €"],bien:1,
      razon:"Las dos primeras partidas absorben 80.000 €. Proveedores financia 20.000 €. La diferencia de 60.000 € es la necesidad adicional de fondos. En el modelo retrasa un cobro y comprueba por qué la línea necesaria depende también del calendario."},
    {id:"7.03",titulo:"El valor de la máquina",corte:2,
      pregunta:"El proyecto genera 39.000 € cada año y al final recupera 10.000 € de circulante. ¿Qué flujo del proyecto descuentas en el tercer año?",
      opciones:["49.000 €","39.000 €","49.000 € más el préstamo"],bien:0,
      razon:"Se recuperan los 10.000 € una sola vez. El préstamo pertenece al plan de financiación. Comprueba qué sucede al bajar de 39.000 a 36.000 € y al ampliar la línea sin mejorar las ventas."},
    {id:"9.01",titulo:"El voto",corte:2,
      pregunta:"Ventas recorta los flujos anuales a 36.000 € y se mantiene la línea de 32.000 €. ¿Qué propones antes de recibir nuevos pedidos?",
      opciones:["Firmar con la antigua previsión","Firmar si aumenta la línea","Aplazar y verificar ventas y financiación"],bien:2,
      razon:"Con el supuesto revisado, el VAN es de unos −2.960 € y faltan 5.000 € de crédito. Ampliar la línea resuelve la liquidez inicial. Para defender la creación de valor hace falta además revisar los flujos. Compara un cobro único con una mejora recurrente.",inicio:[36,32,0]}
  ],url:"#/laboratorio/simulaciones/tesoreria",accion:"Asumir la dirección financiera",
  defensa:"Tienes un minuto para defender el voto. Da el VAN, el déficit de financiación y una condición comercial que te haría cambiar de decisión."},
  riesgos:{titulo:"Tres riesgos ante el comité de inversión",pasos:[
    {id:"7.11",titulo:"Divisas",corte:2,
      pregunta:"Se esperan 100.000 USD y se han vendido 70.000 a plazo. Si cada dólar pierde un céntimo de euro, ¿cuánto disminuye el cobro neto?",
      opciones:["1.000 €","700 €","300 €"],bien:2,
      razon:"Los 30.000 USD sin cubrir pierden 0,01 € cada uno. Reduce ahora el cobro a 60.000 USD. Tendrás que comprar dólares para cumplir el contrato y el signo de la exposición cambia."},
    {id:"8.02",titulo:"Tipos de interés",corte:2,
      pregunta:"Dos títulos vencen a cinco años. El tipo pasa del 4 al 5 %. ¿Cuál pierde más en porcentaje y cuál en euros por título en este ejemplo?",
      opciones:["El cupón cero en ambas medidas","El cupón cero en porcentaje y el de cupón de 6 € en euros","El de cupón de 6 € en porcentaje y el cupón cero en euros"],bien:1,
      razon:"El cupón cero pierde un 4,67 % sobre 82,19 €, unos 3,84 €. El otro pierde un 4,20 % sobre 108,90 €, unos 4,57 €. Para comparar carteras, fija primero si igualas nominales o importes invertidos."},
    {id:"8.05",titulo:"Riesgo de estimación",corte:2,
      pregunta:"La cartera a partes iguales cumple las restricciones de la optimización. ¿Dónde tiene garantizada la cartera óptima una varianza menor o igual con el mismo estimador?",
      opciones:["En la muestra de estimación","En las siguientes cien sesiones","En cualquier periodo con caídas"],bien:0,
      razon:"La cartera 50/50 estaba entre las alternativas. Fuera de muestra cambian las covarianzas. Acorta la ventana a cien retornos y comprueba si el signo de la diferencia de volatilidad coincide con el de la pérdida en la cola."}
  ],url:"#/laboratorio/simulaciones/cartera",accion:"Tomar decisiones de cartera",
  defensa:"Explica en un minuto qué importe sigue expuesto, en qué unidad medirías la pérdida y cómo evaluarías la cartera fuera de muestra."},
  pib:{titulo:"Del indicador al titular del PIB",pasos:[
    {id:"23.11",titulo:"La sorpresa",corte:3,
      pregunta:"Las ventas suben un 3 % frente al 2 % esperado. Partes de un crecimiento del PIB del 0,4 % y cada punto de sorpresa lo mueve 0,1 puntos. ¿Qué previsión firmas?",
      opciones:["0,7 %","0,5 %","0,3 %"],bien:1,
      razon:"El modelo ya recogía el 2 %. Solo incorporas la sorpresa. Al sumar 0,1 × (3 − 2) a 0,4 obtienes 0,5 %. Prueba qué ocurre si las ventas crecen menos de lo previsto."},
    {id:"15.08",titulo:"Dos ediciones",corte:2,
      pregunta:"El índice pasaba de 100 a 101. Ahora se revisa el trimestre de partida a 100,2 y el último sigue en 101. ¿Qué tasa publicarías, a una décima?",
      opciones:["1,2 %","1,0 %","0,8 %"],bien:2,
      razon:"Con la nueva base, 100 × (101 / 100,2 − 1) ≈ 0,798 %. La tasa se revisa a la baja aunque el último nivel no cambie. ¿Qué revisión del numerador invertiría el signo?"},
    {id:"europa",ficha:"3.01",titulo:"España y la zona euro",corte:3,
      pregunta:"En la unión ficticia, un país pasa de 100 a 102 millones y el otro sigue en 900. A precios comunes, ¿cuánto crece el conjunto?",
      opciones:["0,2 %","1,0 %","1,8 %"],bien:0,
      razon:"Dos millones sobre mil son el 0,2 %. El primer país aporta 0,2 puntos y crece 1,8 puntos más que la unión. En Eurostat, el 0,7 % español y el 0,4 % de la zona euro en 2026T3 dan una diferencia de 0,3 puntos. Para calcular aportaciones reales hacen falta pesos y el método de encadenamiento."},
    {id:"10.10",titulo:"El informe",corte:3,
      pregunta:"Nuevo caso ficticio. El PIB en volumen sube un 0,6 % y las horas un 0,4 % en el trimestre. ¿Qué puedes defender ante dirección?",
      opciones:["El PIB se aceleró","La productividad por hora subió cerca del 0,2 %","La productividad subió un 1 %"],bien:1,
      razon:"100 × (1,006 / 1,004 − 1) ≈ 0,199 %. Para hablar de aceleración falta la tasa trimestral anterior. Prepara una frase que identifique el periodo, la unidad y el ajuste."}
  ],destino:"cierre",accion:"Redactar el cierre trimestral"},
  tipos:{titulo:"De la reunión del BCE a la cuota",pasos:[
    {id:"3.05",titulo:"El coste del dinero",corte:4,
      pregunta:"En el modelo IS–LM con precios fijos, el gasto aumenta 60 millones y la inversión cae 20. Si se consume el 60 % de la renta adicional, ¿cuánto sube la renta de equilibrio?",
      opciones:["40 millones","150 millones","100 millones"],bien:2,
      razon:"El impulso autónomo neto es 40. Al dividirlo por 1 − 0,6 obtienes 100. Con el interés fijo y sin caída de inversión habrías obtenido 150. ¿Qué supuesto cambia entre ambos informes?"},
    {id:"decision",ficha:"3.13",titulo:"El voto",corte:4,
      pregunta:"La referencia tras considerar los precios es del 4,5 %. Por cada punto de brecha de producción añade medio punto. Con una brecha del −2 %, ¿qué tipo indica la regla?",
      opciones:["3,5 %","4,5 %","5,5 %"],bien:0,
      razon:"La producción está por debajo del potencial. Su contribución es 0,5 × (−2) = −1 punto. La regla de Taylor simplificada da un 3,5 %. Es una referencia didáctica. ¿Cambiarías tu voto si se revisara el potencial?"},
    {id:"hogar",ficha:"3.16",titulo:"La revisión de la cuota",corte:3,
      pregunta:"Quedan 100.000 € y 20 años de una hipoteca con pagos mensuales. Al revisar el TIN del 2 % al 3 %, la cuota sube unos 49 €. Si el hogar recorta compras en 60 céntimos por euro adicional de cuota, ¿cuánto cae su consumo mensual?",
      opciones:["49 €","Unos 29 €","Unos 82 €"],bien:1,
      razon:"El hogar recorta aproximadamente 49 × 0,60 = 29,40 € y absorbe el resto con menos ahorro. Usamos el tipo del contrato en su fecha de revisión. La facilidad de depósito y el euríbor a un año son referencias diferentes."}
  ],destino:"comite",accion:"Votar en el comité monetario"}
};
export function union(peso,tasa,resto){
  const aporte=peso*tasa/100,total=aporte+(100-peso)*resto/100;
  return {aporte,total,distancia:tasa-total};
}
