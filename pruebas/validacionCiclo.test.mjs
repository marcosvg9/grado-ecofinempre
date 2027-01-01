import test from "node:test";
import assert from "node:assert/strict";
import {meses} from "../src/avanzado/ciclo.js";
import {comparar,costes,sahm,seleccionar,tablasComparacion} from "../src/avanzado/validacionCiclo.js";
import {validarProgreso} from "../src/almacen.js";

test("Sahm · se excluye el mes actual del mínimo y se incluye la igualdad",()=>{
  const muestra=Array.from({length:15},(_,j)=>({u:j<12?4:4.5}));
  assert.equal(sahm(muestra)[13],null);
  assert.deepEqual(sahm(muestra)[14],{media:4.5,minimo:4,brecha:.5,aviso:1});
  assert.equal(sahm([...muestra.slice(0,14),{u:4.4}])[14].aviso,0);
  assert.ok(sahm([...muestra.slice(0,14),{u:2}])[14].brecha<0);
});
test("Sahm · réplica a centésimas y revisión de febrero y marzo de 2008",()=>{
  const r=comparar(2);
  assert.equal(r.datos.length,216);
  for(const d of r.datos){
    assert.ok(Math.abs(d.brecha-d.revisada)<.005,d.mes);
    assert.equal(d.aviso,+(d.revisada>=.5));
  }
  assert.deepEqual(r.cambios.map(f=>[f.mes,f.original,f.revisada]),[["2008-02",.43,.53],["2008-03",.47,.57]]);
  assert.equal(r.periodos[0][1].primera,"2008-02");
  assert.equal(r.periodos[0][2].primera,"2008-04");
  assert.equal(r.periodos[1][2].primera,"2020-04");
  assert.equal(r.csv.split("\n").length,217);
});
test("Ciclo · ninguna observación de 2020–2024 interviene en la selección",()=>{
  const alterada=meses.map(d=>d.mes<"2020-01"?d:{...d,u:0,i:1,y:1-d.y,original:10,revisada:10});
  for(const k of costes){
    const r=comparar(k);
    assert.deepEqual(seleccionar(k,alterada),r.candidatas);
    assert.deepEqual(seleccionar(k,meses.filter(d=>d.mes<"2020-01")),r.candidatas);
    assert.equal(new Set(r.candidatas.map(d=>d.regla.join("|"))).size,18);
    assert.deepEqual(r.regla,k<=2?[3,2,2]:[3,1,2]);
    assert.ok(r.vector.every(Number.isFinite));
    for(const [j,tramo] of r.periodos.entries())for(const resultado of tramo){
      const {vp,fp,fn,vn,perdida}=resultado;
      assert.equal(vp+fp+fn+vn,j?60:156);
      assert.equal(vp+fn,j?2:18);
      assert.equal(perdida,fp+k*fn);
    }
    assert.equal(tablasComparacion(r).length,2);
  }
  const r=comparar(2);
  assert.deepEqual(r.periodos[1].map(m=>m.perdida),[6,16,16,4]);
  assert.deepEqual(r.periodos[1].map(m=>m.retraso),[1,1,1,-1]);
});
test("Ciclo · copia de progreso del contraste y del simulador libre por separado",()=>{
  const restaurar=v=>validarProgreso(JSON.stringify({estudiados:{},borradores:{
    "inv-recesiones-prueba":v,"inv-recesiones-modelo":"3|1|1|2007"}})).estado.borradores;
  for(const k of costes)for(const fase of [0,1]){
    const v=k+"|"+fase;
    assert.equal(restaurar(v)["inv-recesiones-prueba"],v);
  }
  for(const v of ["3|0","10|3","2|0|1","2|",""]){
    assert.deepEqual(restaurar(v),{"inv-recesiones-modelo":"3|1|1|2007"});
  }
});
