import {unidad} from "../../avanzado/unidad.js";
import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";

export default ampliarEmpresa(unidad("18.09",{
  titulo:"Contabilidad pública y conciliación con el SEC",
  requiere:"18.02 Ciclo presupuestario · 12.09 Cuentas de acumulación · 5.02 Partida doble",
  nucleo:"Una factura puede afectar al gasto económico de diciembre, al presupuesto de enero y a la tesorería de febrero. Para explicar el déficit hace falta reconstruir los tres momentos.",
  texto:[
    "**Delimita la entidad.** La liquidación presupuestaria muestra derechos y obligaciones reconocidos. La contabilidad económico-patrimonial identifica activos, pasivos, ingresos y gastos por devengo. El estado de flujos sigue cobros y pagos. En el ámbito público hay planes y adaptaciones para distintos niveles de gobierno. Identifica el aplicable antes de comparar estados.",
    "**Separa saldos.** Para el puente hacia B.9 parte de derechos reconocidos netos menos obligaciones reconocidas netas por operaciones no financieras. Documenta el ámbito de consolidación. Este saldo parcial difiere del resultado presupuestario completo y de su versión ajustada por financiación afectada o remanente.",
    "**Reconstruye el devengo.** En un servicio corriente recibido y conforme antes del cierre, el gasto y la deuda con el acreedor pertenecen al ejercicio aunque falte la aplicación presupuestaria. Si las facturas iniciales se aplican este año y las finales quedan pendientes, el ajuste al saldo es pendientes iniciales menos finales. Depura anulaciones, reclasificaciones y partidas que ya estén en la base.",
    "**Cambia de perímetro con justificación.** Determina qué unidades institucionales pertenecen a S.13 según control, autonomía y naturaleza de mercado. Elimina flujos internos que deban consolidarse. Revisa recaudación de impuestos, intereses devengados, entregas de inversión y operaciones financieras. Una aportación de capital puede requerir examinar si existe expectativa de rendimiento suficiente.",
    "**Compara inversión y financiación.** Una máquina genera activo y posterior amortización patrimonial. En el SEC, la adquisición se recoge como formación de capital cuando procede. El préstamo que la financia intercambia activos y pasivos financieros. La devolución de principal no vuelve a ser inversión."
  ],
  caso:"Del cierre municipal a la necesidad de financiación",
  pasos:[
    ["Liquidación","Derechos no financieros de 1.200 y obligaciones de 1.150 miles de euros dejan +50. Las obligaciones incluyen 30 de servicios del año anterior."],
    ["Devengo corriente","Hay 90 de servicios de este año sin aplicar al cierre. El ajuste es 30−90 = −60. El saldo parcial pasa a −10. No restes de nuevo los 90 al pagarlos."],
    ["Conciliación","Añade al gasto 8 de intereses devengados que aún no figuran en las obligaciones. Suponiendo iguales el resto de criterios y perímetros, B.9 es −18. Recibir un préstamo de 40 mejora la caja, sin corregir la necesidad de financiación."]],
  errores:[["Usar el saldo final de acreedores como ajuste","Estudia la variación pertinente y verifica los movimientos extraordinarios."],["Equiparar sociedad pública con S.13","El control público por sí solo no resuelve la clasificación de una unidad de mercado."]],
  puente:"Reproduce el proyecto 08 a partir del saldo consolidado. Para enlazar con el endeudamiento separa la adquisición neta de activos financieros y otros ajustes entre déficit y deuda. Vuelve a 13.10 para distinguir flujos y revalorizaciones.",
  preguntas:[
    ["¿Qué registra el pago posterior de una factura ya devengada?","Disminuyen efectivo y deuda pendiente sin duplicar el gasto del servicio."],
    ["¿Por qué ajustar los intereses?","El devengo atribuye el coste a los periodos en que se utiliza el capital aunque el cupón se pague después."],
    ["¿Cómo contrastas una transferencia entre dos unidades de S.13?","Empareja pagador y receptor por cuantía, naturaleza y fecha antes de consolidar."],
    ["¿Por qué el saldo patrimonial no es B.9?","Difieren perímetro, valoración y tratamiento de inversión, amortización y otras operaciones."]],
  test:[
    ["Con 30 pendientes al inicio y 90 al cierre, ¿qué ajuste se añade al saldo en el supuesto descrito?",1,["+60","Has invertido el signo."],["−60","Se suma el inicio y resta el cierre."],["−90","Falta depurar el inicio."],["+120","No se suman los dos saldos."]],
    ["¿Qué operación aumenta caja sin mejorar directamente B.9?",3,["Devengo de impuestos sin cobrar","No entra dinero."],["Compra al contado de equipo","Reduce efectivo."],["Pago de principal","Consume caja."],["Préstamo recibido","Crea un pasivo financiero."]],
    ["Un servicio consumido en diciembre se paga en febrero. ¿Cuándo se devenga?",0,["Diciembre","Se prestó el servicio."],["Febrero","Es la fecha de caja."],["Al recibir la financiación","Es otra operación."],["Al aprobar el presupuesto siguiente","La autorización no fecha el consumo."]],
    ["¿Qué comprobar antes de agregar las cuentas de una empresa pública a S.13?",2,["Su domicilio postal","No basta para sectorizar."],["Solo el porcentaje de capital","El control es una parte del análisis."],["Unidad, control y mercado","Definen el perímetro relevante."],["Únicamente su beneficio contable","Un año de pérdidas no determina el sector."]]],
  fuentes:[
    ["BOE · Plan General de Contabilidad Pública","https://www.boe.es/buscar/act.php?id=BOE-A-2010-6710","Marco conceptual y cuentas anuales."],
    ["IGAE · Manual de cálculo del déficit en corporaciones locales","https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadNacional/InformacionGeneral/Documents/Manual_AATT/ManualCCLL1Edicion2006b.pdf#page=89","Ejemplo histórico de gastos pendientes de aplicar. Revisa la normativa del ejercicio para casos reales."],
    ["SEC 2010","https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32013R0549","Capítulos 2 y 20, unidades y cuentas de las administraciones públicas."]]
}));
