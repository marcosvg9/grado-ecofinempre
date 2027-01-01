import test from "node:test";
import assert from "node:assert/strict";
import {preparar} from "../src/resultadosMetodos.js";
import {opciones,validaMetodos} from "../src/opcionesMetodos.js";
import {informe} from "../src/informeMetodos.js";
import {parsearRuta} from "../src/rutas.js";
import {espacial,sintetico,desigualdad,regiones,distribucion} from "../src/avanzado/motorTerritorio.js";
import {corregir} from "../src/avanzado/correccion.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+" vs "+y);
const sum=a=>a.reduce((s,v)=>s+v,0);
test("España · matriz simétrica de vecindad sin autorrelaciones e identidad de Moran",()=>{
 for(const orden of [1,2]){
  const r=espacial([1997,orden]);
  assert.equal(r.filas.length,15);
  r.red.forEach((v,i)=>{
    assert.ok(v.length>0&&!v.includes(i));
    assert.equal(new Set(v).size,v.length);
    v.forEach(j=>assert.ok(r.red[j].includes(i)));
  });
  cerca(sum(r.filas.map(f=>f[3]))/15,r.I);
  cerca(sum(r.filas.map(f=>f[1])),0);
  assert.ok(r.sar.logL>=r.ols.logL&&r.sem.logL>=r.ols.logL);
  if(orden===1){cerca(r.I,.45718439913);cerca(r.p,.004);cerca(r.sar.r,.7);cerca(r.sem.r,.85)}
 }
});
test("País Vasco · los datos posteriores no cambian los pesos",()=>{
 const c=[1955,1,0],r=sintetico(c);
 const alt=sintetico(c,regiones.map((a,i)=>a.map((v,j)=>i===15&&j>=15?v+1:v)));
 assert.deepEqual(alt.pesos,r.pesos);
 cerca(alt.delta-r.delta,1);
 cerca(r.pre,.07696564186);
 assert.equal(r.placebos.length,16);
 for(const id of [0,14,10]){
   const s=sintetico([1955,1,id]);
   cerca(sum(s.pesos.map(([,w])=>w)),1);
   assert.ok(s.pesos.every(([i,w])=>w>=0&&i!==17&&i!==id));
   assert.ok(s.placebos.every(([i])=>i!==id&&i!==17));
 }
});
test("Lorenz · límites, descomposición y equilibrio del reparto",()=>{
 const eq=distribucion([4,4,4]);cerca(eq.gini,0);cerca(eq.lorenz[20],.2);
 for(const escala of [0,1,2])for(const tasa of [0,10,25])for(const grupo of [0,1]){
   const {antes,fin,filas,entre,dentro,perfil}=desigualdad([escala,tasa,grupo]);
   assert.equal(sum(filas.map(v=>v[1])),23972);
   cerca(sum(filas.map(v=>v[3])),1);
   cerca(fin.m,antes.m);
   cerca(fin.gini,antes.gini*(1-tasa/100));
   cerca(fin.theil,entre+dentro);
   assert.deepEqual(perfil[0],[0,0,0]);assert.deepEqual(perfil.at(-1),[100,100,100]);
   assert.ok(perfil.every(([k,x,y])=>x<=y+1e-8&&y<=k+1e-8));
 }
});
for(const id of ["espacial","sintetico","desigualdad"])test(id+" · rutas, preguntas, exportación e informe",()=>{
 const c=opciones[id].base,r=preparar[id](c);
 assert.equal(parsearRuta("#/laboratorio/investigacion/"+id).id,"investigacion/"+id);
 assert.ok(validaMetodos(id,c.join("|")));
 assert.ok(!validaMetodos(id,"999|0|0"));
 assert.doesNotMatch(informe(id,c,r,["<img>"]),/NaN|undefined|Infinity|<img>/);
 for(const [,v] of r.preguntas)assert.equal(corregir(v.toFixed(2).replace(".",","),v),"acierto");
 for(const k of ["py","R","csv"])assert.ok(r.archivos[k].length>1000);
});
