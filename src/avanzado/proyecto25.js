import {origenes,replica} from "./datos25.js";

export const fuentes25=[
  ["CORES · Importaciones y exportaciones de gas natural por países","https://www.cores.es/sites/default/files/archivos/icores/i-cores-imp-export-gn-dic25.pdf","Diciembre de 2025, edición del 6 de febrero de 2026. Página 2, importaciones brutas en GWh."]
];
export default {
  titulo:"Proyecto · La dependencia española del gas importado",atajo:"Proyecto",
  contenido:[
    {tipo:"parrafos",items:[
      "¿Concentración y volumen expuesto cuentan la misma historia? Analiza las importaciones brutas españolas de gas natural de CORES. Compara 2025 con diciembre de ese año. Después calcula cuánto volumen quedaría sin cubrir al retirar un origen durante todo el periodo elegido.",
      "Entrega una nota con la reconciliación de las cifras, dos simulaciones comparables y una advertencia sobre su interpretación. Las compras de sustitución y las existencias son hipótesis docentes. El ejercicio mantiene fijos el resto de flujos y la cantidad total que se quiere importar."
    ]},
    {tipo:"pasos",items:[
      ["Reconcilia la tabla","El CSV recoge las 17 procedencias con flujo anual positivo. Lee las filas nacionales sin volver a sumar regiones ni desgloses de gas por tubería y licuado. Los guiones de diciembre se tratan como cero. Las filas anuales suman 371.729 GWh y el total publicado es 371.727. La diferencia de 2 GWh es compatible con redondeos. Conserva los valores publicados por país y normaliza con su suma. Diciembre cuadra en 31.215 GWh."],
      ["Mide concentración","Divide cada volumen por la suma de las filas y suma los cuadrados de esas cuotas. Invierte el HHI para obtener el número efectivo de orígenes. Cuenta también las procedencias con compras positivas. Las etiquetas de procedencia de CORES no garantizan independencia de los corredores físicos."],
      ["Aplica el supuesto","Retira las entradas de un país y repón el porcentaje elegido desde otros orígenes. Valora un día de reserva como la media diaria de importaciones brutas del periodo, usando 365 o 31 días. Limita la retirada de existencias al hueco pendiente. Divide el déficit restante por las compras brutas iniciales."],
      ["Discute la decisión","Compara Argelia y Estados Unidos con reposición del 50 % y tres días de existencias en diciembre. Repite con las cuotas anuales. Compara porcentajes y duración de cada escenario. Diciembre forma parte del año y un mes aislado puede reflejar el calendario de llegadas."]
    ]},
    {tipo:"suministroGas",origenes},
    {tipo:"replica",archivos:replica,nombre:"suministro-gas",bloque:25,etiqueta:"Laboratorio de balanza comercial"},
    {tipo:"acordeon",items:[
      {t:"Solución · Concentración",d:"El HHI de 2025 es 0,23309, equivalente a 4,29 orígenes iguales entre 17 activos. Diciembre registra 0,18119 y 5,52 entre 11. El número de procedencias cae, pero sus cuotas están más repartidas. La medida describe la composición del comercio y no evalúa el cumplimiento de obligaciones regulatorias."},
      {t:"Solución · Diciembre de 2025",d:"De los 8994 GWh de Argelia se reponen 4497. Las reservas equivalen a 3 × 31.215 / 31 = 3020,81 GWh. Faltan 1476,19 GWh, el 4,73 % del total. Para Estados Unidos el hueco previo a reservas es 3025 GWh y quedan 4,19 GWh. Redondear los días necesarios a un entero cercano ocultaría ese déficit."},
      {t:"Solución · Cambio de horizonte",d:"Al retirar la procedencia argelina durante todo el año faltan 61.195,69 GWh tras la sustitución y las reservas, un 16,46 %. Tres días absorben una proporción menor de la pérdida anual. Estos balances agregados omiten fechas de entrega, capacidad de extracción, exportaciones, producción interna y respuesta de la demanda. No permiten estimar directamente consumo insatisfecho o pérdida de PIB."}
    ]},
    {tipo:"destacado",parrafos:["**Rúbrica · 10 puntos.** Perímetro y reconciliación (2), HHI y lectura del número efectivo (2), cierre de los balances en R o Python (3) y límites del escenario (3). Los programas imprimen todas las combinaciones con volumen positivo, identificadas por periodo, código de país, porcentaje de reposición y días disponibles."]}
  ]
};
