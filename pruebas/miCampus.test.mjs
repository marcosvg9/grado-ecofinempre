import test from "node:test";
import assert from "node:assert/strict";
import {validarProgreso} from "../src/almacen.js";
import {catalogo,baseCampus,validarCampus,alternarUrl,buscarCatalogo,propuestasObjetivo,resumenColeccion} from "../src/miCampus.js";
import {entorno} from "../src/conexiones.js";
import {parsearRuta} from "../src/rutas.js";
import {mapa} from "../src/competencias.js";
import {TEMAS} from "../src/datos/temario.js";
const a="#/ficha/26.04",b="#/laboratorio/investigacion/mesa";
test("Colecciones de formatos mixtos, preferencias y notas sobreviven a la copia incluso antes de la primera ficha",()=>{
 const campus={minutos:50,objetivo:"inferir",favoritos:[a],listas:[{nombre:"Validación",urls:[b,a],nota:"¿Cambia el error?"}]};
 const r=validarProgreso(JSON.stringify({estudiados:{},repaso:{},campus}));
 assert.ok(r.ok);assert.deepEqual(r.estado.campus,campus);
 assert.deepEqual(alternarUrl(campus.favoritos,a),[]);
 assert.deepEqual(alternarUrl(campus.favoritos,b),[a,b]);
 assert.match(resumenColeccion(campus.listas[0],"https://example.org/"),/¿Cambia el error\?[\s\S]*https:\/\/example.org\/#\/laboratorio\/investigacion\/mesa[\s\S]*26.04/);
 assert.equal(parsearRuta("#/colecciones").vista,"colecciones");
});
test("El catálogo solo admite destinos conocidos y elimina duplicados y nombres inválidos",()=>{
 const {campus,omitidos}=validarCampus({...baseCampus,objetivo:"desconocido",minutos:4,favoritos:[a,a,"javascript:alert(1)","https://example.org"],listas:[{nombre:" ",urls:[]},null]});
 assert.deepEqual(campus,{...baseCampus,favoritos:[a]});assert.equal(omitidos,7);
 assert.equal(buscarCatalogo("kupiec","Ficha")[0].url,a);
 assert.ok(buscarCatalogo("analisis estadistico").some(r=>r.url===b));
 for(const u of catalogo.keys())assert.notEqual(parsearRuta(u).vista,"plan",u);
});
test("Los requisitos son reversibles en todo el mapa y las conexiones no se cuentan como requisitos",()=>{
 for(const t of TEMAS){
  const u="#/mapa/"+t.codigo;assert.equal(parsearRuta(u).codigo,t.codigo);
  const c=entorno(t.codigo);
  for(const prev of c.antes)assert.ok(entorno(prev.codigo).despues.includes(t));
  for(const p of c.enlaces)assert.ok(entorno(p.tema.codigo).enlaces.some(l=>l.tema===t));
 }
 assert.equal(entorno("0.00"),null);assert.equal(parsearRuta("#/mapa/0.00").vista,"plan");
});
test("Objetivos, reserva de urgencias y casos resueltos",()=>{
 const datos=mapa({casos:{"4.11#s1":{logro:"2026-01-01",guiado:false}}});
 const urgencias=["reloj","plazo","errores"].map(prioridad=>({url:prioridad,prioridad}));
 const otras=[...urgencias,{url:"normal"}];
 for(const g of datos.grupos)for(const m of [10,25,50,90]){
  const opciones=propuestasObjetivo(otras,g,m);
  assert.deepEqual(opciones.slice(0,3),urgencias);assert.notEqual(opciones[3].url,"normal");
  assert.notEqual(parsearRuta(opciones[3].url).vista,"plan");
  if(g.id==="inferir"&&m===25)assert.equal(opciones[3].url,"#/practicar/4.11");
 }
});
