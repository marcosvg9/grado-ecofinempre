import test from "node:test";
import assert from "node:assert/strict";
import {leerPanel,ejemplo,cabecera,tipos} from "../src/panelCierre.js";
import {preparar,cerrar,resumir,politicas,confianzas,baseCierre,controlCSV,salidaCSV} from "../src/motorCierre.js";
import {serie,ramas} from "../src/datos/jerarquiaCNTR.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos} from "../src/trabajos.js";
import {parsearRuta} from "../src/rutas.js";
import {replicaCierre} from "../src/replicaCierre.js";
const cerca=(v,w)=>assert.ok(Math.abs(v-w)<1e-6,[v,w].join(" ≠ "));
const csv=ejemplo(),panel=leerPanel(csv),s=preparar(panel);
const editar=(texto,fila,k,v)=>texto.split("\n").map((linea,i)=>i===fila?linea.split(",").map((u,j)=>j===k?v:u).join(","):linea).join("\n");

test("Las 20 ramas recuperan A10 en horas y remuneraciones antes del choque",()=>{
  assert.equal(panel.n,240);
  assert.equal(panel.grupos.A15.length,15);
  for(const f of serie)ramas.forEach((id,j)=>{
    const hojas=panel.celdas.filter(c=>c.a10===id&&c.t===f.t);
    cerca(hojas.reduce((a,v)=>a+v.x,0),f.h[j]);
    cerca(hojas.reduce((a,v)=>a+v.previa,0),f.y[j]);
  });
});
test("El ejemplo reproduce el dictamen con una meta blanda y con dos exactas",()=>{
  assert.equal(s.exactas.length,73);
  assert.equal(s.base.length,70);
  const r=cerrar(s),arbol=resumir(s,r,9);
  const cambio=(nivel,id)=>arbol.find(f=>f.nivel===nivel&&f.id===id).cambio;
  cerca(cambio("Total","Total"),500);
  cerca(cambio("A10","O-Q"),300);
  cerca(cambio("A15","O-P"),235.045119116);
  cerca(cambio("Rama","Q"),64.954880884);
  const a=preparar(leerPanel(ejemplo({a15:"exacta"})));
  cerca(resumir(a,cerrar(a),9).find(f=>f.nivel==="Rama"&&f.id==="Q").cambio,60);
  assert.equal(controlCSV(r).split("\n").length,s.filas.length+1);
  assert.equal(salidaCSV(s,r).split("\n").length,241);
});
test("Más peso reduce la norma correspondiente, congelar conserva cada celda histórica",()=>{
  const rr=politicas.map(l=>cerrar(s,l));
  const dd=confianzas.map(m=>cerrar(s,1,m));
  assert.ok(rr.slice(1).every((v,i)=>v.historia<rr[i].historia));
  assert.ok(dd.slice(1).every((v,i)=>v.desvio<dd[i].desvio));
  const fijo=preparar(panel,true),r=cerrar(fijo);
  fijo.historico.forEach(i=>cerca(r.revision[i],0));
  assert.equal(fijo.base.length,184);
  assert.ok(r.error<1e-6);
});
test("Todos los cruces de metas, choques y políticas históricas cierran sin importes negativos",()=>{
  for(const a10 of tipos)for(const a15 of tipos)for(const delta of [-500,0,500])for(const congelar of [true,false]){
    const modelo=preparar(leerPanel(ejemplo({a10,a15,delta})),congelar);
    const r=cerrar(modelo,10,.1);
    assert.ok(r.error<1e-6);
    assert.equal(r.negativos,0);
  }
});
test("Se detectan metas incompatibles, también al fijar un nivel histórico",()=>{
  assert.throws(()=>preparar(leerPanel(ejemplo({compensa:false}))),/500 M€/);
  const f=leerPanel(editar(csv,1,12,1000));
  cerca(cerrar(preparar(f)).y[0],1000);
  assert.throws(()=>preparar(f,true),/incompatible/);
  const otra=editar(editar(csv,1,8,900),1,9,"exacta");
  assert.throws(()=>preparar(leerPanel(editar(otra,1,12,950))),/incompatible/);
});
test("CSV español, controles repetidos, códigos de usuario y límites de validación",()=>{
  const esp="\uFEFF"+csv.replaceAll(",",";").replaceAll(".",",").replaceAll("\n","\r\n");
  assert.deepEqual(leerPanel(esp),panel);
  assert.deepEqual(leerPanel(editar(csv,2,6,panel.controles[0].b)),panel);
  for(const v of [csv+"\n"+csv.split("\n")[1],csv.split("\n").slice(0,-1).join("\n"),editar(csv,2,6,9),editar(csv,3,4,0),editar(csv,5,0,"=1"),editar(csv,1,1,"B-D"),editar(csv,1,8,300),editar(csv,1,6,""),editar(csv,1,7,""),editar(csv,1,3,"2023T5"),cabecera])assert.throws(()=>leerPanel(v));
  const local=preparar(leerPanel(csv.replaceAll("\nA,", "\nPERSONAL,")));
  const archivos=replicaCierre(local,cerrar(local));
  for(const archivo of Object.values(archivos))assert.ok(!archivo.includes("PERSONAL"));
});
test("Panel pequeño con todos los niveles fijos y cambio de escala de las horas",()=>{
  const pequeno=[cabecera,...[1,2,3,4].map(t=>["R","G","X","2025T"+t,t,2*t,20,2*t,"","","","",2*t].join(","))].join("\n");
  const p=preparar(leerPanel(pequeno));
  assert.equal(p.base.length,4);
  cerrar(p).y.forEach((v,i)=>cerca(v,2*(i+1)));
  const doble=preparar({...panel,celdas:panel.celdas.map(f=>({...f,x:2*f.x}))});
  assert.deepEqual(cerrar(doble).y,cerrar(s).y);
});
test("Solo el supuesto docente se guarda en Mis trabajos y se recupera con su ruta propia",()=>{
  const clave="inv-cierre-modelo";
  const validar=x=>validarProgreso(JSON.stringify({estudiados:{},borradores:{[clave]:x}}));
  const estado=validar(baseCierre.join("|")).estado;
  const f=listarTrabajos(estado).find(f=>f.clave==="investigacion/cierre");
  assert.equal(parsearRuta(f.url).id,"investigacion/cierre");
  assert.equal(parsearRuta("#/laboratorio/datos/cierre").id,"datos/cierre");
  assert.equal(validar("500|1|0|0|1|10|2").ok,false);
  assert.equal(validar(csv).ok,false);
});
