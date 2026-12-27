import {ampliarBases} from "../../avanzado/fundamentosHistoria.js";
import { TEMAS } from "../temario.js";

// Misma estructura editorial que el resto del grado, incluidos los dos tipos de repaso.
export function leccion(codigo, datos) {
  const tema = TEMAS.find(t => t.codigo === codigo);
  const seccion = (titulo, tipo, items) => ({ titulo, contenido: [{ tipo, items }] });
  return ampliarBases({
    codigo, titulo: tema.t, nivel: tema.n, bloque: tema.bloqueNombre,
    tiempo: "35 min", nucleo: datos.nucleo, requiere: datos.requiere, abre: datos.abre,
    secciones: [
      seccion("Desarrollo", "parrafos", datos.texto),
      { titulo: datos.caso, contenido: [{ tipo: "tabla", ...datos.tabla }] },
      seccion("Práctica guiada", "pasos", datos.pasos),
      seccion("Errores típicos", "acordeon", datos.errores.map(([t,d])=>({t,d}))),
      { titulo: "Puente con la contabilidad nacional", contenido: [{ tipo: "destacado", parrafos: [datos.puente] }] },
      seccion("Compruébate", "preguntas", datos.preguntas.map(([q,a])=>({q,a}))),
      seccion("Test", "test", datos.test.map(([q,correcta,...pares])=>({
        q, correcta, opciones: pares.map(([o])=>o), porque: pares.map(([,e])=>e),
      }))),
      seccion("Para profundizar", "fuentes", datos.fuentes.map(([ref,url,nota])=>({ref,url,nota}))),
    ],
  });
}
