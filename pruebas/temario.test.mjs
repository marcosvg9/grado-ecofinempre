/* Pruebas de la estructura del temario.

   El objeto de estas pruebas es una sola invariante, y es la que sostiene
   todo lo demás: **el código de un tema es su clave primaria**. El progreso
   guardado en el navegador indexa por código, y los identificadores de las
   tarjetas de repaso —«17.03#t2»— se derivan de él. Renumerar un bloque no
   reordena nada: reasigna en silencio lo que cada persona lleva estudiado.

   Las áreas se añadieron para poder leer 18 bloques de un vistazo, y son una
   capa de presentación. Estas pruebas existen para que siga siéndolo. */

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { BLOQUES, AREAS, BLOQUES_POR_AREA, TEMAS } from "../src/datos/temario.js";

describe("códigos", () => {
  test("el código de un tema es su posición en el bloque, y nada más", () => {
    for (const bl of BLOQUES) {
      bl.temas.forEach((_, i) => {
        const esperado = `${bl.id}.${String(i + 1).padStart(2, "0")}`;
        const tema = TEMAS.find((tm) => tm.bloque === bl.id && tm.idx === i);
        assert.equal(tema.codigo, esperado);
      });
    }
  });

  test("no hay códigos repetidos", () => {
    const vistos = new Set();
    for (const tm of TEMAS) {
      assert.ok(!vistos.has(tm.codigo), `código repetido: ${tm.codigo}`);
      vistos.add(tm.codigo);
    }
    assert.equal(vistos.size, TEMAS.length);
  });

  test("los identificadores de bloque son estables, únicos y ordenados", () => {
    const ids = BLOQUES.map((bl) => bl.id);
    assert.deepEqual(ids, [...ids].sort((a, b) => a - b), "los bloques no están en orden");
    assert.deepEqual(ids,[...Array.from({length:24},(_,i)=>i+1),31],"los bloques 25 a 30 quedan reservados");
  });
});

describe("áreas", () => {
  test("cada bloque pertenece a un área declarada", () => {
    const conocidas = new Set(AREAS.map((a) => a.id));
    const huerfanos = BLOQUES.filter((bl) => !conocidas.has(bl.area));
    assert.deepEqual(
      huerfanos.map((bl) => `${bl.id} ${bl.nombre}`),
      [],
      "hay bloques sin área o con un área que no existe"
    );
  });

  test("ningún área queda vacía", () => {
    const vacias = BLOQUES_POR_AREA.filter((a) => !a.bloques.length).map((a) => a.id);
    assert.deepEqual(vacias, [], "un área sin bloques pintaría un rótulo sobre nada");
  });

  /* La razón de ser de esta prueba: agrupar es una capa de lectura. Si
     alguna vez las áreas dejaran fuera un bloque, o lo contaran dos veces,
     el mapa del plan mostraría menos temas de los que hay —o de más— y el
     fallo sería puramente visual, es decir, invisible para el resto de
     pruebas. */
  test("las áreas cubren todos los bloques exactamente una vez", () => {
    const agrupados = BLOQUES_POR_AREA.flatMap((a) => a.bloques.map((bl) => bl.id));
    assert.equal(agrupados.length, BLOQUES.length, "algún bloque falta o está repetido");
    assert.deepEqual([...agrupados].sort((a, b) => a - b), BLOQUES.map((bl) => bl.id));
  });

  test("agrupar no pierde ni duplica ningún tema", () => {
    const contados = BLOQUES_POR_AREA.reduce(
      (t, a) => t + a.bloques.reduce((x, bl) => x + bl.temas.length, 0),
      0
    );
    assert.equal(contados, TEMAS.length);
  });

  test("dentro de un área los bloques van en orden numérico", () => {
    for (const a of BLOQUES_POR_AREA) {
      const ids = a.bloques.map((bl) => bl.id);
      assert.deepEqual(ids, [...ids].sort((x, y) => x - y), `área ${a.id} desordenada`);
    }
  });
});

describe("temas", () => {
  test("todos tienen título, nivel válido, clave y bibliografía", () => {
    for (const tm of TEMAS) {
      assert.ok(tm.t && tm.t.trim(), `${tm.codigo} sin título`);
      assert.ok([1, 2, 3, 4].includes(tm.n), `${tm.codigo} con nivel ${tm.n}`);
      assert.ok(tm.k && tm.k.trim(), `${tm.codigo} sin idea clave`);
      assert.ok(tm.b && tm.b.trim(), `${tm.codigo} sin bibliografía`);
    }
  });

  test("todos los bloques tienen nombre y resumen", () => {
    for (const bl of BLOQUES) {
      assert.ok(bl.nombre && bl.nombre.trim(), `bloque ${bl.id} sin nombre`);
      assert.ok(bl.resumen && bl.resumen.trim(), `bloque ${bl.id} sin resumen`);
      assert.ok(bl.temas.length > 0, `bloque ${bl.id} sin temas`);
    }
  });
});
