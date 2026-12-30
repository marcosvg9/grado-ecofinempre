import {serieDe} from "../src/radioEconomia.js";
import {causal} from "../src/causaAudio.js";
import test from "node:test";
import assert from "node:assert/strict";
import {empresa,casosEmpresa} from "../src/empresaAudio.js";
import {calcular,codigos} from "../src/multimedia.js";
import {parsearRuta} from "../src/rutas.js";
import {analizar} from "../src/analisisTFG.js";
import {presupuesto,capital} from "../src/casosRecorridos.js";
import {listarTrabajos,conflictos,combinar} from "../src/trabajos.js";
import {validarProgreso} from "../src/almacen.js";
import guiones from "../src/datos/guiones.js";

test("Temporada 02 conserva los trece episodios previos y suma 38 minutos",()=>{
  assert.equal(empresa.length,6);
  assert.equal(codigos.filter(k=>!empresa.includes(k)&&!causal.includes(k)&&!serieDe(k)).length,13);
  assert.deepEqual(parsearRuta("#/multimedia/empresa"),{vista:"multimedia",empresa:true});
  assert.equal(empresa.reduce((s,k)=>s+guiones[k].duracion,0),2280);
  for(const k of empresa){
    const c=casosEmpresa[k];
    assert.ok(c.opciones[c.correcta]&&c.razon&&c.clave&&c.modelo);
    assert.deepEqual(guiones[k].capitulos.map(x=>x.inicio),[0,61.5,128,189.5,256,317.5]);
    for(const i of [1,2])assert.ok(calcular(k,c.controles.map(x=>x[i])).datos.every(d=>Number.isFinite(d[1])));
  }
});
const datos=(k,...v)=>calcular(k,v).datos.map(d=>d[1]);
test("El presupuesto y el VAN concuerdan con el recorrido financiero",()=>{
  for(let i=0;i<=30;i++)assert.equal(datos("6.11",i,20)[1],presupuesto(i).linea);
  assert.deepEqual(datos("6.11",25,20),[-10,30,60]);
  for(const f of [36,38,39]){
    const [van,,necesidad]=capital(100,f,10,78,15);
    assert.deepEqual(datos("7.03",f,32),[van,necesidad,-5]);
    assert.deepEqual(datos("9.01",f,40,0).slice(0,2),[van,3]);
  }
  assert.equal(Math.round(datos("9.01",36,40,3)[0]*1000),-233);
});
test("La devolución invierte la exposición y la sensibilidad del ingreso",()=>{
  assert.deepEqual(datos("7.11",100000,.8),[30000,87000,80000]);
  assert.deepEqual(datos("7.11",60000,1),[-10000,53000,60000]);
  assert.equal(datos("7.11",70000,.7)[1],63000);
});
test("Las dos ventanas replican la cartera del TFG con idéntico periodo de prueba",()=>{
  for(const n of [100,300]){
    const a=analizar("cartera",n===100).tabla;
    const b=calcular("8.05",[n]).tabla;
    for(const i of [1,2])for(const j of [1,2,3])assert.ok(Math.abs(a[i][j]-b[i][j])<1e-9);
    assert.equal(datos("8.05",n)[1]<0,n===300);
  }
});
test("El cupón cero pierde más en porcentaje y menos en euros",()=>{
  const t=calcular("8.02",[100,6]).tabla;
  assert.ok(t[3][1]>t[3][2]);
  assert.ok(t[7][1]<t[7][2]);
  for(const j of [1,2])assert.ok(Math.abs(t[7][j]-t[6][j])<Math.abs(t[7][j]-t[5][j]));
});
test("El cuaderno vuelve a Mis trabajos, detecta conflictos y descarta claves extrañas",()=>{
  const b={"audio-consejo-1":"Flujo","audio-consejo-2":"Crédito"};
  const archivo=validarProgreso(JSON.stringify({estudiados:{},notas:{},repaso:{},borradores:{...b,"audio-consejo-3":"no"},ediciones:{"multimedia/9.01":123}})).estado;
  assert.deepEqual(archivo.borradores,b);
  const [fila]=listarTrabajos(archivo);
  assert.deepEqual([fila.url,fila.fecha,fila.fase],["#/multimedia/9.01",123,"Para revisar"]);
  const local={borradores:{"audio-consejo-1":"Otra respuesta"}};
  assert.deepEqual(conflictos(local,archivo),["multimedia/9.01"]);
  assert.deepEqual(combinar(local,archivo,{"multimedia/9.01":"archivo"},true).borradores,b);
});
