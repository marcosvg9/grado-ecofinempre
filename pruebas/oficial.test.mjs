import test from "node:test";
import assert from "node:assert/strict";
import anexos from "../src/datos/anexosCNTR.js";
import {magnitudes,triangulo} from "../src/triangulo.js";
import {ajustes} from "../src/datos/ajustes.js";
import {diagnostico} from "../src/diagnosticoCNTR.js";
import {avance,segunda,revision,salarios,cotizaciones,evaluar} from "../src/produccionCNTR.js";
import {expediente,editarExpediente,validarExpediente} from "../src/expedienteCNTR.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos} from "../src/trabajos.js";

test("CNTR · los 22 anexos respetan la fecha de consulta en las quince magnitudes",()=>{
  assert.equal(new Set(anexos.map(e=>e.sha256)).size,22);
  assert.equal(anexos.reduce((s,e)=>s+Object.keys(e.datos).length,0),164);
  assert.equal(Object.keys(magnitudes).length,15);
  for(const [i,e] of anexos.entries()){
    assert.ok(Object.entries(e.datos).every(([t,x])=>t<=e.objetivo&&x.length===11&&x.every(Number.isFinite)));
    for(const k of Object.keys(magnitudes)){
      const r=triangulo(e.fecha,k);
      assert.equal(r.n,Math.floor((i+1)/2));
      assert.equal(r.fechas.length,i+1);
      for(const f of r.filas){
        assert.ok(Number.isFinite(f.avance));
        assert.equal(Number.isFinite(f.segunda),!!f.fin);
        assert.ok(Object.keys(f.celdas).every(d=>d<=e.fecha&&d>=f.inicio));
      }
    }
  }
  const r=triangulo("2026-12-23","d1A");
  assert.ok(Math.abs(r.resumen.absoluta-.2)<1e-10);
  assert.equal(r.resumen.maximo,.8);
  assert.deepEqual(["d1A","mediaA","etcA","horasA"].map(k=>triangulo("2026-12-23",k).filas.at(-1).revision),[-.1,-.1,0,0]);
});
test("TRAMO-SEATS · los residuos y los niveles coinciden en los 162 finales de muestra",()=>{
  for(let m=0;m<6;m++)for(let i=0;i<27;i++){
    const d=diagnostico(m%3,Math.floor(m/3),i);
    assert.equal(d.n,68+i);
    assert.equal(d.sa.length,d.n+5);
    assert.ok(d.p>=0&&d.p<=1&&d.rho.every(r=>Math.abs(r)<=1));
    d.sa.slice(-6).forEach((a,j)=>assert.ok(Math.abs(a-ajustes[27*m+i][j+1])<1e-6));
  }
  const d=diagnostico(2,1,16);
  assert.ok(Math.abs(d.q-9.842960586062393)<1e-9);
  assert.ok(Math.abs(d.p-.1314229792191674)<1e-9);
  assert.throws(()=>diagnostico(0,1,27));
});
test("Cierre · las respuestas se fijan antes de revelar los datos y se recuperan desde Mis trabajos",()=>{
  let x=expediente();
  const editar=(k,v)=>{x=editarExpediente(x,k,v);};
  const cerrar=()=>editar("cerrar");
  editar("duplicado","sumar");cerrar();
  assert.equal(x.fase,0);
  editar("duplicado","retirar");cerrar();
  editar("modo","5");editar("motivo","Revisar el calendario");cerrar();
  editar("modo","0");editar("causa","salarios");
  assert.equal(x.modo,"5");assert.equal(x.causa,"");
  editar("d1","218704");editar("dictamen","Base del mismo trimestre.");editar("tasa","6,34");cerrar();
  const copiar=()=>validarProgreso(JSON.stringify({estudiados:{},borradores:{"ed-produccion":JSON.stringify(x)},ediciones:{"datos/produccion":123}})).estado;
  const copia=copiar();
  assert.deepEqual(JSON.parse(copia.borradores["ed-produccion"]),x);
  assert.equal(listarTrabajos(copia)[0].url,"#/laboratorio/datos/produccion");
  assert.equal(validarExpediente(JSON.stringify({...x,fase:5})),false);
  editar("tasa","6,20");editar("revision","−0,11");editar("causa","salarios");cerrar();
  assert.ok(evaluar(x).every(Boolean));
  editar("nota","Revisión a la baja.");editar("firma","110");cerrar();
  assert.equal(x.fase,4);
  editar("firma","111");cerrar();
  assert.equal(x.fase,5);
  assert.ok(validarExpediente(copiar().borradores["ed-produccion"]));
  assert.deepEqual([salarios,cotizaciones,segunda.d1-avance.d1],[-247,24,-223]);
  assert.ok(Math.abs(revision+.10842453798)<1e-9);
  assert.equal(segunda.horas,avance.horas);
  assert.equal(segunda.puestos,avance.puestos);
});
