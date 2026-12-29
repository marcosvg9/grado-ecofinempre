import test from "node:test";
import assert from "node:assert/strict";
import {balanceSVB as b,carterasSVB as c,resultadosSVB as r,tensionSVB,escenariosSVB} from "../src/svb.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos} from "../src/trabajos.js";
test("SVB · los dos cierres cuadran con la cuenta consolidada y la memoria",()=>{
 for(const i of [1,2]){
  const suma=(a,n)=>b.slice(a,n).reduce((s,f)=>s+f[i],0);
  assert.equal(suma(0,6),b[6][i]);
  assert.equal(suma(7,12),b[12][i]);
  assert.equal(suma(12,14),b[6][i]);
  assert.equal(b[1][i],c[1][i]);
  assert.equal(b[2][i],c[2][i]);
  assert.equal(r[0][i]-r[1][i],r[2][i]);
  assert.equal(r[2][i]-r[3][i]+r[4][i]-r[5][i],r[6][i]);
  assert.equal(r[6][i]-r[7][i],r[8][i]);
 }
 assert.equal(c[2][2]-c[3][2],15152);
});
test("SVB · se mide la necesidad máxima, incluido el déficit transitorio",()=>{
 const a=tensionSVB(escenariosSVB["Retirada rápida"]);
 const b=tensionSVB(escenariosSVB["Acceso inmediato"]);
 assert.equal(a.faltante,6405.25);
 assert.equal(a.saldos[1].toFixed(2),"104.21");
 assert.equal(a.saldos[1],b.saldos[1]);
 assert.equal(b.faltante,0);
 assert.ok(tensionSVB(escenariosSVB["Retirada extrema"]).faltante>0);
 for(const dia of [1,2])for(const x of [0,20,40])for(const y of [0,30,60]){
  const r=tensionSVB([x,y,0,0,0,dia]);
  assert.equal(r.credito,0);
  assert.equal(r.faltante,Math.max(0,173109*(x+y)/100-13803-26069));
 }
});
test("SVB · importar las notas, lecturas y respuestas del expediente",()=>{
 const borradores={"caso-svb-alerta":"Antes de marzo","caso-svb-examen":"012---","caso-svb-lecturas":"1000000001"};
 const {estado}=validarProgreso(JSON.stringify({estudiados:{},notas:{},repaso:{},borradores:{...borradores,"caso-svb-test":"7","caso-otro-alerta":"dato"}}));
 assert.deepEqual(estado.borradores,borradores);
 assert.match(listarTrabajos(estado)[0].paso,/2\/10 apartados · 3\/6 respuestas/);
});
