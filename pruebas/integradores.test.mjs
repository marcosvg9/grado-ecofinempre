import test from "node:test";
import assert from "node:assert/strict";
import {areas,expediente,registrar,enBlanco,actualizarIntegrador,validarIntegradores,defendido,listo} from "../src/registroIntegradores.js";
import {casosTribunal,evaluar,acta} from "../src/tribunal.js";
import {parsearRuta} from "../src/rutas.js";
import {validarProgreso} from "../src/almacen.js";

const soluciones={
  pib:["0,63","0.70","0,07","0,18","3,82","0,13"],
  rentas:["2336","0.79","0,29","27,57","0.49","−0,37"],
  empresa:["140","65","9,68","-28.98","30","20"],
  politica:["11","5","6","30","4000","1"]
};
const resuelto=id=>({...enBlanco(),valores:soluciones[id],informe:"Dictamen",fase:"revision",modo:"oral",rubrica:[2,2,2,2,2,2]});
for(const id of areas)test("Examen integrador · "+id,()=>{
  assert.equal(parsearRuta("#/laboratorio/integradores/"+id).id,"integradores/"+id);
  const c=casosTribunal[id],d=resuelto(id);
  assert.equal(c.preguntas.length,6);
  assert.equal(c.criterios.length,6);
  assert.equal(evaluar(id,d).total,10);
  assert.equal(evaluar(id,enBlanco()).calculo,0);
  assert.equal(evaluar(id,enBlanco()).total,null);
  assert.equal(evaluar(id,{...d,rubrica:[2,1,0,2,1,0]}).total,7.75);
  const r=registrar({actual:d,historial:[]},12345678);
  const txt=acta(id,r.historial[0]);
  for(const s of [d.informe,c.pregunta,c.respuesta,"10,00/10"])assert.ok(txt.includes(s));
  assert.equal(registrar(r,12345679),r);
});

test("El informe precede a la réplica y la rúbrica completa precede al acta",()=>{
  assert.equal(listo({...resuelto("pib"),informe:"  "}),false);
  assert.equal(listo({...resuelto("pib"),valores:["a"]}),false);
  assert.equal(defendido({...resuelto("pib"),modo:"texto",replica:" "}),false);
  for(const cambio of [{fase:"defensa"},{modo:""},{rubrica:[null,2,2,2,2,2]},{rubrica:[3,2,2,2,2,2]}]){
    const r={actual:{...resuelto("pib"),...cambio},historial:[]};
    assert.equal(registrar(r,99),r);
  }
});

test("Conserva el borrador anterior y migra solo las claves del PIB",()=>{
  const antes={borradores:{"integrador-1":"0,70","integrador-nota":"Dictamen","tfg-3":"TFG"},examenes:[]};
  const r=expediente("pib",undefined,antes.borradores);
  assert.equal(r.actual.valores[1],"0,70");
  assert.equal(r.actual.informe,"Dictamen");
  const despues=actualizarIntegrador(antes,"pib",r);
  assert.deepEqual(despues.borradores,{"tfg-3":"TFG"});
  assert.equal(despues.examenes,antes.examenes);
  assert.deepEqual(expediente("pib",despues.integradores),r);
});

test("Copia con historial limitado, réplica, borrador y sin campos de audio ni notas inyectadas",()=>{
  let r=expediente("empresa");
  for(let i=1;i<=12;i++)r=registrar({...r,actual:{...resuelto("empresa"),modo:"texto",replica:"Condiciones"}},i);
  assert.equal(r.historial.length,10);
  assert.equal(r.historial[9].fecha,3);
  const integradores={empresa:r,rentas:expediente("rentas")};
  const copia=validarProgreso(JSON.stringify({estudiados:{},integradores}));
  assert.deepEqual(copia.estado.integradores,integradores);
  const extra={...r.historial[0],audio:"privado",total:99};
  const {validos,omitidos}=validarIntegradores({empresa:{actual:null,historial:[extra,{...extra,fecha:-1},{...extra,valores:["1"]}]},fantasma:r});
  assert.equal(omitidos,3);
  assert.deepEqual(validos.empresa.historial,[r.historial[0]]);
});

test("El almacenamiento local reanuda cada fase sin perder la última entrega",async t=>{
  const {leerProgreso,guardarProgreso}=await import("../src/almacen.js");
  const memoria=new Map();
  const previo=Object.getOwnPropertyDescriptor(globalThis,"localStorage");
  t.after(()=>{if(previo)Object.defineProperty(globalThis,"localStorage",previo);else delete globalThis.localStorage;});
  Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{setItem:(k,v)=>memoria.set(k,v),getItem:k=>memoria.get(k)}});
  const historial=[{...resuelto("pib"),fecha:123456}];
  for(const actual of [enBlanco(),{...resuelto("pib"),fase:"defensa",modo:"texto",replica:"Notas"},resuelto("pib"),null]){
    const integradores={pib:{actual,historial}};
    assert.ok(guardarProgreso({integradores}));
    assert.deepEqual(leerProgreso().integradores,integradores);
  }
});
