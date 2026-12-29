import test from "node:test";
import assert from "node:assert/strict";
import {capitulos,fuentesPGE} from "../src/datos/leccionesPGE.js";
import {ley,gastos,ingresos,politicas} from "../src/datos/pge.js";
import {csvPGE,suma,balances,ajustes,sectores,serie,simularFiscal} from "../src/pge.js";
import {TEMAS} from "../src/datos/temario.js";
import {parsearRuta} from "../src/rutas.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos,conflictos,combinar} from "../src/trabajos.js";

test("PGE · rutas, bibliografía y evaluación",()=>{
 assert.equal(parsearRuta("#/estudios/pge").idCaso,"pge");
 assert.equal(capitulos.length,14);
 capitulos.forEach(({temas,fuentes,test},i)=>{
  assert.equal(parsearRuta("#/estudios/pge/"+(i+1)).capitulo,i+1);
  temas.forEach(c=>assert.ok(TEMAS.some(t=>t.codigo===c),c));
  fuentes.forEach(k=>assert.equal(new URL(fuentesPGE[k][1]).protocol,"https:"));
  assert.equal(test[1].length,3);
  assert.ok(test[1][test[2]]&&test[3]);
 });
 for(const n of ["0","15","2/a"])assert.notEqual(parsearRuta("#/estudios/pge/"+n).vista,"estudios");
});
test("PGE · art. 2 y cierre, céntimo a céntimo",()=>{
 assert.equal(ley.length,27);
 assert.equal(suma(ley,1),485985812220);
 assert.equal(politicas.length,28);
 const iguales=(x,y)=>assert.equal(Math.round(x*100),Math.round(y*100));
 for(const [,i,m,d,,o,p,pendiente,r] of [...politicas,...gastos]){
  iguales(i+m,d);iguales(o-p,pendiente);iguales(d-o,r);
 }
 for(let i=1;i<=8;i++)assert.equal(suma(gastos,i),suma(politicas,i));
 for(const [nombre,i,m,d,b,a,c,n,rec,pendiente,desv] of ingresos){
  iguales(i+m,d);iguales(b-a-c,n);iguales(n-rec,pendiente);// En VIII la desviación publicada difiere de la resta simple. Véase capítulo 5.
  if(nombre.startsWith("8 ")){
   iguales(desv,447660046.04);
   iguales(desv-(n-d),4665731774.39);
  }else iguales(n-d,desv);
 }
 assert.equal(suma(gastos,5),558942803296.28);
 assert.equal(suma(ingresos,7),558652304216.87);
 assert.equal(balances[2][3],-46375115430.52);
 assert.equal(balances[6][3],-290499079.41);
 const v=politicas.find(([k])=>k.startsWith("26"));
 assert.equal((100*v[5]/v[3]).toFixed(2),"49.42");
 assert.equal((100*v[6]/v[5]).toFixed(2),"98.70");
 for(const [k,filas] of Object.entries({ley,ingresos,gastos,politicas})){
  const csv=csvPGE(k).split("\r\n");
  assert.equal(csv.length,filas.length+1);
  filas.forEach((f,i)=>assert.deepEqual(csv[i+1].split(";").slice(1).map(x=>Number(x.replace(",","."))),f.slice(1)));
 }
});
test("PGE · conciliación, series y escenarios",()=>{
 assert.equal(-40799+suma(ajustes,1),-34681);
 assert.equal(suma(sectores,1),serie.at(-1)[2]);
 assert.equal(serie.at(-1)[3]-serie.at(-2)[3]+serie.at(-1)[2],18600);
 const a=simularFiscal([0,2000,0,0]),b=simularFiscal([2000,2000,0,0]);
 assert.equal(a.saldo,-54669);
 assert.equal(b.saldo,-52669);
 assert.equal(a.deuda-b.deuda,2000);
 assert.ok(simularFiscal([2000,2000,4,0]).ratioDeuda<b.ratioDeuda);
});
test("PGE · progreso, combinación de copias e informe final",()=>{
 const borradores={"pge-nota-14":"Informe","pge-test":capitulos.map(l=>l.test[2]).join("")};
 capitulos.forEach((_,i)=>borradores["pge-leido-"+(i+1)]="1");
 const r=validarProgreso(JSON.stringify({estudiados:{},notas:{},repaso:{},borradores:{...borradores,"pge-leido-15":"1","pge-nota-0":"x"}}));
 assert.deepEqual(r.estado?.borradores,borradores);
 const fila=listarTrabajos(r.estado)[0];
 assert.equal(fila.url,"#/estudios/pge");
 assert.equal(fila.fase,"Terminados");
 const b={borradores:{"pge-nota-14":"Revisión"}};
 assert.deepEqual(conflictos(r.estado,b),["estudios/pge"]);
 assert.equal(combinar(r.estado,b,{"estudios/pge":"archivo"},true).borradores["pge-nota-14"],"Revisión");
});
