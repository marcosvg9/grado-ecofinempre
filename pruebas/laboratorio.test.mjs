import test from "node:test";
import assert from "node:assert/strict";
import {CASOS,numero,van,clu,denton,serie,porAnio,registrar,nivelDe,recomendar,reto,correcta} from "../src/practica.js";
import {validarProgreso} from "../src/almacen.js";
import {parsearRuta} from "../src/rutas.js";
import {huella,versiones,firmarEjemplo,sellarEjemplo} from "../src/cripto.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import preguntas from "../src/datos/preguntas.js";

test("los casos están enlazados a temas y admiten enlace directo",async()=>{
  for(const {id} of CASOS){
    assert.equal((await cargarFicha(id)).codigo,id);
    assert.deepEqual(parsearRuta("#/laboratorio/"+id),{vista:"laboratorio",id});
    assert.ok(preguntas.some(p=>p.codigo===id && p.opciones));
    assert.ok(preguntas.some(p=>p.codigo===id && !p.opciones));
  }
  assert.equal(parsearRuta("#/laboratorio/examen").id,"examen");
  assert.equal(parsearRuta("#/laboratorio/__proto__").vista,"plan");
});
test("el VAN ordena de forma diferente según la tasa de la ficha 7.03",()=>{
  const a=[-100000,60000,50000,40000],b=[-100000,20000,40000,100000];
  assert.equal(van(a,10).toFixed(2),"25920.36");
  assert.equal(van(b,10).toFixed(2),"26371.15");
  assert.ok(van(a,12)>van(b,12));
  assert.equal(van([-10000,14000],10).toFixed(2),"2727.27");
  assert.equal(van([-500000,575000],10).toFixed(2),"22727.27");
});
test("coste unitario con tasas negativas, idénticas o distintas",()=>{
  assert.equal(clu(1,1),0);
  assert.equal(clu(12,3).toFixed(2),"8.74");
  assert.ok(clu(-2,-4)>0);
});
test("Denton reproduce la práctica 15.09 y las restricciones por ejercicio",()=>{
  const d=denton([.03,.09,.15]);
  assert.deepEqual(d.map(x=>+x.toFixed(4)),[.0047,.0058,.0081,.0114,.0158,.0203,.0247,.0292,.0336,.0369,.0392,.0403]);
  assert.deepEqual([0,1,2].map(j=>+(porAnio(serie,j)+porAnio(d,j)).toFixed(2)),[400,409,420]);
  const rugosidad=a=>a.slice(1).reduce((s,x,i)=>s+(x-a[i])**2,0);
  for(const limites of [[0,0,0],[.5,-.4,.15],[-.1,-.1,-.1],[.5],[1,-1,0,3]]) {
    const suave=denton(limites);
    limites.forEach((v,i)=>assert.ok(Math.abs(porAnio(suave,i)-v)<1e-10));
    assert.ok(rugosidad(suave)<=rugosidad(limites.flatMap(x=>Array(4).fill(x/4)))+1e-10);
  }
});
test("parseo y redondeo de respuestas",()=>{
  assert.equal(numero("−12,45 %"),-12.45);
  assert.equal(numero("12.345,67 €"),12345.67);
  assert.equal(numero("-0.50"),-.5);
  for(const v of ["","Infinity","4+5","3,2,1","1e3","--3"])assert.equal(numero(v),null);
  assert.equal(correcta({respuesta:3.446},"3,45"),true);
  assert.equal(correcta({respuesta:3.446},"3,44"),false);
});
test("la respuesta correcta funciona para todas las familias de ejercicios",()=>{
  for(const {id} of CASOS){
    const unicos=new Set();
    for(let i=0;i<101;i++){
      const p=reto(id,()=>i/101);
      unicos.add(p.q);
      assert.ok(p.pista&&p.solucion);
      assert.equal(correcta(p,""),false);
      if(p.opciones){
        assert.equal(new Set(p.opciones).size,3);
        assert.equal(p.opciones.filter(s=>correcta(p,s)).length,1);
      }else{
        assert.ok(Number.isFinite(p.respuesta));
        assert.ok(correcta(p,p.respuesta.toFixed(2).replace(".",",")));
      }
    }
    assert.ok(unicos.size>=3);
  }
});
test("el dominio requiere intentos independientes y separados en el tiempo",()=>{
  const t="2026-12-30",u="2027-01-02";
  const a=registrar(undefined,"acierto",t);
  assert.equal(nivelDe(registrar(a,"acierto",t),t),"Aplicado");
  assert.equal(nivelDe(a,u),"Comprobar");
  const b=registrar(a,"acierto",u);
  assert.equal(nivelDe(b,u),"Dominado");
  assert.equal(nivelDe(registrar(b,"ayuda",u),u),"Con ayuda");
  const c=registrar(b,"error",u);
  assert.equal(nivelDe(c,u),"Revisar");
  assert.equal(recomendar({"19.02":c},u).id,"19.02");
});
test("un archivo que solo contiene prácticas se recupera íntegro y saneado",()=>{
  const h=registrar(undefined,"acierto","2026-12-22");
  const base={estudiados:{},notas:{},repaso:{},practicas:{"7.03":h}};
  const r=validarProgreso(JSON.stringify({...base,practicas:{...base.practicas,"19.03":{...h,ultima:"2026-02-31"},"77.09":h}}));
  assert.deepEqual(r.estado,base);
  assert.equal(r.resumen.descartados,2);
});
test("el test corregido y el repaso ya no presentan D.622 como identidad",async()=>{
  const reg=/D\.122 = D\.622|D\.122 iguala a D\.622|D\.622 iguala a D\.122|D\.122 = D\.612 = D\.622/;
  for(const codigo of ["13.04","13.07"]){
    assert.doesNotMatch(JSON.stringify(await cargarFicha(codigo)),reg);
    assert.doesNotMatch(JSON.stringify(preguntas.filter(p=>p.codigo===codigo)),reg);
  }
});
test("SHA-256 coincide con el vector conocido de abc y distingue los CSV",async()=>{
  assert.equal(await huella("abc"),"ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  assert.equal(new Set(await Promise.all(versiones.map(huella))).size,3);
});
test("firma de demostración válida solo para la edición original",async()=>{
  const firma=await firmarEjemplo();
  assert.deepEqual(await Promise.all(versiones.map(firma.verificar)),[true,false,false]);
});
test("AES-GCM comprueba el trimestre autenticado antes de entregar el ejemplo",async()=>{
  const x=await sellarEjemplo();
  assert.match(await x.abrir("T4"),/128 500/);
  assert.equal(await x.abrir("T3"),null);
  assert.match(await x.abrir("T4"),/Arlanza/);
});
