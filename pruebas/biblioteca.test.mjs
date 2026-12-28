import test from "node:test";
import assert from "node:assert/strict";
import {casos} from "../src/datos/biblioteca.js";
import {TEMAS} from "../src/datos/temario.js";
import {parsearRuta} from "../src/rutas.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos} from "../src/trabajos.js";
import {recursos} from "../src/datos/recursosCampus.js";
test("Catálogo empresarial e histórico",()=>{
 assert.equal(new Set(casos.map(c=>c.id)).size,25);
 assert.equal(parsearRuta("#/estudios/desconocido").idCaso,undefined);
});
for(const c of casos)test("Estudio · "+c.titulo,()=>{
 const url="#/estudios/"+c.id;
 assert.equal(parsearRuta(url).idCaso,c.id);
 assert.ok(recursos.some(r=>r.url===url));
 assert.equal(new URL(c.fuente).protocol,"https:");
 assert.equal(c.opciones.length,3);
 assert.ok(c.opciones[c.correcta]);
 c.temas.forEach(k=>assert.ok(TEMAS.some(t=>t.codigo===k)));
 for(let x=c.min;x<=c.max;x+=c.paso)assert.ok(Number.isFinite(c.modelo(x)));
 const k="caso-"+c.id+"-";
 const borradores={[k+"nota"]:"Mi argumento",[k+"fin"]:"1",[k+"test"]:"0"};
 const r=validarProgreso(JSON.stringify({estudiados:{},notas:{},repaso:{},borradores}));
 assert.deepEqual(r.estado.borradores,borradores);
 const [fila]=listarTrabajos(r.estado);
 assert.equal(fila.url,url);
 assert.equal(fila.fase,"Terminados");
});
import {ampliaciones} from "../src/datos/ampliaciones.js";
test("Todos los casos incluyen análisis detallado y escenarios reproducibles",()=>{
 const solucion=[70000,1000,35000,4,130578.51,1.91,500,6,400,2.6,40,12.22,-2,5.6,3200,-10000,152.46,2.55,-16,8,-1.44,.73,8000,9528.39,3];
 for(const [i,c] of casos.entries()){
  const pasos=ampliaciones[c.id].split("\n");
  assert.ok(pasos.length>=6&&pasos.length%2===0,c.id);
  assert.ok(Math.abs(c.modelo(c.base)-solucion[i])<.01,c.id+" "+c.modelo(c.base));
 }
});
