import test from "node:test";
import assert from "node:assert/strict";
import {orientar,nuevaPregunta,problema,corregir,planSemanal,validarTutor} from "../src/tutor.js";
import {porTema,competencias} from "../src/competencias.js";
import {validarProgreso} from "../src/almacen.js";
import {parsearRuta} from "../src/rutas.js";
const hoy="2026-12-30",registro={id:"inferir",fecha:hoy,acierto:true,pista:false,semilla:16,nivel:1};

test("Tutor · diez familias y dos niveles con cifras, unidades y rutas válidas",()=>{
  assert.equal(parsearRuta("#/tutor").vista,"tutor");
  for(const g of competencias)for(const n of [1,2])for(let s=0;s<72;s++){
    const p=problema(g.id,n,s);
    assert.equal(porTema.get(p.codigo).id,g.id);
    assert.ok(p.pista&&p.formula&&p.unidad&&Number.isFinite(p.valor));
    assert.equal(corregir(p,p.valor.toFixed(2).replace(".",",")),true);
    assert.equal(corregir(p,String(p.valor+.01)),false);
    assert.equal(corregir(p,""),null);
    assert.equal(corregir(p,"1.000,00"),null);
  }
  assert.equal(problema("riesgo",2,63).valor,-300);
  assert.ok(Math.abs(problema("sectores",2,12).valor-100*3/102)<1e-10);
  assert.equal(problema("fiscal",2,12).valor,-8);
  assert.equal(problema("inferir",2,12).valor,3);
  assert.equal(problema("gestionar",1,1).valor,12);
});
test("Tutor · distingue pista, nueva variante, aplicación y error recurrente sin contar los resueltos",()=>{
  const elegir=tutor=>orientar({tutor},hoy).find(g=>g.id==="inferir");
  assert.equal(elegir([registro]).nivel,2);
  assert.equal(elegir([{...registro,pista:true}]).nivel,1);
  assert.equal(elegir([{...registro,acierto:false}]).nivel,1);
  assert.notEqual(nuevaPregunta(elegir([registro]),()=>16/72).semilla,16);
  const refuerzo={errores:{"7.11#t0":{veces:2},"3.02#t0":{veces:3,confirmada:hoy},"1.02#t0":{veces:1}}};
  const gs=orientar({refuerzo},hoy);
  assert.equal(gs[0].id,"riesgo");
  assert.equal(gs[0].destino,"#/reto/7.11");
  const plan=planSemanal(gs,hoy);
  assert.equal(plan.length,7);
  assert.equal(plan.at(-1).fecha,"2027-01-05");
  for(const p of plan)assert.notEqual(parsearRuta(p.url).vista,"plan");
});
test("Tutor · copia acotada sin datos arbitrarios ni confusión con exámenes",()=>{
  const tutor=[registro,{...registro,fecha:"2026-02-29"},{...registro,id:"__proto__"},{...registro,nivel:0}];
  const r=validarProgreso(JSON.stringify({estudiados:{},tutor}));
  assert.deepEqual(r.estado.tutor,[registro]);assert.equal(r.resumen.descartados,3);
  assert.equal(validarTutor(Array(125).fill(registro)).length,120);
  assert.equal(r.estado.examenes,undefined);
});
