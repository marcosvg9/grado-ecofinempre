import test from "node:test";
import assert from "node:assert/strict";
import {empleo,ingresos,fechas,corte,revisiones,eventos,estudios} from "../src/investigacion.js";
import {parsearRuta} from "../src/rutas.js";
import {validarProgreso} from "../src/almacen.js";
import {programas} from "../src/replicaInvestigacion.js";
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
test("Card y Krueger · panel y cierres, incluida la discrepancia de la fila 3",()=>{
  assert.equal(estudios.minimo.csv.split("\n").length,411);
  const a=empleo();
  assert.deepEqual(a.grupos.map(g=>g.n1),[309,75]);
  cerca(a.b,2.75);
  cerca(a.se,1.3423409769082761);
  cerca(empleo(.5,"cero").b,2.5092119275825304);
  const b=empleo(.5,"disponibles");
  cerca(b.b,2.753605782980582);
  assert.equal(b.se,null);
  assert.deepEqual(b.grupos.map(g=>[g.n1,g.n2]),[[321,319],[77,77]]);
  cerca((empleo(0).b+empleo(1).b)/2,a.b);
  assert.throws(()=>empleo(-1));
});
test("Dehejia y Wahba · referencia experimental y sensibilidad de errores",()=>{
  const r=ingresos(),s=ingresos("re78","separada");
  assert.deepEqual(r.grupos.map(g=>g.n),[185,260]);
  cerca(r.b,1794.34240427027);
  cerca(r.se,632.853393623627);
  cerca(s.se,670.9965463815241);
  cerca(s.b,r.b);
  cerca(ingresos("cambio").b,r.b-ingresos("re75").b);
  assert.throws(()=>ingresos("otra"));
});
test("La tabla y las descargas se ciñen al corte de cada publicación",()=>{
  assert.equal(fechas.length,44);
  assert.equal(new Set(eventos.map(x=>x.url)).size,44);
  fechas.forEach((f,i)=>{
    const a=corte(f);
    assert.equal(a.visibles.length,i+1);
    assert.ok(a.visibles.every(d=>d.fecha<=f));
    const salidas=programas.pib(f,4);
    for(const texto of Object.values(salidas))for(const posterior of fechas.slice(i+1))assert.ok(!texto.includes(posterior));
  });
  assert.equal(corte("2026-10-30").filas.at(-1).datos[3],null);
  assert.equal(revisiones("2026-10-30").pares.length,10);
  assert.equal(revisiones(fechas[0]).mae0,null);
  assert.throws(()=>corte("2028-01-01"));
});
test("La previsión se entrena solo con entregas públicas antes del avance",()=>{
  const a=revisiones("2026-12-23");
  assert.equal(a.evaluacion.length,7);
  cerca(a.mae0,.2/7);
  cerca(a.mae1,.04201814058956919);
  for(const f of a.evaluacion){
    const pares=revisiones(f.fecha).pares;
    assert.ok(pares.every(p=>p.segunda<f.fecha));
    assert.equal(pares.length,f.n);
    cerca(f.pronostico,pares.reduce((s,p)=>s+p.r,0)/f.n);
  }
});
test("El cuaderno recupera modelos válidos y rechaza configuraciones ajenas",()=>{
  for(const id of Object.keys(estudios))assert.equal(parsearRuta("#/laboratorio/investigacion/"+id).id,"investigacion/"+id);
  const ok={"inv-minimo-modelo":"panel|50","inv-pib-modelo":"2026-10-30|5","inv-formacion-modelo":"re78|separada","inv-minimo-nota2":"Hipótesis","inv-pib-lista":"0111","inv-formacion-valor0":"1794,34"};
  const borradores={...ok,"inv-minimo-nota1":"a".repeat(2001),"inv-pib-nota3":"no","inv-formacion-lista":"0122","inv-otro-modelo":"0"};
  assert.deepEqual(validarProgreso(JSON.stringify({estudiados:{},borradores})).estado.borradores,ok);
  for(const v of ["fecha|3","2026-12-22|3","2026-12-23|7"])assert.equal(validarProgreso(JSON.stringify({estudiados:{},borradores:{"inv-pib-modelo":v}})).ok,false);
});
