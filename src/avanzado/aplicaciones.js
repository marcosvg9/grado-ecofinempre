import {media,suma,fmt,obs,documentacion,intervalos,control} from "./comun.js";

const cuota=intervalos(0,100,10);
const pct=x=>x+" %";
const comercio=obs(25).map(f=>f.map(Number));
const indices=obs(26).map(f=>f.map(Number));
const retornos=indices.slice(1).map((fila,i)=>[1,2].map(j=>fila[j]/indices[i][j]-1));
const deptos=obs(27).map(f=>f.slice(1).map(Number));
const vivienda=obs(28);
const [anno,renovable,porcentaje,ciclo]=obs(29)[0].map(Number);
const residentes=obs(30).map(f=>f.map(Number));

export default [
  {
    id:25,tema:"25.01",titulo:"¿Qué aumento de las exportaciones cerraría la brecha?",
    metodo:"Balanza comercial y cobertura",unidad:"miles de millones de euros",
    fuente:["Comercio · Informe mensual, septiembre de 2026, p. 25","https://comercio.gob.es/ImportacionExportacion/Informes_Estadisticas/Historico_Informes/Mensuales/2026/2026-09_Informe_Mensual_Comercio_Exterior.pdf#page=25"],
    contexto:"Una subida de los precios de importación encarece las compras exteriores. Mantén constantes los volúmenes y el valor de las exportaciones españolas. ¿Qué ocurre si, en cambio, los precios bajan?",
    datos:"Comercio declarado de bienes de España en millones de euros corrientes. El informe marca 2024 y 2025 como provisionales. El saldo se reconstruye con cifras redondeadas. El gráfico divide los importes entre mil.",
    controles:[control("Año de referencia","anno",2025,comercio.map(f=>f[0])),
      control("Variación del precio importado","choque",5,intervalos(-15,15,5),pct)],
    tareas:["Saldo tras el choque","Tasa de cobertura","Variación de las exportaciones para equilibrar"],
    unidades:["M€","%","%"],
    explora:"Fija la referencia y elige una variación del precio importado del 0 %. ¿En cuántos millones cambia el saldo? Contrasta la diferencia con el valor inicial de las compras multiplicado por el choque.",
    reto:"Aplica el cambio de precio a las importaciones M. Resta las nuevas compras a las ventas X y divide X entre las nuevas compras para hallar la cobertura. ¿En qué porcentaje tendrían que cambiar las ventas desde X para igualarlas?",
    lectura:["¿Por qué puede diferir esta cobertura de la que se obtiene con la balanza de pagos?",1,
      "La balanza de pagos excluye todas las compras energéticas","Existen ajustes de valoración, cobertura y cambio de propiedad","La aduana registra tanto servicios como mercancías"],
    limite:"Se mantienen fijos el tipo de cambio, las cantidades y las ventas iniciales. La variación de las ventas que equilibraría el saldo es un umbral contable. Los precios pueden inducir sustitución en la práctica.",
    calcular(a,p){
      const foco=comercio.findIndex(f=>f[0]===a),[,x,m]=comercio[foco];
      const factor=1+p/100,n=m*factor,g=100*(n/x-1);
      return {valores:[x-n,100*x/n,g],foco,cab:["Año","Declarado","Escenario"],
        filas:comercio.map(([t,e,i])=>[String(t),(e-i)/1000,(e-factor*i)/1000]),
        pasos:[`Las compras pasan de ${fmt(m)} a ${fmt(n)} M€. El saldo es ${fmt(x)} − ${fmt(n)} = ${fmt(x-n)} M€.`,
          `Por cada 100 € de compras, las ventas cubren ${fmt(100*x/n)} €. El denominador ya incorpora el cambio de precio.`,
          `El ajuste de las ventas para lograr el equilibrio es de ${fmt(n-x)} M€. Al dividir esa diferencia por las ventas iniciales se obtiene ${fmt(g)} %. ${g<0?"La cifra negativa indica que hay margen para vender menos.":"Ese porcentaje mide el aumento necesario."}`]};
    },
  },
  {
    id:26,tema:"26.03",titulo:"¿Qué ocurre en las peores sesiones de una cartera?",
    metodo:"Valor en riesgo y pérdida media en la cola",unidad:"pérdida diaria (%)",
    fuente:["EuStockMarkets · DAX y CAC, datos de R",documentacion("EuStockMarkets")],
    contexto:"Construye una cartera teórica con dos índices europeos. Compara el umbral de pérdida diaria con la media de los peores días y con el peor registro de la muestra.",
    datos:"Últimos 201 cierres de la serie histórica 1991–1998, sesiones 1660 a 1860. Se combinan variaciones simples en moneda local, sin conversión de divisas, con pesos restablecidos cada día. No se descuentan costes.",
    controles:[control("Peso diario del DAX","dax",60,cuota,v=>v+" % · CAC "+(100-v)+" %"),
      control("Cola de pérdidas","cola",5,[1,5,10],v=>v+" % · Confianza "+(100-v)+" %")],
    tareas:["VaR histórico","Pérdida media de la cola (ES)","Pérdida máxima observada"],
    unidades:["%","%","%"],
    explora:"Fija la referencia y reduce el peso del DAX diez puntos porcentuales. Compara el VaR con el ES. Si ya partes del 0 %, súbelo al 10 %. ¿Cambian ambos riesgos en el mismo sentido?",
    reto:"Combina los rendimientos diarios y cambia su signo. Ordena de menor a mayor las 200 pérdidas en porcentaje. Si k días forman la cola, toma la posición 200 − k contando desde 1 para el VaR. Promedia las k últimas pérdidas para el ES.",
    lectura:["¿Qué cambiaría si se dispusiera de rendimientos en una divisa común?",2,
      "Las pérdidas extremas siempre serían menores","Se eliminaría la variación de precios de los índices","Los tipos de cambio podrían alterar la ordenación de las pérdidas"],
    limite:"Se usa el cuantil empírico sin interpolación, de tipo 1 en R. Con un 1 % de cola solo dos sesiones determinan la media extrema. La pérdida máxima observada no limita las pérdidas futuras.",
    calcular(d,c){
      const k=retornos.length*c/100;
      const riesgo=p=>{
        const w=p/100;
        const l=retornos.map(([a,b])=>-100*(w*a+(1-w)*b)).sort((a,b)=>a-b);
        return [l.at(-k-1),media(l.slice(-k)),l.at(-1)];
      };
      const valores=riesgo(d);
      return {valores,foco:cuota.indexOf(d),cab:["DAX","VaR","ES","Máxima"],
        filas:cuota.map(p=>[pct(p),...riesgo(p)]),
        pasos:[`Cada pérdida es −100 × (${fmt(d/100)} × rDAX + ${fmt(1-d/100)} × rCAC). La posición ${200-k} de la serie ordenada da un VaR de ${fmt(valores[0],4)} %.`,
          `Las posiciones ${201-k} a 200 suman ${fmt(valores[1]*k,4)} puntos porcentuales. Su media es ${fmt(valores[1],4)} %.`,
          `El peor día perdió un ${fmt(valores[2],4)} %. La diferencia entre ES y VaR es ${fmt(valores[1]-valores[0],4)} puntos. Prueba si el peso que minimiza el VaR también minimiza el ES.`]};
    },
  },
  {
    id:27,tema:"27.01",titulo:"¿Cambiarías de conclusión al ver los departamentos?",
    metodo:"Tasas base y paradoja de Simpson",unidad:"hombres menos mujeres (puntos porcentuales)",
    fuente:["UCBAdmissions · Universidad de California, Berkeley, 1973",documentacion("UCBAdmissions")],
    contexto:"Antes de calcular, piensa si las tasas agregadas bastan para juzgar las admisiones. Después compara a los dos grupos como si hubieran solicitado plaza en los mismos departamentos en idénticas proporciones.",
    datos:"Solicitudes y admisiones en los seis mayores departamentos de posgrado. Se respetan las dos categorías del registro histórico. La primera columna identifica el departamento. La mezcla interpola entre las distribuciones de solicitudes de hombres y mujeres.",
    controles:[control("Departamentos incluidos","n",6,intervalos(2,6),n=>"A a "+String.fromCharCode(64+n)),
      control("Composición de referencia","mezcla",50,cuota,v=>v+" % H · "+(100-v)+" % M")],
    tareas:["Brecha agregada","Brecha con pesos comunes","Diferencia entre ambas brechas"],
    unidades:["p. p.","p. p.","p. p."],
    explora:"Con los seis departamentos, mueve la mezcla de un extremo al otro. ¿Por qué cambia la brecha con pesos comunes mientras la agregada permanece fija?",
    reto:"Resta la tasa femenina de la masculina. Para la segunda brecha, pondera las diferencias internas por la mezcla elegida de las dos distribuciones de solicitudes. Resta el resultado ajustado al bruto.",
    lectura:["¿Qué enseña que la brecha sea sensible a la composición?",0,
      "La comparación depende de cómo se distribuyen las solicitudes","La composición identifica por sí sola el efecto causal del sexo","Las tasas de cada departamento cambian al cambiar los pesos"],
    limite:"La estandarización permite comparar con una población común. En Berkeley las brechas internas tienen signos distintos, a diferencia de una inversión estricta en todos los estratos. Los datos no explican por qué se eligió cada departamento ni permiten descartar discriminación en otras etapas.",
    calcular(n,p){
      const f=deptos.slice(0,n),total=j=>suma(f.map(row=>row[j]));
      const h=total(1),m=total(3),bruta=100*(total(0)/h-total(2)/m);
      const ajustar=q=>suma(f.map(([a,b,c,d])=>100*(a/b-c/d)*(q/100*b/h+(1-q/100)*d/m)));
      const comun=ajustar(p),[a,b,c,d]=f[0];
      return {valores:[bruta,comun,bruta-comun],foco:cuota.indexOf(p),cab:["Peso de H","Bruta","Común"],
        filas:cuota.map(q=>[pct(q),bruta,ajustar(q)]),
        pasos:[`Las tasas son ${total(0)}/${h} y ${total(2)}/${m}. Su diferencia multiplicada por 100 da ${fmt(bruta)} puntos.`,
          `En A, el peso común es ${fmt(p*b/h+(100-p)*d/m)} %. Multiplícalo como fracción por la brecha interna de ${fmt(100*(a/b-c/d))} puntos. Suma las aportaciones de todos los departamentos elegidos y obtendrás ${fmt(comun)} puntos.`,
          `La brecha bruta menos la ajustada da ${fmt(bruta-comun)} puntos. ${bruta*comun<0?"Al aplicar pesos comunes se invierte el signo.":"En esta selección se conserva el signo."} Antes de interpretar un promedio, examina sus denominadores.`]};
    },
  },
  {
    id:28,tema:"28.02",titulo:"¿Sube el precio de la vivienda más que la renta?",
    metodo:"Accesibilidad y precio relativo",unidad:"variación interanual del precio sobre la renta (%)",
    fuente:["INE · Índice de Precios de Vivienda, 2024T4","https://ine.es/dyngs/Prensa/es/IPV4T24.htm"],
    contexto:"Compara dos hogares cuya renta crece al mismo ritmo. Uno busca vivienda nueva y otro de segunda mano. ¿Cómo cambia en un año el precio en relación con su renta?",
    datos:"Tasas interanuales del IPV nacional, base 2015. La renta nominal del hogar es un supuesto. El índice general se incluye como referencia. Las tasas trimestrales interanuales se comparan por separado.",
    controles:[control("Trimestre","periodo",8,intervalos(1,8),i=>vivienda[i-1][0]),
      control("Variación anual de la renta","renta",4,[-2,0,2,4,6,8,10,12],pct)],
    tareas:["Cambio de precio/renta en nueva","Cambio de precio/renta en usada","Diferencia entre los dos cambios"],
    unidades:["%","%","p. p."],
    explora:"Fija la referencia y cambia solo el crecimiento de la renta. Comprueba en qué trimestres se abarata la vivienda en términos de renta aunque esté subiendo de precio.",
    reto:"Divide el factor de crecimiento del precio entre el de la renta y resta uno. Expresa en porcentaje el cambio para cada tipo de vivienda. Calcula la diferencia entre nueva y usada en puntos porcentuales.",
    lectura:["¿Qué información falta para calcular cuántos años de renta cuesta una vivienda?",1,
      "Solo el tipo de interés de la hipoteca","Los niveles de precio y renta de partida","La tasa de variación del índice general"],
    limite:"Un cambio de precio relativo no mide por sí solo el esfuerzo hipotecario. Hacen falta financiación, ahorro inicial, plazo y tipos. El IPV resume operaciones de compraventa y no permite tasar un inmueble concreto.",
    calcular(i,r){
      const tasas=([t,,a,b])=>[t,100*(a-r)/(100+r),100*(b-r)/(100+r)];
      const filas=vivienda.map(tasas),[t,x,y]=filas[i-1],[,,a,b]=vivienda[i-1];
      return {valores:[x,y,x-y],cab:["Trimestre","Nueva","Usada"],filas,foco:i-1,
        pasos:[`En ${t}, la vivienda nueva se encareció un ${fmt(+a)} %. Con renta creciendo al ${fmt(r)} %, el cociente cambia un ${fmt(x)} % al dividir ${fmt(1+a/100,3)} por ${fmt(1+r/100,3)} y restar la unidad.`,
          `Para la usada, el factor de precios es ${fmt(1+b/100,3)}. Frente a la misma renta, el precio relativo varía un ${fmt(y)} %.`,
          `La brecha es de ${fmt(x-y)} puntos porcentuales. La resta directa de las tasas del IPV da ${fmt(a-b)} puntos. Para obtener la brecha relativa hay que dividirlos entre el factor de renta.`]};
    },
  },
  {
    id:29,tema:"29.01",titulo:"¿Cuánta potencia renovable sustituiría al ciclo combinado?",
    metodo:"Balance eléctrico y factor de capacidad",unidad:"potencia renovable adicional (GW)",
    fuente:["Red Eléctrica · Generación española en 2024","https://www.ree.es/es/sala-de-prensa/actualidad/nota-de-prensa/2025/03/la-produccion-renovable-crece-en-Espana-un-10-3-por-ciento-2024-alcanza-mayores-registros"],
    contexto:"Sustituye una fracción de la generación anual de las centrales de ciclo combinado por generación renovable. Mantén constante la electricidad total producida. ¿Cuánto cambia la potencia necesaria si hay más horas equivalentes de funcionamiento?",
    datos:"Red Eléctrica publicó 148.999 GWh renovables, un 56,8 % de la generación de 2024. El ciclo combinado aportó el 13,6 %. El total se estima a partir de porcentajes redondeados. Las cifras del escenario son aproximadas.",
    controles:[control("Sustitución del ciclo combinado","sustitucion",25,[0,10,20,25,30,40,50,60,70,80,90,100],pct),
      control("Factor de capacidad de la nueva instalación","factor",20,[15,20,25,30,35,40],pct)],
    tareas:["Energía que se sustituye","Potencia que hay que instalar","Nueva cuota renovable"],
    unidades:["GWh","GW","%"],
    explora:"Mantén la sustitución en el 25 % y duplica el factor del 20 % al 40 %. ¿Qué magnitud se reduce a la mitad y cuáles se mantienen?",
    reto:"Divide la energía renovable por su cuota en tanto por uno para estimar la generación total. Calcula la energía sustituida, las horas equivalentes en un año bisiesto y la potencia necesaria. Recalcula la cuota renovable.",
    lectura:["¿Qué queda sin resolver al igualar los GWh anuales?",2,
      "La suma de la producción anual de las dos fuentes","El número de horas del año de referencia","La disponibilidad de energía en cada hora de demanda"],
    limite:"El factor se aplica a energía aprovechable. La simulación omite restricciones de red, almacenamiento y coincidencia horaria. La potencia nueva calculada no equivale a potencia firme que pueda retirarse.",
    calcular(s,f){
      const total=renovable/(porcentaje/100),gas=total*ciclo/100,energia=gas*s/100;
      const horas=366*24*f/100,gw=energia/horas,nueva=100*(renovable+energia)/total;
      const xs=intervalos(0,100,5);
      return {valores:[energia,gw,nueva],cab:["Sustitución","Potencia"],foco:xs.indexOf(s),
        filas:xs.map(q=>[pct(q),gas*q/100/horas]),
        pasos:[`En ${anno}, la producción estimada es ${fmt(total)} GWh. Al ciclo combinado corresponden ${fmt(gas)} GWh. Al sustituir el ${s} % se desplazan ${fmt(energia)} GWh.`,
          `Las 8784 horas de 2024 al ${f} % equivalen a ${fmt(horas)} horas a plena potencia. Divide los GWh por estas horas para obtener ${fmt(gw)} GW.`,
          `La nueva cuota es (${fmt(renovable)} + ${fmt(energia)}) / ${fmt(total)} × 100 = ${fmt(nueva)} %. El factor de capacidad cambia los GW necesarios, pero deja intacto el objetivo anual de energía.`]};
    },
  },
  {
    id:30,tema:"30.01",titulo:"¿Qué saldo migratorio compensaría el saldo natural?",
    metodo:"Balance de población residente",unidad:"miles de personas",
    fuente:["INE · Movimiento Natural de la Población 2024","https://www.ine.es/dyngs/Prensa/MNP2024.htm"],
    contexto:"Combina el saldo natural observado de España con un saldo migratorio anual hipotético. Busca el punto a partir del cual la población crece incluso si hay más defunciones que nacimientos.",
    datos:"Saldo vegetativo de residentes de 2014 a 2024, en personas. Se cuentan nacimientos de madres residentes y defunciones de residentes. El saldo migratorio elegido se aplica a cada año por separado. El gráfico está en miles.",
    controles:[control("Año de referencia","anno",2024,residentes.map(f=>f[0])),
      control("Migración neta anual en personas","migracion",150000,[-50000,0,50000,100000,150000,200000,300000],x=>fmt(x,0))],
    tareas:["Saldo vegetativo observado","Saldo migratorio de equilibrio","Variación simulada de residentes"],
    unidades:["personas","personas","personas"],
    explora:"Compara 2020 con 2024 manteniendo constante la migración neta en 150.000. ¿Basta para que la población crezca en los dos años?",
    reto:"Lee el saldo de nacimientos menos defunciones. Encuentra la migración neta que dejaría constante la población y calcula su variación con el saldo migratorio elegido. Supón un ajuste estadístico nulo.",
    lectura:["Si la población total se mantiene constante, ¿qué puede ocurrir con la población en edad laboral?",0,
      "Puede variar según las edades y el paso de las cohortes","Conserva el mismo peso que en el año de partida","Crece siempre que haya inmigración neta positiva"],
    limite:"Para reconstruir la variación observada se necesitan la migración neta real y los posibles ajustes estadísticos. Para analizar envejecimiento hacen falta además las distribuciones por edad y sexo.",
    calcular(a,m){
      const foco=residentes.findIndex(f=>f[0]===a),v=residentes[foco][1];
      return {valores:[v,-v,v+m],foco,cab:["Año","Natural","Con migración"],
        filas:residentes.map(([t,z])=>[String(t),z/1000,(z+m)/1000]),
        pasos:[`En ${a}, el saldo vegetativo fue de ${fmt(v,0)} personas. ${v<0?"Las defunciones superaron a los nacimientos.":"Los nacimientos superaron a las defunciones."}`,
          `Para que el cambio total sea cero, la migración neta debe tener el signo contrario. Se necesitan ${fmt(-v,0)} personas netas, manteniendo el resto fijo.`,
          `Con el supuesto elegido, ${fmt(v,0)} + (${fmt(m,0)}) = ${fmt(v+m,0)} personas. Es una variación del año, sin acumular los saldos de los demás años.`]};
    },
  },
];
