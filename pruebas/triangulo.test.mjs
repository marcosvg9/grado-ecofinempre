import test from "node:test";
import assert from "node:assert/strict";
import {magnitudes,triangulo,replicarTriangulo} from "../src/triangulo.js";

test("Triángulo · sin datos futuros en pantalla ni en los programas",()=>{
  assert.equal(triangulo("","pib").filas.length,0);
  assert.equal(replicarTriangulo("2024-04-30","horas"),null);
  for(const k of Object.keys(magnitudes)){
    const x=triangulo("2026-10-30",k);
    assert.equal(x.n,10);
    assert.equal(x.filas.at(-1).revision,null);
    assert.equal(x.filas.at(-1).segunda,null);
    assert.doesNotMatch(JSON.stringify(x)+JSON.stringify(replicarTriangulo("2026-10-30",k)),/2026-12-23/);
  }
});
test("Triángulo · cifras redondeadas, aportaciones y estimación de productividad",()=>{
  const calcular=k=>triangulo("2026-12-23",k);
  const x=calcular("pib");
  assert.equal(x.fechas.length,22);
  assert.equal(x.n,11);
  assert.ok(Math.abs(x.resumen.media-0.3/11)<1e-10);
  assert.equal(x.filas.at(-1).revision,0.1);
  assert.equal(calcular("horas").filas.at(-1).revision,0);
  assert.ok(Math.abs(calcular("productividad").filas.at(-1).revision-10/100.5)<1e-10);
  assert.equal(Object.keys(x.filas[0].celdas).length,18);
  assert.equal(Object.keys(calcular("exterior").filas[0].celdas).length,2);
  assert.equal(calcular("nacional").filas.at(-1).revision,0.1);
});
