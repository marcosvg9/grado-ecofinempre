import {unidad} from "../../avanzado/unidad.js";
import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";

export default ampliarEmpresa(unidad("7.11",{
  titulo:"Riesgo de cambio y cobertura de divisas",
  requiere:"7.08 Gestión del circulante y necesidades operativas de fondos · 7.01 Valor temporal del dinero: capitalización y descuento",
  nucleo:"Una compra en dólares fija el importe en moneda extranjera, pero deja abierta la caja que saldrá en euros. Antes de contratar un derivado hay que medir el flujo neto por fecha.",
  texto:[
    "**Identifica la exposición.** La de transacción nace de cobros y pagos pactados. La de conversión aparece al expresar en euros las cuentas de filiales extranjeras. La económica recoge el efecto duradero del tipo de cambio sobre precios, competencia y márgenes. Cubrir una factura resuelve solo parte del problema.",
    "**Fija las unidades.** Si S son USD por EUR, un dólar cuesta 1/S euros. Para pagar D dólares hay que entregar D/S euros. Una caída de S encarece la factura. El exportador que cobra dólares tiene el signo opuesto.",
    "**Compensa antes de cubrir.** Agrupa flujos firmes con igual moneda y fecha, comprobando que la tesorería pueda usar el cobro a tiempo. Para un pago neto D y fracción cubierta h, el coste en euros es D[h/F + (1−h)/S], con F el cambio a plazo y S el contado final. Una cobertura natural imperfecta deja riesgo de calendario o de volumen.",
    "**Distingue precio y predicción.** Con tipos efectivos para el mismo plazo y sin fricciones, F = S₀(1+i USD)/(1+i EUR). Compara invertir un euro en euros o convertirlo a dólares e invertir allí. Diferenciales de financiación, garantías y horquillas alteran el precio negociable. Una opción conserva movimientos favorables a cambio de la prima."
  ],
  caso:"Un pedido con cobro compensatorio",
  pasos:[
    ["Obtén el neto","Hay que pagar 120.000 USD y se cobrarán 40.000 USD disponibles ese mismo día. El pago neto es 80.000 USD."],
    ["Fija el 75 %","Se compran 60.000 USD a plazo a 1,20 USD/EUR por 50.000 €. Los 20.000 USD restantes se compran a 1,00 al vencimiento. El total asciende a 70.000 €, frente a 80.000 € sin contrato."],
    ["Invierte el choque","Si el contado final es 1,25, el pago cubierto parcialmente cuesta 66.000 € y el libre 64.000 €. Asumir 2.000 € de coste de oportunidad es compatible con haber reducido la exposición."]],
  errores:[["Multiplicar los dólares por USD/EUR","Divide para cancelar dólares y obtener euros."],["Cubrir un pedido cancelable como si fuese firme","Si se cancela la compra puede quedar una posición abierta en el derivado."]],
  puente:"En 25.07 revisa la moneda de facturación. Separa el valor de la importación cuando se transmite la propiedad económica, la revalorización posterior de la deuda y la liquidación del derivado financiero.",
  preguntas:[
    ["¿Qué ocurre con la factura si cae USD/EUR?","Se necesitan más euros por cada dólar pendiente."],
    ["¿Cuál es la exposición residual en dólares?","Con nominal y fecha ciertos es D por uno menos h."],
    ["¿Cuándo deja de ser suficiente compensar cobros y pagos?","Cuando los fondos no están disponibles en la misma fecha o difieren moneda, entidad o certeza del flujo."],
    ["¿Un forward elimina todo riesgo empresarial?","Solo fija el cambio de la parte contratada. Quedan riesgos de contraparte, liquidez y actividad."]],
  test:[
    ["A 1,20 USD/EUR, ¿cuántos euros compran 120.000 USD?",3,["144.000","Has multiplicado."],["120.000","Supones paridad."],["96.000","Una variación porcentual no invierte el tipo."],["100.000","Divide 120.000 entre 1,20."]],
    ["Se cubre el 75 % de un pago neto de 80.000 USD. ¿Cuánto sigue abierto?",1,["60.000 USD","Es lo cubierto."],["20.000 USD","Queda una cuarta parte."],["80.000 USD","Es el pago original."],["Cero dólares","La cobertura es parcial."]],
    ["Con pago fijo y cobertura total perfectamente casada, ¿qué queda determinado?",2,["El contado futuro","Continúa siendo incierto."],["Las ventas del año","No dependen solo de la factura."],["El desembolso en euros","Se pactan nominal, plazo y tipo."],["La solvencia del banco","Queda riesgo de contraparte."]],
    ["¿Qué instrumento permite renunciar al ejercicio si el contado mejora?",0,["Opción comprada","Confiere un derecho."],["Forward de compra","Impone una obligación."],["Préstamo en dólares","Genera una deuda."],["Factura comercial en dólares","Es la exposición original."]]],
  fuentes:[
    ["BCE · referencias del 31 de diciembre de 2024","https://www.ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2024/12/20241231.pdf","Cotización de referencia, distinta del precio ejecutable."],
    ["BCE · elección de moneda y cobertura","https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp814.pdf","Riesgo de transacción y financiación internacional."]]
}));
