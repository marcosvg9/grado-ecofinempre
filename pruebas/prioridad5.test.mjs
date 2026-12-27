import test from "node:test";
import assert from "node:assert/strict";
import {finanzas} from "../src/avanzado/finanzas.js";
import {finales,escenarioFiscal,sensibilidad} from "../src/avanzado/proyectos5.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {corregir} from "../src/avanzado/correccion.js";
import {indices} from "../src/avanzado/datos26.js";
import {EURIBOR} from "../src/datos/coyuntura.js";

const cerca=(v,ref)=>assert.ok(Math.abs(v-ref)<1e-7,v+" frente a "+ref);
const resultados=(k,i)=>finanzas[k].casos[i].campos.map(a=>a[1]);
const controles=p=>p.ejercicios.map(e=>e[1]);

test("21 seminarios de finanzas, 63 escenarios y 126 respuestas",async()=>{
  assert.equal(Object.keys(finanzas).length,21);
  for(const [k,t] of Object.entries(finanzas)){
    const ficha=await cargarFicha(k);
    const contenido=ficha.secciones.flatMap(s=>s.contenido);
    assert.deepEqual(contenido.filter(v=>v.tipo==="seminario").map(v=>v.casos),[t.casos]);
    assert.equal(t.casos.length,3);
    assert.equal(t.escenarios.length,3);
    assert.equal(t.archivos.csv.trim().split("\n").length,4);
    t.escenarios.forEach((s,j)=>{
      assert.deepEqual(s.calcular(100),resultados(k,j));
      assert.notEqual(s.calcular(s.min)[0],s.calcular(s.max)[0],k);
      for(let v=s.min;v<=s.max;v++)assert.ok(s.calcular(v).every(Number.isFinite),k);
      for(const x of resultados(k,j))assert.equal(corregir(x.toFixed(2).replace(".",","),x),"acierto");
    });
  }
});
test("Amortización, VAN incremental, escudo perpetuo y tipos implícitos",()=>{
  EURIBOR.forEach(({tipo},i)=>{
    const [p,s]=resultados("7.02",i);
    const r=(tipo+1)/1200;
    let saldo=s;
    for(let n=1;n<360;n++)saldo=saldo*(1+r)-p;
    cerca(saldo,0);
    const [van,tir]=resultados("7.03",i);
    assert.equal(van>0,tir>tipo+4);
    cerca(resultados("7.06",i)[1],30);
    assert.ok(resultados("8.02",i)[1]>0);
    cerca((1+tipo/100)*(1+resultados("8.03",i)[0]/100),1.031**2);
  });
  assert.ok(resultados("7.10",0)[1]<0 && resultados("7.10",2)[1]>0);
});
test("Replicación del forward, cartera protegida, diversificación y cola empírica",()=>{
  [1560,1660,1760].forEach((inicio,j)=>{
    const v=indices.filter(r=>r.sesion>=inicio && r.sesion<=inicio+100);
    const s=v[0].dax;
    const [f,corto]=resultados("8.08",j);
    cerca(v.at(-1).dax+corto,f);
    cerca(resultados("8.09",j)[1],.06*s+s/1.01);
    assert.ok(resultados("8.05",j)[1]>0);
    const perdidas=v.slice(1).map((r,i)=>250000*(1-r.dax/v[i].dax)).sort((a,b)=>a-b);
    const [umbral,es]=resultados("8.10",j);
    assert.ok(Math.abs(perdidas[94]-umbral)<.001);
    assert.ok(es>=umbral && Math.abs(perdidas.slice(95).reduce((a,b)=>a+b)/5-es)<.001);
  });
});
test("Cierre trimestral y dinámica fiscal en porcentaje de PIB",()=>{
  const {fiscal}=finales;
  for(const [,i,g,,b] of fiscal.filas)assert.equal(i-g,b);
  const [b,p,r,obj,d]=controles(fiscal);
  assert.equal(b,-40641);
  assert.equal(p,-209);
  cerca(r,100*p/1690012);
  cerca(escenarioFiscal(obj,3)[1],100);
  cerca(d,104/1.03-r);
  cerca(escenarioFiscal(0,4)[1],100);
});
test("El saldo al mínimo del IPV coincide con 78 cuotas vencidas",()=>{
  const {vivienda}=finales;
  const [v,c,valor,deuda,ltv]=controles(vivienda);
  let saldo=160000;
  for(let m=0;m<78;m++)saldo=saldo*(1+.04/12)-c;
  cerca(v,100*(52.921/84.333-1));
  cerca(deuda,saldo);
  cerca(ltv,100*saldo/valor);
  assert.equal(vivienda.resultados[26][0],"2014T1");
  assert.ok(ltv>100);
});
test("El calibrado recupera los márgenes y mantiene la EPA temporal fuera del ajuste",()=>{
  const {registros}=finales;
  const [cobertura,,total,tasa,brecha]=controles(registros);
  registros.resultados.forEach(([,e,,w],i)=>cerca(e*w,registros.filas[i][1]));
  cerca(tasa,100*total/18936.1);
  cerca(tasa-brecha,100*(948.6+976.9+334.4+638.3)/18936.1);
  cerca(sensibilidad(0),tasa);
  cerca(sensibilidad(5)-tasa,5*(1-cobertura/100));
});
test("Muestras iniciales y controles completos de los proyectos 08 a 10",()=>{
  for(const p of Object.values(finales)){
    assert.equal(p.base,p.replica.csv.split("\n").slice(0,p.inicial+1).join("\n"));
    const [,min,max]=p.control;
    for(let v=min;v<=max;v++) assert.doesNotMatch(p.simular(v),/NaN|undefined|Infinity/);
    assert.notEqual(p.simular(min),p.simular(max));
  }
});
