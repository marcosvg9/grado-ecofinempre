import {hoyISO,sumarDias} from "./repaso.js";
import {pendientes} from "./refuerzo.js";
import {proximos,fechaES} from "./tfg.js";
import {TEMAS} from "./datos/temario.js";
import {recomendar} from "./practica.js";
import {agotado} from "./evaluacion.js";

export const tiempos=[10,25,50,90];
const objetivo={
  10:"Identifica una cifra clave y explica en voz alta qué mide.",
  25:"Resuelve un cálculo y resume su interpretación en tres líneas.",
  50:"Contrasta un supuesto y redacta una conclusión con su principal límite.",
  90:"Reproduce el análisis, comprueba los resultados y ensaya una defensa breve."
};
export function propuestas({estado,minutos,trabajos=[],paso,cola=0,ahora=Date.now()}){
  const hoy=hoyISO(new Date(ahora)),lista=[];
  const poner=(titulo,motivo,url,accion,prioridad="sesión")=>{
    if(!lista.some(a=>a.url===url))lista.push({titulo,motivo,url,accion,prioridad});
  };
  const examen=estado.examenes?.[0];
  if(examen?.fin===null&&examen.limite&&!agotado(examen,ahora))
    poner("Tu examen sigue en marcha","El reloj sigue corriendo aunque cambies de actividad. Termina el intento antes de empezar otra tarea.","#/examen/intento/"+examen.inicio,"Continuar examen","reloj");
  const hito=proximos(estado.tfg,estado.borradores,hoy)[0];
  if(hito?.fecha&&hito.fecha<=sumarDias(hoy,7)){
    const cuando=hito.fecha<hoy?"El plazo pasó el "+fechaES(hito.fecha):hito.fecha===hoy?"La entrega es hoy":"La entrega es el "+fechaES(hito.fecha);
    const destino="#/laboratorio/tfg/"+hito.id;
    const tema=trabajos.find(t=>t.url===destino)?.titulo;
    poner("TFG · "+(tema||hito.nombre),cuando+". "+(tema?hito.nombre+" · ":"")+objetivo[minutos],destino,"Retomar entrega","plazo");
  }
  for(const t of trabajos.filter(t=>t.tipo==="Recorrido"&&t.transferencia))
    poner(t.titulo,"Han pasado siete días desde tu entrega. "+t.paso+".",t.url,"Abrir segunda prueba","plazo");
  const ronda=estado.refuerzo?.ronda;
  if(ronda&&ronda.pos<ronda.items.length)
    poner("Continúa tu práctica","Vas por la pregunta "+(ronda.pos+1)+" de "+ronda.items.length+". Explica el razonamiento antes de ver la respuesta.","#/refuerzo/sesion","Continuar práctica","errores");
  const error=pendientes(estado.refuerzo,hoy).find(e=>["comprobar","corregir"].includes(e.fase));
  if(error)poner("Refuerza "+error.codigo+" · "+(TEMAS.find(t=>t.codigo===error.codigo)?.t||"Pregunta pendiente"),
    (error.fase==="comprobar"?"Ya lo corregiste. Comprueba si lo recuerdas. ":"Hay un error pendiente de corrección. ")+objetivo[minutos],"#/refuerzo","Abrir mis errores","errores");
  if(paso)poner(TEMAS.find(t=>t.codigo===paso.codigo)?.t||paso.codigo,
    "Tu itinerario · "+paso.motivo+". "+objetivo[minutos],"#/"+paso.tipo+"/"+paso.codigo,"Seguir mi ruta","ruta");
  const trabajo=trabajos.find(t=>!t.espera&&t.fase!=="Terminados");
  if(trabajo)poner(trabajo.titulo,"Siguiente paso · "+trabajo.paso+". "+objetivo[minutos],trabajo.url,"Retomar trabajo");
  const caso=recomendar(estado.practicas||{},hoy);
  const corta=()=>{
    if(cola)poner("Recupera lo estudiado","Tienes "+cola+" preguntas preparadas. Responde tres sin mirar los apuntes y explica una de ellas.","#/repaso","Empezar repaso");
    if(!estado.aula?.prueba?.fin)poner("Encuentra tu punto de partida","Ocho preguntas para elegir qué temas reforzar. Razona una respuesta en voz alta.","#/diagnostico","Abrir diagnóstico");
    poner("Empleo y horas trabajadas","Escucha el repaso y explica por qué las personas y los puestos de trabajo pueden crecer a ritmos distintos.","#/multimedia/10.15","Escuchar el repaso");
  };
  const practica=()=>poner(caso.titulo,caso.objetivo+" Resuelve el caso y explica qué supuesto cambiaría tu respuesta.","#/laboratorio/"+caso.id,"Resolver la práctica");
  const encargo=()=>poner("Reconstruye el cierre trimestral","Trabaja con dos publicaciones de la CNTR. Identifica una revisión, calcula su tamaño y defiende el titular.","#/laboratorio/datos/cierre","Abrir el cierre");
  const estudio=()=>poner("Audita una previsión del PIB","Comprueba qué datos estaban publicados al emitir la previsión. Reproduce el cálculo en R o Python y explica el error.","#/laboratorio/investigacion/nowcasting","Empezar el estudio");
  const alternativas={10:[corta,practica],25:[practica,corta],50:[encargo,practica],90:[estudio,encargo]};
  for(const agregar of alternativas[minutos])agregar();
  return lista;
}
