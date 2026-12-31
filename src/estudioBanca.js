import {tension,balance,objetivo,carteras,bandas,segmentos,km1,cr6,eba,cobertura,basilea,suma} from "./avanzado/banca.js";
import {replicaBanca} from "./avanzado/replicaBanca.js";
import {fmt} from "./avanzado/comun.js";
import {opciones} from "./opcionesMetodos.js";

const euro=x=>fmt(x)+" M€";
const pct=x=>fmt(x)+" %";
const estado=(capital,caja)=>capital<0?(caja<0?"Ambos":"Capital"):(caja<0?"Liquidez":"Ninguno");
export function estudioBanca(config){
  const [factor,puntos,,,recorte]=config;
  const b=balance,t=tension(config),base=tension([1,0,0,0,0]);
  const {filas,inicial,final,extra,k,apr,cet,margen,h,s,neto,liq,caja,maxApr,maxFuga,vector}=t;
  const publicada=suma(filas.map(f=>f.publicada));
  const niveles=i=>Object.keys(opciones.banca.campos[i][1]).map(Number);
  const mapa=niveles(2).map(a=>({a,celdas:niveles(3).map(f=>{
    const v=tension([factor,puntos,a,f,recorte]);
    return {f,estado:estado(v.margen,v.caja),cet:v.cet,liq:v.liq};
  })}));
  const detalle=carteras.flatMap((grupo,i)=>grupo.map(([ead,p,l,el],j)=>{
    const pd=Math.min(100,p*factor),lgd=Math.min(100,l+puntos);
    return [segmentos[i],bandas[j],ead,p,l,el,ead*p*l/10000,pd,lgd,ead*pd*lgd/10000];
  }));
  const activos=estado(margen,caja);
  const lecturaK=margen<0?"Faltarían "+euro(-margen)+" de capital para llegar a la meta con estos APR.":"Sobrarían "+euro(margen)+" de capital sobre la meta.";
  const lecturaH=caja<0?"Faltarían "+euro(-caja)+" de activos líquidos para cubrir las salidas netas.":"Quedarían "+euro(caja)+" líquidos por encima de las salidas netas.";
  const tablaMapa={titulo:"Objetivos incumplidos · aumento de APR en filas y de salidas en columnas",cab:["APR / salidas",...niveles(3).map(x=>"+"+x+" %")],
    filas:mapa.map(({a,celdas})=>["+"+a+" %",...celdas.map(c=>c.estado)])};
  return {vector,mapa,tablaMapa,
    fuente:"Grupo Santander · Pilar 3 de 2025, en millones de euros. KM1 aporta el capital y la liquidez del grupo. CR6 aporta siete bandas de PD para cada una de tres carteras minoristas sin impago previo.",
    links:[km1,cr6,basilea,cobertura,eba].map(x=>x.slice(0,2)),
    contexto:"Formas parte del comité de riesgos de un banco hipotético. Tu referencia es un CET1 del "+objetivo+" % y una cobertura de liquidez del 100 %. Son metas del caso. Los choques son supuestos docentes. Usa un año para crédito y capital y treinta días para liquidez.",
    hipotesis:"Si se duplican los impagos esperados y aumentan las retiradas, ¿qué objetivo se incumpliría primero? Explica de qué depende tu respuesta.",
    cifras:[["CET1 · meta 12 %",pct(cet)],["Cobertura · meta 100 %",pct(liq)],["Pérdida adicional",euro(extra)],["Objetivos incumplidos",activos]],
    leyenda:"Pérdida esperada modelizada por cartera · escenario elegido",unidad:"M€",barras:filas.map(f=>[f.nombre,f.final]),
    lectura:lecturaK+" "+lecturaH+" Los dos márgenes miden restricciones distintas. No se compensan entre sí.",
    tablas:[{titulo:"Del balance de partida al escenario · M€ salvo ratios",cab:["Magnitud","Referencia calculada","Escenario"],filas:[
      ["Pérdida modelizada",fmt(inicial),fmt(final)],["Capital ordinario de nivel 1",fmt(b.capital),fmt(k)],["Activos ponderados por riesgo (APR)",fmt(b.apr),fmt(apr)],
      ["Ratio CET1",pct(base.cet),pct(cet)],["Activos líquidos (HQLA)",fmt(b.liquidos),fmt(h)],["Salidas ponderadas",fmt(b.salidas),fmt(s)],
      ["Entradas ponderadas",fmt(b.entradas),fmt(b.entradas)],["Salidas netas",fmt(base.neto),fmt(neto)],["Cobertura aproximada (LCR)",pct(base.liq),pct(liq)]
    ]},{titulo:"Pérdida esperada · importes en M€",cab:["Cartera","EAD","Publicada","Base calculada","Escenario","Incremento"],filas:filas.map(f=>[f.nombre,fmt(f.ead,0),fmt(f.publicada,0),fmt(f.inicial),fmt(f.final),fmt(f.extra)])}],
    detalle:"¿Hasta dónde aguanta el balance?",
    explicacion:["Mantén la tensión crediticia y el recorte de liquidez. Al variar los APR y las salidas, la tabla indica qué meta se incumple. Cada celda combina un escenario anual con uno de treinta días.",
      "Con el capital resultante, el límite de variación de APR es "+pct(maxApr)+". "+(maxApr<0?"Haría falta reducir los APR incluso sin crecimiento. ":"")+"Las salidas brutas pueden crecer hasta un "+pct(maxFuga)+" manteniendo la cobertura del 100 %. Son límites respecto al punto de partida.",
      "Las 21 bandas suman "+euro(publicada)+" de pérdida publicada. Multiplicar los promedios por tramo da "+euro(inicial)+". Una media de productos puede diferir del producto de las medias. El redondeo y las ponderaciones también influyen. Los agregados disponibles no permiten repartir la diferencia entre esas causas."],
    datos:[{titulo:"Auditoría por tramo · EAD y pérdidas en M€, tasas en %",cab:["Cartera y banda de PD","EAD","PD","LGD","EL publicada","EL base","PD nueva","LGD nueva","EL nueva"],
      filas:detalle.map(([g,j,...resto])=>[g+" · "+j,...resto.map(x=>fmt(x))])}],
    tituloEjemplo:"Reconstruye el puente de capital",
    ejemplo:"El aumento de pérdida es "+fmt(final)+" − "+fmt(inicial)+" ≈ "+euro(extra)+". Se resta una vez de 84.739 M€. Los APR pasan de 629.430 a "+euro(apr)+". La ratio es 100 × "+fmt(k)+" / "+fmt(apr)+" ≈ "+pct(cet)+". Los cálculos conservan todos los decimales.",
    limite:"Ejercicio parcial sobre datos publicados. Las tres carteras son una selección y el resto del balance mantiene sus pérdidas constantes. El escenario no reproduce el test de la EBA ni permite juzgar el cumplimiento normativo del grupo.",
    metodo:[
      "Pilar 3, tabla 28 CR6, páginas 97, 99 y 100. Las bandas incluyen el extremo inferior y excluyen el superior. Se omiten subbandas solapadas, impagos existentes y partidas informativas. El CSV usa grupos 0 residencial, 1 renovable y 2 otro, con bandas 0 a 6 en orden ascendente.",
      "Para cada tramo se mantiene la exposición al impago (EAD). La probabilidad anual de impago (PD) se multiplica por "+factor+" y la pérdida en caso de impago (LGD) sube "+puntos+" puntos porcentuales. Ambas se limitan al 100 %. La pérdida estimada es EAD × PD × LGD en tanto por uno.",
      "Se supone cubierta la pérdida inicial. Cada euro adicional reduce en un euro el CET1, sin beneficios, impuestos, dividendos ni cambios en provisiones que lo compensen. El aumento de APR es exógeno. El margen de capital es CET1 en euros menos 0,12 × APR. El crecimiento límite es capital final / (0,12 × APR iniciales) − 1.",
      "KM1, página 14. El LCR publicado del 147 % promedia doce ratios mensuales. Aquí dividimos importes medios. Las salidas menos las entradas dan 203.791 M€ frente a 203.792 M€ netos publicados. Se mantiene la diferencia de un millón visible y se usa la resta para todo el ejercicio.",
      "Se aplica un recorte adicional a los HQLA ya ponderados y se incrementan las salidas brutas. Las entradas se limitan al 75 % de las salidas. En toda la malla quedan por debajo del tope. Por eso el crecimiento límite de salidas es (HQLA finales + entradas) / salidas iniciales − 1.",
      "Los programas incorporan las magnitudes de KM1 y las hipótesis seleccionadas. Devuelven pérdidas inicial, final y adicional, capital, APR, CET1 en %, margen de capital, HQLA, salidas brutas y netas, cobertura en %, margen líquido, ambos límites en % e incrementos por cartera en M€."
    ],
    csv:["cartera,banda_pd_pct,ead,pd_pct,lgd_pct,el_publicada,el_base,pd_nueva_pct,lgd_nueva_pct,el_nueva",...detalle.map(([g,j,...f])=>[g,'"'+j+'"',...f].join(","))].join("\n")+"\n",
    nombreCSV:"riesgo-bancario.csv",textoCSV:"Descargar los 21 tramos calculados",archivos:replicaBanca(config),
    preguntas:[["¿Cuánto capital adicional necesitarías para alcanzar el 12 % con los APR del escenario? Escribe cero si basta el actual, en M€.",Math.max(0,-margen),"Calcula 0,12 × APR finales menos capital final y toma el máximo con cero."],
      ["¿Qué aumento porcentual de las salidas iniciales agotaría el margen de liquidez?",maxFuga,"Divide los activos líquidos finales más las entradas por las salidas iniciales, resta uno y multiplica por cien."]],
    reto:"Elige dos celdas que exijan actuaciones distintas. Cuantifica un ajuste de capital o liquidez y explica qué costes y efectos secundarios omite el modelo.",
    siguiente:["#/ficha/26.14","Practicar pruebas de resistencia"],otro:["#/ficha/26.11","Descomponer la pérdida esperada"]
  };
}
