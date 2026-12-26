import {territorios,replica} from "./datos28.js";
export const fuentes28=[
  ["Registradores · Anuario 2024","https://www.registradores.org/documents/33383/148210/ERI%2BAnuario%2B2024.pdf/9f9ab5b0-d889-6d2c-9ae2-943ee6dd8ea8","Precio medio de vivienda por m² y tipos iniciales de los nuevos créditos hipotecarios sobre vivienda. Columna general."],
  ["Registradores · Anuario 2025","https://www.registradores.org/documents/d/guest/eri-anuario-2025","Mismas tablas por comunidad autónoma y España."],
  ["INE · EPA, salario del empleo principal de 2024","https://www.ine.es/dyngs/Prensa/dsEPA2024.htm","Salario medio mensual bruto por comunidad autónoma."],
  ["INE · EPA, salario del empleo principal de 2025","https://www.ine.es/dyngs/Prensa/dsEPA2025.htm","Salario medio mensual bruto por comunidad autónoma."],
  ["Banco de España · Simulador de préstamo","https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/simulador_prestamo_hipotecario_personal.html","Cuotas constantes y amortización francesa."]
];
export default {
  titulo:"Proyecto · El esfuerzo de comprar vivienda en España",atajo:"Proyecto",
  contenido:[
    {tipo:"parrafos",items:[
      "¿Cómo pudo subir el precio de la vivienda y bajar el esfuerzo mensual en algunas comunidades? Compara España, Andalucía y la Comunidad de Madrid entre 2024 y 2025. Mantén constantes los metros cuadrados, los salarios del hogar en número, el porcentaje financiado y el plazo.",
      "Elabora una tabla con entrada, cuota mensual, años de salario bruto y variación del esfuerzo en puntos porcentuales. Explica qué factor domina en cada territorio. Repite con un punto adicional de interés en 2025 y distingue ese supuesto de los datos publicados."
    ]},
    {tipo:"pasos",items:[
      ["Une las fuentes","Usa el precio medio registrado del metro cuadrado y el tipo medio inicial de nuevas hipotecas de los anuarios de Registradores. La EPA del INE aporta el salario mensual bruto medio del empleo principal con pagas extraordinarias prorrateadas. Para España usa los agregados nacionales publicados. Las tres medias describen poblaciones distintas."],
      ["Construye un hogar comparable","Multiplica el precio por los metros y financia la fracción elegida. La entrada es el resto del precio. Divide el valor de la vivienda entre doce veces los salarios brutos mensuales del hogar. El denominador difiere de la renta disponible de la ficha. Cada salario simulado equivale a la media de su territorio."],
      ["Calcula la mensualidad","Trata el tipo inicial como nominal anual constante durante el préstamo. Para capital C, interés mensual i igual al tipo porcentual dividido por 1200 y n mensualidades, la cuota es C × i / [1 − (1 + i)⁻ⁿ]. Si i es cero usa C/n. Divide la cuota por los salarios brutos mensuales y multiplica por cien."],
      ["Reparte el cambio","Sustituye los valores de 2024 por los de 2025 uno a uno. Anota el cambio de esfuerzo al actualizar precio, salario y tipo. Repite en los seis órdenes posibles y promedia las aportaciones de cada variable. Esta descomposición de Shapley reparte las interacciones y reproduce la variación total. Es una identidad contable, sin interpretación causal."]
    ]},
    {tipo:"accesoVivienda",territorios},
    {tipo:"replica",archivos:replica,nombre:"esfuerzo-vivienda",bloque:28,etiqueta:"Laboratorio del IPV"},
    {tipo:"acordeon",items:[
      {t:"Solución · España, 80 m², dos salarios, 80 % financiado y 25 años",d:"Sin choque adicional, en 2025 el precio simulado es 80 × 2284 = 182.720 €. La entrada alcanza 36.544 € y el capital 146.176 €. Con un 3,02 % la cuota es 694,70 €, frente a 659,79 € en 2024. El esfuerzo pasa del 13,83 al 13,91 % de dos salarios brutos. El precio aporta +1,259 puntos, los salarios −0,635 y el tipo −0,543. En conjunto son +0,081 puntos."},
      {t:"Solución · El contraste territorial",d:"Con idénticos supuestos, en Andalucía el esfuerzo baja de 13,35 a 13,03 %. El encarecimiento suma 0,996 puntos y el efecto conjunto del salario y del tipo resta 1,324. En Madrid sube de 19,79 a 21,98 %. El efecto precio de 3,097 puntos domina las reducciones por salarios y tipos. Los precios medios pueden cambiar por la composición de las viviendas vendidas."},
      {t:"Solución · Un punto adicional",d:"Para España, con un 4,02 % en 2025, la cuota aumenta a 773,19 € y el esfuerzo al 15,48 %. La entrada permanece igual. Alargar el préstamo reduciría la mensualidad, aunque elevaría el interés total con tipo positivo constante. El ejercicio omite impuestos de compra, gastos, seguros, deudas previas y condiciones de concesión."}
    ]},
    {tipo:"destacado",parrafos:["**Rúbrica · 10 puntos.** Fuentes y unidades (2), cálculo de cuota y entrada (2), descomposición reproducible en R o Python (3) y diagnóstico territorial con sensibilidad y límites (3). Las cifras representan escenarios de aula. No miden la carga efectiva de las familias hipotecadas."]}
  ]
};
