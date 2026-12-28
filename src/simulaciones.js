import {expedientes,tasas} from "./avanzado/expedientes.js";
import {fmt} from "./practica.js";

const empresa=expedientes.valoracion.filas[1];
export const cajaBase=empresa[3]/10;
export const cobros=[.60,.84,1.08];
export const mercado=expedientes.cartera.filas.filter(f=>f[0]>=1660);
const epa=expedientes.reforma.filas;
const opcionesCaja=[0,400,800],pesos=[.2,.5,.8],sesgos=[-3,0,3];
const pp=x=>fmt(x)+" pp";
const euros=x=>fmt(x)+" M€";
const porcentaje=x=>fmt(x)+" %";
const variacion=(i,k)=>tasas[i][k]-tasas[2][k];
const previa=tasas[2][3]-tasas[0][3];

function invertir(a,o,j){
  const inversion=opcionesCaja[o],interes=.02*a.deuda;
  const operativo=cajaBase*cobros[j]+.12*a.activo;
  const saldo=a.caja+operativo-450-inversion-interes;
  const financiacion=Math.max(-a.deuda,300-saldo);
  const caja=saldo+financiacion,deuda=a.deuda+financiacion,activo=a.activo+inversion;
  const valor=caja-deuda+.86*activo;
  return {caja,deuda,activo,valor,interes,inversion,operativo,financiacion,
    limite:Math.max(a.limite,deuda),
    noticia:["Varios clientes aplazan pagos. Solo entra el 60 % del flujo base.","Los cobros alcanzan el 84 % de la base. Las inversiones anteriores ya generan caja.","Entra el 108 % del flujo base. Se cierra el horizonte y se valora el equipo al 86 % de su coste."][j],
    lectura:`Flujo operativo de ${euros(operativo)}, pagos fijos de 450 M€ e intereses de ${euros(interes)}. ${financiacion<0?"Amortizas":"Tomas prestados"} ${euros(Math.abs(financiacion))}. ${deuda>900?"Superas el límite ordinario en "+euros(deuda-900)+". Se registra financiación extraordinaria.":"Dentro de la línea ordinaria."}`,
    registro:[inversion,operativo,interes,financiacion,caja,deuda,activo,valor]};
}

function rebalancear(a,o,j){
  const peso=pesos[o],ventana=mercado.slice(50+j*50,101+j*50);
  const coste=a.valor*.002*Math.abs(peso-a.peso);
  const [,d,c]=ventana[0],ultimo=ventana.at(-1);
  let pico=a.pico,caida=a.caida,valor=a.valor;
  for(const [,dax,cac] of ventana){
    valor=(a.valor-coste)*(peso*dax/d+(1-peso)*cac/c);
    pico=Math.max(pico,valor);
    caida=Math.max(caida,100*(1-valor/pico));
  }
  const rd=ultimo[1]/d,rc=ultimo[2]/c;
  const final=peso*rd/(peso*rd+(1-peso)*rc);
  return {valor,pico,caida,peso:final,coste,acumulado:a.acumulado+coste,
    noticia:`Cierre ${ultimo[0]} · El DAX varió un ${porcentaje(100*(rd-1))} y el CAC un ${porcentaje(100*(rc-1))} en 50 sesiones.`,
    lectura:`Tras pagar ${fmt(coste,4)} unidades, el rendimiento neto del tramo fue del ${porcentaje(100*(valor/a.valor-1))}. El DAX termina con un peso del ${porcentaje(100*final)}. La próxima orden partirá de ese reparto.`,
    registro:[ultimo[0],peso*100,100*(rd-1),100*(rc-1),coste,valor,final*100,caida]};
}

// Mantener fijo el estimador elegido al ampliar la ventana. La deriva anterior
// se expresa por bienio y el escenario de sesgo se aplica una sola vez al total.
export function contraste(i,metodo,sesgo){
  const privado=variacion(i,1),publico=variacion(i,2);
  const control=metodo===0?0:publico;
  const deriva=metodo===2?previa*(tasas[i][0]-2021)/2:0;
  return privado-control-deriva-sesgo;
}
function evaluar(a,o,j){
  const metodo=j===0?o:a.metodo,sesgo=j===1?sesgos[o]:a.sesgo,i=4+j;
  const valor=contraste(i,metodo,sesgo);
  const simple=variacion(i,3);
  const razon=[
    "El cambio privado incorpora también el ciclo y la composición del empleo.",
    "Restar el cambio público exige justificar la evolución de la brecha sin intervención. La brecha ya se movía antes.",
    "Prolongar la trayectoria previa es una hipótesis fuerte. Los dos años usados para estimarla incluyen la pandemia."
  ][metodo];
  const dictamen=[
    "La atribución íntegra no se sostiene. Estos agregados no identifican qué habría ocurrido en ausencia de la intervención.",
    "Dictamen defendible. Informa del contraste como descripción condicionada, documenta el supuesto y busca una comparación con exposición diferente.",
    "Puedes abstenerte de atribuir efectos y a la vez informar de la caída observada. La incertidumbre causal no invalida el cálculo descriptivo."
  ][o];
  return {metodo,sesgo,valor,simple,
    noticia:`EPA ${tasas[i][0]} · Temporalidad privada del ${porcentaje(tasas[i][1])} y pública del ${porcentaje(tasas[i][2])}.`,
    lectura:[razon,`Con un ajuste acumulado de ${pp(sesgo)}, el contraste pasa de ${pp(valor+sesgo)} a ${pp(valor)} para este horizonte. El ajuste es hipotético.`,dictamen][j],
    registro:[tasas[i][0],variacion(i,1),variacion(i,2),simple,metodo,sesgo,valor]};
}

export const casosSim={
  tesoreria:{
    tema:"Dirección financiera",titulo:"¿Inviertes o reservas caja?",proyecto:"valoracion",fichas:["7.04","7.08","7.12"],
    encargo:"Diriges una cadena ficticia de tiendas. Maximiza el valor recuperable al final de tres trimestres sin superar 900 M€ de deuda en ningún cierre.",
    origen:"Inditex publicó 7.486 M€ de caja operativa en 2024. Tomamos una décima parte como base trimestral ficticia. El calendario de cobros, las inversiones y los límites solo pertenecen al ejercicio.",
    reglas:[
      "Empiezas con 700 M€ y sin deuda. Cada trimestre entran 748,6 M€ multiplicados por un factor que conocerás al cierre, más un 12 % del coste de los equipos instalados antes de esta ronda.",
      "Paga 450 M€ fijos, la inversión elegida y el 2 % de la deuda de apertura. Si faltan fondos, pide prestado hasta tener 300 M€ en caja. Si sobran, amortiza deuda sin bajar de 300 M€. El exceso de deuda sobre 900 se financia al mismo tipo, pero incumple el mandato.",
      "Valor recuperable = caja − deuda + 86 % de la inversión acumulada. Se mide al cierre de cada ronda sin vender los equipos antes del final. El último desembolso ya no genera flujo dentro del ejercicio."
    ],
    unidad:"M€",magnitud:"Valor recuperable",referencia:"400 M€ por trimestre",patron:"111",
    inicial:{caja:700,deuda:0,activo:0,valor:700,limite:0},
    datos:a=>[["Caja",euros(a.caja)],["Deuda",euros(a.deuda)],["Equipo instalado",euros(a.activo)]],
    preguntas:["¿Cuánto presupuesto autorizas?","¿Mantienes el ritmo de inversión?","¿Qué compras antes del cierre?"],
    opciones:()=>["Aplazar · 0 M€","Renovar · 400 M€","Ampliar · 800 M€"],
    pista:(a,o)=>`Con el 100 % del flujo base, antes de financiarte quedarían ${euros(a.caja+cajaBase+.12*a.activo-450-.02*a.deuda-opcionesCaja[o])}. Compara esa cifra con la reserva de 300 M€.`,
    balance:a=>a.limite>900?`Límite incumplido. La deuda llegó a ${euros(a.limite)}. Un valor final alto no subsana la falta de financiación ordinaria.`:`Mandato de deuda cumplido. El máximo fue ${euros(a.limite)}. ¿Cómo cambiaría tu decisión si los equipos se vendieran por menos?`,
    cab:["Inversión","Flujo operativo","Interés","Crédito neto","Caja","Deuda","Equipo acumulado","Valor recuperable (M€)"],paso:invertir
  },
  cartera:{
    tema:"Gestión de carteras",titulo:"Una cartera bajo presión",proyecto:"cartera",fichas:["8.05","26.01","26.03"],
    encargo:"Gestiona 100 unidades durante 150 sesiones. Intenta superar a la cartera 50/50 sin sufrir una caída de más del 13 % desde un máximo previo.",
    origen:"Cierres históricos de EuStockMarkets en moneda local. Se omiten el cambio de divisa y la homogeneización de dividendos. La comisión y el límite son supuestos docentes.",
    reglas:[
      "La cartera parte al 50 % en cada índice en la sesión 1710. Al comienzo de cada tramo eliges un peso DAX y el resto va al CAC. Mantienes las participaciones durante 50 sesiones.",
      "El coste equivale al 0,2 % del patrimonio inicial del tramo por el cambio absoluto de peso DAX en tanto por uno. Se resta antes de invertir. Ambos índices cambian de valor y el peso efectivo se desvía del objetivo.",
      "En cada cierre se suman los dos importes revalorizados. La caída máxima es el mayor descenso porcentual desde un máximo anterior, incluido el arranque en 100. La referencia vuelve a 50/50 cada 50 sesiones con el mismo coste."
    ],
    magnitud:"Patrimonio",unidad:"u.",referencia:"50/50 cada 50 sesiones",patron:"111",
    inicial:{valor:100,peso:.5,pico:100,caida:0,acumulado:0},
    datos:a=>[["Peso actual del DAX",porcentaje(100*a.peso)],["Caída máxima",porcentaje(a.caida)],["Coste acumulado",fmt(a.acumulado,4)+" u."]],
    preguntas:["¿Cómo repartes el patrimonio?","¿Qué exposición quieres ahora?","¿Con qué reparto afrontas el último tramo?"],
    opciones:()=>["20 % DAX · 80 % CAC","50 % DAX · 50 % CAC","80 % DAX · 20 % CAC"],
    pista:(a,o)=>`El cambio de peso es de ${pp(100*Math.abs(pesos[o]-a.peso))}. Coste de la orden · ${fmt(.002*a.valor*Math.abs(pesos[o]-a.peso),4)} u. El límite se vigila en cada sesión.`,
    balance:a=>`Caída máxima del ${porcentaje(a.caida)}. ${a.caida>13?"Superas el límite de riesgo aunque el patrimonio final se recupere.":"Has respetado el límite de riesgo."} ¿Habrías llegado a la misma conclusión mirando solo tres cierres?`,
    cab:["Sesión","Peso DAX objetivo (%)","DAX (%)","CAC (%)","Coste","Patrimonio","Peso DAX al cierre (%)","Caída máxima (%)"],paso:rebalancear
  },
  politicas:{
    tema:"Evaluación de políticas",titulo:"¿Qué cambió en el empleo temporal?",proyecto:"reforma",fichas:["10.02","20.04","21.05"],
    encargo:"Una comisión te pide evaluar la caída de la temporalidad. Elige un método antes de ver los resultados, somételo a una prueba de sensibilidad y decide qué titular puede publicarse.",
    origen:"EPA anual del INE, asalariados de ambos sexos y todas las edades. La tasa divide los temporales entre los asalariados de su propio sector. Se toma 2021 como base y 2022 como transición.",
    reglas:[
      "Método 0 · Cambio de la tasa privada desde 2021. Método 1 · Diferencia de cambios, restando al privado el cambio del sector público. La brecha se define como privada menos pública.",
      "Método 2 · Al método 1 se le resta la deriva previa de la brecha en 2019–2021 multiplicada por los años desde 2021 y dividida entre dos. Dos puntos en el tiempo no bastan para validar una tendencia.",
      "La ronda 2 descuenta además un desplazamiento hipotético acumulado del indicador elegido por otros factores. Se mantiene en la ronda 3. Es una sensibilidad, no un intervalo de confianza. Los sectores pueden estar expuestos a políticas distintas."
    ],
    magnitud:"Contraste desde 2021",unidad:"pp",referencia:"Diferencia de cambios sin ajuste",patron:"111",
    inicial:{valor:0,metodo:null,sesgo:0},
    datos:(a,j)=>[["Brecha en "+tasas[j?3+j:2][0],pp(tasas[j?3+j:2][3])],["Deriva 2019–2021",pp(previa)],["Ajuste hipotético",pp(a.sesgo)]],
    preguntas:["¿Qué indicador vas a seguir?","¿Qué cambio ajeno al programa descontarías para probar la sensibilidad?","Antes de abrir 2025, ¿qué dictamen elevarías?"],
    opciones:j=>[
      ["0 · Cambio privado","1 · Diferencia de cambios","2 · Diferencia con deriva previa"],
      ["Descenso adicional de 3 pp","Ningún desplazamiento","Aumento adicional de 3 pp"],
      ["Atribuir toda la caída a la reforma","Publicar el contraste y limitar la atribución causal","Descartar incluso la comparación descriptiva"]
    ][j],
    pista:(a,o,j)=>[["Constancia de la tasa privada sin intervención.","Brecha estable sin intervención.","Continuación lineal de la deriva previa."][o]+" ¿Qué amenaza este supuesto?",
      `Con los datos de 2023, restar ${pp(sesgos[o])} dejaría ${pp(a.valor-sesgos[o])}. Prueba ese supuesto al abrir 2024.`,
      "Distingue una variación observada de un efecto identificado. El dictamen cambia tu informe, nunca los datos de la EPA."][j],
    balance:a=>`En 2025 el contraste elegido es ${pp(a.valor)} y la diferencia de cambios sin ajuste es ${pp(a.simple)}. La brecha ya había variado ${pp(previa)} en 2019–2021. ¿Qué grupo y qué periodos adicionales usarías para estudiar tendencias paralelas?`,
    cab:["Año","Cambio privado (pp)","Cambio público (pp)","Diferencia (pp)","Método","Ajuste (pp)","Contraste (pp)"],paso:evaluar
  }
};

export function trayectoria(id,cadena){
  if(!Object.hasOwn(casosSim,id)||typeof cadena!=="string"||!/^[012]{0,3}$/.test(cadena))throw Error("Decisiones inválidas");
  const caso=casosSim[id],h=[caso.inicial];
  [...cadena].forEach((op,j)=>h.push(caso.paso(h[j],Number(op),j)));
  return h;
}

export function evidencia(id,j){
  if(id==="tesoreria")return [["Ejercicio","Caja operativa (M€)","Inversión (M€)"],...expedientes.valoracion.filas.map(([y,,,c,k])=>[y,c,k])];
  if(id==="cartera")return [["Sesión","DAX","CAC"],...mercado.filter((_,k)=>k%50===0&&k<=50*(j+1))];
  return [["Año","Privada (%)","Pública (%)","Brecha (pp)"],...tasas.slice(0,j?4+j:3)];
}
export function fuentesSim(id){
  return expedientes[casosSim[id].proyecto].fuentes;
}
export {epa};
