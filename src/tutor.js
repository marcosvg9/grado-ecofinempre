import {mapa,porTema,siguientePaso} from "./competencias.js";
import {pendientes} from "./refuerzo.js";
import {hoyISO,sumarDias} from "./repaso.js";

const caso=(codigo,enunciado,unidad,valor,pista,formula)=>({codigo,enunciado,unidad,valor,pista,formula});
const tasa=(a,b)=>100*((100+a)/(100+b)-1);
const dividir=(a,b)=>"100 × ("+(100+a)+" / "+(100+b)+" − 1)";
// Una familia de problemas por competencia. El segundo nivel incorpora un segundo cambio.
export function problema(id,nivel,semilla){
  const a=2+semilla%9,b=nivel===2?1+Math.floor(semilla/9)%8:0;
  switch(id){
    case "decidir":return caso("1.02","Con precio máximo vinculante se solicitan "+(60+a)+" entradas y se ofrecen "+(40+b)+". Antes se vendían 50. ¿Cuántas solicitudes quedan sin atender si se vende toda la oferta?","entradas",20+a-b,"Compara las cantidades actuales, sin usar las ventas antiguas.",(60+a)+" − "+(40+b));
    case "ciclo":return caso("3.02","El PIB nominal aumenta un "+a+" % y el deflactor un "+b+" %. Calcula la variación exacta del PIB en volumen.","%",tasa(a,b),"Divide los dos factores de crecimiento.",dividir(a,b));
    case "inferir":return caso("20.04","Tras una intervención el empleo aumenta "+a+" puntos en la zona tratada y "+b+" en la zona de control. Calcula la doble diferencia observada.","pp",a-b,"Resta al cambio tratado el cambio del control. Atribuirlo a la intervención requiere supuestos.",a+" − "+b);
    case "gestionar":return caso("6.11","Hay 30.000 € en caja y vencen pagos de 40.000 €. Hoy se cobran "+a+".000 € y hay que conservar "+(5+b)+".000 €. ¿Qué crédito mínimo se necesita?","miles de €",15+b-a,"Compara la reserva con la caja final antes del crédito.",(5+b)+" − (30 + "+a+" − 40)");
    case "riesgo":return caso("7.11","Se cobran "+(70+a*5)+".000 USD y se entregan "+(70+b*5)+".000 USD en un contrato a plazo. Si el dólar se aprecia 0,01 €/USD, ¿cuánto cambia el ingreso neto? Conserva el signo.","€",50*(a-b),"Multiplica los dólares que sobran o faltan por 0,01. Una posición corta puede dar pérdidas.","("+(70000+a*5000)+" − "+(70000+b*5000)+") × 0,01");
    case "cuentas":return caso("13.04","Sueldos brutos de "+(100+a)+" M€, cotizaciones empresariales efectivas de 20 M€ e imputadas de "+b+" M€. Los sueldos ya incluyen 8 M€ de cotización del trabajador. Calcula D.1.","M€",120+a+b,"Suma D.11 y D.12. Evita volver a añadir descuentos del empleado.",(100+a)+" + 20 + "+b);
    case "prever":return caso("15.08","El avance crecía un "+a+" % desde una base de 100. El cierre sigue en "+(100+a)+" y la base se revisa a "+(100+(b||1))+". Calcula la revisión de la tasa, nueva menos antigua.","pp",tasa(a,b||1)-a,"Reconstruye primero la tasa con la base revisada.",dividir(a,b||1)+" − "+a);
    case "fiscal":return caso("3.15","El saldo total es −"+(10+a)+" M€, se pagan 5 M€ de intereses y el componente cíclico del saldo es "+(-b)+" M€. Sin medidas temporales, ¿cuál es el saldo primario estructural?","M€",-5-a+b,"Añade los intereses y resta el componente cíclico con su signo.","−"+(10+a)+" + 5 − ("+(-b)+")");
    case "datos":return caso("31.01","En un estrato hay "+(1000+a*100)+" personas y se eligen "+(100+b*10)+" por muestreo aleatorio simple sin reemplazo. Calcula el peso de diseño de cada persona.","personas", (1000+a*100)/(100+b*10),"Invierte la probabilidad de inclusión.",(1000+a*100)+" / "+(100+b*10));
    case "sectores":return caso("10.09","El coste por hora sube un "+a+" % y la productividad por hora un "+b+" %. Calcula la variación exacta del coste laboral unitario.","%",tasa(a,b),"Compara el coste por hora con lo que se produce en una hora.",dividir(a,b));
  }
}
export function corregir(c,texto){
  if(typeof texto!=="string"||!/^[-+−]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(texto.trim()))return null;
  const n=Number(texto.trim().replace("−","-").replace(",","."));
  return Number.isFinite(n)?Math.abs(n-c.valor)<=.005000001:null;
}
export function validarTutor(datos){
  if(!Array.isArray(datos))return [];
  const salida=[];
  for(const d of datos.slice(-120)){
    if(!d||![1,2].includes(d.nivel)||!Number.isInteger(d.semilla)||d.semilla<0||d.semilla>=72||
      typeof d.id!=="string"||!problema(d.id,d.nivel,d.semilla)||
      typeof d.fecha!=="string"||!/^\d{4}-\d\d-\d\d$/.test(d.fecha)||!Number.isFinite(Date.parse(d.fecha))||
      new Date(d.fecha).toISOString().slice(0,10)!==d.fecha||typeof d.pista!=="boolean"||typeof d.acierto!=="boolean")continue;
    const {id,nivel,semilla,fecha,pista,acierto}=d;
    salida.push({id,nivel,semilla,fecha,pista,acierto});
  }
  return salida;
}
export function orientar(estado,hoy=hoyISO()){
  const errores=pendientes(estado.refuerzo,hoy).filter(e=>["corregir","comprobar"].includes(e.fase));
  return mapa(estado,hoy).grupos.map(g=>{
    const fallos=errores.filter(e=>porTema.get(e.codigo)?.id===g.id);
    const intentos=(estado.tutor||[]).filter(t=>t.id===g.id&&t.fecha<=hoy);
    const ultimo=intentos.at(-1),logrado=t=>t?.acierto&&!t.pista;
    const pendiente=ultimo&&!logrado(ultimo),nivel=!pendiente&&(logrado(ultimo)||g.aplicada>0)?2:1;
    const repetidos=fallos.filter(e=>e.veces>1);
    const foco=repetidos[0]||fallos[0],propuesta=siguientePaso(g.filas);
    const codigo=foco?.codigo||(pendiente?problema(g.id,nivel,0).codigo:propuesta?.tema.codigo)||problema(g.id,nivel,0).codigo;
    const tema=g.filas.find(f=>f.tema.codigo===codigo).tema;
    const motivo=foco?"Una pregunta acumula "+foco.veces+(foco.veces===1?" fallo.":" fallos.")+(foco.fase==="comprobar"?" Comprueba si lo recuerdas.":""):
      pendiente?"El último cálculo necesitó revisión o pista.":propuesta?.accion||"Contrasta dos asignaturas.";
    const destino=foco?"#/reto/"+codigo:pendiente?"#/practicar/"+codigo:propuesta?.url||"#/reto/"+codigo;
    const prioridad=repetidos.length?5:fallos.length?4:pendiente?3:g.filas.some(f=>f.vencidas)?2:g.estudiada>g.aplicada?1:0;
    return {id:g.id,nombre:g.nombre,tema,motivo,destino,prioridad,nivel,ultimo,intentos:intentos.length,fallos:fallos.length};
  }).sort((a,b)=>b.prioridad-a.prioridad||b.fallos-a.fallos||a.intentos-b.intentos);
}
export function planSemanal(grupos,hoy=hoyISO()){
  const [a,b,c]=grupos;
  return [[a,a.destino,a.motivo],[a,"#/practicar/"+a.tema.codigo,"Resuelve un caso sin abrir la solución."],
    [b,b.destino,b.motivo],[b,"#/practicar/"+b.tema.codigo,"Cambia un supuesto y explica el resultado."],
    [c,c.destino,c.motivo],[a,"#/reto/"+a.tema.codigo,"Relaciona la idea con otra asignatura."],
    [b,"#/reto/"+b.tema.codigo,"Recupera lo aprendido sin apuntes."]].map(([g,url,tarea],i)=>({fecha:sumarDias(hoy,i),codigo:g.tema.codigo,url,tarea}));
}
export function nuevaPregunta(g,azar=Math.random){
  const previa=g.ultimo?.semilla;
  let semilla=Math.floor(azar()*72);
  if(previa!=null&&semilla%9===previa%9)semilla=(semilla+1)%72;
  return {id:g.id,nivel:g.nivel,semilla};
}
