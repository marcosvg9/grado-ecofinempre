import test from "node:test";
import assert from "node:assert/strict";
import {aFecha,cortes,claves,comparar,control,compatibles,cobertura,auditar,metadatos,niveles,resumenPares} from "../src/ediciones.js";
import {nuevoEnsayo,pasoNota,balanceNota,validarEnsayo} from "../src/notasEdiciones.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos,conflictos,combinar} from "../src/trabajos.js";
import {buscarRecursos} from "../src/buscarRecursos.js";
import {descomponer} from "../src/cierre.js";
import {escenario,prueba,total,tablasSQL} from "../src/sqlEdiciones.js";
import {replicaPares} from "../src/replicaEdiciones.js";
import {parsearRuta} from "../src/rutas.js";
import {sumarDias} from "../src/repaso.js";

const [a,b]=cortes;
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
test("La fecha oculta lo aún no publicado, también en las descargas y réplicas",()=>{
  for(const fecha of ["","2026-02-31","2024-04-29"]){
    assert.deepEqual(aFecha(fecha),{disponibles:[],notas:[]});
  }
  for(const [i,c] of cortes.entries()){
    assert.equal(aFecha(sumarDias(c.fecha,-1)).disponibles.length,i);
    assert.equal(aFecha(c.fecha).disponibles.length,i+1);
    assert.equal(metadatos(c).length,20);
    assert.deepEqual(cobertura(c.datos),{ultimo:"2026T3",huecos:[]});
  }
  const x=aFecha("2026-12-22");
  assert.equal(x.notas.at(-1).avance,.6);
  assert.equal(x.notas.at(-1).segunda,undefined);
  assert.equal(resumenPares(x.notas).n,10);
  assert.ok(!JSON.stringify([x,replicaPares(x.notas),niveles(x.disponibles)]).includes(b.fecha));
  const y=aFecha(b.fecha);
  assert.equal(y.notas.at(-1).segunda,.7);
  assert.equal(resumenPares(y.notas).n,11);
  cerca(resumenPares(y.notas).media,.3/11);
  assert.equal(resumenPares([]).media,null);
  assert.throws(()=>resumenPares([...y.notas,y.notas[0]]));
});
test("240 observaciones de las ocho magnitudes, sin mezclar bases ni sumar los índices",()=>{
  assert.equal(claves.length,8);
  assert.equal(niveles(cortes).length,571);
  for(const k of claves)for(const l of [1,4]){
    const r=comparar(a,b,k,l);
    assert.equal(r.length,15-l);
    for(const z of r){
      cerca(z.corriente+z.base,z.revision);
      cerca(z.actual-z.anterior,z.revision);
      if(k==="volumen"&&l===1){
        const d=descomponer(a.datos,b.datos,z.periodo);
        cerca(d.cierre,z.corriente);cerca(d.base,z.base);
      }
    }
  }
  const r=comparar(a,b,"d1",1).at(-1);
  assert.equal(r.u-r.x,-223);
  assert.equal(r.v-r.y,-68);
  assert.equal(comparar(a,b,"horas",1).at(-1).revision,0);
  assert.equal(comparar(a,b,"volumen",1).at(-1).revision.toFixed(4),"0.0659");
});
test("Los cambios metodológicos y la falta de base impiden empalmar",()=>{
  for(const cambiar of [c=>c.metodo="CNAE nueva",c=>c.ajuste="Brutos",c=>c.diccionario.d1.unidad="Euros",c=>c.diccionario.d1.codigo="Otra"]){
    const c=structuredClone(b);cambiar(c);
    assert.equal(compatibles(a,c,"d1"),false);
    assert.throws(()=>comparar(a,c,"d1",1));
    assert.equal(auditar(c).ok,false);
  }
  const c=structuredClone(b);
  c.datos.splice(-2,1);
  assert.deepEqual(cobertura(c.datos).huecos,["2026T2"]);
  assert.equal(comparar(a,c,"d1",1).at(-1).periodo,"2026T1");
  assert.equal(auditar(c).ok,false);
});
test("Identidades, suma de ramas, precisión y controles anuales de otra publicación",()=>{
  for(const c of cortes){
    const r=auditar(c);
    assert.equal(r.ok,true);
    assert.equal(r.filas.length,51);
    assert.equal(r.filas.filter(f=>f.estado==="Compatible con redondeo").length,3);
    assert.deepEqual(r.filas.filter(f=>typeof f.periodo==="number").map(f=>f.d),[0,-.5,0,.3,0,-.1]);
  }
  for(const romper of [c=>c.datos[0].d11+=2,c=>c.datos[0].gi+=5,c=>c.datos[0].horas+=2,c=>c.datos.push(c.datos.at(-1)),c=>c.datos[2].etcAsa=99999,c=>delete c.datos[0].d1]){
    const c=structuredClone(a);romper(c);
    assert.equal(auditar(c).ok,false);
  }
  assert.equal(control("A",1,-.7,.7).estado,"Compatible con redondeo");
  assert.equal(control("A",1,.71,.7).estado,"Revisar");
});
const estado=e=>({estudiados:{},notas:{},repaso:{},ediciones:{"datos/ediciones":1234,"datos/sql":1235},
  borradores:{"ed-nota":JSON.stringify(e),"ed-sql-titulo":"Una conclusión","ed-sql-paso":"2","ed-sql-rama":"a","ed-sql-cambio":"-40"}});
test("Se fija la previsión antes de abrir el avance. Se separan error y revisión en la copia",()=>{
  let e=nuevoEnsayo();
  const original=estado(e);
  const paso=(k,x)=>{e=pasoNota(e,k,x);assert.ok(validarEnsayo(JSON.stringify(e)));};
  assert.deepEqual(balanceNota(e),{});
  paso("nota","Hipótesis");paso("tasa","0,50125");paso("abrir");
  assert.equal(e.fase,0);
  paso("tasa","0,45");paso("abrir");
  paso("tasa","0,60");assert.equal(e.tasa,"0,45");
  cerca(balanceNota(e).error,.15);
  assert.equal(balanceNota(e).revision,undefined);
  paso("avance","Mi evaluación");paso("abrir");
  cerca(balanceNota(e).revision,.1);cerca(balanceNota(e).final,.25);
  paso("revision","Nuevo titular");paso("abrir");assert.equal(e.fase,2);
  paso("criterios","111");paso("abrir");assert.equal(e.fase,3);
  assert.equal(validarEnsayo(JSON.stringify({...e,tasa:""})),false);
  assert.equal(validarEnsayo("{"),false);
  const final=estado(e),copia=validarProgreso(JSON.stringify(final));
  assert.deepEqual(copia.estado,final);
  assert.deepEqual(conflictos(original,final),["datos/ediciones"]);
  assert.deepEqual(combinar(original,final,{"datos/ediciones":"archivo"}),final);
  assert.equal(listarTrabajos(final).filter(t=>t.fase==="Terminados").length,2);
  for(const [q,id] of [["SQL","sql"],["ediciones","ediciones"]]){
    const t=buscarRecursos(null,q,final,"Mis trabajos").resultados[0];
    assert.equal(parsearRuta(t.url).id,"datos/"+id);
  }
});
test("La duplicación docente solo altera la copia y el escenario deja intacto el gráfico original",()=>{
  for(const f of Object.values(tablasSQL))assert.equal(new Set(f.map(([t,k])=>t+k)).size,48);
  assert.equal(prueba.length,49);assert.equal(total,2290942);
  assert.ok(escenario("servicios",0).robusto);
  assert.equal(escenario("servicios",-83000).robusto,false);
  assert.deepEqual(escenario("servicios",0).serie,escenario("servicios",-83000).serie);
});
