import {baseR,lotes,volumenes,madera} from "./avanzado/operaciones.js";
import {programa} from "./avanzado/programa.js";

// Dado el número de bancos, una mesa más siempre mejora el margen.
function turno(m,h,extra,precio,prioridad){
  const horas=h+40*extra;
  let plan;
  for(let a=0;a<=Math.min(60,horas,Math.floor(m/2));a++){
    const b=Math.min(60,m-2*a,Math.floor((horas-a)/2));
    const bruto=40*a+35*b;
    const criterio=[bruto,a,b][prioridad];
    if(!plan||criterio>plan.criterio||criterio===plan.criterio&&bruto>=plan.bruto)
      plan={a,b,criterio,bruto,extra,horas,neto:bruto-precio*extra,madera:2*a+b,tiempo:a+2*b};
  }
  return plan;
}
const elegir=(normal,extra)=>extra.neto>normal.neto?extra:normal;

export function resolverFabrica([l,r,s,h,c,d,p]){
  const util=Math.floor(Math.round(10*lotes[l])*r/1000);
  const planes=(reserva,politica)=>[0,1].map(e=>turno(util-reserva,h,e,c,politica));
  const [normal,extra]=planes(s,p);
  const actual=[elegir(normal,extra),normal,extra][d];
  const mejor=elegir(...planes(s,0));
  const costeReserva=elegir(...planes(0,0)).neto-mejor.neto;
  const umbral=extra.bruto-normal.bruto;
  const brecha=mejor.neto-actual.neto;
  const vector=[util,actual.a,actual.b,actual.extra,actual.neto,umbral,brecha,costeReserva];
  return {util,normal,extra,actual,mejor,umbral,brecha,costeReserva,vector};
}

function replica(config){
  const csv=["id,pies3,lote,elegido,rendimiento,reserva,horas,precio,decision,prioridad",
    ...volumenes.map((v,i)=>[i+1,v,i<10?0:i<20?1:2,...config].join(","))];
  return programa(madera,csv.join("\n"),"util bancos mesas refuerzo neto umbral brecha coste_reserva",
    `rows = list(datos)
l,r,s,h,c,d,p = map(int, rows[0][3:])
util = sum(round(10*float(row[1])) for row in rows if int(row[2]) == l)*r//1000
def plan(reserva,prioridad,decision):
    def opciones():
        for e in ([0,1] if decision==0 else [decision-1]):
            pares = [(40*a+35*b,a,b) for a in range(61) for b in range(61)
                     if 2*a+b <= util-reserva and a+2*b <= h+40*e]
            g,a,b = max(pares,key=lambda z:(z[prioridad],z))
            yield g-c*e,-e,a,b
    return max(opciones())
neto,neg,a,b = plan(s,p,d)
mejor = plan(s,0,0)[0]
umbral = plan(s,p,2)[0]+c-plan(s,p,1)[0]
print(util,a,b,-neg,neto,umbral,mejor-neto,plan(0,0,0)[0]-mejor)`,
    `util <- floor(sum(round(10*d$pies3[d$lote==d$elegido]))*d$rendimiento[1]/1000)
coste <- d$precio[1]
s <- d$reserva[1]
p <- d$prioridad[1]
plan <- function(reserva,prioridad,decision){
  z <- expand.grid(a=0:60,b=0:60,e=if(decision==0) 0:1 else decision-1)
  z <- subset(z,2*a+b<=util-reserva & a+2*b<=d$horas[1]+40*e)
  z$neto <- with(z,40*a+35*b-coste*e)
  if(prioridad>0){
    q <- z[[prioridad]]
    z <- z[q==ave(q,z$e,FUN=max),]
  }
  z[order(-z$neto,z$e,-z$a)[1],]
}
actual <- plan(s,p,d$decision[1])
mejor <- plan(s,0,0)$neto
umbral <- plan(s,p,2)$neto+coste-plan(s,p,1)$neto
cat(util,actual$a,actual$b,actual$e,actual$neto,umbral,mejor-actual$neto,plan(0,0,0)$neto-mejor,"\\n")`);
}

const turnoNombre=t=>t.extra?"Con refuerzo":"Normal";
const euros=x=>x.toLocaleString("es-ES")+" €";
export function estudioFabrica(config){
  const [l,r,s,h,c]=config;
  const {util,normal,extra,actual:t,mejor,umbral,brecha,costeReserva,vector}=resolverFabrica(config);
  const perfil=Array.from({length:61},(_,i)=>[i+" pies³",resolverFabrica(config.map((v,j)=>j===2?i:v)).umbral-c,0]);
  const fila=(nombre,z)=>[nombre,z.a,z.b,z.bruto,z.extra*c,z.neto];
  const saldo=umbral-c;
  return {vector,archivos:replica(config),fuente:madera,links:[["R · trees",baseR("trees")],["Optimización entera · OR-Tools","https://developers.google.com/optimization/mip"]],
    contexto:"Cada banco aporta 40 € y requiere 2 pies³ y 1 hora. Cada mesa aporta 35 € y requiere 1 pie³ y 2 horas. Puedes vender hasta 60 unidades de cada tipo. Se paga el refuerzo completo aunque queden horas libres.",
    hipotesis:"¿Qué impedirá aprovechar el turno extra? Anticipa qué recurso se agotará y fija el precio máximo que pagarías.",
    cifras:[["Bancos",t.a],["Mesas",t.b],["Margen tras refuerzo",euros(t.neto)],["Mejora posible",euros(brecha)]],
    leyenda:"Uso de capacidad · "+turnoNombre(t),unidad:"%",escalaBarras:100,
    barras:[["Madera",100*t.madera/(util-s)],["Trabajo",100*t.tiempo/t.horas]],
    lectura:"Con tu prioridad de pedidos, el refuerzo cambia el margen bruto en "+euros(umbral)+" y cuesta "+euros(c)+". "+
      (saldo>0?"Contratarlo aporta "+euros(saldo)+".":saldo===0?"Ambas jornadas dejan el mismo margen.":"La jornada normal deja "+euros(-saldo)+" más.")+
      (brecha?" Si puedes cambiar ambas decisiones, recuperas "+euros(brecha)+".":" Tu plan alcanza el margen máximo."),
    tablas:[{titulo:"Comparación semanal en euros",cab:["Plan","Bancos","Mesas","Bruto","Refuerzo","Neto"],filas:[fila("Normal",normal),fila("Con refuerzo",extra),fila("Óptimo libre · "+turnoNombre(mejor),mejor)]}],
    detalle:"¿Cuánto cuesta guardar madera?",
    explicacion:["Del lote L"+(l+1)+" aprovechas "+util+" pies³ enteros. Tras reservar "+s+" quedan "+(util-s)+" para producir. Con libertad de pedidos y personal, esa reserva reduce el mejor margen semanal en "+euros(costeReserva)+".",
      "Mueve el cursor para comparar el margen con y sin refuerzo manteniendo tu prioridad. Por encima de cero interesa contratar. Los escalones aparecen porque los muebles se venden enteros.",
      "Una reserva protege los pedidos de la próxima semana. Para decidir si merece la pena, compara la pérdida de margen de hoy con el coste esperado de quedarte sin material mañana."],
    perfil,indiceInicial:s,etiquetas:["Ventaja del refuerzo (€)","Indiferencia (€)"],eje:"Margen adicional tras pagar el refuerzo · según la reserva",
    datos:[{titulo:"Balance de tu plan",cab:["Recurso","Disponible","Consumido","Libre"],filas:[["Madera tras reserva (pies³)",util-s,t.madera,util-s-t.madera],["Horas",t.horas,t.tiempo,t.horas-t.tiempo]]}],
    tituloEjemplo:"Reconstruye tu plan paso a paso",
    ejemplo:"Redondea hacia abajo "+lotes[l].toLocaleString("es-ES")+" × "+r+"/100. Del resultado resta "+s+". Con "+t.a+" bancos quedan "+(util-s-2*t.a)+" pies³ y "+(t.horas-t.a)+" horas. Cada mesa necesita dos horas. El mínimo entre la madera libre, las parejas de horas completas y 60 da "+t.b+" mesas. El margen es 40 × "+t.a+" + 35 × "+t.b+" − "+t.extra*c+" = "+euros(t.neto)+".",
    limite:"Los volúmenes pertenecen a una muestra forestal. El orden de los árboles define lotes didácticos. El margen excluye costes fijos comunes, mermas posteriores y el valor futuro de la reserva.",
    metodo:["Para cada jornada se enumeran las cantidades factibles de bancos A. Con A fijo se fabrican tantas mesas B como sea posible. Deben cumplirse 2A + B ≤ madera disponible y A + 2B ≤ horas.",
      "Con prioridad de producto se maximiza su cantidad dentro de cada jornada y después el margen. En caso de empate se prefieren más bancos dentro del turno. La elección automática compara márgenes netos y evita el refuerzo en caso de empate.",
      "El CSV numera lotes desde 0. Decisión 0, 1 y 2 indica automática, normal y refuerzo. Prioridad 0, 1 y 2 indica margen, bancos y mesas. Los programas devuelven madera útil, bancos, mesas, indicador de refuerzo, margen neto, variación bruta, mejora posible y coste de reservar."],
    preguntas:[["¿Qué margen adicional en euros deja el refuerzo tras pagarlo, con tu prioridad?",saldo,"Resta al bruto con refuerzo el bruto normal y el precio de las 40 horas."],
      ["¿Cuántas horas quedan libres en tu plan?",t.horas-t.tiempo,"Parte de "+h+" horas. Suma el refuerzo si lo usas y descuenta una hora por banco y dos por mesa."]],
    reto:"Cambia el lote y la reserva por separado. Identifica un escenario donde disponer de más horas no aumente las ventas y justifícalo.",
    csv:["reserva_pies3,ventaja_refuerzo_eur",...perfil.map((f,i)=>i+","+f[1])].join("\n")+"\n",
    nombreCSV:"fabrica-reservas.csv",textoCSV:"Descargar los 61 niveles de reserva",
    siguiente:["#/ficha/4.14","Formular el programa entero"],otro:["#/ficha/9.15","Gestionar el inventario"]
  };
}
