import test from "node:test";
import assert from "node:assert/strict";
import temas from "../src/avanzado/cuentas10.js";
import {escenarios} from "../src/avanzado/escenarios10.js";
import {corregir} from "../src/avanzado/correccion.js";

test("Contabilidad nacional · las nueve soluciones admiten coma decimal y mantienen los signos",()=>{
  const claves=[
    [299463.1,4.28],[0.89,2.74],[-2,-2],
    [5.98,0.16],[124.11,-34.86],[72,48],
    [26846,11.92],[9220.3,6.84],[6.60,0.97]
  ];
  const casos=temas.flatMap(t=>t.seminario.casos);
  assert.equal(casos.length,claves.length);
  casos.forEach((c,i)=>{
    assert.equal(c.campos.length,2);
    c.campos.forEach(([,v],j)=>assert.equal(corregir(claves[i][j].toFixed(2).replace(".",","),v),"acierto",c.nombre));
  });
});

test("Los tres laboratorios incluyen sus datos y preservan los controles de las fuentes",()=>{
  const [eu,cre,cste]=temas.map(t=>{
    const {archivos,nombre}=t.seminario.proyecto.contenido.find(b=>b.tipo==="replica");
    assert.ok(escenarios[nombre]);
    for(const k of ["py","R"])assert.ok(archivos[k].includes(archivos.csv.trim()));
    return archivos.csv.trim().split("\n").slice(1).map(l=>l.split(","));
  });
  const vab=[[792263,793156,779712],[287169.2,298287.7,299463.1],[32661.2,33855.4,32951.2]];
  eu.forEach(([pais,...x],i)=>vab[i].forEach((saldo,j)=>{
    assert.ok(Math.abs(x[2*j]-x[2*j+1]-saldo)<0.101,pais);
  }));
  assert.equal(cre.length,21);
  assert.deepEqual([1,2].map(j=>cre.at(-1)[j]-cre.slice(0,-1).reduce((s,r)=>s+Number(r[j]),0)),[-2,0]);
  assert.equal(cste[1][3],"");
  assert.equal(cste[1][5],cre.at(-1)[2]);
  assert.deepEqual(cste.map(r=>(100*r[4]/r[5]).toFixed(1)),["13.5","13.6"]);
});

test("Los simuladores mantienen las identidades para cada posición del control",()=>{
  for(const [k,{min,max,calcular}] of Object.entries(escenarios)){
    for(let x=min;x<=max;x++){
      const [a,b]=calcular(x);
      assert.ok(Number.isFinite(a)&&Number.isFinite(b));
      if(k==="doble-deflactacion")assert.equal(Math.sign(Math.round(1e6*(a-b))),Math.sign(x-10));
      if(k==="pib-regional")assert.ok(Math.abs(a+b+30-150)<1e-9);
      if(k==="cuenta-satelite")assert.ok(a<=b && b===140 && a>=48);
    }
  }
  assert.deepEqual(escenarios["pib-regional"].calcular(150),[60,60]);
  assert.deepEqual(escenarios["cuenta-satelite"].calcular(25),[68,140]);
  assert.equal(escenarios["doble-deflactacion"].calcular(20)[0],80);
});
