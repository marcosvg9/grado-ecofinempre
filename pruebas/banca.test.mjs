import test from "node:test";
import assert from "node:assert/strict";
import {merton,carteras,suma,netas,perdida,tension,ejemplos,balance} from "../src/avanzado/banca.js";
import temas from "../src/avanzado/riesgoBancario.js";
import {estudioBanca} from "../src/estudioBanca.js";
import {opciones,validaMetodos} from "../src/opcionesMetodos.js";
import {informe} from "../src/informeMetodos.js";
import {corregir} from "../src/avanzado/correccion.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-6,x+" vs "+y);
test("26.11 · bandas sin solapar y límites a las tasas",()=>{
  assert.deepEqual(carteras.map(c=>c.length),[7,7,7]);
  const t=tension([1,0,0,0,0]);
  assert.deepEqual(t.filas.map(f=>f.ead),[276168,10655,53737]);
  assert.deepEqual(t.filas.map(f=>f.publicada),[475,260,761]);
  cerca(t.inicial,1436.54589516);
  cerca(t.extra,0);
  cerca(perdida([150,32,97],8,15),150);
  cerca(tension([8,15,20,50,20]).final,12432.30530728);
});
test("26.12 · valoración del patrimonio y probabilidades de Merton",()=>{
  const v=merton(30,0);
  cerca(v.dd,1.5439744365);
  cerca(v.p,6.12972628);
  cerca(v.q,7.43730831);
  cerca(v.equity,14105.57062665);
  for(const c of [0,10,25])for(let s=12;s<=60;s++){
    const f=merton(s,c);
    assert.ok(0<f.p&&f.p<f.q&&f.q<100);
    assert.ok(f.equity>=f.v-23366*Math.exp(-.03)&&f.equity<f.v);
    if(s>12)assert.ok(f.equity>merton(s-1,c).equity);
  }
});
test("26.13 y 26.14 · reversión exacta de las dos fronteras y aislamiento de canales",()=>{
  cerca(netas(200,190),50);
  cerca(netas(200,125),75);
  const t=tension([1,0,0,0,0]);
  cerca(t.neto,balance.neto-1);
  cerca(t.liq,146.72139594);
  cerca(t.cet,13.46281556);
  const lista=opciones.banca.campos.reduce((a,[,o])=>a.flatMap(c=>Object.keys(o).map(v=>[...c,+v])),[[]]);
  assert.equal(lista.length,720);
  const clases=new Set();
  for(const c of lista){
    assert.ok(validaMetodos("banca",c.join("|")));
    const [f,l,g,s,h]=c,x=tension(c);
    assert.ok(x.vector.every(Number.isFinite));
    cerca(suma(x.filas.map(f=>f.extra)),x.extra);
    cerca(tension([f,l,x.maxApr,s,h]).cet,12);
    cerca(tension([f,l,g,x.maxFuga,h]).liq,100);
    cerca(tension([f,l,g,0,0]).margen,x.margen);
    cerca(tension([1,0,0,s,h]).caja,x.caja);
    const r=estudioBanca(c);
    const celda=r.mapa.find(y=>y.a===g).celdas.find(y=>y.f===s);
    assert.equal(celda.estado,r.cifras[3][1]);
    clases.add(celda.estado);
    for(const [,v] of r.preguntas)assert.equal(corregir(v.toFixed(2),v),"acierto");
  }
  assert.equal(clases.size,4);
});
test("Comité de riesgos · caso inicial, CSV de tramos e informe local",()=>{
  const config=opciones.banca.base,r=estudioBanca(config);
  assert.equal(r.cifras[3][1],"Capital");
  cerca(r.preguntas[0][1],2984.44869832);
  cerca(r.preguntas[1][1],23.22745038);
  assert.equal(r.csv.trim().split("\n").length,22);
  assert.equal(r.datos[0].filas.length,21);
  const html=informe("banca",config,r,["<img src=x>"]);
  assert.ok(html.includes("Objetivos incumplidos · aumento de APR")&&html.includes("11,57 %")&&html.includes("103,49 %"));
  assert.ok(!html.includes("<img")&&!html.includes("undefined"));
});
test("Banca · doce casos, 24 respuestas y 462 ajustes de los cuatro simuladores",()=>{
  const claves=[[146.10,73.05],[101.16,50.58],[366.59,183.29],[1.54,1.44],[1.19,1.09],[.59,.49],[114.99,38975.80],[103.49,9075.30],[91.99,-20825.20],[12.24,1654.24],[11.66,-2345.76],[11.08,-6345.76]];
  assert.deepEqual(temas.flatMap(t=>t.casos.map(c=>c.campos.map(f=>+f[1].toFixed(2)))),claves);
  let num=0;
  temas.forEach((t,i)=>t.proyecto.contenido[1].variantes.forEach((m,g)=>{
    for(let x=m.min;x<=m.max;x++){
      assert.deepEqual(m.calcular(x),ejemplos[i].calcular(g,x));
      assert.ok(m.calcular(x).every(Number.isFinite));
      assert.doesNotMatch(m.interpretar(x),/undefined|NaN|Infinity/);
      num++;
    }
  }));
  assert.equal(num,462);
});
