import test from "node:test";
import assert from "node:assert/strict";
import {guardarLectura,recuperarLectura,opcionesLectura,ubicacion,escalas,zoomInicial,centroNuevo} from "../src/lectura.js";

function simular(t,value){
  const previo=Object.getOwnPropertyDescriptor(globalThis,"localStorage");
  Object.defineProperty(globalThis,"localStorage",{value,configurable:true});
  t.after(()=>{if(previo)Object.defineProperty(globalThis,"localStorage",previo);else delete globalThis.localStorage;});
}
test("Lector · filtra ajustes ajenos al selector y funciona con almacenamiento bloqueado",t=>{
  const valores={tono:"Papel",cuerpo:"Auto",libro:true};
  assert.deepEqual(opcionesLectura({tono:"input",cuerpo:2,libro:"false"}),valores);
  simular(t,{getItem(){throw Error("bloqueado")},setItem(){throw Error("bloqueado")}});
  guardarLectura("1.02",valores,6);
  assert.deepEqual(recuperarLectura("1.02",10),{opciones:valores,marca:null});
});
test("Lector · ajustes compartidos y apartados independientes aunque cambie la ficha",t=>{
  const memoria=new Map();
  simular(t,{getItem:k=>memoria.get(k)??null,setItem:(k,v)=>memoria.set(k,v)});
  const opciones={tono:"Noche",libro:false,cuerpo:23};
  guardarLectura("1.02",opciones,5);
  guardarLectura("1.02",opciones,-1);
  assert.deepEqual(recuperarLectura("1.02",8),{opciones,marca:5});
  assert.equal(recuperarLectura("1.02",5).marca,null);
  assert.deepEqual(recuperarLectura("3.01",8),{opciones,marca:null});
  guardarLectura("1.02",opciones,0);
  assert.equal(recuperarLectura("1.02",8).marca,null);
});
test("Lector · el índice acompaña el desplazamiento y llega a la bibliografía breve",()=>{
  assert.equal(ubicacion([200,400,700],170,false),-1);
  assert.equal(ubicacion([-200,90,600],90,false),1);
  assert.equal(ubicacion([-200,90,600],90,true),2);
});
test("Visor · escalado inicial según pantalla y zoom alrededor del punto de lectura",()=>{
  for(const w of [320,375,490,768,1280])assert.ok(escalas.includes(zoomInicial(w)));
  assert.equal(zoomInicial(375),175);
  assert.equal(zoomInicial(1280),100);
  assert.equal(centroNuevo(0,320,320,640),160);
  assert.equal(centroNuevo(80,320,640,960),200);
  assert.equal(centroNuevo(0,320,640,320),0);
});
