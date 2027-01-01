import test from "node:test";
import assert from "node:assert/strict";
import {resolver,mandatos,cierres} from "../src/mandatos.js";
import {replicaMandato} from "../src/replicaMandato.js";
import {validarProgreso} from "../src/almacen.js";
import {grupoBorrador,listarTrabajos} from "../src/trabajos.js";
import {parsearRuta} from "../src/rutas.js";
import {TEMAS} from "../src/datos/temario.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
const copia=borradores=>validarProgreso(JSON.stringify({estudiados:{},notas:{},repaso:{},borradores})).estado;
test("Los seis mandatos respetan las decisiones pasadas y acotan la evaluación en sus 1.458 ramas",()=>{
 assert.equal(Object.keys(mandatos).length,6);
 for(const [id,c] of Object.entries(mandatos)){
  assert.ok(c.fichas.every(k=>TEMAS.some(t=>t.codigo===k)));
  assert.equal(parsearRuta("#/laboratorio/simulaciones/"+id).id,"simulaciones/"+id);
  for(let i=0;i<243;i++){
   const s=i.toString(3).padStart(5,"0"),r=resolver(id,s);
   assert.deepEqual(r.historial.slice(0,4),resolver(id,s.slice(0,4)).historial);
   assert.equal(r.historial.length,5);
   assert.ok(r.puntos>0&&r.puntos<=100);
   for(const {estado,perdidas} of r.historial){
    assert.equal(estado.length,c.nombres.length);
    assert.ok(estado.every(Number.isFinite));
    assert.ok(perdidas.length===3&&perdidas.every(x=>Number.isFinite(x)&&x>=0));
    if(id==="direccion"){
     assert.ok(estado[1]>=4-1e-8&&estado[2]>=0);
     cerca(estado[0],estado[1]-estado[2]+.75*estado[3]+estado[4]);
    }
    if(id==="supervision"){
     cerca(estado[0],100*estado[1]/estado[3]);
     assert.ok(estado[2]>=0&&estado[3]>0);
    }
   }
  }
  assert.throws(()=>replicaMandato(id,"012"));
  assert.throws(()=>resolver(id,"001203"));
  assert.throws(()=>resolver(id,[1,1]));
 }
 assert.throws(()=>resolver("constructor","1"));
});
test("Copias y Mis trabajos distinguen los mandatos de los casos breves",()=>{
 for(const id of Object.keys(mandatos)){
  const k="sim-"+id+"-",ruta="simulaciones/"+id;
  assert.equal(grupoBorrador(k+"nota-4"),ruta);
  const borradores={[k+"pasos"]:"0121",[k+"nota-4"]:"Mi tesis"};
  const e=copia({...borradores,[k+"nota-5"]:"x",[k+"nota-0"]:"x".repeat(501)});
  assert.deepEqual(e.borradores,borradores);
  const [v]=listarTrabajos(e);
  assert.equal(v.clave,ruta);
  assert.match(v.paso,/5 de 5/);
  assert.equal(listarTrabajos(copia({[k+"pasos"]:"01210"}))[0].fase,"Terminados");
  assert.equal(copia({[k+"pasos"]:"111111"}),undefined);
 }
});
test("Las decisiones monetarias tienen retardo y la previsión fiscal precede al shock",()=>{
 const a=resolver("bce","00"),b=resolver("bce","20");
 cerca(a.historial[0].estado[0],b.historial[0].estado[0]);
 cerca(a.estado[0]-b.estado[0],.32*.45*4);
 const [d,g,,f]=resolver("airef","1").estado;
 cerca(g-f,.4);
 cerca(d,105*1.024/(1+g/100)/1.02);
});
test("El remedio limita el HHI y mantiene la vigilancia durante las rondas siguientes",()=>{
 const r=resolver("cnmc","10");
 cerca(r.historial[0].estado[1],1600+.35*2*12*10);
 cerca(r.estado[3],.5);
});
test("La venta forzosa afecta a la solvencia y los equipos tardan en generar caja",()=>{
 const r=resolver("supervision","000").estado;
 cerca(r[2],0);
 cerca(r[1],12-.5-1-2.5-.2*3/.8);
 const f=resolver("direccion","12").historial;
 cerca(f[0].estado[1],10+3-.03*4-6);
 cerca(f[1].estado[4],f[0].estado[1]-4);
 cerca(f[1].estado[2],4+5+.03*4-.2*6);
});
test("El gestor observa las pérdidas diarias y parte del peso efectivo previo",()=>{
 assert.equal(cierres.length,51);
 const r=resolver("fondo","11111");
 const [a,b]=r.historial;
 cerca(a.estado[0],50+50*cierres[10][1]/cierres[0][1]);
 cerca(b.estado[4],.002*a.estado[0]*Math.abs(.5-a.estado[1]/100));
 const cierresParciales=[100,...r.historial.map(h=>h.estado[0])];
 const d=Math.max(...cierresParciales.map((x,i)=>100*(1-x/Math.max(...cierresParciales.slice(0,i+1)))));
 assert.ok(r.estado[3]>d);
});
