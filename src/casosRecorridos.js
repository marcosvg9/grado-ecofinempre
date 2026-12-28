import {CNTR,CNTR_OCTUBRE} from "./datos/coyuntura.js";
import horas from "./datos/horasRamas.js";

export const nombres={cierre:"Mesa de cierre trimestral",consejo:"Consejo financiero"};
const buscar=(p,serie=CNTR)=>serie.find(f=>f.periodo===p);
const oct=["2026T2","2026T3"].map(p=>buscar(p,CNTR_OCTUBRE));
const dic=["2026T2","2026T3"].map(p=>buscar(p));
const tasa=(a,b)=>100*(b/a-1);
const [a,b]=oct,[c,d]=dic;
const revisionActual=100*(d.d1-b.d1)/a.d1;
const revisionBase=100*d.d1*(1/c.d1-1/a.d1);
const suma=xs=>xs.reduce((s,x)=>s+x,0);
const ramas=["a","be","f","servicios"];
const anual=ano=>ramas.map((k,j)=>{
  const filas=CNTR.map((f,i)=>[f,i]).filter(([f])=>f.periodo.startsWith(String(ano)));
  return [suma(filas.map(([f])=>f[k])),+suma(filas.map(([,i])=>horas[j][i])).toFixed(1)];
});
const x=anual(2023),y=anual(2025);
function ponderar(filas){
  const total=suma(filas.map(f=>f[1]));
  return filas.map(([importe,h])=>[1000*importe/h,h/total]);
}
const v=ponderar(x),w=ponderar(y);
const dentro=suma(v.map(([r,p],i)=>(p+w[i][1])*(w[i][0]-r)/2));
const mezcla=suma(v.map(([r,p],i)=>(r+w[i][0])*(w[i][1]-p)/2));
export function laborales([ini,fin],horasExtra=0){
  const coste=fin.d1/ini.d1*ini.horasAsa/fin.horasAsa;
  const producto=fin.volumen/ini.volumen*ini.horas/(fin.horas*(1+horasExtra/100));
  return [100*(coste-1),100*(producto-1),100*(coste/producto-1)];
}
export function capital(coste,flujo,tipo,caja,reserva){
  const descuento=(1+tipo/100)**-3;
  const factor=(1-descuento)/(tipo/100);
  return [flujo*factor+10*descuento-coste,(coste-10*descuento)/factor,Math.max(0,coste+reserva-caja)];
}
const ficha=(k,t)=>["#/ficha/"+k,k+" · "+t];
const lab=(k,t)=>["#/laboratorio/"+k,t];
const fuente="INE · CNTR de España · Series ajustadas de estacionalidad y calendario";
const docente="Caso simulado · Importes en miles de euros, salvo indicación expresa";
const tablaCostes=filas=>[["Trimestre","D.1 (M€)","Horas asal. (miles)","Horas totales (miles)","PIB en volumen (índice)"],
  ...filas.map(f=>[f.periodo,f.d1,f.horasAsa,f.horas,f.volumen])];

function productividad(filas,segunda){
  return {
    titulo:segunda?"El trimestre que cambia el diagnóstico":"La objeción de dirección",
    fuente:fuente+" · 23/12/2026",
    encargo:segunda?"Otro equipo afirma que si baja la remuneración por hora también tiene que bajar el coste por unidad producida. Audita el argumento para 2026T2 frente a T1.":"Recibes el corte de diciembre con las horas y el PIB en volumen. Redacta la nota de cierre de 2026T3 frente a T2. Calcula un indicador horario de coste laboral unitario (CLU) con la fórmula de cocientes exactos.",
    tabla:tablaCostes(filas),
    preguntas:["Variación de D.1 por hora asalariada (%)","Variación del PIB en volumen por hora total (%)","Variación del CLU horario (%)"],
    metas:laborales(filas),
    control:"¿Qué magnitudes pertenecen al mismo ámbito?",
    opciones:segunda?["PIB por hora asalariada y D.1 por hora total","PIB nominal por hora total y D.1 por hora total","PIB en volumen por hora total y D.1 por hora asalariada"]:
      ["D.1 por hora asalariada y PIB en volumen por hora total","D.1 y PIB en volumen, ambos por hora asalariada","D.1 por ocupado y PIB nominal por hora total"],
    correcta:segunda?2:0,
    pista:"Construye dos factores de crecimiento. Divide el factor del coste horario por el de productividad antes de restar uno.",
    metodo:["Compara D.1 / horas asalariadas entre trimestres. La escala se cancela.","Divide el factor del índice de volumen por el factor de todas las horas.","100 × [(1 + g del coste / 100) / (1 + g de productividad / 100) − 1]."],
    modelo:segunda?"El coste por hora cae levemente, pero el producto por hora cae más. El CLU horario aumenta. Un cambio en la composición puede mover el cociente sin que cambie el salario de cada persona.":"La remuneración por hora crece más que la productividad y el CLU horario sube. El indicador utiliza el coste asalariado como aproximación al del conjunto. Difiere del CLU por puesto equivalente. La diferencia de tasas solo aproxima el crecimiento del cociente.",
    escribir:segunda?"Decide si mantendrías el titular. Cita dos tasas y una limitación.":"Escribe una nota de una página como máximo. Incluye titular, dos tasas, revisión de D.1 en puntos porcentuales respecto a octubre y un límite de interpretación. Recupera los controles de la semana 3.",
    defensa:segunda?null:"Dirección afirma que una productividad mayor demuestra que mejorar los salarios ha causado ese aumento. ¿Lo publicarías? Explica los dos denominadores y distingue una tasa de una aportación.",
    replica:"La coincidencia temporal no identifica causalidad. D.1 remunera a asalariados y el PIB incluye la actividad por cuenta propia. Una tasa mide variación relativa. Una aportación expresa en puntos cuánto suma un componente al crecimiento del agregado.",
    rescate:segunda?["Si el coste horario cae un 1 % y la productividad un 2 %, ¿cuánto varía el CLU en %?",100*(.99/.98-1),"Compara 0,99 con 0,98."]:
      ["En una economía con 600 de producto, 30 horas totales y 20 asalariadas, ¿cuál es el producto por hora total?",20,"Incluye las horas por cuenta propia."],
    enlaces:segunda?[]:[ficha("10.09","Productividad y CLU"),lab("integradores/rentas","Examen de rentas")]
  };
}
const cierre=[
  {
    titulo:"El denominador correcto",fuente:fuente+" · Avance de 30/10/2026",
    encargo:"Un borrador divide D.1 por las horas de todos los ocupados. Construye el diccionario de la serie y cuantifica el sesgo en 2026T3. Compara los niveles con T2.",
    tabla:tablaCostes(oct),
    preguntas:["D.1 por hora asalariada en T3 (€/h)","D.1 dividida por todas las horas en T3 (€/h)","Variación trimestral de D.1 (%)"],
    metas:[1000*b.d1/b.horasAsa,1000*b.d1/b.horas,tasa(a.d1,b.d1)],
    control:"¿Qué definición permite interpretar la remuneración horaria?",
    opciones:["Toda la población ocupada, horas totales y D.1","Asalariados, horas asalariadas y D.1 del mismo trimestre ajustado","Horas anuales de asalariados y D.1 trimestral"],correcta:1,
    pista:"Un millón de euros dividido por mil horas equivale a mil euros por hora.",
    metodo:["1.000 × D.1 de T3 / horas asalariadas de T3.","1.000 × D.1 de T3 / horas totales de T3.","100 × (D.1 de T3 / D.1 de T2 − 1)."],
    escribir:"Documenta población, unidad, ajuste y frecuencia. Explica en qué dirección se desvía el cociente propuesto.",
    modelo:"D.1 incluye salarios brutos y cotizaciones empresariales de asalariados. Se expresa en millones de euros corrientes por trimestre y las horas asalariadas en miles, ambas series ajustadas. Añadir horas por cuenta propia al denominador rebaja artificialmente el importe por hora.",
    rescate:["D.1 de 84 M€, 3.000 miles de horas asalariadas y 3.500 miles totales. ¿Cuántos €/h corresponden a asalariados?",28,"Usa 84 × 1.000 y solo las horas de la población remunerada."],
    enlaces:[ficha("10.15","Empleo en cuentas nacionales"),ficha("13.04","Remuneración de asalariados")]
  },
  {
    titulo:"Dentro de las ramas y entre ellas",fuente:fuente+" · 23/12/2026 · Sumas de cuatro trimestres",
    encargo:"Antes de interpretar la coyuntura, reconstruye el cambio histórico de 2023 a 2025. En cada rama usa el coste por hora r y el peso de sus horas asalariadas p. Aplica la descomposición simétrica con pesos medios y costes medios.",
    tabla:[["Rama","D.1 2023 (M€)","Horas 2023 (miles)","D.1 2025 (M€)","Horas 2025 (miles)"],...["Agricultura","Industria","Construcción","Servicios"].map((k,i)=>[k,...x[i],...y[i]])],
    preguntas:["Cambio agregado de remuneración horaria (€/h)","Efecto dentro de las ramas (€/h)","Efecto de composición (€/h)"],
    metas:[dentro+mezcla,dentro,mezcla],
    control:"¿Cómo construyes el nivel anual agregado?",opciones:["Promedio simple de los cuatro costes sectoriales","Promedio ponderado por la D.1 de cada rama","Mil veces la suma de D.1 dividida por la suma de horas asalariadas"],correcta:2,
    pista:"Conserva todos los decimales. Suma el cambio de cada coste ponderado por el peso medio de sus horas.",
    metodo:["Resta los cocientes agregados de los dos años.","Suma (p₀ + p₁) × (r₁ − r₀) / 2.","Suma (r₀ + r₁) × (p₁ − p₀) / 2. La suma de los dos efectos debe coincidir con el cambio agregado."],
    escribir:"Indica qué componente domina y por qué ese resultado no describe necesariamente al mismo trabajador. Tras entregar, reproduce el cuadro en R o Python.",
    modelo:"El efecto interno explica casi todo el aumento. El cambio de pesos también suma, aunque es pequeño. Las ramas pueden cambiar su mezcla de ocupaciones y jornadas. La identidad contable no identifica una subida individual.",
    rescate:["Dos ramas pagan 20 y 40 €/h y registran 3 y 1 millones de horas. ¿Cuál es la media en €/h?",25,"Pondera por 3/4 y 1/4."],
    enlaces:[ficha("21.04","Efecto composición"),lab("tfg/rentas","TFG de rentas")]
  },
  {
    titulo:"Una revisión con dos orígenes",fuente:fuente+" · 30/10 y 23/12/2026",
    encargo:"El nuevo cierre revisa ambos trimestres. Explica la revisión de la tasa de D.1 de T3. Sustituye primero T3 manteniendo fijo T2 y luego actualiza T2. Para ensayar la atribución, un parte ficticio asigna −150 M€ a fuente y −30 M€ a calendario en T3. Se desconoce el efecto de la conciliación.",
    tabla:[["Corte","D.1 T2 (M€)","D.1 T3 (M€)","D.11 T3 (M€)","D.12 T3 (M€)"],["Octubre",a.d1,b.d1,b.d11,b.d12],["Diciembre",c.d1,d.d1,d.d11,d.d12]],
    preguntas:["Efecto de sustituir T3 (pp)","Efecto de revisar la base T2 (pp)","Revisión de T3 sin atribuir en el parte ficticio (M€)"],
    metas:[revisionActual,revisionBase,d.d1-b.d1+180],
    control:"¿Cómo presentarías la revisión?",opciones:["Dos tasas trimestrales comparables, diferencia en pp y residuo en M€","Una tasa interanual menos una trimestral","Una diferencia de niveles en puntos porcentuales"],correcta:0,
    pista:"Calcula la tasa intermedia con T3 de diciembre y T2 de octubre. La magnitud sin explicar conserva su signo.",
    metodo:["100 × (T3 nuevo − T3 anterior) / T2 anterior.","100 × T3 nuevo × (1 / T2 nuevo − 1 / T2 anterior).","Resta los efectos atribuidos al cambio de nivel de T3. Comprueba D.11 + D.12 en ambos cortes."],
    escribir:"Distingue la descomposición aritmética de la atribución por fuente. ¿Qué evidencia pedirías para asignar el residuo a una restricción anual?",
    modelo:"La revisión neta de la tasa ronda −0,07135 pp. La caída de D.11 en 247 M€ y el aumento de D.12 en 24 M€ reconcilian los −223 M€ de T3. El parte es un supuesto docente. Para atribuir el residuo harían falta ejecuciones comparables con y sin restricción, manteniendo iguales los demás insumos.",
    rescate:["Una tasa trimestral pasa del 1,20 % al 0,95 %. ¿En cuántos pp se revisa?",-.25,"Resta la tasa anterior a la nueva, sin dividir."],
    enlaces:[lab("investigacion/ajuste","Ajuste estacional"),lab("investigacion/conciliacion","Conciliación de D.1")]
  },
  productividad(dic,false),productividad(["2026T1","2026T2"].map(p=>buscar(p)),true)
];

// El presupuesto parte del saldo que deja el balance de la primera semana.
export function presupuesto(retraso){
  const cobros=[30-retraso,20,45+retraso,95],pagos=[35,45,40,30];
  let saldo=45;
  const saldos=cobros.map((x,i)=>saldo+=x-pagos[i]);
  return {cobros,pagos,saldos,linea:Math.max(0,20-Math.min(...saldos))};
}
const normal=presupuesto(0),estres=presupuesto(25);
const interes=p=>suma(p.saldos.map(x=>Math.max(0,20-x)))*.104/52;
function inversion(segunda){
  const [coste,flujo,tipo,caja,reserva,linea]=segunda?[100,39,10,78,15,32]:[143.2,43,8,85,20,80];
  const [van,umbral,credito]=capital(coste,flujo,tipo,caja,reserva);
  return {
    titulo:segunda?"Un contrato de distribución":"La votación del consejo",fuente:docente,
    encargo:segunda?"Un operador estudia una licencia por tres años. El contrato genera caja, pero el banco limita el préstamo. Decide si firmar hoy.":"Caen los pedidos y se confirma el cambio adverso. La máquina pasa a costar 133,2. La tesorería ya ha cobrado las facturas aplazadas. El banco ofrece una nueva línea de inversión independiente del crédito semanal, ya cancelado.",
    tabla:[["Concepto","Valor"],["Equipo o licencia hoy",coste-10],["Circulante inicial, recuperado íntegro al final",10],["Flujo anual al cierre de cada uno de los 3 años",flujo],["Coste de capital anual (%)",tipo],["Caja antes de invertir",caja],["Reserva mínima",reserva],["Límite de crédito disponible hoy",linea]],
    preguntas:["VAN del proyecto (miles de €)","Flujo anual constante de equilibrio (miles de €)","Financiación inicial necesaria para mantener la reserva (miles de €)"],
    metas:[van,umbral,credito],
    control:"Flujos después de impuestos y antes de financiación, sin valor residual ni gastos iniciales del préstamo. ¿Qué regla aplicas?",
    opciones:segunda?["Firmar con cualquier VAN positivo","Exigir VAN no negativo y cobertura de la necesidad inicial de caja","Sumar el crédito al VAN"]:["Aceptar si la línea cubre el desembolso neto de caja","Sumar otra vez el ahorro de intereses al VAN","Verificar por separado el VAN operativo y el margen de liquidez"],correcta:segunda?1:2,
    pista:"Descuenta tres cobros y una sola recuperación del circulante. Despeja el cobro anual que hace cero el VAN.",
    metodo:["Resta el coste inicial completo al valor actual de los cobros, incluido el circulante en el año 3.","Divide el desembolso menos el valor actual del circulante recuperado por la suma de los tres factores de descuento.","Máximo entre cero y desembolso + reserva − caja. Compara con el límite bancario."],
    escribir:segunda?"Explica qué condición impide o permite la firma y cuantifica el margen respecto a la línea.":"Eleva al consejo un informe de una página como máximo. Decide, justifica el umbral que cambiaría tu voto y la financiación. Fija un indicador con responsable, frecuencia y acción si falla.",
    modelo:segunda?"El VAN es positivo, pero se necesitan 37 y la línea solo cubre 32. Condicionaría la firma a conseguir 5 adicionales o renegociar el pago sin destruir valor. Revisaría el calendario de servicio de deuda.":"Aplazaría la compra. La línea supera en 1,8 la necesidad inicial de 78,2, pero la caída de pedidos destruye valor. Pediría a Comercial que confirme cada mes pedidos capaces de sostener al menos el flujo de equilibrio y a Tesorería que compruebe semanalmente la reserva y el servicio de deuda.",
    defensa:segunda?null:"El banco cubrirá el déficit. ¿Por qué no firmar hoy? Explica qué dato cambiaría tu voto, qué riesgo de divisa permanece y cuándo volverías a revisar la decisión.",
    replica:"La línea cubre liquidez inicial, pero el proyecto no remunera el capital al 8 %. Antes de fijar el cambio, 30 mil USD seguían abiertos. El precio de 133,2 ya recoge ese impacto. Exigiría pedidos verificables, margen de caja y un calendario de amortización compatible.",
    rescate:segunda?["Inversión 80, caja 70 y reserva 15. ¿Qué financiación mínima se necesita hoy?",25,"Deja 15 en caja después de invertir."]:
      ["Se recuperan 12 en dos años. Al 10 % anual, ¿cuál es su valor actual?",12/1.1**2,"Descuenta los dos períodos."],
    enlaces:segunda?[]:[lab("integradores/empresa","Examen de inversión"),ficha("7.03","VAN y TIR")]
  };
}
const consejo=[
  {
    titulo:"Más ventas, menos efectivo",fuente:docente,
    encargo:"Una fábrica recibe pedidos por encima del plan. El beneficio del trimestre anterior fue 20. Este trimestre vende 300 y registra costes de 265, todos monetarios por naturaleza. No hay impuestos, dividendos, inversión ni deuda financiera nueva. El inmovilizado neto se mantiene en 100.",
    tabla:[["Balance","Apertura","Cierre"],["Clientes",60,110],["Existencias",40,70],["Proveedores",45,65],["Caja",70,"Por calcular"],["Patrimonio neto",225,"Por calcular"]],
    preguntas:["Beneficio del trimestre","Aumento de las necesidades operativas de fondos (NOF)","Caja de cierre"],
    metas:[35,60,45],
    control:"¿Qué recoge el aumento de clientes?",opciones:["Un cobro adicional","Ventas reconocidas todavía sin cobrar","Un aumento de financiación de proveedores"],correcta:1,
    pista:"NOF = clientes + existencias − proveedores. La caja cambia en el beneficio menos el incremento de NOF.",
    metodo:["Ventas menos costes devengados.","Suma los aumentos de clientes y existencias, y resta el aumento de proveedores.","70 + beneficio − variación de NOF. Contrasta el activo final con proveedores y patrimonio neto."],
    escribir:"Cuadra ambos lados del balance final. Explica por qué el beneficio supera al del trimestre anterior mientras cae la caja.",
    modelo:"El beneficio crece en 15, pero se inmovilizan 60 adicionales en el ciclo operativo. La caja cae 25. El activo suma 325 y se financia con 65 de proveedores y 260 de patrimonio.",
    rescate:["Ventas a crédito de 90 y aumento de clientes de 25 sin impagos ni otros ajustes. ¿Cuánto se cobró?",65,"Resta el aumento del saldo pendiente."],
    enlaces:[ficha("5.05","Existencias"),ficha("6.06","Liquidez")]
  },
  {
    titulo:"La semana en que falta caja",fuente:docente,
    encargo:"Partes de 45 y debes conservar 20 al cierre de cada semana. El cliente principal retrasa 25 de la primera a la tercera semana. El banco cobra un 10,4 % anual simple sobre el saldo dispuesto al cierre semanal, con 52 semanas por año. Liquida intereses después del horizonte. Devuelve cada exceso sobre la reserva hasta cancelar la línea.",
    tabla:[["Semana","Cobros previstos","Pagos","Cobros con retraso"],...normal.cobros.map((x,i)=>[i+1,x,normal.pagos[i],estres.cobros[i]])],
    preguntas:["Mayor disposición necesaria sin retraso","Mayor disposición necesaria con retraso","Interés adicional por el retraso (miles de €)"],
    metas:[normal.linea,estres.linea,interes(estres)-interes(normal)],
    control:"¿Qué coste semanal corresponde al tipo anual del caso?",opciones:["0,2 %","10,4 %","0,8667 %"],correcta:0,
    pista:"Reconstruye primero los saldos acumulados sin préstamo. Mide cuánto falta hasta 20 cada semana y suma los intereses de ambas trayectorias por separado.",
    metodo:["La caja mínima sin crédito es 15. La reserva obliga a pedir la diferencia.","La caja mínima cae a −10. No confundas el saldo negativo con la distancia hasta la reserva.","Saldos de crédito al cierre de 0, 5, 0, 0 frente a 5, 30, 0, 0. Multiplica la diferencia acumulada por 0,104 / 52."],
    escribir:"Identifica la peor semana y el coste extra en euros. Explica por qué dos saldos finales iguales pueden ocultar riesgos distintos.",
    modelo:"En la semana 2 la disponibilidad necesaria sube de 5 a 30. El sobrecoste es 60 euros. Ambas trayectorias cierran con 85 antes de liquidar intereses. Negociaría la línea antes de la primera semana.",
    rescate:["Una disposición de 50 mil euros durante una semana al 10,4 % simple anual. ¿Cuánto cuesta en euros?",100,"Convierte a euros y aplica una semana de 52."],
    enlaces:[ficha("6.11","Presupuesto de caja"),lab("simulaciones/tesoreria","Simulación de tesorería")]
  },
  {
    titulo:"El precio de cubrir la máquina",fuente:docente,
    encargo:"Antes de firmar, compara dos tipos de cambio para la fecha de pago inicial. El proveedor factura 150 mil USD. Hay un seguro de cambio para 120 mil USD a 0,87 €/USD, sin prima. El equipo exige 10 de circulante recuperable en el año 3 y genera 55 al final de cada año durante tres años, netos de impuestos y antes de financiación. Sin valor residual.",
    tabla:[["Supuesto","Valor"],["Cambio base (€/USD)",0.86],["Cambio adverso (€/USD)",0.96],["Coste de capital anual del proyecto (%)",8],["Tipo anual del préstamo (%)",5]],
    preguntas:["Precio del equipo con cobertura en el escenario base","Aumento del coste con cobertura si sube el dólar","VAN base de la inversión al 8 %"],
    metas:[120*.87+30*.86,3,capital(140.2,55,8,85,20)[0]],
    control:"¿Cómo evitas contar dos veces la financiación?",opciones:["Descontando al 5 % porque hay un préstamo","Restando intereses del flujo antes de descontar al coste de capital","Descontando los flujos operativos al 8 % y tratando el préstamo por separado"],correcta:2,
    pista:"Solo la parte sin cubrir se encarece. Trabaja en miles de euros y usa tres factores anuales.",
    metodo:["120 × 0,87 + 30 × 0,86.","30 × (0,96 − 0,86).","−140,2 + 55 / 1,08 + 55 / 1,08² + 65 / 1,08³."],
    escribir:"Justifica la tasa elegida, cuantifica la exposición abierta y compara la pérdida cambiaria con la que habría sin seguro.",
    modelo:"El coste del capital incorpora el riesgo operativo supuesto para el proyecto. El préstamo no representa por sí solo esa tasa. Queda un 20 % del nominal en dólares sin cubrir. La variación de coste se reduce de 15 a 3, con un precio base 1,2 superior a comprar todo al contado.",
    rescate:["Una factura de 40 mil USD está cubierta al 75 %. Si el dólar se encarece 0,10 €/USD, ¿cuántos miles de euros extra pagas?",1,"Aplica la subida solo al 25 % expuesto."],
    enlaces:[["#/proyectos/valoracion","Valoración de empresas"],ficha("7.11","Cobertura de divisas")]
  },
  inversion(false),inversion(true)
];
export const casosRecorridos={cierre,consejo};
