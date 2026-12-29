import {validarCalidad,resumenCalidad} from "./calidadTFG.js";
import {hoyISO,sumarDias} from "./repaso.js";

export const lineas=["pib","rentas","formacion","cartera","circulante"];
export const hitos=["Pregunta e hipótesis","Datos y diseño","Método y reproducción","Resultados y sensibilidad","Limitaciones y extensión","Defensa"];
export const pesos=[15,15,25,20,15,10];
export const clases=["Presidencia","Metodología","Aplicación"];
export const escalas=["Pendiente","Parcial","Suficiente","Sólido","Excelente"];
export const semanas=[6,12,16];
const vector=(n,v)=>Array(n).fill(v);
export function proyecto(id,proyectos={},borradores={}){
  return proyectos[id]??{
    inicio:"",duracion:12,alternativa:false,
    notas:hitos.map((_,i)=>id==="pib"?borradores["tfg-"+i]||"":""),
    entregas:vector(6,null),replicas:vector(3,""),orales:vector(3,false),rubrica:vector(6,null)
  };
}
export function guardarTrabajo(estado,id,t){
  const copia={...estado,tfg:{...estado.tfg,[id]:t}};
  if(id==="pib"&&estado.borradores){
    const restantes=Object.entries(estado.borradores).filter(([k])=>!/^tfg-[0-5]$/.test(k));
    if(restantes.length)copia.borradores=Object.fromEntries(restantes);
    else delete copia.borradores;
  }
  return copia;
}

export const fechaValida=s=>typeof s==="string"&&/^\d{4}-\d\d-\d\d$/.test(s)&&s>="1900-01-01"&&s<="9998-12-31"&&Number.isFinite(Date.parse(s))&&sumarDias(s,0)===s;
export const fechaES=s=>s.split("-").reverse().join("/");
export const defendido=(t,i)=>t.orales[i]||!!t.replicas[i].trim();
export const completo=t=>clases.every((_,i)=>defendido(t,i));
export const alDia=(t,i)=>{
  const e=t.entregas[i];
  return e?.texto===t.notas[i]&&(i!==5||completo(t)&&clases.every((_,j)=>e.replicas[j]===t.replicas[j]&&e.orales[j]===t.orales[j]));
};
export const realizadas=t=>hitos.filter((_,i)=>alDia(t,i)).length;
export function calendario(t,hoy=hoyISO()){
  return hitos.map((nombre,i)=>{
    const fecha=t.inicio?sumarDias(t.inicio,7*(t.duracion===6?i+1:Math.ceil([1,3,6,9,10,12][i]*t.duracion/12))):null;
    const estado=alDia(t,i)?"Entregada":t.entregas[i]?"Con cambios":fecha&&fecha<hoy?"Vencida":fecha===hoy?"Para hoy":t.notas[i].trim()?"En curso":"Pendiente";
    return {nombre,fecha,estado};
  });
}
const cambiar=(lista,i,x)=>lista.map((v,j)=>i===j?x:v);
export function modificar(t,campo,i,valor){
  const indice=["replicas","orales"].includes(campo)?5:i;
  const r={...t,[campo]:cambiar(t[campo],i,valor)};
  if(campo!=="rubrica"){
    r.rubrica=cambiar(t.rubrica,indice,null);
    if(t.revision)r.revision={...t.revision,anterior:true};
  }
  return r;
}
export function entregar(t,i,hoy=hoyISO()){
  if(!t.notas[i]?.trim()||!fechaValida(hoy)||(i===5&&!completo(t)))return t;
  if(alDia(t,i))return t;
  const anterior=t.entregas[i];
  const historial=anterior?{historial:[{i,...anterior},...(t.historial||[])].slice(0,18)}:{};
  return {...t,...historial,entregas:cambiar(t.entregas,i,{fecha:hoy,texto:t.notas[i],...(i===5?{replicas:t.replicas,orales:t.orales}:{})})};
}
export function puntuacion(t){
  if(realizadas(t)<6||t.rubrica.includes(null))return null;
  return t.rubrica.reduce((s,n,i)=>s+n*pesos[i]/4,0);
}
const texto=(s,n)=>typeof s==="string"&&s.length<=n;
const lista=(a,n,fn)=>Array.isArray(a)&&a.length===n&&Array.from(a).every(fn);
export function validarTFG(datos){
  const validos={};
  let omitidos=0;
  if(!datos||typeof datos!=="object"||Array.isArray(datos))return {validos,omitidos:1};
  for(const [id,t] of Object.entries(datos)){
    if(!lineas.includes(id)||!t||!(t.inicio===""||fechaValida(t.inicio))||!semanas.includes(t.duracion)||
       typeof t.alternativa!=="boolean"||!lista(t.notas,6,s=>texto(s,5000))||
       !lista(t.entregas,6,(x,i)=>x===null||x&&fechaValida(x.fecha)&&texto(x.texto,5000)&&x.texto.trim()&&
         (i!==5||lista(x.replicas,3,s=>texto(s,1500))&&lista(x.orales,3,b=>typeof b==="boolean")&&completo(x)))||
       !lista(t.replicas,3,s=>texto(s,1500))||!lista(t.orales,3,b=>typeof b==="boolean")||
       !lista(t.rubrica,6,n=>n===null||Number.isInteger(n)&&n>=0&&n<=4)){
      omitidos++;continue;
    }
    const {inicio,duracion,alternativa,notas,replicas,orales,rubrica}=t;
    const entregas=t.entregas.map((e,i)=>e&&{fecha:e.fecha,texto:e.texto,...(i===5?{replicas:e.replicas,orales:e.orales}:{})});
    const calidad=validarCalidad(t,fechaValida);
    omitidos+=calidad.omitidos;
    validos[id]={...calidad.extras,inicio,duracion,alternativa,notas,entregas,replicas,orales,rubrica};
  }
  return {validos,omitidos};
}

export function proximos(trabajos={},borradores={},hoy=hoyISO()){
  return lineas.flatMap(id=>{
    const t=proyecto(id,trabajos,borradores);
    if(!t.inicio&&!t.notas.some(Boolean)&&!t.replicas.some(Boolean)&&!t.orales.some(Boolean))return [];
    const i=hitos.findIndex((_,j)=>!alDia(t,j));
    if(i===-1)return puntuacion(t)===null?[{id,nombre:"Autoevaluación",fecha:null,i:6}]:[];
    return [{id,i,...calendario(t,hoy)[i]}];
  }).sort((a,b)=>(a.fecha||"9999").localeCompare(b.fecha||"9999"));
}

export function exportarTFG(tema,t,analisis){
  const n=puntuacion(t);
  const citas=calendario(t);
  return [tema.titulo,tema.objetivo,tema.fuente,...tema.fuentes.map(([k,url])=>k+" · "+url),
    "Método de referencia",tema.metodo,...analisis.map((a,i)=>[tema.opciones[i],...tema.medidas.map((m,j)=>m+" · "+a.valores[j].toFixed(6))].join("\n")),
    "Calendario y memoria · "+(t.inicio?t.duracion+" semanas":"sin fechas"),
    ...hitos.flatMap((h,i)=>{
      const e=t.entregas[i],f=citas[i].fecha;
      return [(i+1)+". "+h+" · "+citas[i].estado+(f?" · Plazo "+fechaES(f):""),t.notas[i]||"Sin redactar",
        ...(e?["Entrega local del "+fechaES(e.fecha),...(e.texto!==t.notas[i]?[e.texto]:[]),
          ...(i===5&&!alDia(t,i)?clases.map((k,j)=>k+" · "+(e.orales[j]?"Oral. ":"")+e.replicas[j]):[])]:[])];
    }),
    ...resumenCalidad(t),
    "Tribunal",...tema.tribunal.flatMap(([p],i)=>[p,...(t.orales[i]?["Exposición oral completada sin transcripción."]:[]),t.replicas[i]||"Sin texto"]),
    "Rúbrica orientativa",...hitos.map((h,i)=>h+" · "+(t.rubrica[i]===null?"Sin valorar":(pesos[i]*t.rubrica[i]/4)+" de "+pesos[i])),
    n===null?"Autoevaluación pendiente":"Autoevaluación · "+n+"/100"].join("\n\n");
}
