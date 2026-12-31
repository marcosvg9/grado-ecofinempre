import test from "node:test";
import assert from "node:assert/strict";
import {emisiones} from "../src/avanzado/datos29.js";
import {proyecciones} from "../src/avanzado/datos30.js";
import {revisiones} from "../src/avanzado/datos31.js";
import {gases,precios,recortes,reducir,hipotesis,proyectar,variables,periodosCN,revisar} from "../src/avanzado/calculos2931.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {TEMAS} from "../src/datos/temario.js";
const suma=v=>v.reduce((a,b)=>a+b,0);
const cerca=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<tol,`${x} ≠ ${y}`);

test("29.08 · conversión de unidades, cierre por gas y alcance nacional",()=>{
  assert.equal(emisiones.length,7);
  const total=emisiones.at(-1).valores;
  assert.equal(total[0]/1000,279.909);
  assert.equal(emisiones[0].valores[1]/1000,62.8404);
  for(const {valores:v} of emisiones)cerca(suma(v.slice(1)),v[0],.21);
  for(const j of gases.keys())cerca(suma(emisiones.slice(0,-1).map(f=>f.valores[j])),total[j],.31);
  let filas=0;
  for(const i of emisiones.keys())for(const j of gases.keys())for(const r of recortes)for(const p of precios){
    const x=reducir(emisiones,i,j,r,p);
    cerca(x.ahorro+x.resto,total[0]);
    cerca(x.valor,x.ahorro*1000*p/1e6);
    assert.ok(x.impacto>0 && x.impacto<=r+1e-8);
    filas++;
  }
  assert.equal(filas,525);
  cerca(reducir(emisiones,1,2,20,50).valor,253.352);
  cerca(reducir(emisiones,5,1,20,50).ahorro,12373.34);
});
test("30.05 · cohorte inicial común, horizontes completos y escenarios conjuntos",()=>{
  assert.equal(proyecciones.length,51);
  assert.deepEqual(proyecciones[0].valores,Array(8).fill(48610458));
  assert.equal(proyectar(proyecciones,0,0).crecimiento,null);
  for(const [i,{anno,valores:v}] of proyecciones.entries()){
    assert.equal(anno,2024+i);
    assert.equal(v.length,8);
    for(const j of hipotesis.keys()){
      const x=proyectar(proyecciones,i,j);
      assert.equal(x.brecha+v[0],v[j]);
      if(i)cerca(48610458*(1+x.crecimiento/100)**i,v[j],.001);
      assert.equal(x.alta,(v[5]-v[3])-(v[1]-v[0]));
      assert.equal(x.baja,(v[6]-v[4])-(v[2]-v[0]));
    }
  }
  assert.equal(proyectar(proyecciones,15,5).alta,12019);
  const x=proyectar(proyecciones,50,5);
  assert.deepEqual([x.poblacion,x.brecha,x.alta,x.baja],[65051447,10463252,254956,255067]);
  assert.equal(proyectar(proyecciones,50,7).poblacion,31869891);
});
test("31.09 · conservación de pares, signos, métricas y revisión del PIB por hora",()=>{
  for(const j of variables.keys())for(const k of periodosCN.keys()){
    const x=revisar(revisiones,j,k);
    assert.equal(x.datos.length,k===0?8:4);
    assert.ok(Math.abs(x.rm)<=x.ram+1e-10 && x.ram<=x.recm+1e-10);
    if(k)assert.ok(x.datos.every(f=>f.trimestre.endsWith(k===1?"24":"25")));
  }
  const pib=revisar(revisiones,0,0),horas=revisar(revisiones,1,0),prod=revisar(revisiones,2,0);
  assert.deepEqual(pib.datos.map(f=>f.cambio),[.1,.2,-.1,-.1,0,.3,0,.1]);
  assert.deepEqual(horas.datos.map(f=>f.cambio),[0,.3,0,0,0,0,0,0]);
  cerca(pib.rm,.0625);cerca(pib.ram,.1125);cerca(pib.recm,Math.sqrt(.17/8));
  cerca(prod.datos[1].cambio,100*(1.031/1.024-1.029/1.021));
  assert.equal(prod.suben,3);assert.equal(prod.bajan,3);
  cerca(prod.ram,.0986312720655);
});
test("20–31 · cobertura de talleres y proyectos reproducibles",async()=>{
  const temas=TEMAS.filter(t=>t.bloque>=20);
  assert.equal(temas.length,128);
  const bloques=[];
  for(const t of temas){
    const f=await cargarFicha(t.codigo),p=f.secciones.flatMap(s=>s.contenido);
    assert.equal(p.filter(x=>x.tipo==="seminario").length,1,t.codigo);
    assert.equal(p.find(x=>x.tipo==="seminario").casos.length,3,t.codigo);
    for(const {archivos} of p.filter(x=>x.tipo==="replica")){
      assert.ok(archivos.csv && archivos.py && archivos.R);
      bloques.push(t.bloque);
    }
  }
  assert.deepEqual(bloques.sort((a,b)=>a-b),[20,21,21,21,21,21,22,22,23,23,24,24,24,25,26,26,26,26,26,27,28,29,30,31]);
});
