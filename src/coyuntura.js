import {CNTR, CNTR_OCTUBRE, AVANCE_INE, EDICION_INE, PIB_EU, IPCA, DEUDA, EURIBOR, TABLAS, SERIES, ENLACES} from "./datos/coyuntura.js";
import {fmt as formato, numero} from "./practica.js";

const fmt=(n,d=2)=>formato(Math.abs(n)<.5*10**(-d)?0:n,d);
// En los CSV y los cálculos conservamos el valor publicado. Redondeo solo en pantalla.
export const tasa = (actual, anterior) => 100*(actual/anterior-1);
const ap = (x,y,total) => 100*(x-y)/total;
const variacion = (x,y) => `100 × (${fmt(x,0)} / ${fmt(y,0)} − 1)`;
const puntos = (n,d=2) => fmt(n,d)+" p. p.";
const porcentaje = n => fmt(n)+" %";
const euros = n => fmt(n)+" €";
const opcion = (clave,nombre,valores) => ({clave,nombre,valores});
const cifra = (texto,valor,unidad,explicacion) => ({texto,valor,unidad,explicacion});
const criterio = (texto,opciones,correcta,explicacion) => ({texto,opciones,correcta,explicacion});
const grafico = (titulo,unidad,filas) => ({titulo,unidad,filas});
const par = (a,b) => ["Magnitud",a.periodo,b.periodo];
const fila = (etiqueta,a,b,k,d=0) => [etiqueta,fmt(a[k],d),fmt(b[k],d)];
const cambio = (a,b,k) => tasa(b[k],a[k]);
const fecha=d=>d.split("-").reverse().join("/");
export const ediciones=[[EDICION_INE,fecha(EDICION_INE)+" · Segunda publicación"],[AVANCE_INE,fecha(AVANCE_INE)+" · Avance"]];
const selector=opcion("edicion","Edición de la CNTR",ediciones);
export const archivoINE=edicion=>edicion===AVANCE_INE?"octubre":"cntr";
const serie=edicion=>edicion===AVANCE_INE?CNTR_OCTUBRE:CNTR;

// Las dos tasas de cada edición se reconstruyen con sus propias bases.
export function compararCNTR(periodo){
  const tasas=edicion=>{
    const datos=serie(edicion);
    const i=datos.findIndex(f=>f.periodo===periodo);
    if(i<4)throw new RangeError("Falta el trimestre de comparación");
    const f=datos[i];
    return [cambio(datos[i-1],f,"volumen"),cambio(datos[i-4],f,"d1"),f.remEtc,f.prodEtc,f.prodHora,f.clu];
  };
  const a=tasas(AVANCE_INE),b=tasas(EDICION_INE);
  return ["PIB en volumen · trimestral","D.1 · anual","D.1 por ETC asalariado · anual",
    "PIB por ETC · anual","PIB por hora · anual","CLU · anual"].map((nombre,i)=>[nombre,a[i],b[i],b[i]-a[i]]);
}
const periodoINE = opcion("periodo","Trimestre",CNTR.slice(4).reverse().map(x=>[x.periodo,x.periodo]));
const areas = PIB_EU.filter(x=>x.periodo==="2026T3"&&x.codigo!=="ES").map(x=>[x.codigo,x.pais]);
const zona = opcion("zona","Comparar España con",areas);
const frecuencia = opcion("salto","Variación",[[4,"Interanual"],[1,"Intertrimestral"]]);
const m = "M€", pp = "p. p.";
export const RAMAS = [
  ["a","A · Agricultura y pesca"],["be","B–E · Industria"],["f","F · Construcción"],
  ["gi","G–I · Comercio, transporte y hostelería"],["j","J · Información y comunicaciones"],
  ["k","K · Finanzas y seguros"],["l","L · Inmobiliarias"],["mn","M–N · Servicios profesionales y auxiliares"],
  ["oq","O–Q · Administración, educación y sanidad"],["rt","R–T · Otros servicios"],
];
const rama = opcion("rama","Rama de actividad",RAMAS);
const trimestres = ({periodo,salto=4,edicion})=>{
  const datos=serie(edicion);
  const i=datos.findIndex(x=>x.periodo===periodo);
  return [datos[i-salto],datos[i]];
};
const baseIne = "España · Datos ajustados de estacionalidad y calendario.";
const notaPIB = "Millones de euros corrientes. El PIB en volumen se expresa como índice encadenado.";
const ejercicios = [
  {
    id:"ramas",titulo:"¿Qué ramas impulsan la remuneración de asalariados?",fuente:"INE",linea:"Descompón el crecimiento de la remuneración de asalariados en diez aportaciones.",
    fichas:["13.04","10.01","10.10"],archivos:["cntr"],tablas:["67825"],
    controles:[periodoINE,frecuencia,rama], inicial:{rama:"gi"},
    calcular(config){
      const [a,b]=trimestres(config), k=config.rama;
      const tasaRama=cambio(a,b,k), contrib=ap(b[k],a[k],a.d1),total=cambio(a,b,"d1");
      const aportes=RAMAS.map(([id,n])=>[n,ap(b[id],a[id],a.d1)]).sort((a,b)=>b[1]-a[1]);
      return {
        titular:`¿Cuánto aporta la rama seleccionada a la variación de D.1 en ${b.periodo}?`,
        nota:baseIne+" Remuneración de asalariados (D.1) por rama, en M€. CNAE 2009.",
        columnas:par(a,b), filas:[fila("Total economía",a,b,"d1"),...RAMAS.map(([id,n])=>fila(n,a,b,id))],
        preguntas:[
          cifra("Tasa de la rama seleccionada",tasaRama,"%",variacion(b[k],a[k])),
          cifra("Aportación de la rama al crecimiento de D.1",contrib,pp,`100 × (${fmt(b[k],0)} − ${fmt(a[k],0)}) / ${fmt(a.d1,0)}. Se divide por el total del periodo inicial.`),
          cifra("Tasa de D.1 en el conjunto de la economía",total,"%",variacion(b.d1,a.d1)),
        ],
        lectura:criterio("¿Qué debe sumarse para reconstruir el crecimiento del total?",
          ["Las diez tasas de variación sin ponderar","Las aportaciones de las diez ramas","Los diez pesos del periodo final"],1,
          "Cada aportación equivale a la tasa de la rama multiplicada por su peso inicial. Sumar servicios y sus subramas duplicaría parte del total."),
        resumen:`El total varía un ${porcentaje(total)}. La mayor aportación la registra ${aportes[0][0]} con ${puntos(aportes[0][1])} La rama elegida pesaba un ${porcentaje(100*a[k]/a.d1)} al inicio y aporta ${puntos(contrib)}`,
        grafico:grafico("Aportaciones a la variación de D.1",pp,aportes),
      };
    },
  },
  {
    id:"rentas",titulo:"De la nómina al PIB",fuente:"INE",linea:"Separa salarios y cotizaciones y mide el peso de la remuneración en el PIB.",
    fichas:["5.14","12.03","13.04"],archivos:["cntr"],tablas:["67825"],controles:[periodoINE,frecuencia],
    calcular(config){
      const [a,b]=trimestres(config);
      const peso=x=>100*x.d1/x.pib;
      const salario=ap(b.d11,a.d11,a.d1),cotizacion=ap(b.d12,a.d12,a.d1);
      return {
        titular:"¿Qué parte del cambio en la remuneración se debe a las cotizaciones a cargo del empleador?",
        nota:baseIne+" Millones de euros corrientes. D.1 se obtiene sumando D.11 y D.12.",
        columnas:par(a,b),filas:[fila("Sueldos y salarios · D.11",a,b,"d11"),fila("Cotizaciones del empleador · D.12",a,b,"d12"),fila("PIB a precios de mercado",a,b,"pib")],
        preguntas:[
          cifra(`Remuneración de asalariados en ${b.periodo}`,b.d1,m,`${fmt(b.d11,0)} + ${fmt(b.d12,0)}. Los salarios ya incluyen las cotizaciones que paga el trabajador.`),
          cifra("Aportación de D.12 al crecimiento de D.1",cotizacion,pp,`100 × (${fmt(b.d12,0)} − ${fmt(a.d12,0)}) / ${fmt(a.d1,0)}. El denominador es D.1 del periodo inicial.`),
          cifra("Cambio del peso de D.1 en el PIB",peso(b)-peso(a),pp,`100 × (D.1 final / PIB final − D.1 inicial / PIB inicial). El peso pasa del ${porcentaje(peso(a))} al ${porcentaje(peso(b))}.`),
        ],
        lectura:criterio("¿Cuál es la interpretación correcta del cociente D.1 / PIB?",
          ["Es el peso de la remuneración de los asalariados en el PIB nominal","Incluye toda la renta del trabajo por cuenta propia","Equivale a los salarios netos divididos por el PIB real"],0,
          "La renta mixta de los autónomos queda fuera de D.1. Ambos importes del cociente se miden a precios corrientes."),
        resumen:`D.1 varía un ${porcentaje(cambio(a,b,"d1"))}. Los salarios aportan ${puntos(salario)} y las cotizaciones ${puntos(cotizacion)} La suma coincide antes del redondeo.`,
        grafico:grafico("Contribuciones al crecimiento de D.1",pp,[["Sueldos y salarios",salario],["Cotizaciones del empleador",cotizacion]]),
      };
    },
  },
  {
    id:"clu",titulo:"Dos medidas de productividad",fuente:"INE",linea:"Reconstruye el coste laboral unitario con puestos equivalentes y con horas trabajadas.",
    fichas:["10.09","10.15","3.03","13.04"],archivos:["cntr"],tablas:["67822","67825","67827","67828"],
    controles:[periodoINE,opcion("medida","Denominador", [["etc","Puestos equivalentes"],["horas","Horas trabajadas"]])],
    calcular(config){
      const [a,b]=trimestres(config), k=config.medida, asal=k+"Asa", esHora=k==="horas";
      const r=tasa(b.d1/b[asal],a.d1/a[asal]), p=tasa(b.volumen/b[k],a.volumen/a[k]);
      const u=tasa(100+r,100+p);
      const nombre=esHora?"Horas":"Puestos ETC";
      return {
        titular:`¿Cuánto varía el coste laboral unitario por ${esHora?"hora":"puesto equivalente"} en un año?`,
        nota:baseIne+" Variación interanual. Los puestos equivalentes a tiempo completo (ETC) y las horas se expresan en miles.",
        columnas:par(a,b),filas:[fila("PIB en volumen · índice",a,b,"volumen",4),fila("D.1 · M€",a,b,"d1"),fila(nombre+" · ocupados",a,b,k,1),fila(nombre+" · asalariados",a,b,asal,1)],
        preguntas:[
          cifra("Variación de la remuneración por "+(esHora?"hora asalariada":"puesto ETC asalariado"),r,"%","Divide D.1 por el trabajo asalariado de cada periodo. Calcula la variación porcentual entre los dos cocientes."),
          cifra("Variación de la productividad real del trabajo",p,"%","Divide el índice de volumen del PIB por el trabajo de todos los ocupados. Compara los cocientes en términos porcentuales."),
          cifra("Variación exacta del CLU nominal",u,"%",`100 × [(100 + ${fmt(r,5)}) / (100 + ${fmt(p,5)}) − 1]. La resta de tasas daría una aproximación del ${porcentaje(r-p)}.`),
        ],
        lectura:criterio("¿Por qué hay dos medidas de trabajo en la tabla?",
          ["La productividad solo utiliza asalariados","Ambos cocientes deben dividirse por el total de ocupados","D.1 corresponde a los asalariados y el PIB recoge la producción de toda la economía"],2,
          "El numerador del coste por unidad de trabajo se refiere al empleo asalariado. El de la productividad es el PIB en volumen."),
        resumen:`El CLU calculado varía un ${porcentaje(u)}. ${esHora?"Esta variante por hora es un cálculo propio. La productividad por hora publicada es "+fmt(b.prodHora,4)+" %.":"La tabla 67828 publica un CLU del "+fmt(b.clu,4)+" % y una productividad por puesto ETC del "+fmt(b.prodEtc,4)+" %."} El redondeo de los niveles puede generar pequeñas diferencias.`,
        grafico:grafico("Variación interanual","%",[["Remuneración por unidad de trabajo",r],["Productividad real",p],["Coste laboral unitario",u]]),
      };
    },
  },
  {
    id:"pib",titulo:"¿Cuánto crece el PIB en volumen?",fuente:"INE",linea:"Distingue precios, volumen y valor y comprueba el PIB por la vía de las rentas.",
    fichas:["3.01","3.02","10.07","10.08"],archivos:["cntr"],tablas:["67822","67825"],controles:[periodoINE,frecuencia],
    calcular(config){
      const [a,b]=trimestres(config);
      const nom=cambio(a,b,"pib"),real=cambio(a,b,"volumen"),def=tasa(b.pib/b.volumen,a.pib/a.volumen);
      return {
        titular:"¿Cómo se relacionan los cambios del PIB en euros corrientes, del volumen y de los precios implícitos?",
        nota:baseIne+" "+notaPIB,
        columnas:par(a,b),filas:[fila("Remuneración de asalariados",a,b,"d1"),fila("Excedente bruto y renta mixta bruta",a,b,"ebeMixta"),fila("Impuestos menos subvenciones",a,b,"netos"),fila("PIB en volumen · índice",a,b,"volumen",4)],
        preguntas:[
          cifra("Variación del PIB nominal",nom,"%",`Suma las tres rentas en cada columna. El PIB pasa de ${fmt(a.pib,0)} a ${fmt(b.pib,0)} M€. Aplica la variación porcentual.`),
          cifra("Variación del PIB en volumen",real,"%",`100 × (${fmt(b.volumen,4)} / ${fmt(a.volumen,4)} − 1).`),
          cifra("Variación del deflactor implícito",def,"%","Divide el factor de crecimiento nominal por el de volumen. Resta uno y multiplica por cien."),
        ],
        lectura:criterio("¿En qué se distingue el deflactor del PIB del IPCA?",
          ["Siempre son iguales al medir ambos los precios","El deflactor se refiere a la producción interior y el IPCA al consumo de los hogares","El deflactor solo recoge bienes importados"],1,
          "Las exportaciones forman parte del PIB. Un bien de consumo importado entra en la cesta de consumo y su importación se deduce en el cálculo del PIB."),
        resumen:`El PIB corriente varía un ${porcentaje(nom)}, el volumen un ${porcentaje(real)} y el deflactor un ${porcentaje(def)}. El producto de las dos últimas tasas dividido por cien explica la diferencia de ${puntos(nom-real-def,3)} frente a sumarlas.`,
        grafico:grafico("Tasas de variación","%",[["PIB corriente",nom],["PIB en volumen",real],["Deflactor",def]]),
      };
    },
  },
  {
    id:"revisiones",titulo:"El PIB en dos fechas de publicación",fuente:"Eurostat",
    linea:"Compara el avance de octubre con la estimación de diciembre y mide la revisión del diferencial de crecimiento.",
    fichas:["10.10","15.08","3.01"],archivos:["pibUE"],
    controles:[opcion("periodo","Trimestre",["2026T3","2026T2","2026T1","2025T4"].map(t=>[t,t])),zona,frecuencia],
    inicial:{periodo:"2026T2",salto:1},
    calcular({periodo,zona,salto}){
      const filas=PIB_EU.filter(f=>f.periodo===periodo);
      const es=filas.find(f=>f.codigo==="ES"), ref=filas.find(f=>f.codigo===zona);
      const [a,b]=salto===1?["t_oct","t_dic"]:["a_oct","a_dic"];
      const dif=x=>es[x]-ref[x], rev=f=>f[b]-f[a];
      return {
        titular:`¿Cambió el diferencial de crecimiento de España frente a la referencia elegida en ${periodo}?`,
        nota:`PIB en volumen · Variación ${salto===1?"intertrimestral":"interanual"} en %. Datos ajustados de estacionalidad y calendario. El corte de Eurostat del 7 de diciembre es anterior a la revisión española del 23 de diciembre.`,
        columnas:["Economía","30 oct 2026","7 dic 2026"],filas:filas.map(f=>[f.pais,fmt(f[a],1),fmt(f[b],1)]),
        preguntas:[
          cifra(`Revisión de la tasa de la referencia (${ref.pais})`,rev(ref),pp,"Resta el valor de octubre al de diciembre para el mismo periodo y la misma economía."),
          cifra("Diferencial de España frente a la referencia en diciembre",dif(b),pp,`Tasa de España menos la tasa de referencia en la segunda publicación. Calcula ${fmt(es[b],1)} − (${fmt(ref[b],1)}).`),
          cifra("Revisión del diferencial entre las dos publicaciones",dif(b)-dif(a),pp,`El diferencial inicial era de ${puntos(dif(a),1)} Resta ese valor al diferencial de diciembre. También se obtiene restando las revisiones de ambas economías.`),
        ],
        lectura:criterio("Si ambas tasas se revisan al alza en una décima, ¿qué pasa con la distancia entre ellas?",
          ["Se amplía en dos décimas","Disminuye en una décima","Se mantiene constante"],2,
          "El diferencial depende de la diferencia entre las dos tasas. Una revisión idéntica en ambas se cancela."),
        resumen:`El diferencial de España pasa de ${puntos(dif(a),1)} a ${puntos(dif(b),1)} La revisión española es de ${puntos(rev(es),1)} y la de referencia, de ${puntos(rev(ref),1)} La comparación usa las tasas publicadas a una décima y puede ocultar revisiones menores.`,
        grafico:grafico("Revisión del crecimiento entre octubre y diciembre",pp,filas.map(f=>[f.pais,rev(f)])),
      };
    },
  },
  {
    id:"inflacion",titulo:"El diferencial de inflación",fuente:"Eurostat",
    linea:"Distingue la inflación interanual de su cambio en un mes y compara España con seis referencias.",
    fichas:["3.02","1.07","3.08"],archivos:["ipca"],
    controles:[opcion("mes","Mes de 2026",["noviembre","octubre","septiembre","agosto","julio"].map((mes,i)=>[11-i,mes])),zona],
    calcular({mes,zona}){
      const porPais=codigo=>IPCA.filter(r=>r.codigo===codigo);
      const esp=porPais("ES"), ref=porPais(zona), i=mes-6;
      const brecha=j=>esp[j].tasa-ref[j].tasa,delta=esp[i].tasa-esp[i-1].tasa;
      return {
        titular:"¿Se está acercando la inflación española a la de la economía de referencia?",
        nota:"Índice de precios de consumo armonizado (IPCA). Cada cifra mide el cambio porcentual frente al mismo mes del año anterior.",
        columnas:["Mes",esp[0].pais,ref[0].pais],
        filas:esp.slice(0,i+1).map((f,j)=>[f.periodo,fmt(f.tasa,1),fmt(ref[j].tasa,1)]),
        preguntas:[
          cifra("Diferencial al final del periodo",brecha(i),pp,"Resta a la inflación de España la de la referencia en la última fila."),
          cifra("Cambio de la tasa española desde el mes anterior",delta,pp,`${fmt(esp[i].tasa,1)} − ${fmt(esp[i-1].tasa,1)}. Compara tasas interanuales consecutivas.`),
          cifra("Cambio del diferencial desde el mes anterior",brecha(i)-brecha(i-1),pp,`El diferencial anterior era de ${puntos(brecha(i-1),1)} Resta ese valor al diferencial de este mes.`),
        ],
        lectura:criterio("Una bajada de la tasa interanual, por sí sola, ¿qué indica?",
          ["Que el índice de precios ha bajado frente al mes anterior","Que la variación respecto a un año antes es menor que la registrada el mes pasado","Que los precios han caído durante los últimos doce meses"],1,
          "Los dos porcentajes utilizan meses de referencia distintos. Para medir la variación mensual harían falta índices consecutivos o la tasa mensual."),
        resumen:`En ${esp[i].periodo}, el IPCA interanual es del ${porcentaje(esp[i].tasa)} en España y del ${porcentaje(ref[i].tasa)} en la referencia. ${Math.abs(Math.abs(brecha(i))-Math.abs(brecha(i-1)))<1e-8?"Se mantiene la distancia absoluta.":Math.abs(brecha(i))<Math.abs(brecha(i-1))?"Se reduce la distancia absoluta.":"Se amplía la distancia absoluta."} El signo del diferencial indica qué economía tiene más inflación.`,
        grafico:grafico("España menos la referencia · IPCA interanual",pp,esp.slice(0,i+1).map((f,j)=>[f.periodo,brecha(j)])),
      };
    },
  },
  {
    id:"deuda",titulo:"Más deuda y menor peso en el PIB",fuente:"Banco de España + INE",
    linea:"Cruza los saldos financieros con cuatro trimestres de PIB y explica por qué la ratio puede bajar.",
    fichas:["12.09","13.10","10.07"],archivos:["deuda","cntr"],tablas:["67825"],
    controles:[opcion("sector","Sector",DEUDA.map((d,i)=>[i,d.sector]))],
    calcular({sector,edicion}){
      const d=DEUDA[sector],datos=serie(edicion);
      const ventana=fin=>{const i=datos.findIndex(v=>v.periodo===fin);return datos.slice(i-3,i+1);};
      const a=ventana("2025T2"),b=ventana("2026T2");
      const suma=serie=>serie.reduce((s,v)=>s+v.pib,0)/1000;
      const g1=suma(a),g2=suma(b),r1=100*d.jun25/g1,r2=100*d.jun26/g2;
      return {
        titular:`${d.sector} · ¿Cómo cambia la presión de la deuda de junio de 2025 a junio de 2026?`,
        nota:"Deuda consolidada a cierre de junio y PIB trimestral corriente ajustado, ambos en miles de millones de euros. ISFLSH son las instituciones sin fines de lucro al servicio de los hogares.",
        columnas:["Miles de millones de €","Jun 2025","Jun 2026"],
        filas:[["Deuda al cierre",fmt(d.jun25,0),fmt(d.jun26,0)],...a.map((f,i)=>["PIB · "+f.periodo+" / "+b[i].periodo,fmt(f.pib/1000,3),fmt(b[i].pib/1000,3)])],
        preguntas:[
          cifra("Variación interanual de la deuda",tasa(d.jun26,d.jun25),"%",variacion(d.jun26,d.jun25)),
          cifra("Deuda sobre el PIB de los últimos cuatro trimestres a junio de 2026",r2,"%",`Suma la segunda columna de PIB. Divide ${fmt(d.jun26,0)} por ${fmt(g2,3)} y multiplica por 100.`),
          cifra("Cambio interanual de la ratio calculada",r2-r1,pp,`La primera ventana suma ${fmt(g1,3)}. Calcula 100 × (${d.jun26} / ${fmt(g2,3)} − ${d.jun25} / ${fmt(g1,3)}).`),
        ],
        lectura:criterio("¿Qué explica que aumente el saldo y a la vez baje esta ratio?",
          ["El PIB nominal crece proporcionalmente más que la deuda","Se suman cuatro saldos de deuda al cierre","El cociente solo depende del deflactor"],0,
          "La deuda es un saldo a una fecha. El PIB es un flujo que se acumula durante cuatro trimestres."),
        resumen:`El PIB de las dos ventanas crece un ${porcentaje(tasa(g2,g1))}. La ratio calculada pasa del ${porcentaje(r1)} al ${porcentaje(r2)}. El Banco de España publicó un ${fmt(d.ratio,1)} % para junio de 2026. La reconstrucción usa deuda redondeada y una edición posterior del PIB ajustado. No permite atribuir la discrepancia a una causa única.`,
        grafico:grafico("Variación interanual de los componentes","%",[["Saldo de deuda",tasa(d.jun26,d.jun25)],["PIB nominal acumulado",tasa(g2,g1)]]),
      };
    },
  },
  {
    id:"euribor",titulo:"Del euríbor a la cuota mensual",fuente:"Banco de España",
    linea:"Aísla el efecto del cambio de tipo en una hipoteca ficticia, manteniendo fijos capital y plazo.",
    fichas:["7.02","3.08","8.03"],archivos:["euribor"],
    controles:[
      opcion("base","Comparar noviembre de 2026 con",[[0,"Noviembre de 2025"],[1,"Octubre de 2026"]]),
      opcion("capital","Capital pendiente",[150000,100000,200000,250000,300000].map(v=>[v,fmt(v,0)+" €"])),
      opcion("plazo","Plazo restante",[20,10,15,25,30].map(v=>[v,v+" años"])),
      opcion("margen","Diferencial sobre euríbor",[.75,.5,1,1.25,1.5].map(v=>[v,puntos(v)])),
    ],
    calcular({base,capital,plazo,margen}){
      const a=EURIBOR[base],b=EURIBOR[2],tipo=f=>f.tipo+margen;
      const cuota=f=>cuotaFrancesa(capital,plazo,tipo(f)),aumento=cuota(b)-cuota(a);
      return {
        titular:"¿Qué diferencia mensual resulta al aplicar las dos referencias al mismo préstamo?",
        nota:"El euríbor a un año procede del Banco de España. Capital, plazo y diferencial son supuestos. Usamos cuotas mensuales constantes con sistema francés, sin comisiones, límites ni seguros.",
        columnas:["Magnitud",a.periodo,b.periodo],filas:[["Euríbor a un año",fmt(a.tipo,3)+" %",fmt(b.tipo,3)+" %"],["Diferencial",puntos(margen),puntos(margen)],["Meses pendientes",plazo*12,plazo*12],["Saldo (€)",fmt(capital,0),fmt(capital,0)]],
        preguntas:[
          cifra("Cambio del tipo nominal anual en puntos básicos",(b.tipo-a.tipo)*100,"pb","Resta los tipos en porcentaje y multiplica por 100. Un punto porcentual son cien puntos básicos."),
          cifra("Cuota mensual con el tipo de noviembre de 2026",cuota(b),"€",`TIN = ${fmt(tipo(b),3)} %. Con i = TIN / 1.200 y n = ${12*plazo}, la cuota es capital × i / [1 − (1 + i) elevado a −n].`),
          cifra("Aumento de la cuota mensual",aumento,"€",`Repite el cálculo con el TIN inicial del ${fmt(tipo(a),3)} %. La cuota inicial es ${euros(cuota(a))}. Calcula la diferencia antes del redondeo.`),
        ],
        lectura:criterio("¿Qué se ha aislado en esta comparación?",
          ["La evolución observada del saldo de una hipoteca real","El efecto del tipo sobre dos préstamos con el mismo saldo y plazo","La previsión del euríbor para el próximo año"],1,
          "En un préstamo real podrían cambiar el capital pendiente, el plazo restante y el mes de referencia que establece el contrato."),
        resumen:`Con ${fmt(capital,0)} € pendientes y ${plazo} años, la cuota pasaría de ${euros(cuota(a))} a ${euros(cuota(b))}. Doce cuotas con esa diferencia sumarían ${euros(12*aumento)} adicionales. Es una simulación a tipos constantes.`,
        grafico:grafico("Cuotas mensuales para el mismo préstamo","€",[[a.periodo,cuota(a)],[b.periodo,cuota(b)]]),
      };
    },
  },
];

export function cuotaFrancesa(capital,plazo,tin){
  const i=tin/1200;
  return i===0 ? capital/(12*plazo) : capital*i/(-Math.expm1(-12*plazo*Math.log1p(i)));
}

export const TALLERES=ejercicios.map((t,i)=>{
  const controles=t.archivos.includes("cntr")?[selector,...t.controles]:t.controles;
  return {...t,orden:i+1,controles,
    inicial:{...Object.fromEntries(controles.map(c=>[c.clave,c.valores[0][0]])),...t.inicial}};
});
export const TALLER=Object.fromEntries(TALLERES.map(t=>[t.id,t]));
export function resultadoTaller(caso,entradas,elegida){
  const aciertos=caso.preguntas.map(({valor},i)=>{
    const x=numero(entradas[i]);
    return x!==null && Math.abs(x-valor)<=.005000001;
  });
  aciertos.push(elegida===caso.lectura.correcta);
  return {aciertos,puntos:aciertos.filter(Boolean).length};
}
export function registrarTaller(previo,puntos,fecha){
  return {intentos:(previo?.intentos||0)+1, ultimo:puntos, mejor:Math.max(puntos,previo?.mejor||0),fecha};
}

export const ARCHIVOS={
  cntr:{nombre:"INE-CNTR",datos:CNTR,descripcion:"CNTR · "+fecha(EDICION_INE)+" · 2023T1 a 2026T3"},
  octubre:{nombre:"INE-CNTR-2026-10-30",datos:CNTR_OCTUBRE,descripcion:"CNTR · "+fecha(AVANCE_INE)+" · 2023T1 a 2026T3"},
  pibUE:{nombre:"Eurostat-PIB",datos:PIB_EU,descripcion:"PIB · dos publicaciones"},
  ipca:{nombre:"Eurostat-IPCA",datos:IPCA,descripcion:"IPCA · junio a noviembre de 2026"},
  deuda:{nombre:"BdE-Deuda",datos:DEUDA,descripcion:"Deuda · junio de 2025 y 2026"},
  euribor:{nombre:"BdE-Euribor",datos:EURIBOR,descripcion:"Euríbor a un año · tres meses de referencia"},
};
const tablasINE=TABLAS.map(t=>({id:t.table.id,url:t.table.url,titulo:`INE · ${t.table.id} · ${t.table.name}`,filtros:t.applied_filters.join(", ")}));
export const FUENTES={
  cntr:[...tablasINE,{url:"https://www.ine.es/dyngs/Prensa/CNTR3T26.htm",titulo:"Segunda publicación de 2026T3 · "+fecha(EDICION_INE)}],
  octubre:[...tablasINE,{url:"https://www.ine.es/dyngs/Prensa/avCNTR3T26.htm",titulo:"Avance de 2026T3 · "+fecha(AVANCE_INE)}],
  pibUE:[
    {url:ENLACES.avance,titulo:"Eurostat · PIB en volumen · Avance del 30/10/2026"},
    {url:ENLACES.gdp,titulo:"Eurostat · PIB en volumen · Estimación del 07/12/2026"}],
  ipca:[{url:ENLACES.ipc,titulo:"Eurostat · IPCA de noviembre · 17/12/2026"}],
  deuda:[{url:ENLACES.cuentas,titulo:"Banco de España · Cuentas financieras · 08/10/2026"}],
  euribor:[
    {url:ENLACES.tipos25,titulo:"Banco de España · Euríbor de noviembre de 2025 · 01/12/2025"},
    {url:ENLACES.tipos,titulo:"Banco de España · Euríbor de octubre y noviembre de 2026 · 01/12/2026"},
    {url:ENLACES.cuotas,titulo:"Banco de España · Método de amortización francés"}],
};
const notaINE=edicion=>"INE · Contabilidad Nacional Trimestral de España, principales agregados (237). Corte de las tablas del "+fecha(edicion)+". Últimos 15 trimestres en esa extracción (nult=15). D = definitivo en 2023 y P = provisional desde 2024. Series ajustadas de estacionalidad y calendario. Se excluyeron las series sin observaciones. El CSV reúne las cuatro tablas. Los filtros se muestran como variable y valor. Los enlaces a tablas vivas pueden mostrar revisiones posteriores.";
export const NOTAS={
  cntr:notaINE(EDICION_INE),
  octubre:notaINE(AVANCE_INE),
  pibUE:"Eurostat · namq_10_gdp. La edición del 07/12/2026 precede a la publicación española del 23/12/2026. Se conserva para comparar países en una misma fecha. Cuatro trimestres desde 2025T4. Las columnas con t indican tasas intertrimestrales y con a, interanuales. Los sufijos oct y dic identifican la publicación de 2026. EA21 y EU27 son agregados.",
  ipca:"Eurostat · prc_hicp_minr. Índice general armonizado, tasas interanuales en porcentaje. España, Alemania, Francia, Italia, Portugal, zona euro y Unión Europea.",
  deuda:"Banco de España · Deuda consolidada en miles de millones de euros en junio de 2025 y 2026. La columna ratio recoge el porcentaje publicado sobre el PIB de junio de 2026. Para sociedades no financieras se excluye la deuda frente al propio sector.",
  euribor:"Banco de España · Media mensual del euríbor a un año en porcentaje. Se muestran tres observaciones concretas, separadas por intervalos de distinta longitud.",
};
export function filasCSV(id){
  const datos=ARCHIVOS[id].datos, claves=Object.keys(datos[0]);
  return [claves,...datos.map(f=>claves.map(k=>f[k]))];
}
export const diccionarioINE=[["campo","serie","tabla","unidad","nombre"],...SERIES.map(v=>[v.id,v.codigo,v.tabla,v.unidad,v.nombre.trim()])];
