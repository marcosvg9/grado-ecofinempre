import {readFileSync,writeFileSync} from "node:fs";
import {puntosDePartida} from "../src/datos/puntoPartida.js";
import {TEMAS,BLOQUES} from "../src/datos/temario.js";
import {PRERREQUISITOS} from "../src/datos/grafo.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import preguntas from "../src/datos/preguntas.js";
import {conexiones,temasPorCodigo} from "../src/conexiones.js";
import {transferencia,catalogoRetos} from "../src/transferencia.js";

const destino=new URL("../revision/pedagogia.md",import.meta.url);
const url="https://marcosvg9.github.io/grado-ecofinempre/#/";
const enlace=c=>"["+c+"]("+url+"ficha/"+c+")";
const normalizar=s=>s.trim().replace(/\s+/gu," ").toLowerCase();
const repetidos=(lista,clave)=>Object.values(Object.groupBy(lista,clave)).filter(g=>g.length>1);
const filas=await Promise.all(TEMAS.map(async t=>{
  const {codigo}=t;
  const ficha=await cargarFicha(codigo);
  const items=tipo=>ficha.secciones.flatMap(s=>s.contenido.filter(b=>b.tipo===tipo).flatMap(b=>b.items||b.casos||[]));
  const bases=PRERREQUISITOS[codigo].filter(c=>temasPorCodigo.get(c).n>t.n);
  const par=conexiones(codigo)[0].codigo;
  return {...t,bases,par,propio:!!transferencia(codigo,par),test:items("test").length,
    abiertas:items("preguntas").length,fuentes:items("fuentes").length,
    casos:items("seminario").map(c=>({...c,codigo}))};
}));
const suma=k=>filas.reduce((s,f)=>s+f[k],0);
const casos=filas.flatMap(f=>f.casos);
const duplicados=repetidos(preguntas,p=>normalizar(p.q));
const compartidos=repetidos(casos,c=>normalizar(c.enunciado));
const tarea=c=>c.campos.map(([nombre])=>nombre.trim()).join(" / ");
const iguales=repetidos(casos,c=>normalizar(c.enunciado)+"|"+normalizar(tarea(c)));
const superiores=filas.filter(f=>f.bases.length);
const propias=filas.filter(f=>f.propio);
const lineas=[
  "# Auditoría pedagógica del grado","",
  "Este inventario comprueba la estructura de las actividades y señala qué conviene leer en detalle. La presencia de una solución o una referencia no acredita por sí sola su calidad. El análisis de coincidencias ignora mayúsculas y espacios repetidos, pero no identifica paráfrasis.","",
  "## Qué puede practicar el alumno","",
  "- "+filas.length+" fichas en "+BLOQUES.length+" bloques. Hay "+suma("abiertas")+" preguntas abiertas, "+suma("test")+" de test y "+casos.length+" casos de cálculo.",
  "- "+duplicados.length+" grupos de preguntas repetidas y "+iguales.length+" grupos de casos con los mismos datos y nombres de campos solicitados.",
  "- "+catalogoRetos(conexiones).length+" retos con solución razonada en el [cuaderno de errores]("+url+"refuerzo). Se abren desde "+propias.length+" fichas de "+new Set(propias.map(f=>f.bloque)).size+" bloques. Un caso puede aparecer en ambos sentidos. En las demás fichas se pide argumentar la conexión con ayuda de las ideas clave.",
  "","## Dificultad y fuentes","",
  "- "+Object.keys(puntosDePartida).length+" comprobaciones iniciales con solución y "+Object.values(puntosDePartida).reduce((n,f)=>n+f.ampliaciones.length,0)+" enlaces opcionales para profundizar.",
  superiores.length?"- Revisar los requisitos de nivel superior de "+superiores.length+" fichas.":"- Todos los requisitos directos son del mismo nivel o de un nivel inferior. La dificultad real se debe contrastar con alumnos.",
  "- "+filas.filter(f=>f.fuentes>=2).length+" fichas tienen al menos dos entradas en el apartado de fuentes. El recuento excluye las citas dentro de otros apartados. Dos entradas pueden proceder de la misma institución.",
  "- "+compartidos.length+" grupos comparten enunciado de cálculo. La relación al final permite comparar los campos que se piden.","",
  "## Comprobaciones antes de empezar","",
  "Cada ficha incluye una pregunta breve y una solución que se puede desplegar. Los temas de la última columna son ampliaciones opcionales.","",
  "| Ficha | Pregunta inicial | Ampliación |","|---|---|---|",
  ...Object.entries(puntosDePartida).map(([c,f])=>"| "+enlace(c)+" | "+f.pregunta+" | "+f.ampliaciones.map(enlace).join(", ")+" |"),"",
  "## Inventario por bloque","",
  "La columna «Nivel superior» indica los requisitos que superan la dificultad declarada. El código de la última columna identifica la ficha con la que se plantea la aplicación final. El enlace abre el reto con solución específica.",""
];
for(const b of BLOQUES){
  lineas.push("### "+b.id+". "+b.nombre,"","| Ficha | Tema | Nivel | Abiertas | Test | Casos | Fuentes | Nivel superior | Conexión |",
    "|---|---|---:|---:|---:|---:|---:|---|---|");
  for(const f of filas.filter(t=>t.bloque===b.id)){
    const reto=f.propio?"["+f.par+" · solución]("+url+"reto/"+f.codigo+")":f.par;
    lineas.push("| "+[enlace(f.codigo),f.t.replaceAll("|","\\|"),f.n,f.abiertas,f.test,f.casos.length,f.fuentes,f.bases.map(enlace).join(", ")||"—",reto].join(" | ")+" |");
  }
  lineas.push("");
}
lineas.push("## Casos que parten del mismo enunciado","");
for(const grupo of compartidos){
  lineas.push("- "+grupo.map(c=>enlace(c.codigo)+" · "+c.nombre+" · "+tarea(c)).join(" ↔ "));
}
lineas.push("","Se regenera con `npm run indices`. Ejecuta `node herramientas/auditoria-pedagogica.mjs --check` para comprobar el informe sin sobrescribirlo.","");
const informe=lineas.join("\n");
if(process.argv.includes("--check")){
  if(readFileSync(destino,"utf8")!==informe)throw Error("Informe desactualizado. Ejecuta npm run indices.");
}else writeFileSync(destino,informe);
if(duplicados.length||iguales.length)throw Error("Revisar preguntas o tareas duplicadas. "+JSON.stringify([...duplicados,...iguales].map(g=>g.map(p=>p.id||p.codigo))));
console.log("Auditoría pedagógica de "+filas.length+" fichas y "+casos.length+" casos.");
