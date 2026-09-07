/* Pruebas del enrutado por hash.

   Es la única pieza que convierte texto de fuera en estado de la aplicación,
   así que lo que se comprueba aquí no son los casos bonitos sino los feos:
   hashes truncados, con basura detrás o de una versión anterior. La regla es
   que ninguno reviente y que todos acaben en algún sitio utilizable. */

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { parsearRuta } from "../src/rutas.js";

describe("rutas reconocidas", () => {
  test("el plan es la raíz y también el punto de partida", () => {
    assert.deepEqual(parsearRuta(""), { vista: "plan" });
    assert.deepEqual(parsearRuta("#"), { vista: "plan" });
    assert.deepEqual(parsearRuta("#/"), { vista: "plan" });
  });

  test("una ficha lleva su código", () => {
    assert.deepEqual(parsearRuta("#/ficha/5.02"), { vista: "ficha", codigo: "5.02" });
    assert.deepEqual(parsearRuta("#/ficha/17.06"), { vista: "ficha", codigo: "17.06" });
  });

  test("un bloque lleva su número, ya convertido", () => {
    assert.deepEqual(parsearRuta("#/bloque/5"), { vista: "bloque", bloque: 5 });
    assert.deepEqual(parsearRuta("#/bloque/18"), { vista: "bloque", bloque: 18 });
  });

  test("las vistas sin argumento", () => {
    assert.deepEqual(parsearRuta("#/repaso"), { vista: "repaso" });
    assert.deepEqual(parsearRuta("#/ruta"), { vista: "ruta" });
  });

  test("la búsqueda decodifica su consulta", () => {
    assert.deepEqual(parsearRuta("#/buscar"), { vista: "buscar", q: "" });
    assert.deepEqual(parsearRuta("#/buscar?prorrata"), { vista: "buscar", q: "prorrata" });
    assert.equal(parsearRuta("#/buscar?tipo%20efectivo").q, "tipo efectivo");
  });
});

describe("entradas rotas", () => {
  /* Un hash que no se entiende debe llevar al plan, nunca a una pantalla en
     blanco: puede venir de un enlace viejo, de un copiado a medias o de
     alguien escribiendo en la barra de direcciones. */
  test("lo que no se reconoce cae en el plan", () => {
    for (const h of ["#/inventado", "#/xyz/1", "#/ficha", "#/ficha/", "#//", "basura"]) {
      assert.deepEqual(parsearRuta(h), { vista: "plan" }, `«${h}» debería caer en el plan`);
    }
  });

  /* El número de bloque se usa para buscar en el temario. Si no es un entero
     positivo no es «un bloque que no existe»: no es un bloque, y devolverlo
     como NaN obligaría a cada consumidor a acordarse de comprobarlo. */
  test("un identificador de bloque que no es un entero positivo cae en el plan", () => {
    for (const h of ["#/bloque/abc", "#/bloque/", "#/bloque/-1", "#/bloque/1.5", "#/bloque/ 3", "#/bloque/3x"]) {
      assert.deepEqual(parsearRuta(h), { vista: "plan" }, `«${h}» debería caer en el plan`);
    }
  });

  test("nunca devuelve NaN ni undefined en el número de bloque", () => {
    for (const h of ["#/bloque/abc", "#/bloque/0", "#/bloque/-2", "#/bloque/1e3"]) {
      const r = parsearRuta(h);
      if (r.vista === "bloque") assert.ok(Number.isInteger(r.bloque) && r.bloque > 0, h);
    }
  });

  test("aguanta null y undefined sin lanzar", () => {
    assert.deepEqual(parsearRuta(undefined), { vista: "plan" });
    assert.deepEqual(parsearRuta(null), { vista: "plan" });
  });
});
