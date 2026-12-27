import test from "node:test";
import assert from "node:assert/strict";
import {parsearRuta} from "../src/rutas.js";
import {modelos4} from "../src/avanzado/metodos4.js";
import {archivo,preparar,balance,resultados,periodos,fuentes,ajustar} from "../src/avanzado/mesaPIB.js";
import {replicaMesa} from "../src/avanzado/replicaMesa.js";
import {corregir} from "../src/avanzado/correccion.js";

test("Proyectos · rutas y archivo de dos ediciones",()=>{
  assert.deepEqual(parsearRuta("#/proyectos"),{vista:"proyectos"});
  assert.deepEqual(parsearRuta("#/proyectos/pib"),{vista:"proyectos",id:"pib"});
  assert.deepEqual(periodos,["2025T3","2025T4","2026T1","2026T2","2026T3"]);
  assert.equal(archivo.length,11);
  for(const f of archivo){
    assert.ok(f.fechaICM<=f.fechaIPI && f.fechaIPI<f.fechaAvance && f.fechaAvance<f.fechaPosterior);
    assert.ok([f.icm,f.ipi,f.avance,f.n1,f.e1,f.h1,f.posterior,f.n2,f.e2,f.h2].every(Number.isFinite));
    assert.equal(new Set(fuentes(f)).size,4);
    for(const [p,n,e] of [[f.avance,f.n1,f.e1],[f.posterior,f.n2,f.e2]])assert.ok(Math.abs(p-n-e)<.101);
  }
  assert.deepEqual(fuentes(archivo.at(-1)).map(x=>x.split("/").at(-1)),["ICM0826.htm","IPI0826.htm","avCNTR3T26.htm","CNTR3T26.htm"]);
});

for(const [i,t] of periodos.entries())test(t+" · aislamiento del corte y validación creciente",()=>{
  const x=preparar(archivo,t);
  const alterado=archivo.map(f=>({...f,posterior:300,h2:200,...(f.periodo>=t?{avance:500,h1:100}:{}),...(f.periodo>t?{ipi:20,icm:50}:{})}));
  assert.deepEqual(preparar(alterado,t),x);
  assert.equal(x.base.length,6+i);
  assert.equal(x.historico.length,2+i);
  assert.equal(x.pred.length,4);
  const prev=replicaMesa(x);
  assert.equal(prev.csv.trim().split("\n").length,8+i);
  assert.match(prev.csv.trim().split("\n").at(-1),/,,\s*$/);
  for(const s of Object.values(prev))assert.ok(!s.includes(archivo[6+i].fechaAvance));
  for(const [j,m] of x.medidas.entries()){
    const errores=x.historico.map(f=>f.avance-f.pred[j]);
    assert.ok(Math.abs(m[1]-errores.reduce((a,b)=>a+Math.abs(b),0)/errores.length)<1e-10);
    assert.ok(m[2]+1e-10>=m[1]);
  }
});
test("PIB · cierre y cambio de productividad entre ediciones",()=>{
  const f=archivo.at(-2);
  assert.equal(preparar(archivo,f.periodo).pred[3].toFixed(3),"0.706");
  const b=balance(f,.706);
  resultados(b).forEach((v,i)=>assert.equal(corregir(["-0,01","0","0,50","-0,60","0,10","-0,30"][i],v),"acierto"));
  assert.ok(Math.abs(b.delta-100*(100.7/101.1-100.7/100.8))<1e-10);
  const c=balance(archivo.at(-1),.55);
  assert.ok(Math.abs(c.revision-.1)<1e-10);
  assert.ok(Math.abs(c.final-c.error-c.revision)<1e-10);
  assert.throws(()=>ajustar(archivo.map(f=>({...f,icm:f.ipi}))),/variación/);
  assert.ok(Number.isFinite(ajustar(archivo.map(f=>({...f,icm:f.ipi})),1).b1));
});

const ejemplos=[
  [[.1,.1],[.1,.3],[-.2,-.1]],[[3,1],[1,2.5],[2,0]],
  [[-.026,.226],[-.183,.103],[.018,.142]],[[6,3.125],[8,7.03125],[6,100]],
  [[.5,.5],[.5,1/3],[.1,-.4]],[[.5,.25],[-2,4],[1,1]],
  [[4,3.6],[10,8],[2,3]],[[1,80],[1.5,50],[-.2,20]],
  [[1.08,.984],[.3,.75],[.6,.6]],[[100,0],[110,30],[103,-3]]
];
for(const [i,esperados] of ejemplos.entries()){
  const k="4."+String(i+1).padStart(2,"0");
  test(k+" · seis resultados, réplicas y curva",async()=>{
    const {default:f}=await import("../src/datos/fichas/f"+k.replace(".","-")+".js");
    const todos=f.secciones.flatMap(s=>s.contenido);
    const casos=todos.find(b=>b.tipo==="seminario").casos;
    assert.equal(casos.length,3);
    casos.forEach((c,j)=>{
      assert.equal(c.campos.length,2);
      c.campos.forEach(([,v],m)=>assert.ok(Math.abs(v-esperados[j][m])<.001));
    });
    const a=todos.find(b=>b.tipo==="replica").archivos;
    for(const lang of ["R","py"])assert.ok(a[lang].includes(a.csv.trim()));
    const m=modelos4[k];
    assert.notEqual(m.calcular(m.min)[0],m.calcular(m.max)[0]);
    for(let n=m.min;n<=m.max;n++){
      const v=m.calcular(n);
      assert.equal(v.length,m.etiquetas.length);
      assert.ok(v.every(Number.isFinite));
      assert.ok(m.interpretar(n));
    }
  });
}
