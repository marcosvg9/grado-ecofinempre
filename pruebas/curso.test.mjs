import test from "node:test";
import assert from "node:assert/strict";
import {prepararCurso,calendario,agenda,registros,balanceMes,validarCurso} from "../src/curso.js";
import {validarProgreso} from "../src/almacen.js";
import {ordenTopologico} from "../src/ruta.js";
import {PRERREQUISITOS} from "../src/datos/grafo.js";

const inicio="2026-12-30";
test("Dos semestres · requisitos, continuidad, cuatro semanas prácticas y calendario exportable",()=>{
  const {efectivo}=ordenTopologico(PRERREQUISITOS);
  for(const ritmo of [1,2,3,4,5]){
    const c=prepararCurso({},inicio,ritmo),s=calendario(c,{});
    assert.equal(s.length,24);
    assert.equal(s.filter(x=>x.tipo==="Defensa").length,2);
    assert.equal(s.filter(x=>x.tipo==="Repaso").length,2);
    assert.equal(s.at(-1).hasta,"2027-06-15");
    const lista=s.filter(x=>x.tipo==="Estudio").flatMap(x=>x.lista);
    assert.equal(lista.length,20*ritmo);
    lista.forEach((v,i)=>assert.ok(efectivo[v].every(p=>lista.slice(0,i).includes(p))));
    const ics=agenda(s);
    assert.equal(ics.match(/BEGIN:VEVENT/g).length,24);
    assert.ok(ics.split("\r\n").every(line=>Buffer.byteLength(line)<=75));
    for(const semana of s)assert.ok(ics.replace(/\r\n /g,"").includes("DESCRIPTION:Fichas "+semana.lista.join(" ")+"\r\n"));
  }
});
test("Curso · copia recuperable, calendario fijo y datos incorrectos",()=>{
  const c=prepararCurso({},inicio,3);
  assert.deepEqual(validarProgreso(JSON.stringify({estudiados:{},curso:c})).estado.curso,c);
  assert.equal(validarCurso({...c,inicio:"2026-02-29"}),null);
  assert.equal(validarCurso({...c,codigos:["1.01","1.01"]}),null);
  assert.equal(validarCurso({...c,codigos:["1.02","1.01"]}),null);
  assert.equal(calendario(c,{"1.01":inicio})[0].leidas,1);
  const completo=Object.fromEntries(Object.keys(PRERREQUISITOS).map(c=>[c,inicio]));
  assert.equal(prepararCurso(completo,inicio,2),null);
  delete completo["1.02"];
  assert.equal(calendario(prepararCurso(completo,inicio,2),completo).length,2);
});
test("Mes · se excluyen exámenes abiertos, fechas futuras y soluciones guiadas sin logro",()=>{
  const f=registros({estudiados:{"1.01":inicio,"1.02":"2027-01-03","9.01":"2026-02-30"},
    casos:{"1.01#s0":{logro:inicio},"1.02#s1":{logro:null}},
    tutor:[true,false].map(pista=>({pista,id:"decidir",fecha:inicio,acierto:true})),
    examenes:[{fin:null},{fin:new Date(2026,11,1,0,1).getTime()}]},inicio);
  const b=balanceMes(f,"2026-12");
  assert.deepEqual([b.dias,b.lecturas,b.casos,b.examenes,b.grupos[0].autonomos,b.grupos[0].intentos],[2,1,1,1,1,2]);
  assert.equal(balanceMes(f,"2027-01").datos.length,0);
});
