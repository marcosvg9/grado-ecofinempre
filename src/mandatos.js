// Cada mandato ordena sus variables de estado como sus etiquetas.
// El coste se desglosa para poder auditar la puntuación y compararla por ronda.
import {mercado} from "./simulaciones.js";
export const cierres=mercado.slice(-51).map(([sesion,dax])=>[sesion,dax]);
export const etapas=[0,1,2,3,4];
const pos=x=>Math.max(0,x);
const abs=Math.abs;
export const mandatos={
 bce:{
  rol:"BCE",titulo:"El precio de enfriar la economía",periodo:"Trimestre",fichas:["3.08","3.07"],
  mision:"Vota el tipo de interés. Acerca la inflación al 2 % y evita una recesión prolongada. El paro reacciona al ciclo y la inflación tarda en responder.",
  enlace:["BCE · Política monetaria","https://www.ecb.europa.eu/ecb/orga/tasks/monpol/html/index.es.html"],
  nombres:["Inflación (%)","Brecha de producto (%)","Paro (%)","Tipo (%)"],inicio:[4.1,.6,6.7,3],
  riesgos:["Desviación de precios","Holgura y recesión","Brusquedad"],
  pregunta:"¿Qué tipo defiendes en el Consejo?",opciones:["Relajar al 1 %","Fijar el 3 %","Endurecer al 5 %"],
  pistas:["La demanda responde ya. Los precios recogerán esa presión en el trimestre siguiente.","El tipo coincide con el nivel neutral supuesto. La brecha heredada no desaparece de inmediato.","La brecha se reduce en 0,9 puntos frente al tipo neutral. Vigila el paro."],
  metodo:"Brecha = 0,6 × brecha previa − 0,45 × (tipo − 3) + shock de demanda. Paro = paro previo − 0,35 × brecha nueva. Inflación = 2 + 0,7 × (inflación previa − 2) + 0,32 × brecha previa + shock de oferta. La brecha negativa aproxima debilidad, sin fechar recesiones.",
  regla:"8 × (inflación − 2)², más 6 × brecha² y 4 × exceso de paro sobre el 7 %, más 0,9 × cambio de tipo al cuadrado. Es una función de pérdida docente.",
  impactos:["Demanda (pp)","Oferta (pp)"],choques:[[.3,.4],[-1.4,-.2],[-.8,-.4],[.7,0],[.4,.2]],
  noticias:["Sube la energía y se adelantan compras.","Se cancelan pedidos de exportación y cae el coste energético.","La inversión sigue débil. Abaratan los insumos.","Repuntan las ventas con costes estables.","Se recupera el turismo y suben las tarifas."],
  debate:"¿En qué trimestre se ve por primera vez el efecto de tu primer voto sobre los precios? ¿Qué coste tuvo en empleo?",
  avanzar:([p,b,u,r],o,[d,s])=>{
   const i=1+2*o,x=.6*b-.45*(i-3)+d,paro=u-.35*x,pi=2+.7*(p-2)+.32*b+s;
   return [[pi,x,paro,i],[8*(pi-2)**2,6*x*x+4*pos(paro-7),.9*(i-r)**2]];
  }
 },
 airef:{
  rol:"AIReF",titulo:"Una senda fiscal bajo revisión",periodo:"Año",fichas:["3.11","3.15","18.08"],
  mision:"Emite una previsión de crecimiento real y recomienda una senda primaria. En este ejercicio el Gobierno sigue tu recomendación. La institución evalúa la política fiscal y el Gobierno decide las medidas.",
  enlace:["AIReF · Misión","https://www.airef.es/es/mision/"],
  nombres:["Deuda (% PIB)","Crecimiento real (%)","Superávit primario (% PIB)","Previsión real (%)"],inicio:[105,1.8,0,1.8],
  riesgos:["Error de previsión","Deuda sobre 102 %","Ajuste y contracción"],
  pregunta:"¿Qué escenario trasladas al informe?",opciones:["Apoyo temporal · −1 % del PIB","Equilibrio primario · 0 %","Consolidación · +1 % del PIB"],
  pistas:["El déficit amortigua la caída actual y eleva el principal heredado.","Sin saldo primario, la ratio depende del coste de financiación frente al crecimiento nominal.","El superávit reduce la deuda directamente y frena el crecimiento del denominador."],
  metodo:"Previsión = 1,5 + 0,3 × (crecimiento previo − 1,5) − 0,6 × superávit. Crecimiento real = previsión + sorpresa. Se supone una inflación del 2 %. Deuda = deuda previa × (1 + interés/100) / [(1 + crecimiento real/100) × 1,02] − superávit. Sin ajustes flujo-fondo.",
  regla:"3 × error absoluto de previsión, más 4 × deuda por encima de 102, más 9 × cambio absoluto de saldo y 18 × caída del PIB si es negativa. El error depende solo de la sorpresa común, para aislar lo que no controlas.",
  impactos:["Sorpresa real (pp)","Interés (%)"],choques:[[.4,2.4],[-1.9,3.8],[-.6,4.2],[1,3.7],[.3,3.4]],
  noticias:["Aumentan las ventas exteriores.","Una sequía recorta producción. Suben los costes de financiación.","Persiste el encarecimiento de las renovaciones.","El buen año turístico acelera el crecimiento.","Los vencimientos se renuevan a menor coste."],
  debate:"Separa el efecto directo del saldo y el efecto denominador. ¿La deuda caería con la misma senda si el coste efectivo subiera un punto?",
  avanzar:([a,g,s],o,[x,i])=>{
   const b=o-1,f=1.5+.3*(g-1.5)-.6*b,y=f+x,d=a*(1+i/100)/((1+y/100)*1.02)-b;
   return [[d,y,b,f],[3*abs(y-f),4*pos(d-102),9*abs(b-s)+18*pos(-y)]];
  }
 },
 cnmc:{
  rol:"CNMC",titulo:"Cinco expedientes, un mercado",periodo:"Expediente",fichas:["2.08","7.10","14.10"],
  mision:"Resuelve cinco fusiones sucesivas en un mercado ficticio. Una autorización puede mejorar la eficiencia y elevar el poder de mercado. Los compromisos anteriores consumen recursos de vigilancia.",
  enlace:["CNMC · Concentraciones","https://www.cnmc.es/ambitos-de-actuacion/competencia/concentraciones"],
  nombres:["Precio (índice)","HHI (puntos)","Ahorro acumulado (pp)","Vigilancia activa (u.)"],inicio:[100,1600,0,0],
  riesgos:["Presión en precios","Eficiencia perdida","Vigilancia"],
  pregunta:"¿Qué dictamen propones?",opciones:["Prohibir","Autorizar con desinversión","Autorizar sin condiciones"],
  pistas:["Mantienes el número de competidores, a costa de renunciar al ahorro disponible.","El remedio conserva un 70 % del ahorro y limita el aumento del HHI al 35 %. Exige seguimiento.","Capturas todo el ahorro realizado. La presión sobre precios depende de la concentración acumulada."],
  metodo:"Con cuotas porcentuales a y b, el HHI aumenta en 2ab por la operación completa. Multiplica por 0, 0,35 o 1 según el dictamen y suma el shock externo. Se acumula el 0, 70 o 100 % del ahorro realizado. Precio = 100 + (HHI − 1600)/150 − ahorro acumulado. Vigilancia = mitad de la previa + 1 si hay remedio. El HHI resume el mercado, sin reconstruir todas las cuotas.",
  regla:"9 × exceso del precio sobre 100, más 12 × ahorro del expediente que se sacrifica, más 6 × vigilancia activa. Es un ejercicio económico, sin umbrales legales ni predicción de una resolución real.",
  anuncios:[[12,10,1.7],[22,9,1.3],[8,7,1.8],[16,8,2],[13,11,1]],
  vista:([a,b,s])=>`Cuotas del ${a} % y ${b} %. El HHI subiría ${2*a*b} puntos sin condiciones. Las empresas anuncian ${String(s).replace(".",",")} puntos de ahorro.`,
  impactos:["Cambio externo HHI","Ahorro realizado (pp)"],choques:[[0,1.3],[90,.6],[-180,1.9],[0,.8],[100,1.4]],
  noticias:["Los costes de integración reducen el ahorro.","Sale un rival pequeño y se retrasa la integración.","Aparece un nuevo operador eficiente.","La tecnología de ambas plantas resulta menos compatible.","Un rival reduce su oferta. Mejoran los ahorros logísticos."],
  debate:"¿Cambiaría tu primera decisión si los ahorros no se trasladaran íntegramente a los precios? Explica por qué el HHI aislado no basta.",
  avanzar:([,h,s,v],o,[x,y],j)=>{
   const [a,b]=mandatos.cnmc.anuncios[j],k=h+2*a*b*[0,.35,1][o]+x,e=y*[0,.7,1][o],w=v/2+Number(o===1),p=100+(k-1600)/150-s-e;
   return [[p,k,s+e,w],[9*pos(p-100),12*(y-e),6*w]];
  }
 },
 supervision:{
  rol:"Banco de España",titulo:"Un banco ante una fuga de depósitos",periodo:"Mes",fichas:["26.13","26.14","8.10"],
  mision:"Evalúa el plan de resistencia de un banco ficticio. Escoge qué actuación recomendar. La entidad ejecutará tu propuesta antes de recibir las retiradas del mes.",
  enlace:["Banco de España · Pruebas de resistencia","https://www.bde.es/wbe/es/areas-actuacion/supervision-entidades-financieras/funcion-supervisora-banco-espana/modelo-supervision-espana/pruebas-de-resistencia/"],
  nombres:["Capital / APR (%)","Capital (M€)","Caja (M€)","APR (M€)"],inicio:[12,12,16,100],
  riesgos:["Déficit de capital","Tensión de caja","Coste de intervención"],
  pregunta:"¿Qué medida pides incorporar al plan?",opciones:["Mantener balance","Vender 8 M€ de crédito con descuento","Ampliar capital en 3 M€"],
  pistas:["Conservas los activos. Una salida que agote la caja obligará a vender de urgencia.","La venta aporta 7,6 M€ y resta 0,4 de capital. Bajan en 8 los activos ponderados por riesgo (APR).","Capital y caja crecen a la vez. La emisión es costosa para los socios."],
  metodo:"El crédito vendido pondera al 100 %. Primero se aplica la medida y después salen depósitos. Si falta caja se vende crédito al 80 % hasta cubrir el hueco. Los descuentos reducen capital. El deterioro adicional reduce el capital y la migración de riesgo eleva los APR en el importe del deterioro, por hipótesis. Es una prueba parcial sin cuenta de resultados completa.",
  regla:"12 × déficit de ratio respecto al 10 %, más 3 × falta de caja hasta 5 M€ y 5 × nominal de venta forzosa, más 0, 8 o 19 puntos por la intervención. Los límites son docentes.",
  impactos:["Retiradas netas (M€)","Deterioro (M€)"],choques:[[2,.5],[9,1],[8,2.5],[3,.7],[-4,.4]],
  noticias:["Se normaliza el ahorro a plazo.","Un rumor sobre impagos provoca retiradas.","La mora inmobiliaria coincide con otra salida de fondos.","Se frenan las retiradas, pero persisten las pérdidas.","Regresan depósitos al banco."],
  debate:"Separa la falta de caja de la insuficiencia de capital. ¿En qué momento una venta de urgencia convierte un problema en el otro?",
  avanzar:([,k,c,w],o,[d,l])=>{
   const venta=o===1?8:0,emision=o===2?3:0,t=c+emision+.95*venta-d,f=pos(-t)/.8,capital=k+emision-.05*venta-.2*f-l,apr=w-venta-f+l,ratio=100*capital/apr;
   return [[ratio,capital,pos(t),apr],[12*pos(10-ratio),3*pos(5-t-.8*f)+5*f,[0,8,19][o]]];
  }
 },
 direccion:{
  rol:"Dirección financiera",titulo:"Invertir, repartir o proteger caja",periodo:"Trimestre",fichas:["6.11","7.03","7.07"],
  mision:"Dirige una empresa industrial. Renueva equipos, retribuye al accionista y mantén la deuda por debajo del límite. Cada compra genera cobros a partir del siguiente trimestre.",
  nombres:["Valor distribuible (M€)","Caja (M€)","Deuda (M€)","Equipos (M€)","Dividendos acumulados (M€)"],inicio:[6,10,4,0,0],
  riesgos:["Déficit de valor","Exceso de deuda","Dividendos pendientes"],
  pregunta:"¿Qué uso das a los fondos disponibles?",opciones:["Amortizar deuda con la caja sobrante","Invertir 6 M€","Distribuir hasta 3 M€"],
  pistas:["Conservas 4 M€ de reserva. Los intereses se calculan sobre la deuda inicial.","El equipo nuevo rinde desde el trimestre siguiente. En el cierre solo recuperas el 75 % de su coste.","Repartes solo la caja inicial por encima de la reserva. Un mal trimestre podría obligarte a pedir crédito."],
  metodo:"Caja provisional = caja previa + flujo neto + 20 % del equipo anterior − 3 % de la deuda inicial − inversión − dividendo. Se pide crédito para reponer 4 M€. Si eliges amortizar, pagas deuda hasta el mínimo entre su saldo y el exceso de caja. Valor = caja − deuda + 75 % del equipo + dividendos acumulados.",
  regla:"4 × déficit de valor respecto a la senda de 6 + 2 por trimestre, más 7 × deuda por encima de 10, más 3 × dividendos pendientes para llegar a 1 por trimestre, en términos acumulados. Los pagos no representan una recomendación de inversión.",
  impactos:["Flujo neto (M€)"],choques:[[3],[-5],[1],[4],[5]],
  noticias:["Un cliente paga antes de plazo.","Una avería paraliza la producción.","La planta reabre a medio rendimiento.","Se recuperan pedidos aplazados.","La nueva campaña supera el plan."],
  debate:"¿Por qué un dividendo puede rebajar tu caja sin cambiar el valor total del accionista en esa fecha? Identifica el coste financiero posterior.",
  avanzar:([,c,d,k,a],o,[x],j)=>{
   const i=o===1?6:0,v=o===2?Math.min(3,pos(c-4)):0,t=c+x+.2*k-.03*d-i-v,b=o===0?Math.max(-d,4-t):pos(4-t),valor=t-d+.75*(k+i)+a+v;
   return [[valor,t+b,d+b,k+i,a+v],[4*pos(6+2*(j+1)-valor),7*pos(d+b-10),3*pos(j+1-a-v)]];
  }
 },
 fondo:{
  rol:"Gestión de fondos",titulo:"El giro del DAX en 1998",periodo:"Tramo",fichas:["8.11","26.01","8.10"],
  mision:"Gestiona 100 unidades durante 50 sesiones de 1998. Reparte entre DAX y caja. Protege el patrimonio frente a caídas desde máximos y controla el coste de cambiar de posición.",
  enlace:["R · EuStockMarkets, datos de Erste Bank","https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/EuStockMarkets.html"],
  nombres:["Patrimonio (u.)","Peso final DAX (%)","Máximo (u.)","Caída máxima (%)","Coste acumulado (u.)"],inicio:[100,50,100,0,0],
  riesgos:["Patrimonio bajo 102","Caída sobre el 5 %","Coste de rotación"],
  pregunta:"¿Cuánto expones al DAX las próximas diez sesiones?",opciones:["20 % en DAX","50 % en DAX","90 % en DAX"],
  pistas:["Proteges el 80 % del capital neto de comisiones con efectivo al 0 %.","El objetivo es igual al inicial. El movimiento de precios puede haber cambiado tu peso efectivo.","Asumes el 90 % de cada variación del índice desde la apertura del tramo, sobre el capital neto."],
  metodo:"EuStockMarkets, cierres 1810 a 1860 en tiempo bursátil. Comisión = 0,2 % del patrimonio × cambio absoluto de peso en tanto por uno. Se resta al principio y se mantienen las participaciones diez sesiones. Caja sin interés y sin ajuste de divisa. Cada cierre diario actualiza máximo y peor caída.",
  regla:"3 × déficit de patrimonio frente a 102, más 7 × exceso de caída máxima sobre 5 puntos y 40 × comisión del tramo. La caída máxima persiste en el mandato aunque se recupere el índice.",
  impactos:["DAX inicial","DAX final"],choques:etapas.map(j=>[cierres[10*j][1],cierres[10*j+10][1]]),
  noticias:etapas.map(j=>"Se revelan los cierres "+(1811+j*10)+" a "+(1820+j*10)+"."),
  avanzar:([a,p,m,d,c],o,[x,y],j)=>{
   const w=[.2,.5,.9][o],f=.002*a*abs(w-p/100);
   let v=a-f;
   for(const [,precio] of cierres.slice(j*10,j*10+11)){
    v=(a-f)*(1-w+w*precio/x);
    m=Math.max(m,v);d=Math.max(d,100*(1-v/m));
   }
   return [[v,100*(a-f)*w*y/x/v,m,d,c+f],[3*pos(102-v),7*pos(d-5),40*f]];
  },
  debate:"¿Qué caída habrías pasado por alto mirando solo los cinco cierres? Explica por qué elegir ahora la mejor cartera histórica exageraría tu habilidad."
 }
};
export function resolver(id,cadena){
 if(!Object.hasOwn(mandatos,id)||typeof cadena!=="string"||!/^[012]{0,5}$/.test(cadena))throw Error("Mandato o decisiones inválidos");
 const c=mandatos[id],historial=[];
 let estado=c.inicio;
 const costes=[0,0,0];
 for(const [j,o] of [...cadena].entries()){
  const [nuevo,perdidas]=c.avanzar(estado,+o,c.choques[j],j);
  perdidas.forEach((v,i)=>costes[i]+=v);
  historial.push({estado:nuevo,perdidas,antes:estado});
  estado=nuevo;
 }
 const medias=costes.map(v=>v/(cadena.length||1));
 const puntos=100/(1+medias.reduce((a,b)=>a+b)/50);
 return {estado,historial,medias,puntos};
}
