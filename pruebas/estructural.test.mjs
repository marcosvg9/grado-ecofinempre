import test from "node:test";
import assert from "node:assert/strict";
import {sistema,contrasteEstructural,episodios,impulsos} from "../src/avanzado/motorEstructural.js";
import {estudioEstructural} from "../src/avanzado/estructural.js";
import {opciones,validaMetodos} from "../src/opcionesMetodos.js";
import {informe} from "../src/informeMetodos.js";
import {corregir} from "../src/avanzado/correccion.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
test("Estructural · signos sobre respuestas acumuladas, filtro anidado y normalización",()=>{
  for(const l of [1,10]){
    const s=sistema(l),ids=new Set(s.grupos[0].map(x=>x.i));
    assert.ok(s.grupos[1].length>0&&s.grupos[1].length<ids.size);
    for(const {q,b,i} of s.grupos[1]){
      assert.ok(ids.has(i));
      cerca(dot(q,q),1);
      assert.ok(b[2]>=Math.sqrt(s.cov[2][2])/4);
      for(const G of s.G.slice(0,3)){
        const [u,y,r]=G.map(row=>dot(row,q));
        assert.ok(u>=0&&y<=0&&r>0);
      }
    }
  }
});
test("Estructural · identidad histórica, impacto común y errores HAC",()=>{
  for(const l of [1,10])for(let c=0;c<=6;c++)for(const anio of episodios){
    const base=contrasteEstructural([l,c,1,anio]);
    const datos=base.s.csv.split("\n").slice(1).map(l=>l.split(","));
    const inicio=datos.findIndex(d=>d[0]===anio+"-01");
    for(const p of impulsos.keys()){
      const {ir,hist,bandas}=p===1?base:contrasteEstructural([l,c,p,anio]);
      cerca(ir[0][2].bvar,impulsos[p]/100);
      for(let h=0;h<24;h++)for(let j=0;j<3;j++){
        const a=ir[h][j],b=hist[h][j],ratio=impulsos[p]/25;
        assert.equal(a.n,428-h);
        if(h===0)cerca(a.lp,a.bvar);
        if(c)assert.ok(a.bvar>=bandas[h][j][0]-1e-8&&a.bvar<=bandas[h][j][1]+1e-8);
        cerca(a.bvar,base.ir[h][j].bvar*ratio);
        cerca(a.lp,base.ir[h][j].lp*ratio);
        cerca(a.se,base.ir[h][j].se*Math.abs(ratio));
        cerca(b.mon,base.hist[h][j].mon);
        cerca(b.observado,b.base+b.mon+b.otras);
        cerca(b.sin,b.observado-b.mon);
        const t=datos[inicio+h][j+1],ref=datos[inicio-1][j+1];
        cerca(b.observado,j===1?100*Math.log(t/ref):t-ref);
      }
    }
  }
});
test("Estructural · resultados de referencia y cuaderno",()=>{
  const cfg=opciones.estructural.base,r=estudioEstructural(cfg);
  cerca(r.serie[11].bvar,-.1035798171);
  cerca(r.serie[11].lp,1.84466873446);
  cerca(r.serie[3].observado,-18.4324623576);
  cerca(r.serie[3].mon,-3.438658806);
  assert.equal(r.filas.length,72);
  assert.equal(r.csv.trim().split("\n").length,73);
  assert.ok(!validaMetodos("estructural","10|7|1|2020|1|12"));
  for(const c of [cfg,[1,0,0,2008,0,1],[10,6,2,2022,2,24]]){
    const s=estudioEstructural(c);
    assert.ok(validaMetodos("estructural",c.join("|")));
    assert.doesNotMatch(informe("estructural",c,s,[]),/NaN|undefined|Infinity/);
    for(const [,v] of s.preguntas)assert.equal(corregir(v.toFixed(2).replace(".",","),v),"acierto");
  }
});
