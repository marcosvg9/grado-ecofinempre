import {programa} from "./programa.js";
import {fmt,suma,intervalos} from "./comun.js";
const ayuda="https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/";
const escala=ayuda+"manuales-ayuda-presentacion/irpf-2024/8-cumplimentacion-irpf/8_4-cuota-integra/8_4_3-gravamen-base-liquidable-general/8_4_3_";
const minimo=ayuda+"manuales-practicos/irpf-2024/c14-adecuacion-impuesto-circunstancias-personales/";
export const aeat=[
  ["AEAT · Madrid 2024","https://sede.agenciatributaria.gob.es/AEAT/Contenidos_Comunes/La_Agencia_Tributaria/Estadisticas/Publicaciones/sites/irpf/2024/jrubik5ae07e1f2fcedfdd99694ba489c7cee540d0bb38.html","Partida 500, importe y liquidaciones por tramos de rendimientos e imputaciones."],
  ["Tarifa estatal",escala+"1-cuota-integra-estatal.html","Base liquidable general en 2024."],
  ["Tarifa autonómica",escala+"2-cuota-integra-autonomica.html","Escala de Madrid en 2024."],
  ["Mínimo estatal",minimo+"minimo-contribuyente.html","Contribuyente de 40 años."],
  ["Mínimo madrileño",minimo+"minimo-autonomico-personal-familiar/comunidad-madrid-importes-minimo-personal-familiar.html","Importe autonómico del mismo perfil."]
];
export const ocde=["OCDE · Taxing Wages","https://www.oecd.org/en/publications/2026/04/taxing-wages-2026_d1f39986/full-report/methodology-and-limitations_f25b8cbc.html","Contrasta la unidad familiar, el denominador salarial y las cotizaciones con nuestro ejercicio parcial."];
export const celdas=[
  ["≤ 0",15945,-90270686],["0–1,5",126235,30619628],["1,5–6",361758,1263265091],
  ["6–12",290900,2354512998],["12–21",584550,9696796353],["21–30",744059,18045510416],
  ["30–60",1157255,45484321169],["60–150",377970,28608965717],["150–601",68810,12881937769],["> 601",8243,6867354933]
];
const estatal=[[0,0,9.5],[12450,1182.75,12],[20200,2112.75,15],[35200,4362.75,18.5],[60000,8950.75,22.5],[300000,62950.75,24.5]];
const madrid=[[0,0,8.5],[13362.22,1135.79,10.7],[19004.63,1739.53,12.8],[35425.68,3841.42,17.4],[57320.40,7651.10,20.5]];
function tarifa(b,t){
  const [u,q,r]=t.findLast(f=>f[0]<=b);
  return q+(b-u)*r/100;
}
export function cuotas(b,m=0,p=0){
  return [tarifa(b,estatal)-tarifa(Math.min(b,5550),estatal),
    tarifa(b,madrid)-tarifa(Math.min(b,5956.65+m),madrid)+p*Math.max(b-57320.4,0)/100];
}
export const ayudaNeta=(b,r)=>Math.max(0,2400-r*Math.max(0,b-20000)/100);
export function margen(b,r,m=0,p=0){
  const impuesto=suma(cuotas(b+1000,m,p))-suma(cuotas(b,m,p));
  const retirada=ayudaNeta(b,r)-ayudaNeta(b+1000,r);
  return [impuesto,retirada,(impuesto+retirada)/10,1000-impuesto-retirada];
}
const csv="grupo,n,euros\n"+celdas.map(([,n,b],i)=>[i,n,b].join(",")).join("\n");
export function replicaFiscal([m,p,s,b,r],ficha=0){
  const cab=["variacion_MEUR gana_pct pierde_pct impuesto retirada tme neto","grupo base_miles estatal madrid","grupo base_miles tme neto"][ficha];
  return programa("AEAT 2024 Madrid · partida 500, grupos en orden publicado. Mínimos, tarifa y prestación en euros.",csv,cab,
`E, A = ${JSON.stringify(estatal)}, ${JSON.stringify(madrid)}
m,p,s,b,r = ${[m,p,s,b,r]}
def t(x,tabla):
    u,q,w = max(row for row in tabla if row[0]<=x)
    return q+(x-u)*w/100
def cuota(x,a=0,w=0):
    return (t(x,E)-t(min(x,5550),E), t(x,A)-t(min(x,5956.65+a),A)+w*max(0,x-57320.4)/100)
def margen(x,v):
    def neta(y):
        return max(0,2400-v*max(y-20000,0)/100)
    t = sum(cuota(x+1000,m,p))-sum(cuota(x,m,p))
    a = neta(x)-neta(x+1000)
    return t,a,(t+a)/10,1000-t-a
${ficha===1?`for i,a in enumerate([0,500,1000]):
    for k in range(5,91): print(i,k,*cuota(k*1000,a))`:ficha===2?`for i,v in enumerate([0,30,60]):
    for k in range(16,36): print(i,k,*margen(k*1000,v)[2:])`:`delta = gana = pierde = N = 0
for _,n,e in datos:
    n = int(n)
    N += n
    for signo in (-1,1):
        x = max(0,int(e)/n)*(1+signo*s/100)
        dif = sum(cuota(x,m,p))-sum(cuota(x))
        delta += dif*n/2
        gana += (dif < -1e-7)*n/2
        pierde += (dif > 1e-7)*n/2
print(delta/1e6,100*gana/N,100*pierde/N,*margen(b,r))`}`,
`E <- matrix(c(${estatal.flat()}),ncol=3,byrow=TRUE)
A <- matrix(c(${madrid.flat()}),ncol=3,byrow=TRUE)
m <- ${m}
p <- ${p}
s <- ${s}
tarifa <- function(x,z){
  i <- findInterval(x,z[,1])
  z[i,2]+(x-z[i,1])*z[i,3]/100
}
cuota <- function(x,a=0,w=0) c(tarifa(x,E)-tarifa(min(x,5550),E),
  tarifa(x,A)-tarifa(min(x,5956.65+a),A)+w*pmax(0,x-57320.4)/100)
margen <- function(x,v) {
  neta <- function(y) max(0,2400-v*max(y-20000,0)/100)
  tt <- sum(cuota(x+1000,m,p)-cuota(x,m,p))
  aa <- neta(x)-neta(x+1000)
  c(tt,aa,(tt+aa)/10,1000-tt-aa)
}
${ficha===1?`for(i in 0:2) for(k in 5:90) cat(i,k,cuota(1000*k,i*500),"\\n")`:ficha===2?`for(i in 0:2) for(k in 16:35) cat(i,k,margen(1000*k,i*30)[3:4],"\\n")`:`x <- as.vector(outer(pmax(0,d$euros/d$n),1+c(-s,s)/100))
peso <- rep(d$n/2,2)
dif <- sapply(x,function(y) sum(cuota(y,m,p)-cuota(y)))
cat(sum(dif*peso)/1e6,100*weighted.mean(dif < -1e-7,peso),
    100*weighted.mean(dif > 1e-7,peso),margen(${b},${r}),"\\n")`}`);
}
export function estudioFiscal(config){
  const [m,p,s,b,r]=config;
  const perfiles=celdas.flatMap(([g,n,e],i)=>[-1,1].map(signo=>{
    const x=Math.max(0,e/n)*(1+signo*s/100);
    const antes=suma(cuotas(x)),despues=suma(cuotas(x,m,p));
    return [i,n/2,x,antes,despues,despues-antes];
  }));
  const total=suma(celdas.map(f=>f[1]));
  const peso=signo=>100*suma(perfiles.map(f=>f[5]*signo>1e-7?f[1]:0))/total;
  const impacto=f=>suma(f.map(a=>a[1]*a[5]))/1e6;
  const saldo=impacto(perfiles),gana=peso(-1),pierde=peso(1);
  const [dt,da,tme,neto]=margen(b,r,m,p);
  const perfil=intervalos(16000,35000,500).map(x=>[fmt(x,0)+" €",margen(x,0,m,p)[2],margen(x,r,m,p)[2]]);
  return {
    vector:[saldo,gana,pierde,dt,da,tme,neto],perfil,indiceInicial:(b-16000)/500,
    etiquetas:["Solo IRPF","Con retirada"],eje:"Porcentaje absorbido de los siguientes 1.000 € de base anual según la base de partida",
    fuente:"AEAT · Madrid 2024. Las 3.735.725 liquidaciones con partida 500 se representan con veinte perfiles sintéticos. La suma de los diez importes publicados difiere en 1 € del total de la tabla.",
    links:[...aeat,ocde].map(a=>a.slice(0,2)),
    contexto:"Diseña una reforma autonómica. Primero comprueba si el recargo financia la subida del mínimo. Después, en un hogar aparte, introduce una ayuda ficticia de 2.400 € que se retira por encima de 20.000 €. Los dos últimos controles afectan solo a ese hogar.",
    hipotesis:"¿Qué perfiles pagan más al subir simultáneamente el mínimo y el tipo superior? ¿Cambiará la conclusión al dispersar las bases?",
    cifras:[["Cambio de cuota agregada",fmt(saldo)+" M€"],["Peso que paga menos",fmt(gana)+" %"],["Marginal efectivo",fmt(tme)+" %"],["Ganancia de 1.000 €",fmt(neto)+" €"]],
    leyenda:"Distribución del peso de las liquidaciones",barras:[["Pagan menos",gana],["Sin cambio",Math.max(0,100-gana-pierde)],["Pagan más",pierde]],unidad:"%",
    lectura:"El cambio simulado "+(saldo>0?"aumenta":saldo<0?"reduce":"mantiene")+" la cuota agregada. El recargo solo alcanza la parte superior a 57.320,40 €. El ahorro máximo por elevar el mínimo es "+fmt(m*.085)+" € por perfil.",
    tablas:[{titulo:"Aportación por tramo de rendimientos e imputaciones",cab:["Miles de €","Peso","Base media¹ (€)","Cambio (M€)"],filas:celdas.map(([g,n,e],i)=>[g,fmt(n,0),fmt(e/n),fmt(impacto(perfiles.slice(2*i,2*i+2)),3)])}],
    detalle:"¿Cuánto queda del incremento?",
    explicacion:["¹ Media calculada con el importe y las liquidaciones de cada fila. Se trunca en cero al simular. El tramo clasifica rendimientos e imputaciones, que pueden diferir de la base.",
      "En el perfil elegido el impuesto aumenta "+fmt(dt)+" € y la transferencia baja "+fmt(da)+" €. Desliza el cursor para localizar la franja donde se concentra la retirada.",
      "Con una retirada positiva, el complemento se agota al alcanzar 20.000 + 2.400 / tasa. Si el incremento cruza el umbral, solo parte de él pierde ayuda."],
    datos:[{titulo:"Presupuesto del hogar simulado en euros",cab:["Base","IRPF reformado","Ayuda","Disponible"],filas:[b,b+1000].map(x=>{
      const t=suma(cuotas(x,m,p)),a=ayudaNeta(x,r);
      return [fmt(x,0),fmt(t),fmt(a),fmt(x-t+a)];
    })}],
    tituloEjemplo:"Caso resuelto · Base de 22.000 € y retirada del 60 %",
    ejemplo:"El tipo estatal es 15 % y el autonómico 12,8 %. Al subir a 23.000 €, se pagan 278 € más y desaparecen 600 € de ayuda. Quedan 122 €. A 24.000 € la prestación ya se ha agotado.",
    limite:"Ejercicio estático con un contribuyente de 40 años por perfil, sin familiares a cargo, ahorro, compensaciones ni deducciones. Se aproxima la base sujeta a partir de la partida 500. Los escenarios no estiman la recaudación oficial ni la cuota de una declaración particular.",
    metodo:["Cada media positiva se multiplica por 1 ± dispersión. Cada copia conserva la mitad del peso. Se resta la tarifa del mínimo acotado por la base en cada escala, con mínimos de 5.550 y 5.956,65 € antes de la reforma. Solo se redondea al presentar.",
      "La ayuda exenta hipotética es máx(0, 2.400 − tasa × máx(0, base − 20.000)). El tipo efectivo se refiere a un incremento de base. Se omiten cotizaciones y cambios de conducta.",
      "R y Python imprimen cambio en M€, pesos que pagan menos y más en %, aumento del impuesto, pérdida de ayuda, marginal efectivo en % y ganancia neta. Los grupos del CSV van de 0 a 9 en orden de la tabla."],
    csv:"grupo,peso,base,antes,despues,diferencia\n"+perfiles.map(f=>f.join(",")).join("\n"),nombreCSV:"perfiles-irpf.csv",textoCSV:"Descargar los veinte perfiles",archivos:replicaFiscal(config),
    preguntas:[["¿Cuántos euros pierde de ayuda el hogar?",da,"Resta la segunda prestación de la primera."],["¿Qué porcentaje del incremento absorben impuesto y retirada?",tme,"Divide la suma de ambas cargas entre diez."]],
    reto:"Compara el saldo con dispersión cero y 40 %. Localiza qué tramo cambia el resultado y explica por qué la media puede ocultarlo.",
    siguiente:["#/ficha/17.11","Reconstruir las dos cuotas"],otro:["#/ficha/17.12","Estudiar los incentivos"]
  };
}
