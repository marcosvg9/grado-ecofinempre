import test from "node:test";
import assert from "node:assert/strict";
import {series} from "../src/avanzado/seriesPracticas.js";
import {economia} from "../src/avanzado/economiaPractica.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {corregir} from "../src/avanzado/correccion.js";
import {CNTR,CNTR_OCTUBRE} from "../src/datos/coyuntura.js";
import {rentas} from "../src/avanzado/datos34.js";
import {nuevos,estimarPeso,descontar,sustituir,evaluarPeso} from "../src/avanzado/proyectos34.js";

const cerca=(v,ref)=>assert.ok(Math.abs(v-ref)<1e-7,v+" frente a "+ref);
const resultados=(k,i=0)=>(series[k]??economia[k]).casos[i].campos.map(a=>a[1]);
for (const [bloque,n] of [[15,12],[16,10],[2,14],[3,13]]){
  test("Cobertura de seminarios y réplicas en el bloque "+bloque,async()=>{
    for(let i=1;i<=n;i++){
      const k=bloque+"."+String(i).padStart(2,"0");
      const f=await cargarFicha(k);
      const contenido=f.secciones.flatMap(s=>s.contenido);
      const talleres=contenido.filter(v=>v.tipo==="seminario");
      assert.equal(talleres.length,1,k);
      assert.equal(talleres[0].casos.length,3,k);
      const archivos=contenido.find(v=>v.tipo==="replica").archivos;
      for(const ext of ["csv","py","R"])assert.ok(archivos[ext].trim(),k);
    }
  });
}
test("135 ejercicios, entrada decimal española y 45 curvas con respuesta finita",()=>{
  const nuevas={...series,...economia};
  assert.equal(Object.keys(nuevas).length,45);
  for(const [k,{casos,archivos,escenarios}] of Object.entries(nuevas)){
    assert.equal(archivos.csv.trim().split("\n").length,4);
    assert.equal(escenarios.length,3);
    escenarios.forEach((m,j)=>{
      assert.deepEqual(m.calcular(m.inicio),resultados(k,j));
      assert.notEqual(m.calcular(m.min)[0],m.calcular(m.max)[0],k);
      for(let i=m.min;i<=m.max;i++)assert.ok(m.calcular(i).every(Number.isFinite),k);
    });
    for(const c of casos){
      assert.equal(c.campos.length,2);
      assert.doesNotMatch(c.solucion.join(" "),/NaN|undefined|Infinity/);
      for(const [,v] of c.campos)assert.equal(corregir(v.toFixed(2).replace(".",","),v),"acierto");
    }
  }
});
test("Revisiones, factores implícitos y restricciones temporales",()=>{
  rentas.forEach(([t,d,s,c],i)=>{
    assert.equal(t,CNTR[i].periodo);
    assert.equal(s+c,d);
  });
  for(let i=0;i<3;i++){
    const j=14-i;
    cerca(resultados("15.01",i)[0]*CNTR[j].d1/100,rentas[j][1]);
    cerca(resultados("15.08",i)[1],100*(CNTR[j].pib/CNTR[j-1].pib-CNTR_OCTUBRE[j].pib/CNTR_OCTUBRE[j-1].pib));
    const s=rentas.slice(8,12).map(v=>v[i+1]),total=s.reduce((a,b)=>a+b,0);
    cerca(resultados("15.09",i)[1],1.02*s[3]);
    const [exterior,interior]=resultados("15.10",i);
    cerca(2*(exterior+interior),.01*total);
    const [primero,ajuste]=resultados("16.09",i);
    cerca(primero+(total-s[0])*(1+ajuste/100),total);
  }
});
test("Identidad horizontal después de la proyección y del redondeo",()=>{
  for(let i=0;i<3;i++){
    const r=CNTR.at(-1-i),o=CNTR_OCTUBRE.at(-1-i),delta=o.d1-r.d11-r.d12;
    const [residuo,total]=resultados("16.02",i);
    cerca(residuo,delta);
    cerca(total,r.d11+r.d12+2*delta/3);
    const [mint,salarios]=resultados("16.04",i);
    cerca(mint,salarios+r.d12+delta/7);
    cerca(resultados("16.10",i)[1]+100*Math.round(r.d11/100),100*Math.round(r.d1/100));
  }
  cerca(resultados("16.06")[0],1283);
});
test("Controles de teoría económica en las tres observaciones",()=>{
  for(let i=0;i<3;i++){
    const pc=[3.28,3.18,3.21][i];
    assert.ok(pc<resultados("2.08",i)[0] && resultados("2.08",i)[0]<resultados("2.07",i)[0]);
    const [y,r]=resultados("3.05",i);
    cerca(.5*y+2*r,resultados("3.04",i)[1]/2);
    const [g,s]=resultados("3.11",i);
    cerca(104/(1+g/100)-s,100);
  }
  cerca(resultados("2.01")[0],343.16);
  cerca(resultados("3.01")[1],377922);
});
test("Proyectos 05–07, datos de control y sensibilidad",()=>{
  for(const p of Object.values(nuevos)){
    const [nombre,min,max]=p.control;
    for(let i=min;i<=max;i++)assert.doesNotMatch(p.simular(i),/undefined|NaN|Infinity/,nombre);
  }
  for(const f of nuevos.energia.filas){
    const [,,meta,gw,,,cuota]=sustituir(f);
    cerca(gw*8784*f[4]/100*(1-f[5]/100),meta);
    cerca(cuota,60.2);
  }
  assert.throws(()=>descontar(.02),RangeError);
  const a=descontar(.08);
  cerca(a[2],4814);
  cerca(a[7]-a[6],5773);
  assert.ok(descontar(.07)[6]>a[6] && a[6]>descontar(.09)[6]);
});
test("Cartera sin filtración de los rendimientos de prueba",()=>{
  const p=nuevos.cartera;
  assert.equal(p.filas.length,401);
  assert.equal(p.inicial,301);
  assert.equal(p.base.split("\n").at(-1).split(",")[0],"1760");
  const w=estimarPeso(p.filas);
  cerca(w,0.3431322118137);
  cerca(estimarPeso(p.filas.map((f,i)=>i<301?f:[f[0],0,0])),w);
  const [,,r]=evaluarPeso(1);
  cerca(r,100*(p.filas.at(-1)[1]/p.filas[300][1]-1));
  assert.throws(()=>estimarPeso(p.filas.map(([i,x])=>[i,x,x])));
});
