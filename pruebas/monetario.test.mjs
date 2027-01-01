import test from "node:test";
import assert from "node:assert/strict";
import {ajustarMonetario,escenarioMonetario,impacto,propagar,shocks} from "../src/avanzado/motorMonetario.js";
import {estudioMonetario} from "../src/avanzado/monetario.js";
import {opciones,validaMetodos} from "../src/opcionesMetodos.js";
import {informe} from "../src/informeMetodos.js";
import {corregir} from "../src/avanzado/correccion.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
const sumar=v=>v.reduce((a,b)=>a+b,0);

test("BVAR · fechas de corte, identificación recursiva y covarianza reconstruida",()=>{
  for(const fin of [2007,2019,2024])for(const l of [1,10]){
    const a=ajustarMonetario(fin,l);
    assert.equal(a.n,12*(fin-1988)-4);
    assert.ok(a.csv.split("\n").at(-1).startsWith(fin+"-12,"));
    assert.equal(a.csv.split("\n").length,a.n+5);
    for(const o of [0,1]){
      const P=impacto(a.cov,o);
      for(let i=0;i<3;i++)for(let j=0;j<3;j++)
        cerca(sumar(P[i].map((x,k)=>x*P[j][k])),a.cov[i][j]);
      if(o===0)assert.deepEqual([P[0][2],P[1][2]],[0,0]);
      else assert.deepEqual(P[2].slice(0,2),[0,0]);
    }
  }
});

test("BVAR · respuesta acumulada de un AR(1) diagonal conocido",()=>{
  const B=Array.from({length:10},()=>[0,0,0]);
  B[1][0]=.5;
  B[0][0]=15;
  const G=propagar(B,[[1,0,0],[0,1,0],[0,0,1]]);
  G.forEach((g,h)=>{
    cerca(g[0][0],2*(1-.5**(h+1)));
    cerca(g[1][1],1);
    cerca(g[2][0],0);
  });
});

test("BVAR · normalización del tipo, escalado y simetría de las bandas y FEVD",()=>{
  for(const fin of [2007,2019,2024])for(const l of [1,10]){
    const a=ajustarMonetario(fin,l),base=escenarioMonetario(a,50);
    for(const pb of shocks){
      const x=escenarioMonetario(a,pb);
      for(const o of [0,1]){
        cerca(x[o][0][2].ir,pb/100);
        for(let h=0;h<24;h++)for(let j=0;j<3;j++){
          const v=x[o][h][j],b=base[o][h][j];
          assert.ok(v.lo<=v.hi&&v.varianza>0);
          cerca(v.ir,b.ir*pb/50);
          cerca(v.lo,(pb<0?b.hi:b.lo)*pb/50);
          cerca(v.hi,(pb<0?b.lo:b.hi)*pb/50);
          assert.deepEqual(v.partes,b.partes);
          cerca(sumar(v.partes),100);
          cerca(v.varianza,x[1-o][h][j].varianza);
          if(h)assert.ok(v.varianza>=x[o][h-1][j].varianza);
        }
      }
      cerca(x[1][0][2].partes[2],100);
      cerca(x[0][0][0].partes[2],0);
      cerca(x[0][0][1].partes[2],0);
    }
  }
});

test("BVAR · ejercicio, corrección decimal e informe en los dos órdenes",()=>{
  const c=opciones.monetario.base,r=estudioMonetario(c);
  cerca(r.serie[11].ir,.448418548);
  cerca(r.otra[11].ir,.670214028);
  cerca(r.serie[11].partes[2],1.110922504);
  assert.equal(r.filas.length,144);
  assert.equal(r.csv.trim().split("\n").length,145);
  assert.ok(!validaMetodos("monetario","2019|10|3|0|1|25"));
  for(const o of [0,1])for(const j of [0,1,2])for(const H of [1,2,12,24]){
    const cfg=[2024,1,0,o,j,H],s=estudioMonetario(cfg);
    assert.ok(validaMetodos("monetario",cfg.join("|")));
    assert.doesNotMatch(informe("monetario",cfg,s,[]),/NaN|undefined|Infinity/);
    for(const [,v] of s.preguntas)assert.equal(corregir(v.toFixed(2).replace(".",","),v),"acierto");
    cerca(s.preguntas[0][1],s.serie[H-1].ir-s.otra[H-1].ir);
  }
});
