import {validaRobustez} from "./disenoEstadistico.js";
import {opciones,validaMetodos} from "./opcionesMetodos.js";
import {validoCierre} from "./motorCierre.js";
import {validaBenchmark} from "./configBenchmark.js";
import {validarCurso} from "./curso.js";
import {validarTutor} from "./tutor.js";
import {validarCampus} from "./miCampus.js";
import {validarPodcast} from "./podcast.js";
import {validaTaller} from "./opcionesTaller.js";
import {fuentes} from "./datos/fuentesCasos.js";
import {validarTaller} from "./notasEdiciones.js";
import {validaModelo} from "./nowcasting.js";
import {archivo} from "./avanzado/mesaPIB.js";
import {validarMedios} from "./multimedia.js";
import {validarCasos} from "./competencias.js";
import {validarRefuerzo} from "./refuerzo.js";
import {validarAula} from "./aula.js";
/* Persistencia del progreso en el navegador.
   Una sola clave con todo el estado, para evitar escrituras dispersas. */

import {hoyISO} from "./repaso.js";
import {BLOQUES,TEMAS} from "./datos/temario.js";
import {validarProyectos,validarEdiciones} from "./trabajos.js";
import {validarEspecializaciones} from "./especializaciones.js";
import {validarRecorridos} from "./recorridos.js";
import {validarCarpeta} from "./evidencias.js";
import {validarTFG} from "./tfg.js";
import {validarIntegradores} from "./registroIntegradores.js";
import {validarExamenes} from "./evaluacion.js";
import {TALLER} from "./coyuntura.js";
import {esEscenario} from "./arlanza.js";
import {porItinerario} from "./itinerarios.js";
import { porId } from "./practica.js";

const CLAVE = "grado-autodidacta:v1";

const fechasArchivo=new Set(archivo.flatMap(f=>[f.fechaICM,f.fechaIPI,f.fechaAvance,f.fechaPosterior]));
function validarInvestigacion(id,x){
  if(typeof x!=="string"||!x.length||x.length>2000)return false;
  if(id==="inv-mesa-robustez")return validaRobustez(x);
  if(id==="inv-mesa-referencia")return validaMetodos("mesa",x);
  if(id==="inv-recesiones-regimenes")return /^(1|2|5|10)\|(0|5|[1-9][05])\|[01]$/.test(x);
  if(id==="inv-recesiones-prueba")return /^(1|2|5|10)\|[01]$/.test(x);
  const prefijo="inv-nowcasting-prevision-";
  if(id.startsWith(prefijo))return validaModelo(id.slice(prefijo.length))&&/^-?\d{1,2}(?:\.\d{1,4})?$/.test(x);
  const m=/^inv-(minimo|formacion|pib|nowcasting|ajuste|conciliacion|benchmarking|cierre|metodos|conjunto|fabrica|duracion|banca|reformairpf|recesiones|fusiones|bvar|monetario|estructural|espacial|sintetico|desigualdad|mesa|curva|turismo|revisiones|anticipacion|incertidumbre)-(nota[0-2]|valor[01]|lista|modelo)$/.exec(id);
  if(!m)return false;
  const [,caso,campo]=m;
  if(campo.startsWith("nota"))return true;
  if(campo.startsWith("valor"))return x.length<=24;
  if(campo==="lista")return /^[01]{4}$/.test(x);
  if(caso==="anticipacion"||caso==="incertidumbre")return validaTaller(caso,x);
  if(Object.hasOwn(opciones,caso))return validaMetodos(caso,x);
  if(caso==="cierre")return validoCierre(x);
  if(caso==="benchmarking")return validaBenchmark(x);
  if(caso==="ajuste")return /^[012]\|[01]\|[124]\|(?:[0-9]|1[0-9]|2[0-2])$/.test(x);
  if(caso==="conciliacion")return /^(?:0\|0|1\|(?:0|50|90))\|(?:1|4|16)\|(?:[0-9]|1[01])$/.test(x);
  if(caso==="nowcasting")return validaModelo(x);
  if(caso==="minimo")return /^(panel|cero|disponibles)\|(?:[05]|[1-9][05]|100)$/.test(x);
  if(caso==="formacion")return /^(re74|re75|re78|cambio)\|(comun|separada)$/.test(x);
  return fechasArchivo.has(x.slice(0,10))&&/^\d{4}-\d{2}-\d{2}\|[3-6]$/.test(x);
}

const codigos=new Set(TEMAS.map(t=>t.codigo));
function validarBorradores(datos){
  const validos={};
  let omitidos=0;
  if(!esObjeto(datos))return {validos,omitidos:1};
  for(const [id,texto] of Object.entries(datos)){
    if(typeof texto==="string"&&(
      (/^consejo-(telefonica|santander)-nota$/.test(id)&&texto.length>0&&texto.length<=3000)||
      (/^consejo-(telefonica|santander)-voto$/.test(id)&&/^[012]$/.test(texto))||
      (/^pge-nota-([1-9]|1[0-4])$/.test(id)&&texto.length>0&&texto.length<=5000)||
      (/^pge-leido-([1-9]|1[0-4])$/.test(id)&&texto==="1")||
      (id==="pge-test"&&/^[012-]{14}$/.test(texto))||
      (/^caso-[a-z]+-(lecturas|prueba|hipotesis)$/.test(id)&&id.split("-")[1]!=="svb"&&Object.hasOwn(fuentes,id.split("-")[1])&&
        (id.endsWith("-lecturas")?/^[01]{10}$/.test(texto):id.endsWith("-prueba")?/^[012-]{2}[0123-]{3}$/.test(texto):texto.length>0&&texto.length<=5000))||
      (id==="caso-svb-alerta"&&texto.length>0&&texto.length<=5000)||
      (id==="caso-svb-lecturas"&&/^[01]{10}$/.test(texto))||
      (id==="caso-svb-examen"&&/^[012-]{6}$/.test(texto))||
      (/^caso-[a-z]+-(nota|test|fin)$/.test(id)&&Object.hasOwn(fuentes,id.split("-")[1])&&
        (id.endsWith("-nota")?texto.length>0&&texto.length<=5000:id.endsWith("-fin")?texto==="1":/^[012]$/.test(texto)))||
      (/^nike-nota-([1-9]|10)$/.test(id)&&texto.length>0&&texto.length<=5000)||
      (/^nike-leido-([1-9]|10)$/.test(id)&&texto==="1")||
      (id==="nike-test"&&/^[012-]{8}$/.test(texto))||
      (/^audio-consejo-[12]$/.test(id)&&texto.length>0&&texto.length<=1200)||
      validarTaller(id,texto)||
      (id.startsWith("inv-")&&validarInvestigacion(id,texto))||
      (/^mag-(?:pib-[0-3]|(?:tipos|consejo|riesgos)-[0-2])$/.test(id)&&/^[012]$/.test(texto))||
      (/^sim-(bce|airef|cnmc|supervision|direccion|fondo)-pasos$/.test(id)&&/^[012]{1,5}$/.test(texto))||
      (/^sim-(bce|airef|cnmc|supervision|direccion|fondo)-nota-[0-4]$/.test(id)&&texto.length>0&&texto.length<=500)||
      (/^sim-(tesoreria|cartera|politicas)-pasos$/.test(id)&&/^[012]{1,3}$/.test(texto))||
      (/^sim-(tesoreria|cartera|politicas)-nota-[0-2]$/.test(id)&&texto.length>0&&texto.length<=500)||
      (id==="comite-votos"&&/^[smb]{1,3}$/.test(texto))||
      (/^comite-nota-[0-2]$/.test(id)&&texto.length>0&&texto.length<=500)
    )){
      validos[id]=texto;
      continue;
    }
    if(/^(?:tfg-[0-5]|integrador-(?:[0-5]|nota))$/.test(id)&&typeof texto==="string"&&texto.length>0&&texto.length<=(id.startsWith("tfg-")?5000:id.endsWith("nota")?1800:24)){
      validos[id]=texto;
      continue;
    }
    if(/^cierre-\d{4}T[1-4]$/.test(id)&&typeof texto==="string"&&texto.length>0&&texto.length<=1200){
      validos[id]=texto;
      continue;
    }
    const [codigo]=id.split("#");
    if(codigos.has(codigo) && /^\d{1,2}\.\d{2}#(?:\d{1,2}|s[0-2]\.\d{1,2})$/.test(id)
        && typeof texto==="string" && texto.length)validos[id]=texto;
    else omitidos++;
  }
  return {validos,omitidos};
}

export function editarBorrador(estado,id,texto){
  const copia={...estado},borradores={...estado.borradores};
  if(texto)borradores[id]=texto;
  else delete borradores[id];
  if(Object.keys(borradores).length)copia.borradores=borradores;
  else delete copia.borradores;
  return copia;
}

export function leerProgreso() {
  try {
    const bruto = localStorage.getItem(CLAVE);
    const base = { estudiados: {}, notas: {}, repaso: {} };
    if(!bruto)return base;
    const estado={ ...base, ...JSON.parse(bruto) };
    if("carpeta" in estado){
      const limpia=validarCarpeta(estado.carpeta);
      if(limpia)estado.carpeta=limpia;
      else delete estado.carpeta;
    }
    if("curso" in estado)estado.curso=validarCurso(estado.curso);
    if("tutor" in estado)estado.tutor=validarTutor(estado.tutor);
    if("especializaciones" in estado)estado.especializaciones=validarEspecializaciones(estado.especializaciones).validos;
    if("campus" in estado)estado.campus=validarCampus(estado.campus).campus;
    if("podcast" in estado)estado.podcast=validarPodcast(estado.podcast).podcast;
    if("medios" in estado)estado.medios=validarMedios(estado.medios).validos;
    if("casos" in estado)estado.casos=validarCasos(estado.casos).validos;
    if("refuerzo" in estado)estado.refuerzo=validarRefuerzo(estado.refuerzo).refuerzo;
    if("aula" in estado)estado.aula=validarAula(estado.aula);
    if("borradores" in estado){
      const {validos}=validarBorradores(estado.borradores);
      if(Object.keys(validos).length)estado.borradores=validos;
      else delete estado.borradores;
    }
    if("recorridos" in estado)estado.recorridos=validarRecorridos(estado.recorridos).validos;
    if("proyectos" in estado)estado.proyectos=validarProyectos(estado.proyectos).validos;
    if("ediciones" in estado)estado.ediciones=validarEdiciones(estado.ediciones);
    if("tfg" in estado){
      const {validos}=validarTFG(estado.tfg);
      if(Object.keys(validos).length)estado.tfg=validos;
      else delete estado.tfg;
    }
    if("integradores" in estado){
      const {validos}=validarIntegradores(estado.integradores);
      if(Object.keys(validos).length)estado.integradores=validos;
      else delete estado.integradores;
    }
    if("examenes" in estado){
      const {validos}=validarExamenes(estado.examenes);
      if(validos.length)estado.examenes=validos;
      else delete estado.examenes;
    }
    // Las decisiones pueden haber quedado a medio guardar en una versión anterior.
    if("empresa" in estado || "perfil" in estado || "talleres" in estado || "avanzados" in estado){
      const leidos=validarProgreso(bruto).estado;
      if(leidos?.empresa)estado.empresa=leidos.empresa;
      else delete estado.empresa;
      if(leidos?.perfil)estado.perfil=leidos.perfil;
      else delete estado.perfil;
      if(leidos?.talleres)estado.talleres=leidos.talleres;
      else delete estado.talleres;
      if(leidos?.avanzados)estado.avanzados=leidos.avanzados;
      else delete estado.avanzados;
    }
    return estado;
  } catch (e) {
    // Modo privado o almacenamiento deshabilitado: se sigue en memoria.
    return { estudiados: {}, notas: {}, repaso: {} };
  }
}

// Una pestaña antigua no debe sobrescribir el progreso de otra al volver a escribir.
export function abrirGuardado(){
  let ultima;
  try{ultima=localStorage.getItem(CLAVE);}catch{}
  return estado=>{
    try{
      const actual=localStorage.getItem(CLAVE);
      const nueva=JSON.stringify(estado);
      if(actual!==ultima&&actual!==nueva)return "otra";
      if(actual!==nueva)localStorage.setItem(CLAVE,nueva);
      ultima=nueva;
      return false;
    }catch{return "espacio";}
  };
}
export function guardarProgreso(estado) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
    return true;
  } catch (e) {
    return false;
  }
}

/* Exportar e importar permiten llevarse el progreso a otro ordenador
   sin depender de ningún servidor. El progreso vive solo en este navegador:
   si se limpian los datos del sitio, se pierde. El archivo exportado es la
   única copia de seguridad que existe, así que tiene que poder volver. */
export function exportarProgreso(estado) {
  const blob = new Blob([JSON.stringify(estado, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `progreso-${hoyISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/* El archivo lo elige la persona y podría estar corrupto, ser de otra
   aplicación o venir de una versión futura. Se valida entero antes de
   devolver nada, y se descarta en silencio lo que no encaje en lugar de
   dejar entrar basura al almacenamiento.

   Devuelve { ok, estado, resumen } o { ok: false, error }. */

const CODIGO = /^\d{1,2}\.\d{2}$/;
const FECHA = /^\d{4}-\d{2}-\d{2}$/;

const esObjeto = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

export function validarProgreso(bruto) {
  let datos;
  try {
    datos = JSON.parse(bruto);
  } catch (e) {
    return { ok: false, error: "El archivo no es JSON válido." };
  }
  if (!esObjeto(datos)) return { ok: false, error: "El archivo no contiene un objeto de progreso." };
  if (!esObjeto(datos.estudiados) && !esObjeto(datos.repaso)) {
    return { ok: false, error: "No parece un progreso de esta aplicación: faltan «estudiados» y «repaso»." };
  }

  const estudiados = {};
  let descartados = 0;
  for (const [codigo, fecha] of Object.entries(datos.estudiados || {})) {
    if (CODIGO.test(codigo) && typeof fecha === "string" && FECHA.test(fecha)) estudiados[codigo] = fecha;
    else descartados++;
  }

  /* De cada entrada de repaso solo se aceptan los campos conocidos y con el
     tipo correcto; «paso» se acota para que un valor absurdo no rompa el
     calendario al indexar la tabla de intervalos. */
  const repaso = {};
  for (const [id, e] of Object.entries(datos.repaso || {})) {
    if (!esObjeto(e) || typeof e.prox !== "string" || !FECHA.test(e.prox)) { descartados++; continue; }
    repaso[id] = {
      paso: Number.isInteger(e.paso) && e.paso >= 0 ? Math.min(e.paso, 20) : 0,
      prox: e.prox,
      fallos: Number.isInteger(e.fallos) && e.fallos >= 0 ? e.fallos : 0,
      vistas: Number.isInteger(e.vistas) && e.vistas >= 0 ? e.vistas : 0,
      ultima: typeof e.ultima === "string" && FECHA.test(e.ultima) ? e.ultima : e.prox,
    };
  }

  const notas = {};
  for (const [codigo, texto] of Object.entries(datos.notas || {})) {
    if (CODIGO.test(codigo) && typeof texto === "string") notas[codigo] = texto;
    else descartados++;
  }

  const practicas = {};
  const fechaValida = f => typeof f==="string" && FECHA.test(f) && f<"9999-01-01" &&
    Number.isFinite(Date.parse(f)) && new Date(f).toISOString().slice(0,10)===f;
  for (const [codigo, h] of Object.entries(datos.practicas || {})) {
    if (!Object.hasOwn(porId,codigo) || !esObjeto(h) || !fechaValida(h.ultima) ||
        !["acierto","ayuda","error"].includes(h.resultado) ||
        (h.resultado==="acierto" ? !fechaValida(h.inicio)||h.inicio>h.ultima : h.inicio!==null) ||
        !Number.isSafeInteger(h.intentos) || h.intentos<1 ||
        !Number.isSafeInteger(h.aciertos) || h.aciertos<0 || h.aciertos>h.intentos ||
        (h.inicio && h.aciertos < (h.inicio===h.ultima?1:2))) { descartados++; continue; }
    const {intentos,aciertos,ultima,inicio,resultado}=h;
    practicas[codigo]={intentos,aciertos,ultima,inicio,resultado};
  }
  const extras={};
  if("recorridos" in datos){
    const {validos,omitidos}=validarRecorridos(datos.recorridos);
    if(Object.keys(validos).length)extras.recorridos=validos;
    descartados+=omitidos;
  }
  if("proyectos" in datos){
    const {validos,omitidos}=validarProyectos(datos.proyectos);
    if(Object.keys(validos).length)extras.proyectos=validos;
    descartados+=omitidos;
  }
  if("ediciones" in datos){
    const fechas=validarEdiciones(datos.ediciones);
    descartados+=esObjeto(datos.ediciones)?Object.keys(datos.ediciones).length-Object.keys(fechas).length:1;
    if(Object.keys(fechas).length)extras.ediciones=fechas;
  }
  if("curso" in datos){
    const curso=validarCurso(datos.curso);
    if(curso)extras.curso=curso;
    else descartados++;
  }
  if("tutor" in datos){
    const tutor=validarTutor(datos.tutor);
    if(tutor.length)extras.tutor=tutor;
    descartados+=Array.isArray(datos.tutor)?datos.tutor.length-tutor.length:1;
  }
  if("especializaciones" in datos){
    const {validos,omitidos}=validarEspecializaciones(datos.especializaciones);
    if(Object.keys(validos).length)extras.especializaciones=validos;
    descartados+=omitidos;
  }
  if("campus" in datos){
    const {campus,omitidos}=validarCampus(datos.campus);
    if(campus)extras.campus=campus;
    descartados+=omitidos;
  }
  if("podcast" in datos){
    const {podcast,omitidos}=validarPodcast(datos.podcast);
    if(podcast&&(podcast.listas.length||podcast.velocidad!==1))extras.podcast=podcast;
    descartados+=omitidos;
  }
  if("medios" in datos){
    const {validos,omitidos}=validarMedios(datos.medios);
    if(Object.keys(validos).length)extras.medios=validos;
    descartados+=omitidos;
  }
  if("casos" in datos){
    const {validos,omitidos}=validarCasos(datos.casos);
    if(Object.keys(validos).length)extras.casos=validos;
    descartados+=omitidos;
  }
  if("refuerzo" in datos){
    const revision=validarRefuerzo(datos.refuerzo);
    descartados+=revision.descartados;
    const r=revision.refuerzo;
    if(r&&(Object.keys(r.errores).length||r.ronda||r.cierre))extras.refuerzo=r;
  }
  if("aula" in datos){
    const aula=validarAula(datos.aula);
    if(Object.keys(aula).length)extras.aula=aula;
    if(!extras.aula||datos.aula.escrito&&!aula.escrito||datos.aula.prueba&&!aula.prueba)descartados++;
  }
  if("borradores" in datos){
    const {validos,omitidos}=validarBorradores(datos.borradores);
    descartados+=omitidos;
    if(Object.keys(validos).length)extras.borradores=validos;
  }
  if("carpeta" in datos){
    const c=validarCarpeta(datos.carpeta);
    if(c)extras.carpeta=c;
    else descartados++;
  }
  if("tfg" in datos){
    const {validos,omitidos}=validarTFG(datos.tfg);
    if(Object.keys(validos).length)extras.tfg=validos;
    descartados+=omitidos;
  }
  if("integradores" in datos){
    const {validos,omitidos}=validarIntegradores(datos.integradores);
    if(Object.keys(validos).length)extras.integradores=validos;
    descartados+=omitidos;
  }
  if ("examenes" in datos) {
    const revision=validarExamenes(datos.examenes);
    descartados+=revision.descartados;
    if(revision.validos.length)extras.examenes=revision.validos;
  }
  for(const grupo of ["talleres","avanzados"]){
    if(!(grupo in datos))continue;
    const talleres={};
    if(!esObjeto(datos[grupo]))descartados++;
    else for(const [id,h] of Object.entries(datos[grupo])){
      const reconocido=grupo==="talleres"?Object.hasOwn(TALLER,id):BLOQUES.some(b=>b.area==="avance"&&String(b.id)===id);
      if(!reconocido||!esObjeto(h)||!fechaValida(h.fecha)||
         !Number.isSafeInteger(h.intentos)||h.intentos<1||
         !Number.isInteger(h.ultimo)||!Number.isInteger(h.mejor)||
         h.ultimo<0||h.mejor>4||h.ultimo>h.mejor||(h.intentos===1&&h.mejor!==h.ultimo)){
        descartados++;continue;
      }
      const {intentos,ultimo,mejor,fecha}=h;
      talleres[id]={intentos,ultimo,mejor,fecha};
    }
    if(Object.keys(talleres).length)extras[grupo]=talleres;
  }
  if ("empresa" in datos) {
    if(esEscenario(datos.empresa))extras.empresa=datos.empresa;
    else descartados++;
  }
  if ("perfil" in datos) {
    const resultados={};
    const perfil=datos.perfil;
    if(esObjeto(perfil?.resultados)){
      for(const [id,r] of Object.entries(perfil.resultados)){
        if(!Object.hasOwn(porItinerario,id) || !fechaValida(r?.fecha) ||
           !Array.isArray(r.puntos) || r.puntos.length!==3 ||
           !r.puntos.every(n=>Number.isInteger(n) && n>=0 && n<=2)){
          descartados++;continue;
        }
        resultados[id]={puntos:r.puntos,fecha:r.fecha};
      }
    }
    const ids=Object.keys(resultados);
    if(ids.length){
      const activo=typeof perfil.activo==="string" && ids.includes(perfil.activo)?perfil.activo:ids[0];
      extras.perfil={activo,resultados};
    } else descartados++;
  }
  const conPracticas=Object.keys(practicas).length>0;
  const nEst = Object.keys(estudiados).length;
  const nRep = Object.keys(repaso).length;
  if (!nEst && !nRep && !extras.borradores && !extras.carpeta && !conPracticas && !extras.empresa && !extras.perfil && !extras.talleres && !extras.avanzados && !extras.recorridos && !extras.proyectos && !extras.tfg && !extras.integradores && !extras.examenes && !extras.aula && !extras.refuerzo && !extras.casos && !extras.medios && !extras.especializaciones && !extras.campus && !extras.podcast && !extras.tutor && !extras.curso) return { ok: false, error: "El archivo no contiene ningún progreso aprovechable." };

  return { ok: true, estado: { estudiados, notas, repaso, ...extras, ...(conPracticas ? { practicas } : {}) }, resumen: { estudiados: nEst, repaso: nRep, descartados } };
}

/* Lee un File del selector y lo valida. No toca el almacenamiento: quien
   llama decide si aplicarlo, porque importar sustituye lo que hubiera. */
export function leerArchivoProgreso(archivo) {
  return new Promise((resolve) => {
    if (!archivo) return resolve({ ok: false, error: "No se ha seleccionado ningún archivo." });
    const lector = new FileReader();
    lector.onload = () => resolve(validarProgreso(String(lector.result)));
    lector.onerror = () => resolve({ ok: false, error: "No se ha podido leer el archivo." });
    lector.readAsText(archivo);
  });
}
