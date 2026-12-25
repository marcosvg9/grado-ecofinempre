import test from "node:test";
import assert from "node:assert/strict";
import banco from "../src/datos/preguntas.js";
import {BLOQUES} from "../src/datos/temario.js";
import {indiceTest,preparar,puntuar,diagnostico,avanzar,restante,tiempo,validarExamenes,tamanos} from "../src/evaluacion.js";
import {validarProgreso} from "../src/almacen.js";
import {parsearRuta} from "../src/rutas.js";

const indice=indiceTest(banco),inicio=1798000000000;
const crear=(config={},t=inicio)=>preparar(indice,{bloque:3,cantidad:5,limite:300,...config},t);
const entregar=(e,n)=>({...e,fin:e.inicio+9000,items:e.items.map((i,k)=>({...i,r:k<n?indice.get(i.id).correcta:-1}))});
const panel=lista=>diagnostico({examenes:lista},banco,"2026-12-24");

test("Rutas de progreso, exámenes e intentos",()=>{
  assert.equal(parsearRuta("#/progreso").vista,"progreso");
  assert.equal(parsearRuta("#/examen").vista,"examen");
  assert.equal(parsearRuta("#/examen/31").bloque,31);
  assert.equal(parsearRuta("#/examen/19").bloque,19);
  assert.equal(parsearRuta("#/examen/intento/"+inicio).intento,inicio);
  for(const s of ["0","32","33","99","-1","1.01","intento/NaN","intento/0"])
    assert.equal(parsearRuta("#/examen/"+s).vista,"plan");
  assert.equal(parsearRuta("#/laboratorio/examen").vista,"laboratorio");
});

test("Todas las materias admiten su bloque completo y cada opción conserva su explicación",()=>{
  const ids=new Set();
  for(const {id} of BLOQUES){
    for(const cantidad of tamanos(id)){
      const e=crear({bloque:id,cantidad});
      assert.equal(e.items.length,cantidad);
      assert.equal(new Set(e.items.map(i=>i.id)).size,cantidad);
      assert.equal(validarExamenes([e]).descartados,0);
      for(const i of e.items){
        const p=indice.get(i.id);
        ids.add(i.id);
        assert.equal(p.bloque,id);
        assert.ok(i.orden.includes(p.correcta));
        assert.ok(i.orden.every(k=>p.porque[k]&&p.opciones[k]));
      }
    }
  }
  assert.equal(ids.size,indice.size);
  assert.equal(indice.size,1021);
});

test("El examen general equilibra los 31 bloques y no repite preguntas",()=>{
  for(const cantidad of tamanos(0)){
    const e=crear({bloque:0,cantidad});
    assert.equal(new Set(e.items.map(i=>i.id)).size,cantidad);
    for(const {id} of BLOQUES)assert.equal(e.items.filter(i=>indice.get(i.id).bloque===id).length,cantidad/BLOQUES.length);
  }
});
test("Cada vuelta del examen de bloque cubre antes las fichas diferentes",()=>{
  for(const b of BLOQUES){
    const e=crear({bloque:b.id,cantidad:b.temas.length});
    assert.equal(new Set(e.items.map(i=>indice.get(i.id).codigo)).size,b.temas.length);
  }
});

test("El reloj limita la respuesta, cierra incluso tras recargar y no duplica entregas",()=>{
  const e=crear();
  assert.equal(tiempo(restante(e,inicio+7000)),"4:53");
  const a=avanzar([e],{inicio,tipo:"marcar"},inicio+8000);
  assert.equal(a[0].items[0].marca,true);
  assert.equal(e.items[0].marca,false);
  const b=avanzar(a,{inicio,tipo:"responder",r:1},inicio+299999);
  const c=avanzar(JSON.parse(JSON.stringify(b)),{inicio,tipo:"responder",r:0},inicio+300000);
  assert.equal(c[0].items[0].r,1);
  assert.equal(c[0].fin,inicio+300000);
  assert.deepEqual(avanzar(c,{inicio,tipo:"entregar"},inicio+800000),c);
  assert.deepEqual(avanzar(b,{inicio,tipo:"descartar"},inicio+900000),c);
});

test("Se puede salir, reanudar, marcar, cambiar y dejar en blanco sin modificar el original",()=>{
  const e=crear({limite:0});
  let h=avanzar([],{tipo:"iniciar",examen:e});
  const act=(tipo,datos={})=>{h=avanzar(h,{tipo,inicio,...datos},inicio+3600000);};
  act("ir",{pos:2});act("responder",{r:0});act("marcar");
  act("ir",{pos:-1});act("responder",{r:7});act("ir",{pos:0});
  assert.equal(h[0].items[2].r,0);
  assert.equal(h[0].items[2].marca,true);
  assert.deepEqual(validarProgreso(JSON.stringify({estudiados:{},examenes:h})).estado.examenes,h);
  act("ir",{pos:2});act("responder",{r:-1});
  assert.equal(h[0].items[2].r,-1);
  act("descartar");assert.deepEqual(h,[]);
});

test("El diagnóstico pondera preguntas distintas, incluye blancos y excluye la repetición guiada",()=>{
  const e=crear(),a=entregar(e,2),b=entregar({...e,inicio:inicio+10000},4);
  const otro=entregar({...e,inicio:inicio+20000,reintento:true},5);
  const p=panel([otro,b,a]);
  assert.equal(p.notas.length,2);
  assert.equal(p.fuertes[0].id,3);
  assert.equal(p.fuertes[0].n,5);
  assert.deepEqual(p.fuertes[0].serie.map(x=>x.nota),[8,4]);
  assert.equal(panel([a]).prioridades[0].nivel,"Reforzar");
  assert.equal(panel([entregar(e,3)]).filas[2].nivel,"En progreso");
  assert.equal(panel([entregar(crear({cantidad:4}),4)]).fuertes.length,0);
  assert.equal(panel([e]).notas.length,0);
  const mal=structuredClone(a);
  mal.items[0].r=(mal.items[0].r+1)%4;
  const r=puntuar(mal,indice);
  assert.deepEqual([r.aciertos,r.errores,r.blancas,r.nota],[1,1,3,2]);
  const ids=r.detalle.filter(i=>i.estado!=="Acierto").map(i=>i.id);
  const re=crear({falladas:ids});
  assert.deepEqual(new Set(re.items.map(i=>i.id)),new Set(ids));
  assert.ok(re.items.every(i=>i.r===-1&&!i.marca));
});

test("El panel separa lectura, preguntas abiertas, test de repaso y casos reales",()=>{
  const r={prox:"2026-12-01",fallos:1,vistas:2};
  const d=diagnostico({estudiados:{"1.01":"2026-10-10"},repaso:{"1.01#0":r,"1.01#t1":r},talleres:{ramas:{mejor:4}}},banco,"2026-12-24");
  assert.deepEqual([d.leidas,d.pendientes,d.filas[0].vistas,d.filas[0].fallos],[1,2,2,1]);
  assert.equal(d.filas[0].tasa,null);
  assert.equal(d.casos.find(c=>c.id==="ramas").h.mejor,4);
});

test("No entran respuestas, ids, fechas, órdenes, duplicados ni notas inventadas",()=>{
  const e=crear(),x=e.items[0],otros=e.items.slice(1);
  for(const mod of [{id:"constructor"},{id:"1.01#t0"},{id:"3.01#t003"},{r:18},{orden:[1,1,2,3]},{marca:1},{id:otros[0].id}]){
    assert.equal(validarExamenes([{...e,items:[{...x,...mod},...otros]}]).descartados,1);
  }
  for(const mod of [{limite:-1},{pos:5},{inicio:1.5},{fin:inicio-1},{fin:inicio+300001},{bloque:32}]){
    assert.equal(validarExamenes([{...e,...mod}]).descartados,1);
  }
  const imp=validarProgreso(JSON.stringify({repaso:{},examenes:[{...e,nota:10},e,null]}));
  assert.equal(imp.resumen.descartados,2);
  assert.deepEqual(imp.estado.examenes,[e]);
});
