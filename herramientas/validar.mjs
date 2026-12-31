/* Comprueba que las fichas escritas y el temario no se hayan desincronizado.
   Ejecutar tras añadir o editar cualquier ficha:

       npm run check

   Sale con código 1 si encuentra algo, para poder encadenarlo antes de
   publicar. Lo que revisa, ficha a ficha:

     · el código existe en el temario
     · título, nivel y bloque coinciden exactamente con el temario
     · el nombre del archivo corresponde al código (f14-09.js ↔ "14.09")
     · está registrada en index.js (si no, existe pero no se puede abrir)
     · toda fórmula $…$ compila a MathML
     · están las cuatro secciones obligatorias y los cuatro campos de cabecera
     · los códigos citados en «requiere» y «abre» existen en el temario
     · no hay tipos de bloque desconocidos
     · las coordenadas de los gráficos son pares de números finitos

   Lo último es lo que impide que un NaN suelto rompa una ficha en silencio:
   el gráfico se pinta igual, pero con la línea partida. */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(raiz, "src", "datos", "fichas");

const { BLOQUES } = await import(path.join(raiz, "src", "datos", "temario.js"));
const indice = fs.readFileSync(path.join(dir, "index.js"), "utf8");

/* El temario es la fuente canónica: la ficha se compara contra él, nunca al
   revés. Los códigos se derivan de la posición, igual que en temario.js. */
const temas = {};
for (const b of BLOQUES) {
  b.temas.forEach((t, i) => {
    temas[`${b.id}.${String(i + 1).padStart(2, "0")}`] = { ...t, bloque: b.nombre };
  });
}

import { partir, revisar } from "../src/formula.js";

const TIPOS = new Set([
  "parrafos", "rejilla", "pasos", "tabla", "acordeon",
  "escenarioCuentas", "prediccionPIB", "viajeros", "pedidoInterior", "suministroGas", "riesgoDiario", "cuentaGEI", "escenariosINE", "revisionCNTR", "ensayoAhorro", "accesoVivienda", "seminario", "replica", "sensibilidad", "preguntas", "destacado", "fuentes", "diario", "grafico", "test",
]);
const SECCIONES = ["Errores típicos", "Compruébate", "Para profundizar"];
const CONEXIONES = ["Puente con la contabilidad nacional", "Aplicación en otra materia"];
const CAMPOS = ["tiempo", "nucleo", "requiere", "abre"];

/* Cada entrada de «requiere»/«abre» empieza por el código; el resto es una
   etiqueta libre que no tiene por qué coincidir con el título del temario. */
const REF = /^(\d{1,2}\.\d{2})\b/;
const referencias = (txt) => (txt || "").split("·").map((x) => x.trim()).filter(Boolean)
  .map((x) => REF.exec(x)).filter(Boolean).map((m) => m[1]);

const archivos = fs.readdirSync(dir).filter((f) => /^f\d+-\d+\.js$/.test(f)).sort();
const prerreq = {};
let incidencias = 0;
let graficos = 0;
let testItems = 0;
let correctaMasLarga = 0;
let formulas = 0;
const porBloque = {};
/* Dónde cae la respuesta correcta. Se llegó a tener 297 de 300 preguntas
   con la correcta en la b: cada test individual era válido y el conjunto
   enseñaba a marcar la segunda opción sin leerla. Ninguna comprobación por
   ficha puede ver eso, porque el defecto solo existe en el agregado. */
const posiciones = {};

for (const archivo of archivos) {
  const { default: f } = await import(path.join(dir, archivo));
  const t = temas[f.codigo];
  const err = (s) => { console.log(`  ✗ ${archivo}: ${s}`); incidencias++; };

  if (!t) { err("código no existe en temario"); continue; }
  if (f.titulo !== t.t) err(`título ≠ temario\n     ficha:   ${f.titulo}\n     temario: ${t.t}`);
  if (f.nivel !== t.n) err(`nivel ${f.nivel} ≠ ${t.n}`);
  if (f.bloque !== t.bloque) err(`bloque "${f.bloque}" ≠ "${t.bloque}"`);
  if (archivo !== "f" + f.codigo.replace(".", "-") + ".js") err("nombre de archivo ≠ código");
  if (!indice.includes(`"${f.codigo}":`)) err("no registrada en index.js");

  /* Los títulos —el de la ficha y el de cada sección— se pintan tal cual,
     sin pasar por el formateador: una fórmula ahí sale con los dólares
     puestos. En un encabezado el Unicode basta y sobra. */
  for (const [donde, txt] of [["el título de la ficha", f.titulo], ...f.secciones.map((s) => [`la sección «${s.titulo}»`, s.titulo])])
    if (partir(txt || "").some((x) => x.math)) err(`fórmula en ${donde}: los títulos no la renderizan`);

  const titulos = f.secciones.map((s) => s.titulo);
  if (!CONEXIONES.some(t=>titulos.includes(t))) err("falta la conexión entre asignaturas");
  for (const req of SECCIONES) if (!titulos.includes(req)) err(`falta sección «${req}»`);
  for (const k of CAMPOS) if (!f[k]) err(`falta campo ${k}`);

  for (const campo of ["requiere", "abre"]) {
    for (const cod of referencias(f[campo])) {
      if (!temas[cod]) err(`${campo} apunta a ${cod}, que no existe en el temario`);
      else if (cod === f.codigo) err(`${campo} se apunta a sí misma`);
    }
  }
  prerreq[f.codigo] = referencias(f.requiere).filter((c) => temas[c] && c !== f.codigo);

  /* Una fórmula rota no se ve: el render enseña su fuente en rojo y hay
     que tropezarse con ella leyendo. Se recorre la ficha entera —no solo
     los bloques— porque el título, el núcleo y las notas también admiten
     fórmula. */
  const revisarTextos = (v, ruta) => {
    if (typeof v === "string") {
      if (!v.includes("$")) return;
      for (const t of partir(v)) {
        if (!t.math) {
          const suelto = t.texto.replace(/\\\$/g, "").includes("$");
          if (suelto && !/\d\s*\$/.test(t.texto))
            err(`«$» suelto en ${ruta} — ¿fórmula sin cerrar?\n     ${t.texto.slice(0, 90)}`);
          continue;
        }
        formulas++;
        const e = revisar(t.latex);
        if (e) err(`fórmula inválida en ${ruta}\n     ${e.split("\n")[0]}\n     ${t.latex}`);
      }
    } else if (Array.isArray(v)) v.forEach((x, i) => revisarTextos(x, `${ruta}[${i}]`));
    else if (v && typeof v === "object") for (const k of Object.keys(v)) {
      // Los programas y CSV se muestran literalmente. En R, $ selecciona una columna.
      if (v.tipo === "replica" && k === "archivos") continue;
      revisarTextos(v[k], `${ruta}.${k}`);
    }
  };
  revisarTextos(f, f.codigo);

  for (const s of f.secciones) {
    for (const b of s.contenido) {
      if (!TIPOS.has(b.tipo)) err(`tipo desconocido: ${b.tipo}`);

      /* Un test mal formado no rompe el render, solo enseña mal: una
         «correcta» fuera de rango marcaría buena una opción inexistente
         y ninguna otra comprobación lo notaría. */
      if (b.tipo === "test") {
        (b.items || []).forEach((p, i) => {
          testItems++;
          posiciones[p.correcta] = (posiciones[p.correcta] || 0) + 1;
          const donde = `test #${i + 1}`;
          const n = (p.opciones || []).length;
          if (n < 3) err(`${donde}: ${n} opciones, hacen falta al menos 3`);
          if (!Number.isInteger(p.correcta) || p.correcta < 0 || p.correcta >= n)
            err(`${donde}: «correcta» = ${p.correcta} fuera de rango`);
          if (new Set(p.opciones).size !== n) err(`${donde}: opciones repetidas`);
          if ((p.porque || []).length !== n)
            err(`${donde}: ${(p.porque || []).length} explicaciones para ${n} opciones`);
          if (!p.q) err(`${donde}: sin enunciado`);
          const largos = (p.opciones || []).map((o) => o.length);
          if (largos[p.correcta] > Math.max(...largos.filter((_, k) => k !== p.correcta))) correctaMasLarga++;
        });
        continue;
      }

      if (b.tipo !== "grafico") continue;
      graficos++;

      /* Los rótulos del gráfico se pintan como <text> de SVG, que no pasa
         por el formateador ni admite MathML: una fórmula ahí se imprime en
         crudo, con los dólares a la vista. En un gráfico el Unicode es lo
         correcto. */
      const sinLatex = (v, donde) => {
        if (typeof v === "string") {
          if (partir(v).some((x) => x.math)) err(`fórmula en ${donde}: los rótulos de gráfico van a SVG y no la renderizan`);
        } else if (Array.isArray(v)) v.forEach((x, i) => sinLatex(x, `${donde}[${i}]`));
        else if (v && typeof v === "object") for (const k of Object.keys(v)) sinLatex(v[k], `${donde}.${k}`);
      };
      // «nota» es la leyenda de debajo, que sí es HTML y sí pasa por enLinea.
      for (const campo of ["ejes", "notas"]) sinLatex(b[campo], `gráfico.${campo}`);
      (b.series || []).forEach((s3, i) => sinLatex(s3.nombre, `gráfico.series[${i}].nombre`));
      (b.puntos || []).forEach((p2, i) => sinLatex(p2.etiqueta, `gráfico.puntos[${i}].etiqueta`));
      (b.areas || []).forEach((a2, i) => sinLatex(a2.nombre, `gráfico.areas[${i}].nombre`));
      const chk = (pts, donde) => (pts || []).forEach((p) => {
        if (!Array.isArray(p) || p.length !== 2 || !p.every((v) => Number.isFinite(v)))
          err(`punto inválido en ${donde}: ${JSON.stringify(p)}`);
      });
      (b.series || []).forEach((s2) => chk(s2.puntos, `serie ${s2.nombre}`));
      (b.areas || []).forEach((ar, i) => chk(ar.puntos, `área ${i}`));
      (b.puntos || []).forEach((p) => {
        if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) err("punto señalado inválido");
      });
    }
  }

  const bl = f.codigo.split(".")[0];
  porBloque[bl] = (porBloque[bl] || 0) + 1;
}

/* El sesgo de posición no se ve ficha a ficha, así que se mide al final.
   El umbral es holgado a propósito —con 300 preguntas repartidas al azar en
   cuatro posiciones lo esperable es un 25 % con una desviación típica de
   unos 2,5 puntos, de modo que un 40 % está muy lejos del ruido— y lo que
   pretende es cazar el caso grosero, no perseguir la uniformidad exacta. */
if (testItems > 20) {
  const reparto = [0, 1, 2, 3].map((k) => posiciones[k] || 0);
  const tope = Math.max(...reparto);
  const cual = "abcd"[reparto.indexOf(tope)];
  if (tope / testItems > 0.4) {
    console.log(`  ✗ sesgo de posición: la correcta cae en la «${cual}» en ${tope} de ` +
      `${testItems} preguntas (${Math.round((tope / testItems) * 100)} %). ` +
      `El test se puede aprobar por posición sin leer las opciones.`);
    incidencias++;
  }
}

/* El otro atajo es la longitud: la correcta tiende a llevar los matices y
   acaba siendo la más larga. Con cuatro opciones lo esperable es un 25 %.
   Los matices van en «porque», no en la opción. */
if (testItems > 20 && correctaMasLarga / testItems > 0.4) {
  console.log(`  ✗ sesgo de longitud: la correcta es la opción más larga en ${correctaMasLarga} de ` +
    `${testItems} preguntas (${Math.round((correctaMasLarga / testItems) * 100)} %). ` +
    `El test se puede aprobar eligiendo la más larga.`);
  incidencias++;
}

console.log(
  incidencias === 0
    ? `\nSin incidencias en las ${archivos.length} fichas. Gráficos: ${graficos}. Test: ${testItems}. Fórmulas: ${formulas}`
    : `\n${incidencias} incidencias.`
);
if (testItems)
  console.log("Correcta en:", [0, 1, 2, 3].map((k) => `${"abcd"[k]} ${posiciones[k] || 0}`).join("  "));
if (testItems)
  console.log(`Correcta más larga: ${correctaMasLarga} de ${testItems} (${Math.round((correctaMasLarga / testItems) * 100)} %)`);
console.log("Progreso:", archivos.length, "/", Object.keys(temas).length);

/* Los ciclos no son un error: el WACC necesita la beta y la beta necesita el
   WACC. Se informan porque la ruta de estudio tiene que romperlos, y conviene
   saber cuántos hay. */
{
  const n = (c) => { const [x, y] = c.split(".").map(Number); return x * 100 + y; };
  const nodos = Object.keys(prerreq);
  const pend = new Map(nodos.map((c) => [c, new Set(prerreq[c])]));
  const hechas = new Set();
  const blandas = [];
  let vueltas = 0;
  while (hechas.size < nodos.length && vueltas++ < nodos.length + 5) {
    const libres = nodos.filter((c) => !hechas.has(c) && [...pend.get(c)].every((p) => hechas.has(p)));
    if (libres.length) { libres.forEach((c) => hechas.add(c)); continue; }
    const resto = nodos.filter((c) => !hechas.has(c));
    let roto = false;
    for (const c of resto) for (const p of [...pend.get(c)])
      if (!hechas.has(p) && n(p) > n(c)) { pend.get(c).delete(p); blandas.push(`${c}→${p}`); roto = true; }
    if (!roto) break;
  }
  console.log(
    blandas.length
      ? `Ciclos: ${blandas.length} arista(s) que la ruta ablanda — ${blandas.join(" ")}`
      : "Ciclos: ninguno"
  );
}
console.log(Object.entries(porBloque).sort((a, b) => a[0] - b[0]).map(([k, v]) => `b${k}:${v}`).join("  "));

process.exit(incidencias === 0 ? 0 : 1);
