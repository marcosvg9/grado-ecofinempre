import {hoyISO,sumarDias} from "./repaso.js";
import {fechaValida,fechaES} from "./tfg.js";
import {casosRecorridos,nombres} from "./casosRecorridos.js";
import {corregir} from "./avanzado/correccion.js";

export const ids=Object.keys(nombres);
export const criterioEscrito=["He explicado la decisión con cifras y unidades.","He identificado una limitación y un control verificable."];
export const criterioDefensa=["He respondido a la objeción con un argumento cuantitativo.","He indicado qué nueva evidencia cambiaría mi conclusión."];
export const blanco=()=>({valores:["","",""],opcion:null,confianza:"",texto:"",pista:false,oral:false,replica:"",
  envio:null,refuerzo:"",intentos:0,superado:false,revision:"",rubrica:[null,null],cierre:null});
export const empezar=(inicio=hoyISO())=>({inicio,etapas:[blanco()]});
export const acierto=(s,n)=>corregir(s,n)==="acierto";
const decimal=s=>corregir(s,0)!=="formato";
export const resultados=(c,e)=>[...c.metas.map((n,i)=>acierto(e.valores[i],n)),e.opcion===c.correcta];
export const debilidad=(c,e)=>!resultados(c,e).every(Boolean);
const confianza=s=>/^(?:[0-9]|[1-9][0-9]|100)$/.test(s);
export const completo=(c,e)=>e.valores.every(decimal)&&e.opcion!==null&&confianza(e.confianza)&&
  e.texto.trim().length>0&&(!c.defensa||e.oral||!!e.replica.trim());
export const revisado=(c,e)=>!!e.envio&&(!debilidad(c,e)||e.superado)&&!!e.revision.trim()&&!e.rubrica.includes(null);
export const disponible=r=>r.etapas[3]?.cierre?sumarDias(r.etapas[3].cierre,7):null;
export function situacion(r,hoy=hoyISO()){
  const i=r.etapas.findIndex(e=>!e.cierre);
  const j=i<0?r.etapas.length:i;
  const fecha=disponible(r);
  if(j===5)return {indice:4,fase:"Terminados",paso:"Consultar informe y segunda prueba",fin:true};
  if(j===4&&fecha>hoy)return {indice:3,fase:"Para revisar",paso:"Segunda prueba · "+fechaES(fecha),plazo:fecha,espera:true};
  const rev=!!r.etapas[j]?.envio;
  const plazo=j===4?fecha:sumarDias(r.inicio,7*(j+1)-1);
  const paso=(j===4?"Segunda prueba":"Semana "+(j+1))+" · "+(rev?"Revisar la entrega":j===4?"Resolver el nuevo caso":"Objetivo "+fechaES(plazo));
  return {indice:j,fase:rev||j===4?"Para revisar":"En curso",paso,plazo,transferencia:j===4};
}

// La corrección conserva el primer intento. La rúbrica nunca sustituye un control fallido.
export function avanzar(id,r,accion,hoy=hoyISO()){
  const {indice:i,espera,fin}=situacion(r,hoy);
  if(espera||fin||i!==accion.i||hoy<(r.etapas[i]?.envio||r.etapas[i-1]?.cierre||r.inicio))return r;
  const c=casosRecorridos[id][i],e=r.etapas[i]||blanco();
  const guardar=parcial=>({...r,etapas:[...r.etapas.slice(0,i),{...e,...parcial}]});
  const {campo,valor}=accion;
  if(!e.envio){
    if(campo==="enviar"&&completo(c,e))return guardar({envio:hoy,rubrica:c.defensa?[null,null,null,null]:[null,null]});
    if(campo==="pista"&&i<4)return guardar({pista:true});
    if(["valores","opcion","confianza","texto"].includes(campo)||c.defensa&&["oral","replica"].includes(campo))return guardar({[campo]:valor});
    return r;
  }
  if(debilidad(c,e)&&!e.superado){
    if(campo==="refuerzo")return guardar({refuerzo:valor});
    if(campo==="comprobar"&&decimal(e.refuerzo))
      return guardar({intentos:e.intentos+1,superado:acierto(e.refuerzo,refuerzoDe(id,i,e)[1])});
    return r;
  }
  if(["revision","rubrica"].includes(campo))return guardar({[campo]:valor});
  if(campo==="cerrar"&&revisado(c,e)){
    const salida=guardar({cierre:hoy});
    if(i<3)salida.etapas.push(blanco());
    return salida;
  }
  return r;
}

const texto=(s,n)=>typeof s==="string"&&s.length<=n;
const lista=(a,n,f)=>Array.isArray(a)&&a.length===n&&Array.from(a).every(f);
const fecha=f=>fechaValida(f)&&f<"9998-01-01";
function validar(id,r){
  if(!ids.includes(id)||!fecha(r?.inicio)||!Array.isArray(r.etapas)||!r.etapas.length||r.etapas.length>5)return null;
  const etapas=[];
  for(const [i,e] of r.etapas.entries()){
    const c=casosRecorridos[id][i],antes=i?etapas[i-1].cierre:r.inicio;
    if(!antes||!e||!lista(e.valores,3,x=>texto(x,28))||![null,0,1,2].includes(e.opcion)||
      !texto(e.confianza,3)||!texto(e.texto,2400)||typeof e.pista!=="boolean"||i===4&&e.pista||
      typeof e.oral!=="boolean"||!texto(e.replica,1200)||!c.defensa&&(e.oral||e.replica)||
      !texto(e.revision,1200)||!texto(e.refuerzo,28)||typeof e.superado!=="boolean"||
      !Number.isSafeInteger(e.intentos)||e.intentos<0||
      !lista(e.rubrica,e.envio&&c.defensa?4:2,x=>[null,0,1,2].includes(x)))return null;
    if(e.envio!==null&&(!fecha(e.envio)||e.envio<(i===4?sumarDias(antes,7):antes)||!completo(c,e)))return null;
    if((!e.envio||!debilidad(c,e))&&(e.intentos||e.refuerzo||e.superado))return null;
    if(e.superado&&(!e.intentos||!acierto(e.refuerzo,refuerzoDe(id,i,e)[1])))return null;
    if((!e.envio||debilidad(c,e)&&!e.superado)&&(e.revision||e.rubrica.some(x=>x!==null)))return null;
    if(e.cierre!==null&&(!fecha(e.cierre)||e.cierre<e.envio||!revisado(c,e)))return null;
    etapas.push(Object.fromEntries(Object.keys(blanco()).map(k=>[k,e[k]])));
  }
  if(etapas.length<4&&etapas.at(-1).cierre)return null;
  return {inicio:r.inicio,etapas};
}
export function validarRecorridos(datos){
  const validos={};
  if(!datos||typeof datos!=="object"||Array.isArray(datos))return {validos,omitidos:1};
  let omitidos=0;
  for(const [id,r] of Object.entries(datos)){
    const v=validar(id,r);
    if(v)validos[id]=v;
    else omitidos++;
  }
  return {validos,omitidos};
}
export function balance(id,r){
  const datos=r.etapas.map((e,i)=>{
    const aciertos=resultados(casosRecorridos[id][i],e).filter(Boolean).length;
    const nota=par=>par.includes(null)?null:par[0]+par[1];
    return {aciertos,confianza:+e.confianza,pista:e.pista,escrito:nota(e.rubrica.slice(0,2)),
      defensa:e.rubrica.length===4?nota(e.rubrica.slice(2)):null,
      pendiente:aciertos<4&&!e.superado,intentos:e.intentos};
  }).filter((_,i)=>r.etapas[i].envio);
  return datos;
}
export function informe(id,r){
  const notas=balance(id,r);
  const lineas=[nombres[id],"Inicio · "+fechaES(r.inicio)];
  notas.forEach((s,i)=>{
    const e=r.etapas[i],c=casosRecorridos[id][i];
    lineas.push("",(i===4?"Segunda prueba":"Semana "+(i+1))+" · "+c.titulo+" · "+fechaES(e.envio),c.fuente,e.texto,
      ...c.preguntas.map((p,j)=>p+" · "+e.valores[j]+" · Referencia "+c.metas[j].toFixed(5)),
      c.control+" "+c.opciones[e.opcion]+" · Referencia "+c.opciones[c.correcta],
      "Aciertos iniciales "+s.aciertos+"/4 · Confianza "+e.confianza+" % · Pista "+(s.pista?"sí":"no"),
      "Refuerzo · "+(s.pendiente?"pendiente":e.superado?"superado en "+s.intentos+" intentos":"innecesario"),
      "Revisión · "+e.revision,"Autoevaluación escrita · "+(s.escrito??"pendiente")+"/4");
    if(c.defensa)lineas.push(c.defensa,e.oral?"Exposición realizada":"Defensa escrita",e.replica,"Autoevaluación de la defensa · "+(s.defensa??"pendiente")+"/4");
  });
  return lineas.join("\n");
}

// El error de concepto tiene prioridad. Si el concepto es correcto, practicar el primer cálculo fallido.
export function refuerzoDe(id,i,e){
  const c=casosRecorridos[id][i],bien=resultados(c,e);
  if(id==="cierre"&&i===0&&e.opcion===2)
    return ["Para medir el cambio trimestral de T3 compara con T2. Si sus importes son 108 y 100, ¿qué variación obtienes en %?",8,"Divide el nivel de T3 por el de T2 y resta uno. Expresa el resultado en porcentaje."];
  if(id==="cierre"&&i>=3&&!bien[3])
    return ["D.1 son 60 M€. Hay 2.000 miles de horas asalariadas y 2.500 miles totales. ¿Cuál es la remuneración por hora asalariada en euros?",30,"Conserva el ámbito de D.1 en el denominador."];
  if(!bien[3])return c.rescate;
  const fallo=bien.indexOf(false);
  if(fallo<0)return null;
  if(id==="cierre"){
    if(i===0&&fallo===2)return ["D.1 pasa de 200 a 206 millones en un trimestre. ¿Cuánto crece en %?",3,"Divide el incremento por el nivel inicial y multiplica por cien."];
    if(i===0)return ["Si el importe son 9 millones de euros y hay 300 miles de horas de la misma población, ¿cuántos €/h resultan?",30,"En millones sobre miles multiplica por mil."];
    if(i===1&&fallo===1)return ["Con peso medio del 40 % y un aumento de 3 €/h, ¿cuántos €/h aporta el efecto interno?",1.2,"Multiplica el peso medio por la variación del coste."];
    if(i===1&&fallo===2)return ["Una rama cuesta en promedio 24 €/h y su peso sube del 20 % al 25 %. ¿Cuántos €/h aporta por composición?",1.2,"Multiplica el coste medio por el cambio de peso en tanto por uno."];
    if(i===2&&fallo===2)return ["Se revisan −80 M€. Dos fuentes explican −35 y −20. ¿Cuántos M€ quedan por explicar?",-25,"Conserva el signo de las revisiones."];
    if(i>=3&&fallo===0)return ["D.1 crece un 5 % y las horas asalariadas un 2 %. ¿Cuánto crece el coste horario en %?",100*(1.05/1.02-1),"Divide el factor 1,05 entre 1,02."];
    if(i>=3&&fallo===1)return ["El volumen crece un 3 % y las horas totales un 1 %. ¿Cuánto crece la productividad en %?",100*(1.03/1.01-1),"Compara el factor del volumen con el de las horas."];
    if(i>=3)return ["El coste por hora sube un 4 % y la productividad un 2 %. ¿Cuánto crece el CLU en %?",100*(1.04/1.02-1),"Divide los dos factores de crecimiento."];
  }else{
    if(i===0&&fallo===0)return ["Se facturan 115 y se devengan costes de 92. Sin otros ingresos ni gastos, ¿qué beneficio se reconoce?",23,"Compara ingresos y gastos del período."];
    if(i===0&&fallo===1)return ["Clientes, existencias y proveedores aumentan en 8, 6 y 5. ¿Cuánto aumentan las NOF?",9,"Los proveedores financian parte del activo corriente."];
    if(i===0)return ["La caja inicial es 50, el beneficio 15 y las NOF aumentan 20. Sin otros ajustes ni flujos, ¿cuál es la caja final?",45,"El incremento de las NOF absorbe efectivo."];
    if(i===1&&fallo<2)return ["La caja mínima sin crédito es −6 y la reserva exigida es 10. ¿Cuánto crédito necesitas?",16,"Resta el saldo mínimo a la reserva."];
    if(i===2&&fallo===2)return ["Pagas 100 hoy y recibes 121 dentro de un año al 10 %. ¿Cuál es el VAN?",10,"Descuenta el cobro antes de restar la inversión."];
    if(i>=3&&fallo===1)return ["Una inversión de 50 dura un año sin valor residual. ¿Qué cobro cubre el coste del capital al 10 %?",55,"Capitaliza el importe de hoy un año."];
    if(i>=3&&fallo===2)return ["Caja de 90, desembolso de 100 y reserva de 20. ¿Qué financiación necesitas?",30,"Suma el desembolso y la reserva antes de restar la caja."];
    if(i>=3)return ["Pagas 100 hoy y recibes 105 en un año. Con una tasa del 5 %, ¿cuánto vale el VAN?",0,"Divide el cobro por 1,05 y resta el coste inicial."];
  }
  return c.rescate;
}
