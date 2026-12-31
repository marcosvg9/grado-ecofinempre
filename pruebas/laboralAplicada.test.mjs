import test from "node:test";
import assert from "node:assert/strict";
import {curva,duracion} from "../src/avanzado/duracion.js";
import {estudioDuracion} from "../src/estudioDuracion.js";
import {delta,medias,suelo} from "../src/avanzado/seleccionLaboral.js";
import temas from "../src/avanzado/laboralAplicada.js";
import {corregir} from "../src/avanzado/correccion.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+" vs "+y);
const suma=a=>a.reduce((s,x)=>s+x,0);
test("21.11 · distingue censuras observadas, reempleos y episodios sin estado",()=>{
  const filas=[...curva(0),...curva(1)];
  assert.deepEqual(["d","c","u"].map(k=>suma(filas.map(f=>f[k]))),[1986,1255,102]);
  for(let i=0;i<2;i++)for(let r=0;r<3;r++){
    const g=curva(i,r);
    assert.equal(g[0].n,[[1446,1495,1495],[1795,1848,1848]][i][r]);
    for(const [j,f] of g.entries()){
      assert.equal(f.n-f.d-f.c,g[j+1]?.n??0);
      assert.ok(f.s>=0&&f.s<=f.previo);
      if(!f.d)assert.equal(f.s,f.previo);
      cerca(f.area,(g[j-1]?.area??0)+2*f.previo);
    }
  }
  cerca(curva(0)[1].s,(1-432/1446)*(1-243/1004));
});
test("21.12 · control independiente de Cox y sensibilidad en los 30 escenarios",()=>{
  const {vector}=duracion([13,0,0]);
  [0.17299591,0.01261192,9.84277906,0.44370098,0.01469306,18.37676754,
    0.34778326,0.31637585,0.38230856,0.28640083,0.25689617,0.31929411,
    0.78162949,0.61707947,0.99005831].forEach((v,i)=>cerca(v,vector[i]));
  for(const h of [4,8,13,20,26])for(const r of [0,1,2]){
    const a=estudioDuracion([h,r,0]),b=estudioDuracion([h,r,1]);
    assert.deepEqual(a.vector.slice(0,6),b.vector.slice(0,6));
    assert.notEqual(a.vector[6],b.vector[6]);
    for(const f of [a,b]){
      assert.equal(f.perfil.length,h+1);
      assert.equal(f.csv.trim().split("\n").length,2*h+1);
      assert.deepEqual(f.riesgos[h],[0,1].map(i=>curva(i,r)[h].n));
      assert.ok(f.tablas[2].filas[r][0].includes("actual"));
      assert.ok(f.vector.every(Number.isFinite));
      for(const j of [6,9,12])assert.ok(f.vector[j+1]<f.vector[j]&&f.vector[j]<f.vector[j+2]);
      for(const [,v] of f.preguntas)assert.equal(corregir(v.toFixed(2),v),"acierto");
    }
  }
});
test("21.13 y 21.14 · puntos de referencia y convexidad del coste por grupo",()=>{
  cerca(delta,-.2642072239);
  assert.deepEqual(medias.map(m=>m.n),[72,212,144]);
  const tres=[0,1,2].map(g=>suelo(g,3));
  assert.equal(suma(tres.map(f=>f.n)),178);
  assert.equal(suma(tres.map(f=>f.h)),216304);
  cerca(suma(tres.map(f=>f.aumento)),225600.5392);
  for(let g=0;g<3;g++)for(let p=1;p<8;p++){
    const a=suelo(g,p),b=suelo(g,p+1),c=b.aumento-a.aumento;
    assert.ok(a.n<=b.n&&b.n<=medias[g].n&&c>=a.h-1e-7&&c<=b.h+1e-7);
  }
});
test("Doce ejercicios y todos los valores de los simuladores de empleo",()=>{
  const claves=[[70.12,1004],[53.15,698],[96.21,1720],[55.38,-208.92],[63.14,-113.26],[69.16,-64.35],
    [.81,1.10],[.63,1.31],[.43,1.57],[65.28,63555.83],[44.34,114036.72],[25.69,48007.99]];
  assert.deepEqual(temas.flatMap(t=>t.casos.map(c=>c.campos.map(f=>+f[1].toFixed(2)))),claves);
  for(const t of temas)for(const m of t.proyecto.contenido[1].variantes){
    for(let i=m.min;i<=m.max;i++){
      assert.ok(m.calcular(i).every(Number.isFinite));
      assert.doesNotMatch(m.interpretar(i),/undefined|NaN|Infinity/);
    }
  }
});
