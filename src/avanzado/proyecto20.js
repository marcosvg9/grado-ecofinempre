import {replica,contrastes} from "./replica20.js";
import {fmt,documentacion} from "./comun.js";

const principal=contrastes.find(c=>c.inicio===1983&&c.n===11);
const [a,b,c,d]=principal.medias;
export const referencias=[
  ["R · Road Casualties in Great Britain 1969–84",documentacion("UKDriverDeaths"),"Definición de las columnas front, rear y law de Seatbelts. El fichero del ejercicio traduce sus nombres."],
  ["Department for Transport · Thirty years of seatbelt safety","https://www.gov.uk/government/news/thirty-years-of-seatbelt-safety","Cronología de la obligación del cinturón en Gran Bretaña."]
];

export default {
  titulo:"Proyecto · ¿Qué podemos atribuir a la obligación del cinturón?",atajo:"Proyecto de evaluación",
  contenido:[
    {tipo:"parrafos",items:[
      "**Encargo.** Un informe afirma que la ley británica de 1983 «salvó 239 vidas al mes». Audita esa frase. Entrega una tabla reproducible, una justificación del grupo de comparación y un dictamen de hasta 150 palabras. Decide antes de abrir la solución qué observación te haría cambiar de opinión.",
      "**Datos reales.** La serie Seatbelts abarca 192 meses de 1969 a 1984 en Gran Bretaña. Contiene pasajeros fallecidos o heridos graves, separados por posición y sin conductores. La obligación para los ocupantes delanteros entró en vigor el 31 de enero de 1983. Compara febrero a diciembre con los mismos meses de 1982. Así excluyes el mes de transición y mantienes el calendario."
    ]},
    {tipo:"tabla",cabecera:["Pasajeros por mes","1982","1983"],filas:[
      ["Delante",fmt(a),fmt(c)],["Detrás",fmt(b),fmt(d)]],
      nota:"Medias de febrero a diciembre. Conserva la precisión del CSV para tus cálculos."},
    {tipo:"pasos",items:[
      ["Especifica la pregunta","Define el efecto de la obligación en las plazas delanteras sobre el recuento mensual. Explica por qué el uso efectivo del cinturón, el riesgo por viaje y las muertes por separado requerirían otros datos."],
      ["Construye dos escenarios sin reforma","Llama A y B a las medias iniciales delantera y trasera, C y D a las finales. Compara C con A + (D − B) y después con A × D/B. Expresa ambas brechas en personas por mes. Añade el cambio porcentual relativo 100 × [(C/A)/(D/B) − 1]."],
      ["Busca señales de fallo","Repite la operación simulando una reforma en 1981 y otra en 1982. Conserva febrero como inicio y varía el final entre mayo, julio, octubre y diciembre. Las ventanas se solapan y cada año comparte observaciones con el siguiente."],
      ["Cuantifica una amenaza","Si la reforma desplazara pasajeros a la parte trasera y añadiera allí 30 casos al mes, calcula cómo cambiaría la estimación aditiva del efecto delantero. Examina también qué ocurriría con una caída de 30. Declara qué supuesto mantienes fijo."]
    ]},
    {tipo:"sensibilidad",contrastes},
    {tipo:"replica",archivos:replica,nombre:"proyecto-cinturon",bloque:20},
    {tipo:"acordeon",items:[
      {t:"Solución · Cálculos con la ventana de once meses",d:`Delante el cambio es ${fmt(c-a)} y detrás ${fmt(d-b)} casos al mes. El contrafactual aditivo es ${fmt(a+d-b)} y el proporcional ${fmt(a*d/b)}. Las brechas son ${fmt(principal.aditivo)} y ${fmt(principal.multiplicativo)} casos al mes. La segunda equivale al ${fmt(principal.relativo)} % del contrafactual proporcional. Los programas producen 12 filas ordenadas por año y longitud de ventana.`},
      {t:"Solución · Placebos y contaminación del control",d:"En once meses los placebos aditivos de 1981 y 1982 dan −11,55 y +0,18. En cuatro meses dan +32,50 y −33,75. La estacionalidad residual y las tendencias pueden depender del intervalo. Bajo paralelismo aditivo sin reforma, la doble diferencia mide el efecto delantero menos el trasero. Si este último es +30, el delantero sería −209,27. Si es −30, sería −269,27. Son supuestos de sensibilidad, no intervalos de confianza."},
      {t:"Solución · Dictamen de referencia",d:"Entre febrero y diciembre de 1983 se registraron en las plazas delanteras unos 239 pasajeros fallecidos o heridos graves menos al mes de lo previsto al aplicar el cambio absoluto de las plazas traseras. Con el cambio proporcional la diferencia fue de 226. Los contrastes previos varían según la ventana, aunque son menores en magnitud. La comparación perdería validez si la obligación cambiara la ocupación de los asientos traseros o si las dos series hubieran evolucionado de forma distinta sin ella. Para estimar vidas salvadas pediría defunciones separadas, pasajeros por kilómetro y una comparación adicional ajena a la reforma."}
    ]},
    {tipo:"destacado",parrafos:[
      "**Rúbrica de autocorrección · 10 puntos.** Pregunta y datos (2) por delimitar la población y el resultado. Cálculo (3) por los dos contrafactuales y la razón de razones. Reproducción (2) por obtener las doce filas en cada lenguaje y verificar coincidencias a seis decimales. Evaluación (3) por interpretar los placebos, corregir la contaminación y redactar un dictamen proporcionado a la evidencia."
    ]}
  ]
};
