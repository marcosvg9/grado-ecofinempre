import {hoyISO,sumarDias} from "./repaso.js";
import {competencias,porTema} from "./competencias.js";
import {PRERREQUISITOS} from "./datos/grafo.js";
import {ordenTopologico} from "./ruta.js";

const {orden}=ordenTopologico(PRERREQUISITOS);
const dia=f=>typeof f==="string"&&/^[1-9]\d{3}-\d\d-\d\d$/.test(f)&&Number.isFinite(Date.parse(f))&&new Date(f).toISOString().slice(0,10)===f;

export function validarCurso(c){
  if(!c||!dia(c.inicio)||c.inicio>="9999"||![1,2,3,4,5].includes(c.ritmo)||
    !Array.isArray(c.codigos)||!c.codigos.length||c.codigos.length>20*c.ritmo)return null;
  const ids=new Set(c.codigos);
  const lista=orden.filter(id=>ids.has(id));
  if(lista.length!==c.codigos.length||lista.some((id,i)=>id!==c.codigos[i]))return null;
  return {inicio:c.inicio,ritmo:c.ritmo,codigos:lista};
}

export function prepararCurso(estudiados,inicio,ritmo){
  return validarCurso({inicio,ritmo,codigos:orden.filter(c=>!estudiados[c]).slice(0,20*ritmo)});
}

export function calendario(curso,estudiados){
  if(!curso)return [];
  const {inicio,ritmo,codigos}=curso;
  const semanas=[];
  for(let i=0;i<20;i++){
    const temas=codigos.slice(i*ritmo,(i+1)*ritmo);
    if(!temas.length)break;
    const agregar=(tipo,lista)=>semanas.push({tipo,lista,numero:semanas.length+1,semestre:i<10?1:2,
      desde:sumarDias(inicio,semanas.length*7),hasta:sumarDias(inicio,semanas.length*7+6),
      leidas:lista.filter(c=>estudiados[c]).length});
    agregar("Estudio",temas);
    if(i%5===4||(i+1)*ritmo>=codigos.length){
      agregar(i%10===9?"Defensa":"Repaso",codigos.slice((i-i%5)*ritmo,(i+1)*ritmo));
    }
  }
  return semanas;
}

export function registros(estado,hoy=hoyISO()){
  const filas=[];
  const incluir=(fecha,id,tipo,ref="")=>{
    if(dia(fecha)&&fecha<=hoy&&(id||tipo==="Examen"))filas.push({fecha,id,tipo,ref});
  };
  for(const [c,f] of Object.entries(estado.estudiados||{}))incluir(f,porTema.get(c)?.id,"Lectura",c);
  for(const [c,v] of Object.entries(estado.casos||{}))incluir(v.logro,porTema.get(c.split("#")[0])?.id,"Caso autónomo",c);
  for(const t of estado.tutor||[])incluir(t.fecha,t.id,t.acierto?(t.pista?"Acierto con pista":"Acierto autónomo"):(t.pista?"Error con pista":"Error sin pista"));
  for(const e of estado.examenes||[])if(e.fin)incluir(hoyISO(new Date(e.fin)),null,"Examen",e.bloque?"Bloque "+e.bloque:"General");
  return filas.sort((a,b)=>a.fecha.localeCompare(b.fecha));
}

export function balanceMes(filas,mes){
  const datos=filas.filter(f=>f.fecha.slice(0,7)===mes);
  const contar=(lista,tipo)=>lista.filter(x=>x.tipo===tipo).length;
  const grupos=competencias.map(({id,nombre})=>{
    const g=datos.filter(x=>x.id===id);
    const lecturas=contar(g,"Lectura"),casos=contar(g,"Caso autónomo");
    return {id,nombre,lecturas,casos,autonomos:contar(g,"Acierto autónomo"),intentos:g.length-lecturas-casos};
  }).filter(g=>g.lecturas+g.casos+g.intentos);
  return {datos,grupos,dias:new Set(datos.map(f=>f.fecha)).size,examenes:contar(datos,"Examen"),
    lecturas:contar(datos,"Lectura"),casos:contar(datos,"Caso autónomo")};
}

// Un recordatorio de día completo al inicio de cada semana. Sin alarmas.
export function agenda(semanas,ahora=new Date()){
  const marca=ahora.toISOString().slice(0,19).replace(/[-:]/g,"")+"Z";
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Grado//Curso ES//ES",
    ...semanas.flatMap(s=>[
      "BEGIN:VEVENT","UID:grado-"+s.desde+"-"+s.numero+"@marcosvg9.github.io",
      "DTSTAMP:"+marca,"DTSTART;VALUE=DATE:"+s.desde.replaceAll("-",""),
      "SUMMARY:Grado S"+s.semestre+" - Semana "+s.numero+" - "+s.tipo,
      "DESCRIPTION:Fichas "+s.lista.join(" ").replace(/(.{1,50})( |$)/g,"$1\r\n  ").trimEnd(),
      "END:VEVENT"
    ]),"END:VCALENDAR",""].join("\r\n");
}
