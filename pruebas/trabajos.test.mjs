import test from "node:test";
import assert from "node:assert/strict";
import {idsProyecto,nuevoProyecto,actualizarProyecto,recuperarSesion,limpiarSesion,validarProyectos,
  conflictos,combinar,listarTrabajos,agrupar,validarEdiciones} from "../src/trabajos.js";
import {abrirGuardado,leerProgreso,guardarProgreso,validarProgreso} from "../src/almacen.js";
import {expedientes} from "../src/avanzado/expedientes.js";
import {periodos} from "../src/avanzado/mesaPIB.js";
import {proyecto} from "../src/tfg.js";
import {expediente} from "../src/registroIntegradores.js";
import {NEUTRO} from "../src/arlanza.js";
import {propuestas,tiempos} from "../src/sesion.js";
import {parsearRuta} from "../src/rutas.js";
import {recursos} from "../src/datos/recursosCampus.js";
import {buscarRecursos} from "../src/buscarRecursos.js";
import * as indice from "../src/datos/busqueda.js";

const base={estudiados:{},notas:{},repaso:{}};
const copia=e=>validarProgreso(JSON.stringify(e));
function completo(id){
  const b=nuevoProyecto(id);
  return {...b,motivo:"Hipótesis "+id,nota:"Dictamen "+id,valores:b.valores.map((_,i)=>i+",2"),
    rubrica:b.rubrica.map((_,i)=>i%2===0),...(id.startsWith("pib/")?
    {paso:3,metodo:1,ajuste:-21,avance:"Contraste"}:{fase:2,eleccion:expedientes[id].opciones[0],x:expedientes[id].control[1]})};
}
function memoria(){
  const m=new Map();
  return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
}
function simular(t,k,v){
  const anterior=Object.getOwnPropertyDescriptor(globalThis,k);
  Object.defineProperty(globalThis,k,{configurable:true,value:v});
  t.after(()=>anterior?Object.defineProperty(globalThis,k,anterior):delete globalThis[k]);
}
test("Todos los proyectos y los cinco trimestres sobreviven al cierre y a una copia limpia",t=>{
  const claves=[...Object.keys(expedientes),...periodos.map(x=>"pib/"+x)];
  assert.deepEqual(idsProyecto,claves);
  assert.equal(claves.length,14);
  let e=base;
  for(const [i,id] of claves.entries())e=actualizarProyecto(e,id,completo(id),1000+i);
  simular(t,"localStorage",memoria());
  assert.equal(guardarProgreso(e),true);
  assert.deepEqual(leerProgreso(),e);
  const c=copia(leerProgreso());
  assert.equal(c.resumen.descartados,0);
  assert.deepEqual(combinar(base,c.estado),e);
  const filas=listarTrabajos(e);
  assert.equal(filas.length,14);
  assert.ok(filas.every(f=>f.fase==="Terminados"));
  assert.equal(filas[0].fecha,1013);
  assert.deepEqual(parsearRuta(filas[0].url),{vista:"proyectos",id:"pib",periodo:"2026T3"});
  assert.equal(listarTrabajos(actualizarProyecto(e,claves[0],null,1500)).length,13);
  assert.equal(listarTrabajos(actualizarProyecto(base,"energia",nuevoProyecto("energia"),1200)).length,0);
});
test("Una sesión anterior no se retira hasta guardar, y se respeta un cambio sobrevenido",t=>{
  const sessionStorage=memoria();
  simular(t,"window",{sessionStorage});
  simular(t,"localStorage",{setItem(){throw Error("QuotaExceededError");}});
  const a="grado.proyecto.pib.v1.2025T4",b="grado.proyecto.energia.v1";
  sessionStorage.setItem(a,JSON.stringify(completo("pib/2025T4")));
  sessionStorage.setItem(b,JSON.stringify(completo("energia")));
  sessionStorage.setItem("grado.proyecto.fiscal.v1","{");
  const e=actualizarProyecto(base,"pib/2025T4",{...nuevoProyecto("pib/2025T4"),motivo:"Local"},400);
  const r=recuperarSesion(e);
  assert.equal(r.claves.length,2);
  assert.deepEqual(Object.keys(r.copia.estado.proyectos),["pib/2025T4"]);
  assert.equal(r.estado.proyectos["pib/2025T4"].motivo,"Local");
  assert.equal(guardarProgreso(r.estado),false);
  assert.equal(abrirGuardado()(r.estado),"espacio");
  assert.equal(copia(r.estado).estado.proyectos.energia.nota,"Dictamen energia");
  assert.ok(sessionStorage.getItem(a));
  sessionStorage.setItem(b,"cambio");
  limpiarSesion(sessionStorage,r.claves);
  assert.equal(sessionStorage.getItem(b),"cambio");
  assert.equal(sessionStorage.getItem(a),null);
});
test("Versiones completas, antiguas y actuales, no mezclan campos ni borran otro trimestre",()=>{
  const k="pib/2026T2",id="proyectos/"+k;
  const local=actualizarProyecto({...base,borradores:{"inv-pib-nota0":"local","inv-pib-valor0":"2","tfg-0":"antiguo"}},k,completo(k),1000);
  const archivo=actualizarProyecto({...base,borradores:{"inv-pib-nota0":"otro"}},k,{...completo(k),nota:"Archivo"},2000);
  archivo.proyectos["pib/2026T3"]=completo("pib/2026T3");
  assert.deepEqual(conflictos(local,archivo).sort(),["investigacion/pib",id]);
  const a=combinar(local,archivo,{[id]:"archivo"});
  assert.equal(a.proyectos[k].nota,"Archivo");
  assert.equal(a.ediciones[id],2000);
  assert.equal(a.borradores["inv-pib-valor0"],"2");
  assert.equal(a.tfg.pib.notas[0],"antiguo");
  const b=combinar(local,archivo,{"investigacion/pib":"archivo"});
  assert.deepEqual(b.borradores,archivo.borradores);
  assert.equal(b.ediciones[id],1000);
  assert.equal(b.proyectos["pib/2026T3"].paso,3);
  const antigua=copia({...base,estudiados:{"1.01":"2026-12-01"}});
  assert.deepEqual(combinar(b,antigua.estado).proyectos,b.proyectos);
});
test("La copia descarta claves y fases inválidas sin incorporar adjuntos ni romper el resto",()=>{
  const b=completo("energia");
  assert.equal(validarProgreso("{").ok,false);
  const c=copia({...base,proyectos:{energia:{...b,audio:"fuera"},fiscal:{...b,fase:5},"pib/2025T1":{}},ediciones:{otro:4}});
  assert.equal(c.resumen.descartados,3);
  assert.deepEqual(c.estado.proyectos,{energia:b});
  for(const extra of [{x:Infinity},{valores:["a"]},{motivo:42},{nota:""},{eleccion:"otra"},{rubrica:[0,0,1]}])
    assert.equal(validarProyectos({energia:{...b,...extra}}).omitidos,1);
});
test("Los trabajos agrupan estudios, simulaciones, integradores y TFG con sus fechas",()=>{
  const e={...base,empresa:NEUTRO,integradores:{empresa:expediente("empresa")},tfg:{rentas:proyecto("rentas")},
    borradores:{"comite-votos":"smb","sim-cartera-pasos":"10","sim-cartera-nota-1":"x","inv-pib-valor0":"0","inv-pib-valor1":"2",
      "inv-pib-nota0":"a","inv-pib-nota1":"b","inv-pib-nota2":"c","inv-pib-lista":"0111"}};
  const fechas=Object.fromEntries([...agrupar(e).keys()].map((k,i)=>[k,100+i]));
  assert.deepEqual(validarEdiciones(fechas),fechas);
  const filas=listarTrabajos(copia(e).estado);
  assert.equal(filas.length,6);
  assert.equal(filas.find(f=>f.clave==="investigacion/pib").fase,"Para revisar");
  assert.equal(filas.find(f=>f.clave==="datos/comite").fase,"Terminados");
  assert.deepEqual(agrupar(combinar(base,e)),agrupar(e));
});
test("Dos pestañas no sobrescriben silenciosamente sus cambios",t=>{
  simular(t,"localStorage",memoria());
  const primera=abrirGuardado(),segunda=abrirGuardado();
  const e=actualizarProyecto(base,"energia",completo("energia"),22);
  assert.equal(primera(e),false);
  assert.equal(segunda(base),"otra");
  assert.deepEqual(leerProgreso(),e);
});
test("Las seis consultas del piloto ofrecen más de un formato y enlaces válidos",()=>{
  assert.equal(new Set(recursos.map(r=>r.url)).size,recursos.length);
  for(const r of recursos){
    assert.notEqual(parsearRuta(r.url).vista,"plan",r.url);
    assert.ok(r.titulo&&r.fuente&&r.nivel&&r.duracion&&!r.temas.includes("undefined"),r.url);
  }
  for(const [q,destino] of Object.entries({"D.1":"tfg/rentas",horas:"multimedia/10.15",tesorería:"simulaciones/tesoreria",VAN:"proyectos/valoracion","diferencias en diferencias":"investigacion/minimo",revisiones:"proyectos/pib"})){
    const r=buscarRecursos(indice,q).resultados;
    assert.ok(r.some(t=>t.codigo)&&r.some(t=>t.url.endsWith(destino)),q);
  }
  assert.equal(buscarRecursos(indice,"10.15").resultados[0].codigo,"10.15");
  const e=actualizarProyecto(base,"pib/2025T4",completo("pib/2025T4"),2000);
  assert.deepEqual(buscarRecursos(indice,"revisiones",e,"Mis trabajos","4").resultados.map(r=>r.url),["#/proyectos/pib/2025T4"]);
  assert.equal(buscarRecursos(indice,"Dictamen",e,"Mis trabajos").resultados.length,0);
  assert.doesNotThrow(()=>buscarRecursos(indice,"constructor"));
  assert.equal(parsearRuta("#/buscar?%").q,"");
});
test("La portada ordena reloj, plazos próximos, errores y ruta y propone sesiones distintas",()=>{
  const ahora=new Date(2026,11,28,12).getTime();
  const estado={...base,examenes:[{fin:null,limite:120,inicio:ahora-10000}],tfg:{rentas:{...proyecto("rentas"),inicio:"2026-12-22"}},
    refuerzo:{errores:{"7.03#1":{veces:1}}}};
  const datos={estado,minutos:25,ahora,paso:{tipo:"ficha",codigo:"7.08",motivo:"Repasa la base"}};
  assert.deepEqual(propuestas(datos).slice(0,4).map(r=>r.prioridad),["reloj","plazo","errores","ruta"]);
  assert.equal(propuestas({...datos,ahora:ahora+180000})[0].prioridad,"plazo");
  assert.equal(new Set(tiempos.map(minutos=>propuestas({estado:base,minutos})[0].url)).size,4);
});
