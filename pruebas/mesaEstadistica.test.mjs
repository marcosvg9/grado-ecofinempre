import test from "node:test";
import assert from "node:assert/strict";
import {bases,ajustarMesa} from "../src/avanzado/motorMesaEstadistica.js";
import {estudioMesa} from "../src/avanzado/mesaEstadistica.js";
import {mesa,comparables,cortes,ecuacion} from "../src/disenoEstadistico.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos} from "../src/trabajos.js";
import {informe} from "../src/informeMetodos.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+" vs "+y);
test("Mesa · observaciones de prueba no contaminan el ajuste ni su propia predicción",()=>{
 for(let d=0;d<3;d++){
  const c=[d,0,1,3,3,0,1,1],datos=structuredClone(bases[d]),a=ajustarMesa(c,datos);
  datos[datos.length-a.reserva][1]+=1;
  const b=ajustarMesa(c,datos);
  assert.deepEqual(a.beta,b.beta);
  assert.deepEqual(a.hc,b.hc);
  cerca(a.prueba[0][2],b.prueba[0][2]);
  cerca(a.prueba[0][3]+1,b.prueba[0][3]);
  assert.notEqual(a.prueba[1][2],b.prueba[1][2]);
 }
});
test("Mesa · media de entrenamiento, residuos y logaritmos reproducibles",()=>{
 const a=ajustarMesa(mesa.base);
 cerca(a.rmse,.17482539615);
 cerca(a.ganancia,-54.30463367);
 cerca(a.beta[1],-.2977485591);
 cerca(a.hc.length,3);
 cerca(a.resultados.slice(0,a.n).reduce((s,f)=>s+f[3],0),0);
 for(let d=0;d<3;d++){
  assert.ok(bases[d].every(f=>f.slice(1).every(x=>x>0&&Number.isFinite(x))));
  for(let y=0;y<3;y++)for(let t=0;t<4;t++)for(let m=0;m<4;m++){
   const c=[d,y,t,(t+1)%4,m,2,0,t%3],r=ajustarMesa(c);
   assert.equal(r.reserva,cortes(d)[t%3]);
   assert.equal(r.k,ecuacion(c).length-1);
   if(m===0){cerca(r.ganancia,0);cerca(r.beta[0],r.base)}
  }
 }
});
test("Mesa · se compara solo con igual objetivo y periodo",()=>{
 const actual=mesa.base,a=[0,0,1,1,2,1,0,1],r=estudioMesa(actual,a);
 assert.ok(comparables(a,actual));
 assert.ok(r.csv.includes("estimado_A"));
 assert.ok(r.a&&r.mesa.prueba[0][0]===r.a.prueba[0][0]);
 for(const i of [0,1,2,7]){
  const otro=a.slice();otro[i]=(a[i]+1)%3;
  const incompatible=estudioMesa(actual,otro);
  assert.ok(!incompatible.a&&!incompatible.csv.includes("estimado_A"));
 }
 const c=[2,2,1,2,3,1,1,0],h=informe("mesa",c,estudioMesa(c),[]);
 assert.match(h,/5 años/);
 assert.match(h,/Madrid/);
 assert.doesNotMatch(h,/Producción industrial|NaN|undefined/);
});
test("Mesa · Mis trabajos conserva el modelo A y rechaza configuraciones ajenas",()=>{
 const b={"inv-mesa-referencia":mesa.base.join("|"),"inv-mesa-modelo":"2|1|0|1|3|2|1|0","inv-mesa-nota1":"Conclusión"};
 const state=validarProgreso(JSON.stringify({estudiados:{},borradores:{...b,"inv-mesa-prueba":"1","inv-espacial-referencia":"2"}})).estado;
 assert.deepEqual(state.borradores,b);
 assert.ok(listarTrabajos(state).some(x=>x.clave==="investigacion/mesa"));
});
