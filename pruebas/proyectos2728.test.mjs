import test from "node:test";
import assert from "node:assert/strict";
import {ensayo} from "../src/avanzado/datos27.js";
import {territorios} from "../src/avanzado/datos28.js";
import {intervalo,comparar,amortizar,superficies,salarios,porcentajes,plazos,choques} from "../src/avanzado/calculos2728.js";
const red=(x,d=2)=>Number(x.toFixed(d));
const buscar=(panel,c)=>ensayo.find(f=>f.panel===panel && f.complemento===c);
const hogar=(id,c=0)=>comparar(territorios.find(x=>x.id===id),80,2,80,25,c);

test("27.07 · muestras, reconstrucción de medias e intervalos publicados redondeados",()=>{
  assert.equal(ensayo.length,12);
  for(const panel of ["A","B","C"]){
    const conjunta=buscar(panel,"total");
    assert.equal(conjunta.n,panel==="C"?949:936);
    assert.equal(["0","25","50"].reduce((n,c)=>n+buscar(panel,c).n,0),conjunta.n);
  }
  for(const f of ensayo){
    const a=intervalo(f,90),b=intervalo(f,95),c=intervalo(f,99);
    assert.ok(c.inf<b.inf && b.inf<a.inf && a.sup<b.sup && b.sup<c.sup);
    assert.ok(Math.abs((b.inf+b.sup)/2-f.efecto)<1e-10);
  }
  for(const [panel,grupo,esperado] of [["A","total",[68,34.12,45.88]],["B","50",[6.15,-0.33,1.55]]]){
    const {automatica,inf,sup}=intervalo(buscar(panel,grupo),95);
    assert.deepEqual([automatica,inf,sup].map(x=>red(x)),esperado);
  }
  assert.equal(red(intervalo(buscar("C","total"),95).automatica),7150.84);
});

test("28.02 · préstamo, escenario central, subida de tipos y contraste territorial",()=>{
  assert.equal(amortizar(120000,0,240),500);
  const x=hogar("ES"),y=hogar("ES",1);
  assert.deepEqual([x.despues.valor,x.despues.entrada],[182720,36544]);
  assert.deepEqual([x.antes.cuota,x.despues.cuota,y.despues.cuota].map(x=>red(x)),[659.79,694.70,773.19]);
  assert.deepEqual(x.aportes.map(x=>red(x,3)),[1.259,-0.635,-0.543]);
  assert.equal(x.despues.entrada,y.despues.entrada);
  assert.equal(red(hogar("AN").despues.esfuerzo),13.03);
  assert.equal(red(hogar("MD").despues.esfuerzo),21.98);
});

test("28.02 · balance de las aportaciones en todos los escenarios y conservación de la fuente",()=>{
  const antes=structuredClone(territorios);
  let filas=0;
  assert.equal(new Set(territorios.map(f=>f.id)).size,18);
  for(const f of territorios)for(const m of superficies)for(const s of salarios)
    for(const p of porcentajes)for(const t of plazos)for(const c of choques){
      const {antes:a,despues:b,aportes}=comparar(f,m,s,p,t,c);
      assert.ok(Math.abs(a.esfuerzo+aportes.reduce((x,y)=>x+y,0)-b.esfuerzo)<1e-10);
      assert.ok(Math.abs(b.entrada+b.valor*p/100-b.valor)<1e-8);
      const factores=[1/f.datos[0]*f.datos[3],f.datos[1]/f.datos[4],
        amortizar(1,b.tipo,12*t)/amortizar(1,a.tipo,12*t)];
      // Identidad multiplicativa independiente del recorrido de las seis permutaciones.
      factores.forEach((v,j)=>{
        const [u,w]=factores.filter((_,k)=>k!==j);
        const esperado=a.esfuerzo*(v-1)*(2+u+w+2*u*w)/6;
        assert.ok(Math.abs(esperado-aportes[j])<1e-10);
      });
      filas++;
    }
  assert.equal(filas,2916);
  assert.deepEqual(territorios,antes);
});
