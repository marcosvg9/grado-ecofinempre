import test from "node:test";
import assert from "node:assert/strict";
import banco from "../src/datos/preguntas.js";
import {indiceTest,preparar} from "../src/evaluacion.js";
import {validarProgreso} from "../src/almacen.js";
import {conexiones,temasPorCodigo} from "../src/conexiones.js";
import {transferencia} from "../src/transferencia.js";
import {actualizarRonda,pendientes,prepararRonda,registrarRespuesta,sincronizar,validarRefuerzo} from "../src/refuerzo.js";
import {parsearRuta} from "../src/rutas.js";

const indice=indiceTest(banco),id="26.04#t0",p=indice.get(id),mal=(p.correcta+1)%p.opciones.length;
const hoy="2026-12-31",dia2="2027-01-01",dia3="2027-01-02";
const guardar=(r,valor,fecha=hoy)=>registrarRespuesta(r,p,valor,"ficha",fecha);
const inicio=guardar(undefined,mal);

test("el error exige dos aciertos en fechas distintas y se reabre con otro fallo",()=>{
  assert.equal(pendientes(inicio,hoy)[0].fase,"corregir");
  const corregida=guardar(inicio,p.correcta);
  assert.equal(pendientes(corregida,hoy)[0].fase,"esperar");
  assert.deepEqual(guardar(corregida,p.correcta),corregida);
  assert.equal(pendientes(corregida,dia2)[0].fase,"comprobar");
  const confirmada=guardar(corregida,p.correcta,dia2);
  assert.equal(pendientes(confirmada,dia2)[0].fase,"confirmada");
  const nuevo=guardar(confirmada,-1,dia3);
  assert.deepEqual(nuevo.errores[id],{origen:"ficha",r:-1,fecha:dia3,veces:2,corregida:null,confirmada:null});
  assert.equal(inicio.errores[id].veces,1);
  assert.deepEqual(guardar(undefined,p.correcta).errores,{});
});

test("sesiones antiguas, blancos y diagnóstico sin fecha, sin corregir exámenes abiertos ni duplicar al recargar",()=>{
  const e=preparar(indice,{bloque:26,cantidad:3});
  const prueba={items:[{id,r:mal}]};
  const estado={examenes:[e],aula:{prueba}};
  const r=sincronizar(estado,indice);
  assert.equal(Object.keys(r.errores).length,1);
  assert.equal(r.errores[id].fecha,null);
  assert.equal(sincronizar({...estado,refuerzo:r},indice),r);
  const examen={...e,fin:e.inicio+9000,items:[{id,r:-1}]};
  const cerrado=sincronizar({...estado,examenes:[examen],refuerzo:r},indice);
  assert.equal(cerrado.errores[id].veces,2);
  assert.equal(cerrado.errores[id].origen,"examen");
  assert.equal(sincronizar({examenes:[examen],refuerzo:cerrado},indice),cerrado);
  assert.equal(sincronizar({examenes:[examen],aula:{prueba}},indice).errores[id].veces,1);
  const otro={...examen,inicio:e.inicio+10000,fin:e.inicio+15000,reintento:true,items:[{id,r:p.correcta}]};
  assert.ok(sincronizar({examenes:[otro,examen],refuerzo:cerrado},indice).errores[id].corregida);
});

test("333 fichas con un reto de tres temas y al menos dos bloques",()=>{
  let casos=0;
  for(const [codigo,t] of temasPorCodigo){
    const vistas=conexiones(codigo);
    assert.ok(vistas.length>=2,codigo);
    assert.notEqual(vistas[0].tema.bloque,t.bloque,codigo);
    assert.ok(vistas.every(v=>v.tema&&v.motivo&&v.codigo!==codigo));
    const ronda=prepararRonda(indice,[],codigo,()=>.75);
    assert.equal(new Set(ronda.items.map(i=>indice.get(i.id).codigo)).size,3);
    assert.deepEqual(validarRefuerzo({errores:{},ronda}).refuerzo.ronda,ronda);
    assert.equal(parsearRuta("#/reto/"+codigo).tema,codigo);
    if(transferencia(codigo,vistas[0].codigo))casos++;
  }
  assert.ok(casos>=10);
  assert.ok(transferencia("26.04","4.11").modelo.includes("verosimilitudes"));
  assert.equal(parsearRuta("#/reto/100.01").vista,"plan");
  assert.equal(parsearRuta("#/refuerzo/sesion").sesion,true);
});

test("las prácticas respetan la prioridad, conservan el orden y las opciones y excluyen la autoevaluación",()=>{
  const lista=pendientes(inicio,hoy);
  const ronda=prepararRonda(indice,lista,"26.04",()=>0);
  assert.equal(ronda.items[0].id,id);
  assert.notDeepEqual(ronda.items[0].orden,[0,1,2,3]);
  const paso=(r,accion)=>actualizarRonda(r,{id,...accion},indice,hoy);
  const r=paso(inicio,{tipo:"empezar",ronda});
  const seguro=paso(r,{tipo:"confianza",valor:"segura"});
  assert.equal(paso(seguro,{tipo:"avanzar"}),seguro);
  const respuesta=paso(seguro,{tipo:"responder",r:p.correcta});
  assert.equal(paso(respuesta,{tipo:"responder",r:mal}),respuesta);
  assert.equal(respuesta.ronda.items[0].confianza,"segura");
  assert.equal(respuesta.errores[id].corregida,hoy);
  const refuerzo=paso(respuesta,{tipo:"avanzar"});
  assert.equal(refuerzo.ronda.pos,1);
  assert.equal(prepararRonda(indice,pendientes(refuerzo,hoy)),null);
  const datos={estudiados:{},notas:{},repaso:{},refuerzo};
  assert.deepEqual(validarProgreso(JSON.stringify(datos)).estado,datos);
  const invalida={...refuerzo,ronda:{...ronda,items:[{orden:[],id:"26.04#0"}]}};
  assert.equal(validarRefuerzo(invalida).refuerzo.ronda,undefined);
  assert.deepEqual(validarRefuerzo(invalida).refuerzo.errores,refuerzo.errores);
});

test("una copia dañada no introduce preguntas ajenas, fechas imposibles ni respuestas duplicadas",()=>{
  const e=inicio.errores[id];
  for(const entrada of [{fecha:"2026-02-31"},{corregida:hoy,confirmada:hoy},{r:30},{veces:-1},{origen:"externo"},{origen:{toString:null}}]){
    const resultado=validarRefuerzo({errores:{[id]:{...e,...entrada},"26.04#0":e}});
    assert.deepEqual(resultado.refuerzo.errores,{});
    assert.equal(resultado.descartados,2);
  }
  const ronda=prepararRonda(indice,pendientes(inicio));
  ronda.items[0].orden.fill(0);
  assert.equal(validarRefuerzo({...inicio,ronda}).descartados,1);
  assert.equal(validarRefuerzo({...inicio,ronda:{codigo:"26.04",items:[null,null,null]}}).descartados,1);
});

test("una comprobación vencida va primero y cada sesión recoge como máximo cinco preguntas",()=>{
  let r=guardar(inicio,p.correcta);
  for(const otra of [...indice.values()].slice(0,10))r=registrarRespuesta(r,otra,-1,"repaso",hoy);
  const ronda=prepararRonda(indice,pendientes(r,dia2));
  assert.equal(ronda.items.length,5);
  assert.equal(ronda.items[0].id,id);
});
