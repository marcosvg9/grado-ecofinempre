import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {estacional,replicaAjuste} from "../src/ajuste.js";
import {ajustes,bruta} from "../src/datos/ajustes.js";
import {conciliar,metas,publicado,total} from "../src/conciliacion.js";
import {validarProgreso} from "../src/almacen.js";
import {nuevos} from "../src/estudiosCNTR.js";
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,[x,y].join(" ≠ "));

test("TRAMO-SEATS · 6 especificaciones × 27 cierres sobre 99 niveles",()=>{
  assert.equal(ajustes.length,162);
  assert.equal(bruta.length,99);
  assert.deepEqual(bruta,readFileSync("practicas/datos/Horas-CNTR7857.csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>+l.split(",")[1]));
  for(const [i,[atipicos,...sa]] of ajustes.entries()){
    assert.equal(sa.length,6);
    assert.ok(sa.every(x=>Number.isFinite(x)&&x>0));
    if(i<81)assert.equal(atipicos,"");
  }
  assert.match(estacional().filas[1].antes,/AO-2020T2/);
  const a=estacional().filas[16];
  assert.equal(a.t,"2024T1");
  assert.equal(a.fin,"2025T1");
  cerca(a.inicial,nuevos.ajuste.respuestas[0]);
  cerca(a.revision,nuevos.ajuste.respuestas[1]);
  assert.throws(()=>estacional(1,1,3));
});
test("Revisiones a 1, 2 y 4 trimestres respetan el mismo objetivo y cambian ambos niveles",()=>{
  for(const cal of [0,1,2])for(const auto of [0,1])for(const h of [1,2,4]){
    const r=estacional(cal,auto,h);
    assert.equal(r.filas.length,23);
    assert.equal(replicaAjuste(r).csv.trim().split("\n").length,24);
    for(const [i,f] of r.filas.entries()){
      const v=ajustes[27*(3*auto+cal)+i+h];
      cerca(f.final,100*(v[6-h]/v[5-h]-1));
      cerca(f.inicial,f.alternativas[cal]);
      cerca(f.revision,f.final-f.inicial);
    }
    assert.ok(r.resumen[2]>=r.resumen[1]&&r.resumen[1]>=Math.abs(r.resumen[0]));
  }
});
test("Denton y Chow-Lin · 12 controles anuales y 12 trimestrales, incluidos los T4",()=>{
  for(const m of [0,1])for(const p of (m?[0,50,90]:[0]))for(const w of [1,4,16]){
    const r=conciliar(m,p,w);
    for(const a of [r.reparto,r.libre,r.conjunto]){
      cerca(a.anual,0);
      assert.ok(a.y.flat().every(v=>v>0));
    }
    for(let i=0;i<12;i++){
      cerca(publicado.reduce((s,f)=>s+f[i],0),total[i]);
      cerca(r.conjunto.brechas[i],0);
    }
    for(let j=0;j<4;j++)for(let a=0;a<3;a++){
      cerca(r.conjunto.y[j].slice(4*a,4*a+4).reduce((x,y)=>x+y),metas[j][a]);
    }
    assert.ok(r.libre.max>1);
  }
  const r=conciliar();
  cerca(r.libre.brechas[0]+total[0],nuevos.conciliacion.respuestas[0]);
  cerca(-r.libre.brechas[0],nuevos.conciliacion.respuestas[1]);
  cerca(r.conjunto.mae,129.643595762682);
  assert.throws(()=>conciliar(1,100,1));
});
test("El peso de servicios solo cambia el problema con restricciones conjuntas",()=>{
  for(const m of [0,1]){
    const a=conciliar(m,0,1),b=conciliar(m,0,16);
    a.libre.y.flat().forEach((v,i)=>cerca(v,b.libre.y.flat()[i]));
    assert.ok(Math.abs(a.conjunto.mae-b.conjunto.mae)>.01);
  }
});
test("El cuaderno recupera horizonte, método y trimestre, y rechaza índices fuera de muestra",()=>{
  const ok={"inv-ajuste-modelo":"2|1|4|22","inv-conciliacion-modelo":"1|90|16|11","inv-ajuste-nota0":"Hipótesis"};
  const validar=borradores=>validarProgreso(JSON.stringify({estudiados:{},borradores}));
  assert.deepEqual(validar(ok).estado.borradores,ok);
  for(const v of ["0|1|3|22","2|1|4|23","1|1|4|-1"])assert.equal(validar({"inv-ajuste-modelo":v}).ok,false);
  for(const v of ["0|50|1|2","1|90|1|12","1|90|2|0"])assert.equal(validar({"inv-conciliacion-modelo":v}).ok,false);
});
