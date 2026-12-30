import test from "node:test";
import assert from "node:assert/strict";
import {muestra,huellas} from "../src/datos/fuentesEmpleo.js";
import {datos,simular,aciertos,replica} from "../src/integracionEmpleo.js";
import {iniciar,editar,valido,numero} from "../src/mesaFuentes.js";
import {listarTrabajos} from "../src/trabajos.js";
import {validarProgreso} from "../src/almacen.js";

const cerca=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+" frente a "+b);
test("Integración · cobertura, escala de afiliaciones y series originales",()=>{
  assert.equal(Object.keys(huellas).length,8);
  assert.equal(muestra.length,23);
  muestra.forEach((f,i)=>{
    assert.equal(f.t,(2021+Math.floor(i/4))+"T"+(1+i%4));
    assert.equal(f.ss.length,3);
    assert.ok(f.ss.every(v=>v>1e7));
    assert.ok(f.puestos>=f.etc&&f.personas>0);
  });
  // Excepción contrastada con la tabla 67827, sin alterar los niveles.
  assert.deepEqual(muestra.filter(f=>f.puestos<f.personas).map(f=>[f.t,f.personas,f.puestos]),[["2021T2",16938.7,16883.2]]);
  cerca(datos.at(-1).af,18943.525080053);
  assert.equal(datos.at(-1).d11,164907);
  assert.equal(datos.at(-5).d11,155524);
  assert.equal(datos.at(-1).etcl,2345.02);
  assert.equal(datos.at(-1).epa,19675.4);
  assert.equal(replica(50).csv.trim().split("\n").length,24);
});
test("Integración · sin adelantar la ETCL ni contaminar el histórico con 2026T3",()=>{
  const antes=simular(50);
  assert.equal(antes.historia.length,17);
  assert.equal(antes.historia[0].t,"2022T2");
  assert.equal(antes.historia.at(-1).t,"2026T2");
  const copia=structuredClone(datos);
  copia.at(-1).etcl*=1.1;
  copia.at(-1).d11*=1.1;
  copia.at(-1).puestos*=1.1;
  const despues=simular(50,copia);
  assert.deepEqual(antes.historia,despues.historia);
  assert.deepEqual(antes.oct,despues.oct);
  assert.deepEqual(antes.dic,despues.dic);
  assert.equal(antes.actual.octubre,despues.actual.octubre);
  assert.notEqual(antes.actual.diciembre,despues.actual.diciembre);
  cerca(antes.actual.octubre,7.2939737422);
  cerca(antes.actual.diciembre,6.691162568);
  cerca(antes.actual.observado,6.033152439);
});
test("Integración · los dos factores cierran la discrepancia en todas las ponderaciones",()=>{
  for(let peso=0;peso<=100;peso+=5){
    const r=simular(peso);
    for(const f of [...r.historia,r.actual]){
      cerca(f.cantidad+f.precio,f.brecha);
      cerca(f.cambio,(f.salario-f.rezago)*(1+f.empleo/100));
      cerca(f.observado,f.diciembre+f.brecha);
      if(!peso)cerca(f.empleo,f.af);
      if(peso===100)cerca(f.empleo,f.epa);
    }
  }
  for(const p of [-5,101,3,NaN])assert.throws(()=>simular(p));
});
test("Comité · respuestas bloqueadas, formatos decimales, recuperación y cierre",()=>{
  let x=iniciar();
  const guardar=(k,v)=>{x=editar(x,k,v);};
  const fijar=()=>guardar("fijar");
  const copia=()=>validarProgreso(JSON.stringify({estudiados:{},borradores:{"ed-fuentes":JSON.stringify(x)},ediciones:{"datos/fuentes":500}})).estado;
  fijar();assert.equal(x.fase,0);
  guardar("unidad","puestos");guardar("coste","salarial");fijar();
  guardar("peso",55);guardar("peso",52);assert.equal(x.peso,55);
  guardar("peso",50);guardar("motivo","Contraste de coberturas");fijar();
  guardar("peso",90);assert.equal(x.peso,50);
  assert.equal(listarTrabajos(copia())[0].paso,"Incorporar la ETCL");
  assert.deepEqual(JSON.parse(copia().borradores["ed-fuentes"]),x);
  assert.equal(valido(JSON.stringify({...x,fase:4})),false);
  assert.equal(valido(JSON.stringify({...x,respuesta:"puente"})),false);
  guardar("revision","Se incorpora el salario corriente.");guardar("cambio","-");fijar();
  assert.equal(x.fase,2);
  guardar("cambio","−0,60");fijar();
  guardar("brecha","-0.66");guardar("respuesta","puente");guardar("defensa","Compararía las ramas comunes.");
  guardar("rubrica","110");fijar();assert.equal(x.fase,3);
  guardar("rubrica","111");fijar();assert.equal(x.fase,4);
  assert.equal(listarTrabajos(copia())[0].fase,"Terminados");
  assert.ok(aciertos(x,simular(50).actual).every(Boolean));
  assert.ok(Number.isNaN(numero("")));
  assert.ok(!aciertos({...x,brecha:"+0.66"},simular(50).actual)[3]);
});
