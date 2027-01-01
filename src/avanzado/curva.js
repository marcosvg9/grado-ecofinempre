import tipos from "./tiposUSA.js";
import ciclo from "./cicloUSA.js";
import {fmt,suma} from "./comun.js";
import {programa} from "./programa.js";

const recesiones=new Map(ciclo.split("\n").slice(1).map(l=>{
  const [t,,,y]=l.split(",");
  return [t,+y];
}));
const csv=tipos.split("\n").map((l,i)=>l+","+(i?recesiones.get(l.slice(0,7)):"usrec")).join("\n");
const serie=csv.split("\n").slice(1).map(l=>{
  const [mes,...x]=l.split(","),[largo,dos,tres,cero,prima,dias,y]=x.map(Number);
  return {mes,largo,dos,tres,cero,prima,dias,y};
});
const cab="VP FP FN VN coste";
const nombres=["Tesoro","Cero cupón","Sin prima a 10 años"];
function replica([h,tramo,u,desde,peso]){
  return programa("FRED · GS10 GS2 GS3M THREEFY10 THREEFYTP10 USREC. Filas en orden Tesoro, cero cupón, sin prima a 10 años.",csv,cab,`
h,k,cut=${h},${tramo===3?3:2},${u-25}
rows=list(datos)
for model in range(3):
    tp=fp=fn=tn=0
    for x,z in zip(rows,rows[h:]):
        if int(z[0][:4])<${desde}: continue
        rate=[float(x[1]),float(x[4]),float(x[4])-float(x[5])][model]
        alert=round(100*(rate-float(x[k])),6)<cut
        y=int(z[-1])
        tp+=alert*y
        fp+=alert*(1-y)
        fn+=(not alert)*y
        tn+=(not alert)*(1-y)
    print(tp,fp,fn,tn,fp+${peso}*fn)`,`
h <- ${h}
ix <- which(substr(d$mes,1,4)>="${desde}")
base <- d$${tramo===3?"gs3m":"gs2"}[ix-h]
y <- d$usrec[ix]
for(rate in list(d$gs10,d$cero10,d$cero10-d$prima10)){
  a <- as.integer(round(100*(rate[ix-h]-base),6)< ${u-25})
  vp <- sum(a*y)
  fp <- sum(a*(1-y))
  fn <- sum((1-a)*y)
  vn <- sum((1-a)*(1-y))
  cat(vp,fp,fn,vn,fp+${peso}*fn,"\\n")
}`);
}
const pb=v=>Math.round(v*1e8)/1e6;
const porcentaje=(v,n)=>n?fmt(100*v/n,1)+" %":"Sin casos";
export function estudioCurva(config){
  const [h,tramo,u,desde,peso]=config,corte=u-25;
  const inicio=serie.findIndex(f=>f.mes===desde+"-01");
  const meses=serie.slice(inicio).map(({mes,y},i)=>{
    const f=serie[inicio+i-h],corto=tramo===3?f.tres:f.dos;
    const spread=[f.largo,f.cero,f.cero-f.prima].map(r=>pb(r-corto));
    return {mes,y,f,corto,spread,avisos:spread.map(v=>Number(v<corte))};
  });
  const filas=nombres.map((_,j)=>{
    const n=[0,0,0,0];
    for(const {avisos,y} of meses)n[2*avisos[j]+y]++;
    const [vn,fn,fp,vp]=n;
    return [vp,fp,fn,vn,fp+peso*fn];
  });
  const [mercado,modelo,neto]=filas;
  const cambios=meses.filter(f=>f.avisos[1]!==f.avisos[2]);
  const caso=cambios.at(-1)??meses.at(-1);
  const foco=meses.indexOf(caso);
  const aciertos=suma(meses.map(f=>f.y));
  const balance=neto[4]-modelo[4];
  const tramoTexto=tramo===3?"tres meses":"dos años";
  const senal=a=>a?"Aviso":"Sin aviso";
  const fred="https://fred.stlouisfed.org/series/";
  return {
    filas,vector:filas.flat(),meses,
    fuente:"EE. UU. · Tipos mensuales del Tesoro y estimaciones diarias de la Reserva Federal promediadas por mes. Cronología USREC de FRED basada en las recesiones del NBER.",
    links:[["Modelo de tres factores","https://www.federalreserve.gov/data/three-factor-nominal-term-structure-model.htm"],["Fed de Nueva York · curva y ciclo","https://www.newyorkfed.org/research/capital_markets/ycfaq.html"],...["GS10","GS3M","GS2","THREEFY10","THREEFYTP10","USREC"].map(k=>[k,fred+k])],
    contexto:"¿Es la inversión de la curva una buena alerta? Usa el diferencial de diez años frente al tramo corto para clasificar un mes futuro concreto. Mantén fijos los meses evaluados al cambiar el horizonte. Decide antes cuánto te cuesta omitir un mes recesivo.",
    hipotesis:"Si una prima negativa comprime el rendimiento largo, ¿qué esperas que ocurra con las falsas alarmas cuando la retires?",
    cifras:[["Meses evaluados",String(meses.length)],["Meses recesivos",String(aciertos)],["Avisos del Tesoro",String(mercado[0]+mercado[1])],["Señales que cambian al retirar la prima",String(cambios.length)]],
    leyenda:"Pérdida acumulada · una falsa alarma cuesta un punto",unidad:"pt",barras:[...filas.map((r,j)=>[nombres[j],r[4]]),["Nunca avisar",peso*aciertos]],
    lectura:`El diferencial del Tesoro identifica ${mercado[0]} de ${aciertos} meses recesivos y genera ${mercado[1]} falsas alarmas. En la curva de cupón cero, descontar la prima larga ${balance===0?"deja el coste igual":(balance>0?"eleva":"reduce")+" el coste en "+Math.abs(balance)+" puntos"}. Compara las dos últimas filas para aislar ese cambio.`,
    tablas:[{titulo:"Diagnóstico mensual · umbral estricto de "+corte+" pb",cab:["Curva","Aciertos en recesión","Falsas alarmas","Omisiones","Aciertos en expansión","Sensibilidad","Precisión"],filas:filas.map(([vp,fp,fn,vn],j)=>[nombres[j],vp,fp,fn,vn,porcentaje(vp,vp+fn),porcentaje(vp,vp+fp)])}],
    detalle:"Separar las expectativas de la prima por plazo",
    explicacion:[`En ${caso.f.mes} el tipo a ${tramoTexto} era ${fmt(caso.corto)} %. El tipo a diez años del Tesoro era ${fmt(caso.f.largo)} % y el de cupón cero estimado, ${fmt(caso.f.cero,4)} %. El segundo incorpora una prima estimada de ${fmt(pb(caso.f.prima))} puntos básicos (pb).`,
      "Al restar la prima del rendimiento a diez años del mismo modelo obtenemos su componente de expectativas. El tramo corto se mantiene intacto. A dos años también puede contener prima. El gráfico se recorre por mes de emisión de la señal.",
      `Una observación por debajo de ${corte} pb genera un aviso para el mes situado exactamente ${h} meses después. Sensibilidad mide qué proporción de meses recesivos se detecta. Precisión mide cuántos avisos aciertan.`],
    corte,recesion:meses.map(m=>m.y),
    perfil:meses.map(({f,mes,spread})=>[f.mes+" → "+mes,spread[1],spread[2]]),indiceInicial:foco,etiquetas:nombres.slice(1),eje:"Diferencial frente a "+tramoTexto+" · pb",
    datos:[{titulo:"Señales de "+caso.f.mes+" para "+caso.mes,cab:["Curva","Diferencial (pb)","Señal","Estado posterior"],filas:nombres.map((nombre,j)=>[nombre,fmt(caso.spread[j],3),senal(caso.avisos[j]),caso.y?"Recesión":"Expansión"])},
      {titulo:"Últimos cambios de señal al retirar la prima",cab:["Origen","Objetivo","Con prima (pb)","Sin prima (pb)","Estado observado"],filas:cambios.slice(-6).map(({f,mes,spread,y})=>[f.mes,mes,fmt(spread[1]),fmt(spread[2]),y?"Recesión":"Expansión"])}],
    tituloEjemplo:"Caso resuelto · coste de la regla del Tesoro",
    ejemplo:`${mercado[1]} falsas alarmas más ${mercado[2]} omisiones por ${peso} puntos suman ${mercado[4]}. Si nunca se avisara, el coste sería ${aciertos*peso}. Repite con otro coste sin modificar las señales y comprueba si tu decisión cambia.`,
    limite:"Evaluación retrospectiva con estimaciones revisables. Una alerta para un mes concreto no predice necesariamente el comienzo de una recesión. Varios meses pueden pertenecer a un mismo episodio y la muestra contiene pocas crisis. Elegir el umbral tras mirar la tabla introduce sesgo de selección.",
    metodo:["GS10 menos GS3M o GS2, en puntos porcentuales × 100. Las otras dos reglas sustituyen GS10 por THREEFY10 y por THREEFY10 − THREEFYTP10. Se usa la media de fechas comunes con observación en ambas series diarias. El CSV indica el número de días. La prima es de plazo, no de impago.",
      "Los diferenciales se redondean a seis decimales en pb antes de aplicar el corte estricto. Objetivo USREC = 1 desde el mes posterior al pico hasta el valle incluido. Se evalúan todos los meses del periodo seleccionado hasta diciembre de 2024.",
      "Cada réplica devuelve tres filas en orden Tesoro, cero cupón y cero cupón sin la prima larga. Verdaderos positivos, falsos positivos, falsos negativos, verdaderos negativos y FP + peso × FN."],
    csv:"origen,objetivo,usrec,tesoro_pb,cero_pb,sin_prima_pb,aviso_tesoro,aviso_cero,aviso_sin_prima\n"+meses.map(({f,mes,y,spread,avisos})=>[f.mes,mes,y,...spread,...avisos].join(",")).join("\n"),
    nombreCSV:"senales-curva.csv",textoCSV:"Descargar el historial de alertas",
    preguntas:[["¿Cuántos puntos cuesta la regla sin prima larga?",neto[4],"Suma las falsas alarmas y las omisiones por su coste."],["¿Qué porcentaje de meses recesivos detecta el Tesoro?",100*mercado[0]/aciertos,"Divide los aciertos en recesión entre los meses recesivos y multiplica por cien."]],
    reto:"Fija el coste en cinco. Compara 6, 12 y 18 meses con el mismo tramo corto. ¿Se mantiene el orden de las reglas si evalúas solo desde 2010?",
    archivos:replica(config),siguiente:["#/laboratorio/investigacion/recesiones","Comparar con indicadores de actividad"],otro:["#/ficha/8.03","Curva de rendimientos"]
  };
}
