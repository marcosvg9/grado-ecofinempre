import {unidad} from "../../avanzado/unidad.js";
import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";

export default ampliarEmpresa(unidad("6.11",{
  titulo:"Planificación financiera y presupuesto de tesorería",
  requiere:"6.05 Control por desviaciones · 6.06 Liquidez · 7.08 Gestión del circulante",
  nucleo:"Una empresa rentable puede quedarse sin efectivo antes de cobrar su primera factura. El plan financiero debe identificar el día de mayor déficit y una fuente de fondos disponible entonces.",
  texto:[
    "**Conecta tres estados.** Proyecta precio, unidades y costes para formar la cuenta de resultados. Pasa de ventas a cobros mediante el saldo de clientes y de compras a pagos mediante proveedores. Lleva la inversión a inmovilizado, la amortización a resultados y la deuda pendiente al balance. Comprueba activo igual a pasivo más patrimonio en cada cierre.",
    "**Usa cohortes de vencimiento.** Si cobras el 30 % al contado, el 50 % al mes y el resto a dos meses, los cobros de marzo son 0,30 de las ventas de marzo más 0,50 de febrero y 0,20 de enero. Añade la cartera de apertura al iniciar el plan. Un impago reduce la recuperación, mientras que un retraso desplaza una entrada.",
    "**Define la política de caja.** Antes de financiar, suma cobros a caja inicial y resta pagos operativos, inversión, servicio de deuda e impuestos. Dispón solo la diferencia positiva entre reserva y caja previa. Si sobra, devuelve como máximo la deuda viva. Comprueba el límite contratado y especifica cuándo se devengan los intereses.",
    "**Somete el plan a tensión.** Desplaza cobros sin alterar ventas y combina el retraso con una caída de margen. Si la deuda crece incluso tras normalizar cobros, revisa la viabilidad de la operación. Para necesidades persistentes compara financiación estable con una línea renovable."
  ],
  caso:"Dos meses con el mismo resultado y distinta caja",
  pasos:[
    ["Enero","Caja inicial de 20 mil €, reserva de 10 y línea disponible de 40. Vendes 100, cobras 30 y pagas 75. Quedan −25 antes de financiación. Disponer 35 restablece la reserva y deja 5 sin utilizar."],
    ["Febrero","Vendes otros 100. Cobras 30 del mes y 70 de enero. Tras pagar 75, la caja previa es 35. Mantén 10 y amortiza 25. Quedan 10 de deuda. Se omiten intereses."],
    ["Prueba de tensión","Si 40 de los cobros de enero pasan de febrero a marzo, la caja previa de febrero baja a −5. Harían falta otros 15 y solo quedan 5 disponibles. El déficit de financiación frente a la reserva es 10."]],
  errores:[["Tomar EBITDA como efectivo disponible","No incluye el cambio de circulante, la inversión ni todos los pagos financieros."],["Usar la deuda como ajuste ilimitado","Una línea puede agotarse antes de cobrar. Haz visible el déficit sin cubrir."]],
  puente:"En 12.09 la capacidad de financiación incorpora inversión y operaciones de capital. El aplazamiento de cobros puede aumentar el crédito comercial sin modificar la venta devengada.",
  preguntas:[
    ["¿Cómo recuperas los cobros sin bajas ni anticipos?","Ventas más saldo inicial de clientes menos saldo final, con impuestos y perímetro homogéneos."],
    ["¿Qué cambia al amortizar el principal?","Bajan caja y deuda. El principal amortizado no es gasto financiero."],
    ["¿Qué mide el máximo de deuda dispuesta?","La utilización punta bajo la frecuencia y política elegidas. Con cierres mensuales pueden faltar picos diarios."],
    ["¿Cómo evitas circularidad en los intereses?","Establece si la disposición ocurre al cierre y calcula los intereses del mes sobre el saldo inicial en esa convención."]],
  test:[
    ["Con caja previa de −25 y reserva de 10, ¿qué disposición hace falta?",1,["15","Has restado la reserva."],["35","10 menos −25."],["25","Solo llegas a cero."],["45","Has duplicado la reserva."]],
    ["¿Qué partida consume caja sin reducir el resultado del mes por el mismo importe?",3,["Amortización contable","Es un gasto sin pago inmediato."],["Venta a crédito","Genera un derecho."],["Deterioro de clientes","Reduce el valor en libros."],["Devolución del principal","Cancela deuda."]],
    ["Una venta de 100 se cobra el mes siguiente. ¿Qué crece inicialmente?",0,["Clientes","Hay derecho de cobro."],["Caja del mes","El pago se difiere."],["Deuda bancaria automáticamente","Depende de la financiación."],["Compras del periodo","Son una operación distinta."]],
    ["Quedan 5 de línea y hacen falta 15 para la reserva. ¿Qué falta cubrir?",2,["5","Es lo disponible."],["15","Es la necesidad bruta."],["10","15 menos 5."],["20","El límite disponible reduce la necesidad."]]],
  fuentes:[
    ["CNMV · estados consolidados de Inditex","https://www.cnmv.es/webservices/verdocumento/ver?t=%7B97b08ff7-fe8c-4419-8726-52d3d715e7ea%7D","Anexo I y flujo de efectivo. Los cobros del taller son simulados."],
    ["BOE · Plan General de Contabilidad","https://www.boe.es/buscar/act.php?id=BOE-A-2007-19884","Tercera parte, estado de flujos de efectivo."]]
}));
