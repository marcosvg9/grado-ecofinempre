import test from "node:test";
import assert from "node:assert/strict";
import {cuentas,escenarios,valorar} from "../src/nike.js";
import {lecciones} from "../src/datos/nike.js";
import {TEMAS} from "../src/datos/temario.js";
import {parsearRuta} from "../src/rutas.js";
import {validarProgreso} from "../src/almacen.js";
test("Nike · rutas y fichas",()=>{
 assert.equal(lecciones.length,10);
 lecciones.forEach(({temas},i)=>{
  assert.equal(parsearRuta("#/estudios/nike/"+(i+1)).capitulo,i+1);
  temas.forEach(c=>assert.ok(TEMAS.some(t=>t.codigo===c)));
 });
 assert.notEqual(parsearRuta("#/estudios/nike/11").vista,"estudios");
});
test("Nike · conciliación y DCF",()=>{
 for(const i of [1,2]){
  const [v,c,b,d,g,j,o,t,n]=cuentas.map(f=>f[i]);
  assert.equal(v-c,b);
  assert.equal(b-d-g+j+o-t,n);
 }
 const [a,b,c]=Object.values(escenarios).map(valorar);
 assert.ok(a.accion<b.accion&&b.accion<c.accion);
 assert.equal(b.accion.toFixed(2),"29.44");
 assert.equal(b.filas[0].flujo.toFixed(2),"2861.90");
 assert.equal(b.terminal.toFixed(2),"46935.87");
 assert.throws(()=>valorar([3,44,34,20,2,2,2]),RangeError);
});
test("Nike · copia de cuaderno, lectura y evaluación",()=>{
 const borradores={"nike-nota-10":"Mi informe","nike-leido-1":"1","nike-test":"12------"};
 const r=validarProgreso(JSON.stringify({estudiados:{},notas:{},repaso:{},borradores:{...borradores,"nike-leido-0":"1"}}));
 assert.deepEqual(r.estado?.borradores,borradores);
});
import {listarTrabajos,combinar,conflictos} from "../src/trabajos.js";
test("Nike · el informe se conserva como trabajo al combinar copias",()=>{
 const a={borradores:{"nike-nota-10":"A"}},b={borradores:{"nike-nota-10":"B"}};
 assert.deepEqual(conflictos(a,b),["estudios/nike"]);
 assert.equal(listarTrabajos(a)[0].url,"#/estudios/nike");
 assert.equal(combinar(a,b,{"estudios/nike":"archivo"},true).borradores["nike-nota-10"],"B");
});
