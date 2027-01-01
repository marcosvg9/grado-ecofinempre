import test from "node:test";
import assert from "node:assert/strict";
import {bases} from "../src/avanzado/motorMesaEstadistica.js";
import {estudioMesa} from "../src/avanzado/mesaEstadistica.js";
import {robustezMesa,sensibilidad,remuestreo,bloques} from "../src/avanzado/robustezMesa.js";
import {resumenRobustez,anexarRobustez} from "../src/avanzado/informeRobustez.js";
import {mesa,validaRobustez} from "../src/disenoEstadistico.js";
import {informe} from "../src/informeMetodos.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos} from "../src/trabajos.js";
const c=mesa.base;
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" vs "+y);
test("Validación · las veinte ecuaciones se seleccionan sin acceder a la prueba",()=>{
 for(let d=0;d<3;d++){
  const cfg=c.slice();cfg[0]=d;
  const datos=structuredClone(bases[d]),t=robustezMesa(cfg,null),{s,r}=t;
  assert.equal(new Set(s.opciones.map(v=>v.cfg.join())).size,20);
  assert.equal(s.opciones.filter(v=>v.actual).length,1);
  cerca(s.actual.rmse,r.rmse);
  assert.ok(s.hasta<r.prueba[0][0]);
  for(const f of datos.slice(-r.reserva))f[1]+=10;
  const b=sensibilidad(cfg,datos);
  assert.deepEqual(b.opciones.map(v=>v.val),s.opciones.map(v=>v.val));
  assert.equal(b.ganador.id,s.ganador.id);
  assert.notEqual(b.actual.rmse,s.actual.rmse);
 }
});
test("Paro · la ecuación de menor error previo puede perder frente a la inicial",()=>{
 const {s,mc,boot}=robustezMesa(c,null);
 assert.equal(s.ganador.id,16);
 assert.equal(s.actual.id,4);
 assert.ok(s.ganador.val<s.actual.val&&s.ganador.rmse>s.actual.rmse);
 cerca(boot.li,.031984194); cerca(boot.ls,.090588856);
 assert.equal(mc.aciertos,36);
});
test("Bootstrap · el emparejamiento conserva diferencias conocidas y trata empates",()=>{
 for(const L of bloques(5)){
  const a=remuestreo([1,1,1,1,1],[2,2,2,2,2],L,95,127);
  assert.deepEqual(a,{L,li:-1,ls:-1,gana:1});
 }
 const r=robustezMesa(c,c);
 for(const b of r.muestras)assert.deepEqual([b.li,b.ls,b.gana],[0,0,0]);
 const x=robustezMesa(c,[1,...c.slice(1)]);
 assert.equal(x.ref,null);
 cerca(x.delta,x.r.rmse-x.r.ref);
});
test("Monte Carlo · misma semilla, intervalos anidados y estrés sin variar pronósticos",()=>{
 const a=robustezMesa(c,null,[80,0,100,73]),b=robustezMesa(c,null,[95,0,100,73]),d=robustezMesa(c,null,[95,0,200,73]);
 assert.deepEqual(a.vector,robustezMesa(c,null,[80,0,100,73]).vector);
 assert.deepEqual(b.muestras,d.muestras);
 assert.ok(b.boot.li<=a.boot.li&&b.boot.ls>=a.boot.ls);
 assert.ok(d.mc.ancho>b.mc.ancho&&d.mc.ancho<2*b.mc.ancho);
 for(let i=0;i<a.r.reserva;i++){
  const x=a.mc.bandas[i],y=b.mc.bandas[i],z=d.mc.bandas[i];
  assert.ok(z[3]<=y[3]&&y[3]<=x[3]&&z[4]>=y[4]&&y[4]>=x[4]);
  cerca(x[2],z[2]);
 }
});
test("Monte Carlo · la banda de la primera fecha no utiliza el resultado observado",()=>{
 const datos=structuredClone(bases[0]),r=robustezMesa(c,null);
 datos[datos.length-r.r.reserva][1]+=6;
 const b=robustezMesa(c,null,undefined,datos);
 assert.deepEqual(r.mc.bandas[0].slice(2,5),b.mc.bandas[0].slice(2,5));
 assert.equal(b.mc.aciertos<=b.r.reserva,true);
});
test("Robustez · escenarios, tablas, copia de progreso e informe",()=>{
 const pref="95|2|150|2027";
 assert.ok(validaRobustez(pref));
 for(const v of ["90|3|150|127","0|0|0|0",null,"95|2|200|1"])assert.ok(!validaRobustez(v));
 const b={"inv-mesa-robustez":pref};
 const {estado}=validarProgreso(JSON.stringify({estudiados:{},borradores:b}));
 assert.deepEqual(estado.borradores,b);
 assert.ok(listarTrabajos(estado).some(x=>x.clave==="investigacion/mesa"));
 const t=robustezMesa(c,null,pref.split("|").map(Number)),res=resumenRobustez(c,t);
 const html=informe("mesa",c,anexarRobustez(estudioMesa(c),res),["<img>"]);
 assert.match(html,/Monte Carlo/);
 assert.match(html,/Intervalos predictivos al 95 %/);
 assert.match(html,/2027/);
 assert.doesNotMatch(html,/NaN|undefined|Infinity|<img>/);
 assert.deepEqual(res.descargas.map(v=>v[2].trim().split("\n").length),[21,4,37]);
});
