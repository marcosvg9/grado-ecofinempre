import test from "node:test";
import assert from "node:assert/strict";
import {meses} from "../src/avanzado/ciclo.js";
import {ajustarRegimenes,normal,compararRegimenes,anexoRegimenes,rejilla,puntuar} from "../src/avanzado/regimenes.js";
import {validarProgreso} from "../src/almacen.js";
const a=ajustarRegimenes();
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
test("Modelos de ciclo · escala, estados y enlaces",()=>{
  cerca(normal(0),.5);
  cerca(normal(1.95996398),.975);
  cerca(normal(-1.95996398),.025);
  assert.equal(normal(50),1);
  assert.equal(normal(-50),0);
  assert.equal(a.filas.length,216);
  cerca(a.frecuencia,16/204);
  const {q,mu}=a.markov;
  assert.ok(mu[0].every((v,j)=>v<mu[1][j]));
  assert.ok(q.every(v=>v>0&&v<1));
  assert.ok(a.markov.varianza.every(v=>v>0));
  for(const [i,f] of a.filas.entries()){
    assert.ok([f.previa,...f.prob].every(p=>p>=0&&p<=1));
    if(i)cerca(f.previa,q[0]+(q[1]-q[0])*a.filas[i-1].prob[0]);
  }
  cerca(a.filas[14].prob[0],.83238721618);
  cerca(a.filas[14].prob[1],.3122447001);
  cerca(a.filas[14].prob[2],.3142673359);
});
test("Modelos de ciclo · independencia de las etiquetas y observaciones futuras",()=>{
  const truncado=ajustarRegimenes(meses.filter(x=>x.mes<"2020-01"));
  assert.deepEqual(truncado.filas,a.filas.slice(0,156));
  const etiquetas=ajustarRegimenes(meses.map(x=>x.mes<"2007-01"?x:{...x,y:1-x.y}));
  assert.deepEqual(etiquetas.filas.map(x=>x.prob),a.filas.map(x=>x.prob));
  const alterado=ajustarRegimenes(meses.map(x=>x.mes<"2020-04"?x:{...x,y:1-x.y,u:x.u+4,i:x.i/2}));
  assert.deepEqual(alterado.filas.slice(0,159),a.filas.slice(0,159));
  for(const k of [1,2,5,10]){
    assert.deepEqual(compararRegimenes(a,k).umbrales,compararRegimenes(alterado,k).umbrales);
  }
});
test("Modelos de ciclo · selección, Brier y resultados en la prueba reservada",()=>{
  const r=compararRegimenes(a,2);
  assert.deepEqual(r.umbrales,[70,50,50]);
  assert.deepEqual(r.resultados[1].map(m=>m.fp),[6,2,1]);
  assert.deepEqual(r.resultados[1].map(m=>m.retraso),[0,0,0]);
  assert.equal(anexoRegimenes(a,r,false).datos.length,4);
  assert.equal(anexoRegimenes(a,r,true).datos.length,5);
  assert.equal(r.csv.split("\n").length,217);
  for(const k of [1,2,5,10])for(const u of [0,...rejilla]){
    const s=compararRegimenes(a,k,u);
    if(u)assert.deepEqual(s.umbrales,[u,u,u]);
    s.resultados.forEach((tramo,i)=>tramo.forEach((m,j)=>{
      assert.equal(m.perdida,m.fp+k*m.fn);
      assert.equal(m.vp+m.fn,i?2:18);
      assert.equal(m.fp+m.vn,i?58:138);
      assert.equal(m.brier,r.resultados[i][j].brier);
      assert.ok(m.brier>=0&&m.brier<=1);
      if(!u&&!i)assert.equal(m.perdida,Math.min(...rejilla.map(v=>puntuar(r.tramos[0],j,v/100,k).perdida)));
    }));
  }
  assert.equal(puntuar([{prob:[.5],y:1,mes:"2020-03"}],0,.5,1).vp,1);
});
test("Modelos de ciclo · guardar ajustes sin interferir con Sahm",()=>{
  const clave="inv-recesiones-regimenes";
  const leer=v=>validarProgreso(JSON.stringify({estudiados:{},borradores:{[clave]:v,"inv-recesiones-prueba":"5|0"}})).estado.borradores;
  for(const v of ["1|0|0","2|5|1","5|50|0","10|95|1"]){
    assert.equal(leer(v)[clave],v);
    assert.equal(leer(v)["inv-recesiones-prueba"],"5|0");
  }
  for(const v of ["3|0|1","1|00|0","1|7|1","2|100|0","2|0|2"])assert.equal(leer(v)[clave],undefined);
});
