import test from "node:test";
import assert from "node:assert/strict";
import {derechoFiscal as material} from "../src/avanzado/derechoFiscal.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {corregir} from "../src/avanzado/correccion.js";

const caso=(k,i=0)=>material[k].casos[i].campos.map(v=>v[1]);
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+" frente a "+y);
const sim=(k,i,t)=>material[k].escenarios[i].interpretar(t);

test("Derecho y Fiscalidad integran 60 casos, sus soluciones y tres descargas por ficha",async()=>{
  const codigos=[14,17].flatMap(b=>Array.from({length:10},(_,i)=>b+"."+String(i+1).padStart(2,"0")));
  assert.deepEqual(Object.keys(material),codigos);
  for(const k of codigos){
    const t=material[k],f=await cargarFicha(k);
    const elementos=f.secciones.flatMap(s=>s.contenido);
    const de=tipo=>elementos.filter(x=>x.tipo===tipo);
    assert.deepEqual(de("seminario").map(s=>s.casos),[t.casos]);
    assert.deepEqual(de("escenarioCuentas").map(s=>s.variantes),[t.escenarios]);
    assert.equal(de("replica")[0].archivos,t.archivos);
    for(const lang of ["py","R"])assert.ok(t.archivos[lang].includes(t.archivos.csv.trim()));
    assert.equal(new Set(t.casos.map(c=>c.nombre)).size,3);
    assert.equal(t.escenarios.length,3);
    assert.ok(t.enlaces.some(e=>e.url.startsWith("https://www.boe.es/")));
    t.escenarios.forEach((s,i)=>{
      assert.deepEqual(s.calcular(100),caso(k,i));
      assert.equal(caso(k,i).length,2);
      assert.notDeepEqual(s.calcular(s.min),s.calcular(s.max),k);
      assert.ok(s.interpretar(100).startsWith(t.casos[i].solucion[2]));
      for(let v=s.min;v<=s.max;v++){
        assert.ok(s.calcular(v).every(Number.isFinite),k);
        assert.doesNotMatch(s.interpretar(v),/NaN|undefined|Infinity/);
      }
      for(const x of caso(k,i))assert.equal(corregir(x.toFixed(2).replace(".",","),x),"acierto");
    });
  }
});
test("Saldos, desembolsos, reservas y restablecimiento del patrimonio",()=>{
  assert.deepEqual([0,1,2].map(i=>caso("14.01",i)[0]),[19534,20952,15760]);
  assert.deepEqual(caso("14.02"),[837,15000]);
  assert.deepEqual(caso("14.02",2),[0,15190.75]);
  assert.deepEqual(caso("14.03",2),[300,1000]);
  assert.deepEqual(caso("14.05",2),[3000,6000]);
});
test("La igualdad no basta para activar las presunciones ni rebasar los umbrales",()=>{
  assert.deepEqual(caso("14.04",1),[25,0]);
  assert.match(sim("14.04",1,100),/iguala/);
  assert.match(sim("14.04",1,101),/Se presume/);
  assert.deepEqual(caso("14.06",1),[0,1]);
  assert.match(sim("14.06",1,100),/Conserva/);
  assert.match(sim("14.06",1,101),/Pierde/);
  assert.deepEqual(caso("14.10",0),[0,0]);
  assert.deepEqual(caso("14.10",1),[8,-2]);
  assert.match(sim("14.10",0,110),/no rebasa/);
  assert.match(sim("14.10",2,100),/Se cumple/);
});
test("Mora, diferencias de indemnización y prelación en la liquidación",()=>{
  cerca(caso("14.07")[1],4500*.1115*30/365+40);
  const [a,b]=caso("14.08");
  cerca(b-a,29540.26*104/365);
  assert.deepEqual(caso("14.09"),[60,10800]);
  assert.deepEqual(caso("14.09",2),[100,18000]);
});
test("Recargos, rendimiento neto y cuota estatal a ambos lados de los 20.200 euros",()=>{
  assert.deepEqual(caso("17.01"),[24,18]);
  assert.deepEqual(caso("17.01",2),[1020,765]);
  for(let i=0;i<3;i++){
    const [base]=caso("17.02",i);
    const [cuota,error]=caso("17.03",i);
    const recortada=base-5550;
    cerca(cuota,2112.75+(base-20200)*.15-527.25);
    cerca(cuota-error,recortada<20200?1182.75+(recortada-12450)*.12:2112.75+(recortada-20200)*.15);
  }
  cerca(caso("17.03")[1],304.9578);
});
test("Límite financiero, devengo y prorrata exacta o fraccionaria",()=>{
  assert.deepEqual([0,1,2].map(i=>caso("17.04",i)[1]),[150000,130000,0]);
  [12000,18000,25000].forEach((precio,i)=>cerca(caso("17.05",i).reduce((a,b)=>a+b),precio*.21));
  assert.deepEqual(caso("17.05",2),[5250,0]);
  assert.deepEqual(caso("17.06",0),[63,5292]);
  assert.deepEqual(caso("17.06",1),[63,5292]);
  assert.deepEqual(caso("17.06",2),[64,5376]);
});
test("Dividendos, base física, tipo neutral y complemento jurisdiccional",()=>{
  const [ret,exceso]=caso("17.07",1);
  cerca(ret-exceso,2500*.84*2*.15);
  assert.deepEqual(caso("17.08"),caso("17.08",1));
  cerca(caso("17.08")[1],3835.76);
  cerca(caso("17.09",1)[1]*165000/10000,663);
  assert.match(sim("17.09",2,100),/debajo/);
  cerca(caso("17.10")[1],.27);
  assert.deepEqual(caso("17.10",1),[15,0]);
  assert.deepEqual(caso("17.10",2),[18,0]);
});
