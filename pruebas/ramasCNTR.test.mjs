import test from "node:test";
import assert from "node:assert/strict";
import datos from "../src/datos/ramasCNTR.js";
import {muestra} from "../src/datos/fuentesEmpleo.js";
import {escenario,enlace,periodos,principal} from "../src/ramasCNTR.js";
import {replicaRamas} from "../src/replicaRamas.js";
import {paso,nuevaMesa,validarMesa} from "../src/mesaRamas.js";
import {listarTrabajos} from "../src/trabajos.js";
import {validarProgreso} from "../src/almacen.js";
import {parsearRuta} from "../src/rutas.js";
const suma=a=>a.reduce((s,v)=>s+v,0);
const cerca=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+" frente a "+b);

test("Diez ramas · el empleo y la D.11 cierran con el taller de las cuatro fuentes",()=>{
  assert.equal(datos.length,23);
  datos.forEach((f,i)=>{
    assert.equal(f.t,muestra[i].t);
    assert.deepEqual([f.epa.length,f.etcl.length,f.d11.length,f.puestos.length],[20,18,10,10]);
    cerca(suma(f.puestos),muestra[i].puestos);
    cerca(suma(f.d11),muestra[i].d11);
    assert.equal(f.nueva?.length,i>=20?21:undefined);
  });
});
test("Doble codificación · el cruce ingenuo de comercio cambia el signo en 2026T3",()=>{
  const [g,j]=enlace("2026T3");
  assert.deepEqual([g.base,g.actual,g.nueva],[2565.7,2626.8,2441.6]);
  cerca(g.salto,-7.218302997);
  assert.ok(g.g>0&&g.mixta<0);
  cerca(j.nueva,118+606.3);
  assert.equal(j.destino,"J+K");
  assert.throws(()=>enlace("2025T3"));
  assert.throws(()=>escenario("2026T3",62));
});
test("Estimación por ramas · aportaciones, composición y muestras cerradas sin datos posteriores",()=>{
  for(const [i,t] of periodos.entries())for(let peso=0;peso<=100;peso+=5){
    const r=escenario(t,peso);
    assert.equal(r.historia.length,15+i);
    assert.ok(r.historia.every(f=>f.t<t));
    const csv=replicaRamas(t,peso).csv.trim().split("\n").slice(1);
    assert.equal(csv.length,(21+i)*20);
    assert.ok(csv.every(l=>l.slice(0,6)<=t));
    cerca(suma(r.filas.map(f=>f.w)),1);
    cerca(suma(r.filas.map(f=>f.aporte)),r.real);
    cerca(suma(r.filas.map(f=>f.error)),r.brecha);
    cerca(r.interno+r.mezcla,r.medio);
    cerca(r.mezcla,escenario(t,0).mezcla);
    assert.deepEqual(r.filas[9].secciones.map(z=>z.c),["R","S"]);
    assert.equal(r.filas[0].secciones.length,0);
  }
  const r=escenario("2026T3",100);
  cerca(r.prevista,6.94715548);
  cerca(r.mezcla,.062629895);
  assert.equal(principal(r.filas).id,"O-Q");
  assert.equal(principal(escenario("2026T3",0).filas).id,"G-I");
});
test("Mesa de ramas · conserva la ruta de D.1 y los borradores del nuevo ejercicio",()=>{
  for(const id of ["datos/cnae","datos/ramas"])assert.equal(parsearRuta("#/laboratorio/"+id).id,id);
  let x=nuevaMesa();
  const guardar=(k,v)=>{x=paso(x,k,v);};
  const copia=()=>validarProgreso(JSON.stringify({estudiados:{},borradores:{"ed-ramas":JSON.stringify(x)},ediciones:{"datos/cnae":123}})).estado;
  guardar("fijar");assert.equal(x.fase,0);
  guardar("salto","-7,22");guardar("t","2026T2");assert.equal(x.salto,"");
  guardar("t","2026T3");guardar("salto","-7,22");guardar("criterio","agrupar");guardar("fijar");
  guardar("peso",55);guardar("justifica","Señal y tendencia");guardar("fijar");
  guardar("peso",100);guardar("t","2026T1");
  assert.equal(x.peso,55);assert.equal(x.t,"2026T3");
  assert.equal(listarTrabajos(copia())[0].url,"#/laboratorio/datos/cnae");
  assert.equal(validarMesa(JSON.stringify({...x,fase:3})),false);
  guardar("rama","O-Q");guardar("composicion","0,063");guardar("nota","Revisar el sector público.");guardar("fijar");
  assert.equal(listarTrabajos(copia())[0].fase,"Terminados");
  assert.deepEqual(JSON.parse(copia().borradores["ed-ramas"]),x);
});
