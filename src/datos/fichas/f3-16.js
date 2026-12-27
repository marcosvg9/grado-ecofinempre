import {decision} from "../../avanzado/decisiones.js";
import {EURIBOR,ENLACES} from "../coyuntura.js";

const referencia=EURIBOR.find(r=>r.periodo==="2025-11").tipo;
export default decision("3.16",{
  requiere:"3.08 Política monetaria · 3.12 Consumo intertemporal",
  texto:[
    "Entre la decisión del banco central y el gasto de un hogar hay un contrato. A tipo fijo, los intereses del préstamo vivo pueden permanecer sin cambios. Con revisión anual, la fecha de renovación determina cuándo se modifica la carga. Por eso el coste de las operaciones nuevas puede cambiar mucho antes que el del saldo vivo.",
    "El canal de **flujos de caja** sigue pagos y cobros. Un aumento de intereses reduce recursos del deudor y puede elevar los del ahorrador. Si ambos destinan al consumo distintas fracciones del último euro recibido, el gasto agregado puede cambiar incluso con una transferencia interna de suma cero.",
    "Distingue esta redistribución de la sustitución intertemporal y de la oferta de crédito. Una empresa puede aplazar una inversión por el coste de financiarla aunque su deuda antigua tenga tipo fijo. El ejercicio aísla un mecanismo para medir su escala.",
    "La referencia de mercado también incorpora expectativas. Una subida observada del euríbor puede anticipar decisiones futuras. Identificar una sorpresa monetaria exige separar lo anticipado, como en las proyecciones locales de 23.05."
  ],
  metodo:"Exposición efectiva y propensión marginal a consumir",
  modelo:[
    "Sea D la deuda viva, f la fracción revisada al inicio del periodo y Δr el cambio del tipo anual en tanto por uno. Si se mantiene el principal y el diferencial contractual es constante, el pago adicional anualizado es J = D × f × Δr.",
    "Si las revisiones ocurren a lo largo del año, suma Dᵢ × Δrᵢ × meses vigentes/12. Una revisión el 1 de octubre aporta un cuarto del efecto anualizado a ese año. Para préstamos amortizables habría que reconstruir además las cuotas y el capital pendiente.",
    "En un circuito cerrado de hogares, supón que el aumento completo llega a los acreedores. Con propensiones cᵈ y cᵃ de deudores y acreedores, ΔC = (cᵃ − cᵈ)J. Si solo llega una proporción λ, sustituye cᵃ por λcᵃ y explica quién retiene el resto.",
    "Una descomposición por grupos debe ponderar por saldos expuestos. El porcentaje de contratos que se revisan solo coincide con el de capital si sus saldos medios son iguales a los del resto."
  ],
  caso:"El calendario importa tanto como el tipo",
  pasos:[
    ["Segmenta","De 1.000 M€ de deuda, 400 se revisan el 1 de enero, 300 el 1 de julio y el resto permanece fijo. El tipo aumenta un punto."],
    ["Pondera","En el año se pagan 400 × 0,01 + 300 × 0,01 × 6/12 = 5,5 M€ adicionales. Al cierre el coste adicional anualizado es 7 M€."],
    ["Agrega","Con propensiones de 0,8 para deudores y 0,3 para receptores, el gasto del año cambia en (0,3 − 0,8) × 5,5 = −2,75 M€. Con revisión íntegra desde enero habría sido −3,5 M€ para esos mismos 700 M€."]
  ],
  taller:"Una subida de referencia en tres carteras",
  marco:"Todas las revisiones se producen al inicio del año. Conserva el capital y el diferencial. Calcula el pago anual adicional respecto a la referencia anterior y el cambio en consumo si los acreedores reciben el importe completo. Las propensiones son fracciones entre cero y uno.",
  pregunta:"¿Puede reducirse el consumo con la misma renta agregada?",
  respuesta:"Sí. En el circuito supuesto, cada euro transferido reduce el consumo de los deudores en 0,8 y eleva el de los receptores en 0,3. La diferencia se refleja en un aumento del ahorro conjunto con renta fija.",
  datos:{filas:[25,50,80].map(x=>["Cartera"+x,x,10000,referencia,1.5,.8,.3]),
    fuente:"Banco de España · euríbor a doce meses de noviembre de 2025. Solo la referencia nueva es observada. Carteras y comportamiento simulados.",
    enlaces:[{ref:"Banco de España · Noviembre de 2025",url:ENLACES.tipos25}]},
  entradas:"Capital revisado (%)|Deuda (M€)|Referencia nueva (%)|Referencia anterior (%)|Propensión deudores|Propensión acreedores",
  salidas:"Intereses adicionales (M€)|Cambio de consumo (M€)",formulas:"y*x*(z-w)/10000|(v-u)*a",
  calcular:(x,y,z,w,u,v)=>{const a=y*(x/100)*((z-w)/100);return [a,(v-u)*a];},
  control:["Proporción revisada","%",0,100,(a,b,x)=>x===0?"El canal contractual inmediato se anula. Pueden actuar otros canales.":"Por cada millón adicional pagado, el consumo neto del circuito cae medio millón bajo las propensiones fijadas."],
  experimento:"Busca qué porcentaje de deuda revisada genera una caída anualizada de al menos 20 M€ en el consumo.",
  encargo:"Un informe atribuye 71,7 M€ de caída del consumo a la revisión del 50 % de la cartera. Reconstruye la cuenta y localiza las dos confusiones.",
  dictamen:"La diferencia es 0,717 puntos. Los 71,7 M€ corresponden a intereses sobre la cartera completa. La mitad expuesta supone 35,85 M€ y el efecto neto sobre consumo es −17,925 M€. Con el control entero se necesitan al menos un 56 % de saldos revisados para alcanzar una caída de 20 M€.",
  errores:[["Contar una cuota entera como intereses","La amortización reduce un pasivo. Su cambio también afecta a la liquidez, pero exige un cuadro de pagos."],["Interpretar el escenario como evidencia causal","No se estiman propensiones ni se identifican sorpresas de política. El diseño mantiene constantes otros ingresos y precios."]],
  puente:"En 12.04 se estudia D.41 y en 12.05 se separa el servicio financiero implícito. Antes de trasladar intereses bancarios observados a la cuenta de renta ajusta los SIFMI. El reembolso de principal pertenece a la cuenta financiera.",
  preguntas:[
    ["¿Por qué puede ser lento el traslado al coste de la deuda viva?","Una parte tiene tipo fijo y las revisiones del resto se escalonan en el tiempo."],
    ["¿Cuándo desaparece el efecto redistributivo sobre consumo en el circuito cerrado?","Si ambos grupos tienen la misma propensión marginal, los cambios de gasto se compensan."],
    ["¿Cómo cambia el cálculo si se revisa el 1 de julio?","El efecto del primer año se pondera por seis meses de doce. El anualizado al cierre conserva el impacto completo."],
    ["¿Qué información exigirías para trasladar el ejemplo a hogares reales?","Saldos, fechas de revisión, índices, diferenciales, amortización, destinatarios de los intereses y propensiones por grupo."]
  ],
  test:[
    ["Un diferencial constante de un punto y un alza de 40 pb en la referencia implican un aumento del tipo revisado de…",3,["140 pb","El diferencial ya estaba en el tipo anterior."],["100 pb","Ese es el diferencial fijo."],["4 pb","Comprueba la escala."],["40 pb","El diferencial se cancela al restar."]],
    ["Se revisan 200 M€ el 1 de julio con un alza de un punto. ¿Cuánto se paga de más ese año?",1,["2 M€","Es el efecto anualizado."],["1 M€","200 × 0,01 × 0,5."],["0,5 M€","Sería un trimestre."],["20 M€","Un punto equivale a 0,01."]],
    ["Si los receptores gastan más de cada euro que los pagadores y suben los intereses, el consumo del circuito…",2,["Cae","La propensión de los receptores es mayor."],["No cambia","Las transferencias se cancelan en renta."],["Aumenta","Domina el gasto de los receptores."],["Siempre se duplica","Faltan niveles y magnitudes."]],
    ["Para medir la exposición a una revisión uniforme conviene ponderar por…",0,["Capital pendiente","Determina la base de intereses."],["Número de oficinas","No mide saldos expuestos."],["Importe inicial del crédito","Ignora amortizaciones."],["Edad del titular","No identifica deuda viva."]]
  ],
  fuentes:[["BCE · Interest Rate Pass-Through With Adjustable Rate Mortgages","https://www.ecb.europa.eu/pub/research-networks/shared/pdf/champ/20251211_ws1/20251211_Zhao_paper.pdf","Calendario contractual y transmisión. Las propensiones del caso son supuestos de clase."]]
});
