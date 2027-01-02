import {colecciones} from "./radioEconomia.js";
import {fuentes} from "./datos/fuentesCasos.js";
import {periodos} from "./avanzado/mesaPIB.js";
import {codigos} from "./multimedia.js";
import {competencias,porTema} from "./competencias.js";
import {BLOQUES,TEMAS} from "./datos/temario.js";
const ids=new Set(BLOQUES.map(b=>b.id));

/* Enrutado por hash, sin dependencias.

     #/                el inicio
     #/plan            el plan
     #/bloque/5        el índice de un bloque
     #/ficha/5.02      una ficha
     #/repaso          el repaso espaciado
     #/ruta            la ruta de estudio
     #/progreso        el panel de resultados
     #/examen          el examen general
     #/examen/5        el examen del bloque 5
     #/examen/intento/ID un intento guardado
     #/buscar?consulta la búsqueda

   Se separa de App.jsx por una razón concreta: es la única pieza de la
   aplicación que traduce texto de fuera —lo que haya escrito alguien en la
   barra de direcciones— a estado interno, y eso conviene poder probarlo sin
   navegador. Una función pura de cadena a objeto.

   Todo lo que no reconoce cae en el inicio. Es deliberado: un hash roto,
   pegado a medias o de una versión anterior debe llevar a algún sitio
   utilizable, nunca a una pantalla en blanco. */

export function parsearRuta(hash) {
  const h = String(hash || "").replace(/^#\/?/, "");

  if(["multimedia/clase/consejo","multimedia/clase/riesgos","multimedia/clase/pib","multimedia/clase/tipos"].includes(h))return {vista:"multimedia",clase:h.split("/")[2]};
  if(h.startsWith("multimedia/")&&Object.hasOwn(colecciones,h.slice(11)))return {vista:"multimedia",serie:h.slice(11)};
  if(h==="multimedia/causal")return {vista:"multimedia",causa:true};
  if(h==="multimedia/listas")return {vista:"multimedia",listas:true};
  if(h==="multimedia/otros")return {vista:"multimedia",otros:true};
  if(h==="multimedia/empresa")return {vista:"multimedia",empresa:true};
  if(h==="multimedia")return {vista:"multimedia"};
  if(h.startsWith("multimedia/")&&codigos.includes(h.slice(11)))return {vista:"multimedia",episodio:h.slice(11)};
  if(h==="colecciones"||h==="mapa")return {vista:h};
  if(h.startsWith("mapa/")&&porTema.has(h.slice(5)))return {vista:"mapa",codigo:h.slice(5)};
  if(h==="competencias")return {vista:"competencias"};
  if(h.startsWith("competencias/")&&competencias.some(c=>c.id===h.slice(13)))return {vista:"competencias",grupo:h.slice(13)};
  const foco=/^(repaso|practicar)\/(\d{1,2}\.\d{2})$/.exec(h);
  if(foco&&porTema.has(foco[2]))return foco[1]==="repaso"?{vista:"repaso",foco:foco[2]}:{vista:"ficha",codigo:foco[2],practicar:true};
  if(h==="refuerzo"||h==="refuerzo/sesion")return {vista:"refuerzo",sesion:h.endsWith("/sesion")};
  if(h.startsWith("reto/")&&TEMAS.some(t=>t.codigo===h.slice(5)))return {vista:"refuerzo",tema:h.slice(5)};
  if (["diagnostico","desarrollo","ajustes","tutor"].includes(h)) return {vista:h};
  if (h==="plan")return {vista:"temario"};
  if (h.startsWith("plan/")&&BLOQUES.some(b=>b.area===h.slice(5)))return {vista:"temario",area:h.slice(5)};
  if (h.startsWith("ficha/")) {
    const codigo = h.slice(6);
    return codigo ? { vista: "ficha", codigo } : { vista: "plan" };
  }

  /* El identificador de bloque llega como texto y se usa para buscar en el
     temario, así que se exige que sea un entero positivo. «bloque/abc» o
     «bloque/-1» no son un bloque que no existe: no son un bloque. */
  if (h.startsWith("bloque/")) {
    const bruto = h.slice(7);
    return /^\d+$/.test(bruto) && Number(bruto) > 0
      ? { vista: "bloque", bloque: Number(bruto) }
      : { vista: "plan" };
  }

  if (h === "progreso" || h === "examen") return {vista:h};
  const materia=/^examen\/([1-9]\d?)$/.exec(h);
  if(materia&&ids.has(+materia[1]))return {vista:"examen",bloque:Number(materia[1])};
  const intento=/^examen\/intento\/([1-9]\d{0,14})$/.exec(h);
  if(intento)return {vista:"examen",intento:Number(intento[1])};
  if(["estudios/telefonica","estudios/santander"].includes(h))return {vista:"estudios",idCaso:h.split("/")[1]};
  if(h==="estudios")return {vista:h};
  if(h==="estudios/historicos")return {vista:"estudios",idCaso:"historicos"};
  if(h.startsWith("estudios/")&&Object.hasOwn(fuentes,h.slice(9)))return {vista:"estudios",idCaso:h.slice(9)};
  const pge=/^estudios\/pge(?:\/([1-9]|1[0-4]))?$/.exec(h);
  if(pge)return {vista:"estudios",idCaso:"pge",capitulo:Number(pge[1]||0)};
  const nike=/^estudios\/nike(?:\/([1-9]|10))?$/.exec(h);
  if(nike)return {vista:"estudios",capitulo:Number(nike[1]||1)};
  if(h==="especializaciones")return {vista:h};
  if(/^especializaciones\/(econometria|macro|finanzas|politicas|empresa|estadistica)$/.test(h))return {vista:"especializaciones",id:h.split("/")[1]};
  if(h==="recorridos")return {vista:h};
  if(/^recorridos\/(cierre|consejo)$/.test(h))return {vista:"recorridos",id:h.split("/")[1]};
  if(h==="evidencias")return {vista:h};
  if(h==="trabajos")return {vista:"trabajos"};
  if(h.startsWith("proyectos/pib/")&&periodos.includes(h.slice(14)))return {vista:"proyectos",id:"pib",periodo:h.slice(14)};
  if(h==="proyectos")return {vista:"proyectos"};
  const proyecto=/^proyectos\/(pib|prevision|reforma|pensiones|energia|valoracion|cartera|fiscal|vivienda|registros)$/.exec(h);
  if(proyecto)return {vista:"proyectos",id:proyecto[1]};
  if(/^laboratorio\/tfg(?:\/(pib|rentas|formacion|cartera|circulante))?$/.test(h))return {vista:"laboratorio",id:h.slice(12)};
  if(h==="laboratorio/avanzado")return {vista:"laboratorio",id:"avanzado"};
  const avanzado=/^laboratorio\/avanzado\/(\d{2})$/.exec(h);
  if(avanzado&&BLOQUES.some(b=>b.id===+avanzado[1]&&b.area==="avance"))return {vista:"laboratorio",id:"avanzado/"+avanzado[1]};
  if(/^laboratorio\/investigacion(?:\/(minimo|formacion|pib|nowcasting|ajuste|conciliacion|benchmarking|cierre|metodos|conjunto|fabrica|duracion|banca|reformairpf|recesiones|fusiones|bvar|monetario|estructural|espacial|sintetico|desigualdad|mesa|curva|turismo|revisiones|anticipacion|incertidumbre))?$/.test(h))return {vista:"laboratorio",id:h.slice(12)};
  if(/^laboratorio\/integradores(?:\/(pib|rentas|empresa|politica))?$/.test(h))return {vista:"laboratorio",id:h.slice(12)};
  const simulacion=/^laboratorio\/simulaciones(?:\/(tesoreria|cartera|politicas|bce|airef|cnmc|supervision|direccion|fondo))?$/.exec(h);
  if(simulacion)return {vista:"laboratorio",id:h.slice(12)};
  if (h === "laboratorio") return { vista: "laboratorio" };
  const lab = /^laboratorio\/(examen|arlanza|datos(?:\/[a-z]+)?|\d{1,2}\.\d{2})$/.exec(h);
  if (lab) return { vista: "laboratorio", id: lab[1] };
  if (h === "repaso") return { vista: "repaso" };
  const itinerario = /^ruta\/(nivel|empresa|macro|mercados|cntr|datos)$/.exec(h);
  if (itinerario) return {vista:"itinerario", id:itinerario[1]};
  if (h === "ruta") return { vista: "ruta" };
  if(h==="buscar"||h.startsWith("buscar?")){
    try{return {vista:"buscar",q:decodeURIComponent(h.slice(7))};}
    catch{return {vista:"buscar",q:""};}
  }
  return { vista: "plan" };
}
