import test from "node:test";
import assert from "node:assert/strict";
import {origenes} from "../src/avanzado/datos25.js";
import {indices} from "../src/avanzado/datos26.js";
import {auditoria,kupiec,tension,periodos,reposiciones,reservas,pesos,ventanas,niveles} from "../src/avanzado/calculos2526.js";
import {obs} from "../src/avanzado/comun.js";

test("25 · base de CORES y conservación de los 336 balances",()=>{
  let casos=0;
  assert.equal(new Set(origenes.map(x=>x.id)).size,17);
  for(const p of periodos){
    const anual=p==="anual";
    for(const f of origenes.filter(f=>f[p]>0))for(const r of reposiciones)for(const d of reservas){
      const t=tension(origenes,p,f.id,r,d);
      assert.equal(t.total,anual?371729:31215);
      assert.equal(t.hhi.toFixed(5),anual?"0.23309":"0.18119");
      assert.equal(t.corte,t.alternativa+t.stock+t.falta);
      assert.ok(t.stock>=0 && t.stock<=t.total/(anual?365:31)*d);
      assert.ok(t.falta>=0 && t.falta<=t.corte);
      if(r===100)assert.equal(t.stock+t.falta,0);
      casos++;
    }
  }
  assert.equal(casos,336);
  assert.equal(tension(origenes,"diciembre","DZ",50,3).falta.toFixed(2),"1476.19");
  assert.equal(tension(origenes,"diciembre","US",50,3).falta.toFixed(2),"4.19");
});

test("26 · índices, sesiones comunes, orden de la cola y ausencia de anticipación",()=>{
  assert.equal(indices.length,701);
  assert.deepEqual(indices.slice(-201),obs(26).map(([s,d,c])=>({sesion:+s,dax:+d,cac:+c})));
  for(const w of pesos)for(const m of ventanas)for(const c of niveles){
    const a=auditoria(indices,w,m,c);
    assert.equal(a.filas.length,500);
    a.filas.forEach((f,i)=>{
      assert.equal(f.sesion,1361+i);
      assert.ok(f.es>=f.umbral);
      assert.equal(f.excepcion,Number(f.perdida>f.umbral));
    });
    const cambio=indices.slice(0,202);
    cambio[201]={sesion:1361,dax:1,cac:1};
    const primera=auditoria(cambio,w,m,c).filas[0];
    assert.equal(primera.umbral,a.filas[0].umbral);
    assert.equal(primera.es,a.filas[0].es);
    assert.equal(primera.excepcion,1);
  }
});
test("26 · rachas, referencia histórica, empates y límites de Kupiec",()=>{
  const a=auditoria(indices,60,200,95);
  assert.deepEqual([a.x,a.maxima,a.lr.toFixed(3)],[36,2,"4.511"]);
  assert.equal(a.filas.find(f=>f.excepcion).sesion,1388);
  assert.equal(a.filas[0].umbral.toFixed(3),"1.071");
  assert.equal(a.filas[0].es.toFixed(3),"1.469");
  assert.equal(auditoria(indices.map(f=>({...f,cac:10,dax:10})),60,100,99).x,0);
  assert.equal(kupiec(100,5,.05),0);
  for(const x of [0,100])assert.ok(Number.isFinite(kupiec(100,x,.05)));
});
