import {fmt,media,suma,intervalos} from "./comun.js";
import {programa} from "./programa.js";

const csv=`rownames,cons,income,price,temp
1,0.386,78,0.27,41
2,0.374,79,0.282,56
3,0.393,81,0.277,63
4,0.425,80,0.28,68
5,0.406,76,0.272,69
6,0.344,78,0.262,65
7,0.327,82,0.275,61
8,0.288,79,0.267,47
9,0.269,76,0.265,32
10,0.256,79,0.277,24
11,0.286,82,0.282,28
12,0.298,85,0.27,26
13,0.329,86,0.272,32
14,0.318,83,0.287,40
15,0.381,84,0.277,55
16,0.381,82,0.287,63
17,0.47,80,0.28,72
18,0.443,78,0.277,72
19,0.386,84,0.277,67
20,0.342,86,0.277,60
21,0.319,85,0.292,44
22,0.307,87,0.287,40
23,0.284,94,0.277,32
24,0.326,92,0.285,27
25,0.309,95,0.282,28
26,0.359,96,0.265,33
27,0.376,94,0.265,41
28,0.416,96,0.265,52
29,0.437,91,0.268,64
30,0.548,90,0.26,71`;
const filas=csv.split("\n").slice(1).map(l=>l.split(",").map(Number));
const columnas=filas[0].map((_,j)=>filas.map(f=>f[j]));
const [,q,renta,p,temp]=columnas;
const centrar=x=>{const m=media(x);return x.map(v=>v-m);};
const prod=(x,y)=>suma(x.map((v,i)=>v*y[i]));
const quitar=(x,y)=>{const b=prod(x,y)/prod(y,y);return x.map((v,i)=>v-b*y[i]);};
// Frisch–Waugh–Lovell. Primero ortogonalizamos los dos controles.
const y=centrar(renta),t=quitar(centrar(temp),y);
const residuo=x=>quitar(quitar(centrar(x),y),t);
const pendiente=(x,z)=>prod(x,z)/prod(x,x);
const simple=pendiente(centrar(p),centrar(q)),parcial=pendiente(residuo(p),residuo(q));
const P=media(p),Q=media(q);
const cab="b_simple b_parcial elasticidad coste precio cantidad HHI EC beneficio beneficio_fusionada umbral";
function replica([n,e,m]){
  return programa("Icecream · Ecdat, Hildreth y Lu (1960). Precios en dólares. Fusión hipotética.",csv,cab,`
from statistics import mean
_,q,r,p,t=zip(*[map(float,f) for f in datos])
def center(x):
    a=mean(x)
    return [v-a for v in x]
def dot(x,y): return sum(i*j for i,j in zip(x,y))
def slope(x,y): return dot(x,y)/dot(x,x)
def residual(x,z):
    k=slope(z,x)
    return [a-k*b for a,b in zip(x,z)]
u=center(r)
v=residual(center(t),u)
def partial(x): return residual(residual(center(x),u),v)
b0=slope(center(p),center(q))
b1=slope(partial(p),partial(q))
n,e,b=${n},${e},[b0,b1][${m}]
P,Q,B=mean(p),mean(q),-1/b
c=P-B*Q/n
costs=[c*(1-e/100)]+[c]*(n-2)
price=(P+B*Q+sum(costs))/n
out=[(price-cost)/B for cost in costs]
total=sum(out)
print(b0,b1,b*P/Q,c,price,total,10000*sum((x/total)**2 for x in out),B*total**2/2,B*dot(out,out),B*out[0]**2,100*(P-c)/c)`,`
b0 <- unname(coef(lm(cons ~ price, d))[2])
b1 <- unname(coef(lm(cons ~ price + income + temp, d))[2])
n <- ${n}
b <- c(b0,b1)[${m+1}]
B <- -1/b
P <- mean(d$price)
Q <- mean(d$cons)
cost <- P-B*Q/n
costs <- cost*c(1-${e}/100,rep(1,n-2))
price <- (P+B*Q+sum(costs))/n
out <- (price-costs)/B
total <- sum(out)
cat(b0,b1,b*P/Q,cost,price,total,1e4*sum((out/total)^2),B*total^2/2,B*sum(out^2),B*out[1]^2,100*(P-cost)/cost,"\\n")`);
}
export function estudioFusion(config){
  const [n,e,m]=config,b=m?parcial:simple,B=-1/b,A=P+B*Q,c=P-B*Q/n;
  const umbral=100*(P-c)/c,elasticidad=b*P/Q;
  function fusion(ahorro){
    const cm=c*(1-ahorro/100),precio=(A+cm+(n-2)*c)/n;
    const qm=(precio-cm)/B,qr=(precio-c)/B,total=qm+(n-2)*qr;
    const hhi=1e4*((qm/total)**2+(n-2)*(qr/total)**2);
    return {precio,total,hhi,ec:B*total**2/2,beneficio:B*(qm**2+(n-2)*qr**2),propio:B*qm**2,qm,qr};
  }
  const {precio,total,hhi,ec,beneficio,propio,qm,qr}=fusion(e);
  const ec0=B*Q**2/2,pi0=B*Q**2/n,variacion=100*(precio/P-1);
  const escenarios=intervalos(0,75).map(i=>[i,fusion(i)]);
  const fila=(titulo,x,z,d=3)=>[titulo,fmt(x,d),fmt(z,d),fmt(z-x,d)];
  return {
    vector:[simple,parcial,elasticidad,c,precio,total,hhi,ec,beneficio,propio,umbral],
    fuente:"Hildreth y Lu (1960) · Icecream de Ecdat. Consumo de helado por habitante en EE. UU. cada cuatro semanas, de marzo de 1951 a julio de 1953.",
    links:[["Ficha de la muestra","https://vincentarelbundock.github.io/Rdatasets/doc/Ecdat/Icecream.html"],["Datos originales","https://vincentarelbundock.github.io/Rdatasets/csv/Ecdat/Icecream.csv"],["Fusiones en Cournot","https://fbokhari.github.io/teaching/uea-pgcertio/lec06-merger-v02.pdf"]],
    contexto:"Dos productores se fusionan y prometen ahorrar costes. Estima la pendiente de demanda por mínimos cuadrados, elige cuántas empresas compiten en cantidades y exige un ahorro que evite una subida del precio. Solo la empresa fusionada reduce su coste marginal.",
    hipotesis:"Si aumenta la concentración, ¿puede bajar el precio? Distingue lo que esperan los compradores y los socios de la fusión.",
    cifras:[["Elasticidad en la media",fmt(elasticidad,3)],["Precio final",fmt(100*precio)+" ¢"],["Cambio de precio",fmt(variacion)+" %"],["Ahorro de equilibrio",fmt(umbral)+" %"]],
    leyenda:"Excedente por habitante y periodo",unidad:"¢",barras:[["Consumidor antes",100*ec0],["Consumidor después",100*ec],["Productores antes",100*pi0],["Productores después",100*beneficio]],
    lectura:`Con un ahorro del ${e} %, el consumidor ${ec>ec0?"gana":"pierde"} ${fmt(100*Math.abs(ec-ec0),3)} céntimos. La fusionada ${propio>2*pi0/n?"supera":"queda por debajo de"} la suma de los beneficios previos de sus dos socios. El cambio de excedente total es de ${fmt(100*(ec+beneficio-ec0-pi0),3)} céntimos.`,
    tablas:[{titulo:"Equilibrio de Cournot · importes en céntimos",cab:["Magnitud","Antes","Después","Cambio"],filas:[
      fila("Precio por pinta",100*P,100*precio),fila("Pintas por habitante",Q,total,5),fila("Beneficio de los socios",200*pi0/n,100*propio),fila("Cuota conjunta (%)",200/n,100*qm/total),
      fila("Cantidad de cada rival",Q/n,qr,5),fila("HHI (puntos)",1e4/n,hhi,1),fila("Bienestar",100*(ec0+pi0),100*(ec+beneficio))]}],
    detalle:"¿Cuánto debe ahorrar la nueva empresa?",
    explicacion:[`En la muestra, la pendiente simple es ${fmt(simple,4)} pintas por dólar. Al controlar por renta y temperatura queda en ${fmt(parcial,4)}. Ambas rectas pasan por el mismo punto medio al fijar los controles en sus medias.`,
      `En ese punto, el margen de Lerner (P − c)/P es ${fmt(100*(P-c)/P)} %. Al desaparecer un competidor, el precio sube si el ahorro por unidad es inferior al antiguo margen en dólares. El cruce en cero marca el ahorro que neutraliza esa subida.`,
      "El HHI suma los cuadrados de las cuotas expresadas en porcentaje. Sumar las dos cuotas antiguas ignora que la empresa fusionada y sus rivales reajustan la producción."],
    perfil:escenarios.map(([i,f])=>[i+" % de ahorro",100*(f.precio-P),0]),indiceInicial:e,eje:"Cambio del precio por pinta · céntimos",etiquetas:["Con fusión","Sin fusión"],
    datos:[{titulo:"Demanda y coste en el punto de calibración",cab:["Parámetro","Valor"],filas:[["Precio medio ($)",fmt(P,5)],["Consumo medio (pintas)",fmt(Q,5)],["Ordenada A ($)",fmt(A,5)],["Pendiente inversa −B",fmt(-B,5)],["Coste marginal inicial ($)",fmt(c,5)],["Coste de la fusionada ($)",fmt(c*(1-e/100),5)]]}],
    tituloEjemplo:"Caso resuelto · el precio sin ahorros",
    ejemplo:`Sin eficiencia, el precio sube (P − c)/n, es decir, ${fmt(100*(P-c)/n,3)} céntimos. El ahorro del ${e} % compensa ${fmt(100*c*e/100/n,3)} céntimos de esa subida. El saldo es ${fmt(100*(precio-P),3)} céntimos.`,
    limite:"Precios y cantidades se determinan conjuntamente. La regresión es descriptiva y puede haber autocorrelación. El número de competidores, sus costes y la operación son supuestos. Para evaluar una fusión real harían falta datos empresariales y variación exógena del precio.",
    metodo:["Q = a + bP con o sin renta semanal en dólares y temperatura en °F. Elasticidad = bP/Q. A = P + BQ y B = −1/b en las medias. Cambiar de regresión recalibra también el coste.",
      "Producto homogéneo, sin costes fijos ni entrada. P = A − BQ. De P − cᵢ = Bqᵢ se obtiene c = P − BQ/n inicialmente. Tras la fusión, P′ = (A + Σcᵢ)/n, con n − 1 empresas activas. El excedente del consumidor es BQ²/2 y el beneficio individual es Bqᵢ².",
      "Salida en dólares y pintas por habitante, salvo HHI y umbral porcentual. "+cab],
    csv:"ahorro_pct,precio_USD,pintas,HHI,excedente_USD,beneficio_USD,beneficio_fusionada_USD\n"+escenarios.map(([i,f])=>[i,f.precio,f.total,f.hhi,f.ec,f.beneficio,f.propio].join(",")).join("\n"),
    nombreCSV:"escenarios-fusion.csv",textoCSV:"Descargar los 76 escenarios",
    preguntas:[["¿Qué ahorro porcentual mantiene el precio inicial?",umbral,"Divide el margen inicial por el coste marginal y multiplica por 100."],["¿Cuántos puntos cambia el HHI?",hhi-1e4/n,"Resta el índice inicial al de las nuevas cuotas."]],
    reto:"Compara tres y ocho empresas sin ahorros. Después busca una fusión rentable para los socios que perjudique al comprador. ¿Cómo justificarías tu dictamen?",
    archivos:replica(config),siguiente:["#/ficha/2.08","Oligopolio y teoría de juegos"],otro:["#/ficha/7.10","Fusiones y creación de valor"]
  };
}
