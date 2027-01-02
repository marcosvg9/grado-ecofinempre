import {esPlan,anticipos} from "./festival.js";
import {radio} from "./radioEconomia.js";
import {casosCausa} from "./causaAudio.js";
import {casosEmpresa} from "./empresaAudio.js";
import {casosSerie} from "./temporada.js";
import {mercado,islm} from "./modelos.js";
import {clu,denton} from "./practica.js";

export const episodios={
  ...casosSerie,
  ...casosEmpresa,
  ...casosCausa,
  ...radio,
  "1.02":{
    titulo:"¿Quién se queda sin entrada?",materia:"Oferta y demanda",
    pregunta:"El ayuntamiento propone limitar a 20 € la entrada del teatro. Explica qué ocurrirá con el precio, las ventas y las personas que esperan. ¿Cómo evaluarías el acceso?",
    modelo:"Al bajar de 24 a 20 €, la demanda pasa de 52 a 60 entradas y la oferta cae de 52 a 40. Si todas las plazas ofrecidas se venden, hay 12 ventas menos y 20 solicitudes sin cubrir. Preguntaría quién obtiene las entradas y cuánto espera. El modelo no identifica a los beneficiarios.",
    clave:"¿He distinguido las 12 ventas perdidas de las 20 solicitudes sin cubrir?",
    reglas:"Demanda = A − 2P. Oferta = 3P − 20. Si el máximo queda por encima del equilibrio, se vende al precio de equilibrio.",
    controles:[["Precio máximo",15,35,1,"€"],["Demanda a precio cero",90,130,5,"entradas"]],
    base:[24,100],fin:[20,100],escenas:[[24,100],[24,100],[20,100],[20,100],[20,130],[30,100]],
    reto:"Baja el máximo a 20 € y eleva la demanda a 130. ¿Cuántas solicitudes quedan sin cubrir?"
  },
  "3.05":{
    titulo:"Dos informes para un presupuesto",materia:"Modelo IS-LM",
    pregunta:"Un aumento de 60 millones de gasto genera 100 millones de renta en un informe y 150 en otro. Defiende los dos resultados ante el comité presupuestario.",
    modelo:"Con precios fijos, el multiplicador a interés constante es 2,5. Si el banco central eleva los saldos reales a 825, el interés permanece en el 2 % y la renta sube 150. Con saldos de 750, el interés alcanza el 3 %, la inversión cae 20 y la renta aumenta 100. Son escenarios de una economía cerrada y a corto plazo.",
    clave:"¿He explicado por qué 20 millones menos de inversión reducen en 50 el aumento de renta?",
    reglas:"IS · Y = (420 + G) / 0,4 − 50i. LM · Y = 2M/P + 100i. El interés i se expresa en porcentaje. Punto inicial de referencia de 1.700 millones al 2 %.",
    controles:[["Gasto público",260,380,5,"M€"],["Saldos reales",710,825,5,"M€"]],
    base:[300,750],fin:[360,750],escenas:[[300,750],[300,750],[360,825],[360,750],[360,750],[360,825]],
    reto:"Sube el gasto a 360. ¿Qué saldos hacen que la inversión vuelva a 280 millones?"
  },
  "4.05":{
    titulo:"La tienda que inclinó la recta",materia:"Regresión lineal",
    pregunta:"La dirección comercial quiere presupuestar 300 € de ventas adicionales por cada hora de promoción. ¿Qué implica el pedido extraordinario para esa decisión?",
    modelo:"Con la quinta tienda en 1.500 €, la pendiente estimada es 300 € por hora y su residuo es 200 €. Si se elimina solo el pedido de 500 €, la pendiente baja a 200 €. La asociación puede reflejar el tráfico de clientes. Verificaría el pedido y asignaría al azar horas extra en tiendas comparables antes de estimar el efecto causal.",
    clave:"¿He separado la predicción de ventas del efecto causal de una hora extra?",
    reglas:"Con constante, la pendiente es la suma de productos de desviaciones respecto a la media dividida por la suma de cuadrados de las horas centradas. Los segmentos verticales son residuos.",
    controles:[["Ventas de la quinta tienda",500,1800,50,"€"]],
    base:[1000],fin:[1500],escenas:[[1000],[1000],[1500],[1500],[1500],[1000]],
    reto:"Reduce las ventas de la quinta tienda a 500 €. ¿Qué cambia en la pendiente y en su residuo?"
  },
  "10.09":{
    titulo:"¿Cuánto cuesta producir una pieza?",materia:"Coste laboral unitario",
    pregunta:"Explica a dirección si el aumento del 5 % del coste por hora obliga a subir los precios un 5 %. La productividad por hora ha crecido un 2 %.",
    modelo:"De 20 € por hora y 10 piezas pasamos a 21 € y 10,2 piezas. El coste laboral unitario aumenta un 2,94 % al dividir 1,05 entre 1,02 y restar la unidad. Si la productividad creciera un 6 %, el coste por pieza caería un 0,94 %. Para recomendar un precio revisaría materiales, márgenes y demanda.",
    clave:"¿He distinguido el coste por hora, el coste por pieza y el precio de venta?",
    reglas:"Coste por pieza = coste por hora / piezas por hora. La variación exacta del CLU es (1 + g del coste) / (1 + g de productividad) − 1, con tasas en tanto por uno.",
    controles:[["Coste por hora · variación",-5,10,.5,"%"],["Productividad · variación",-5,10,.5,"%"]],
    base:[0,0],fin:[5,2],escenas:[[0,0],[5,2],[5,2],[5,6],[5,2],[5,2]],
    reto:"Deja el coste por hora en +5 %. Busca el punto a partir del cual el coste por pieza cae."
  },
  "15.09":{
    titulo:"El escalón de enero",materia:"Benchmarking y Denton",
    pregunta:"El control del año central sube de 400 a 408 millones. Justifica por qué puedes revisar trimestres de los dos años vecinos sin cambiar sus totales.",
    modelo:"Un reparto uniforme añade dos millones a cada trimestre del segundo año. Denton aditivo minimiza la suma de cuadrados de las primeras diferencias de los ajustes, sin fijar el primer ajuste. El salto de T4 a T5 pasa de 2 a unos 0,94 millones. Los ajustes del primer y tercer año suman cero en cada año. Verificaría los tres controles y los enlaces antes de publicar.",
    clave:"¿He explicado tanto la restricción anual como el criterio que elige el perfil trimestral?",
    reglas:"El indicador vale 100 M€ cada trimestre. Las correcciones suman 0, el desfase elegido y 0 por año. Denton aditivo minimiza Σ(aₜ − aₜ₋₁)² desde el segundo trimestre. No se fija a₁.",
    controles:[["Desfase del segundo año",-12,12,1,"M€"]],
    base:[0],fin:[8],escenas:[[0],[8],[8],[8],[8],[8]],
    reto:"Cambia el signo del desfase. ¿Se invierte también la corrección del cuarto trimestre?"
  }
};
export const codigos=Object.keys(episodios);
// Algunos reproductores devuelven un instante ligeramente anterior al solicitado.
export const capituloActual=(capitulos,t)=>capitulos.reduce((i,c,j)=>c.inicio<=t+.04?j:i,0);
export const tiempo=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
export const formato=(x,d=2)=>Number(x.toFixed(d)).toLocaleString("es-ES",{maximumFractionDigits:d});
export function calcular(codigo,valores){
  if(Object.hasOwn(casosEmpresa,codigo))return casosEmpresa[codigo].calcular(...valores);
  const [a,b]=valores;
  if(Object.hasOwn(radio,codigo))return {datos:radio[codigo].calcular(a,b)};
  if(Object.hasOwn(casosCausa,codigo))return {datos:casosCausa[codigo].calcular(a,b)};
  if(Object.hasOwn(casosSerie,codigo))return {datos:casosSerie[codigo].calcular(a,b)};
  if(codigo==="1.02"){
    const m=mercado(b,0,a);
    return {...m,datos:[["Precio",m.precio,"€"],["Ventas",m.vendida,"ud."],["Sin cubrir",m.escasez,"ud."]]};
  }
  if(codigo==="3.05"){
    const m=islm(a,b);
    return {...m,datos:[["Renta",m.renta,"M€"],["Interés",m.tipo,"%"],["Inversión",m.inversion,"M€"]]};
  }
  if(codigo==="4.05"){
    const ventas=[200,400,600,800,a],media=ventas.reduce((s,v)=>s+v,0)/5;
    const pendiente=ventas.reduce((s,v,i)=>s+(i-2)*(v-media),0)/10;
    const estimar=x=>media+pendiente*(x-3);
    return {ventas,media,pendiente,estimar,datos:[["Pendiente",pendiente,"€/h"],["Previsión 5 h",estimar(5),"€"],["Residuo 5 h",a-estimar(5),"€"]]};
  }
  if(codigo==="10.09"){
    const coste=20*(1+a/100),piezas=10*(1+b/100),tasa=clu(a,b);
    return {coste,piezas,tasa,datos:[["Coste/hora",coste,"€"],["Piezas/hora",piezas,"ud."],["Cambio CLU",tasa,"%"]]};
  }
  const ajuste=denton([0,a,0]),uniforme=ajuste.map((_,i)=>i>=4&&i<8?a/4:0);
  return {ajuste,uniforme,datos:[["Control año 2",400+a,"M€"],["Salto uniforme",a/4,"M€"],["Salto Denton",ajuste[4]-ajuste[3],"M€"]]};
}

export function validarMedios(bruto){
  const validos={};
  let omitidos=0;
  if(!bruto||Array.isArray(bruto)||typeof bruto!=="object")return {validos,omitidos:1};
  for(const [codigo,v] of Object.entries(bruto)){
    if(!codigos.includes(codigo)||!v||typeof v!=="object"){omitidos++;continue;}
    const entrada={};
    if(Number.isFinite(v.pos)&&v.pos>=0&&v.pos<=3600)entrada.pos=v.pos;
    if(Number.isSafeInteger(v.ultima)&&v.ultima>0&&v.ultima<8640000000000000&&entrada.pos!==undefined)entrada.ultima=v.ultima;
    if(esPlan(v.plan)&&(codigo==="6.04"||(codigo==="7.08"&&anticipos.includes(v.plan.porcentaje)))){
      const {precio,ajuste,porcentaje}=v.plan;
      entrada.plan=codigo==="6.04"?{precio,ajuste}:{precio,ajuste,porcentaje};
    }
    if(v.fin===true)entrada.fin=true;
    if(Array.isArray(v.rubrica)&&v.rubrica.length===4&&v.rubrica.every(n=>[0,1,2].includes(n)))entrada.rubrica=v.rubrica;
    if(Object.keys(entrada).length)validos[codigo]=entrada;
    else omitidos++;
  }
  return {validos,omitidos};
}
