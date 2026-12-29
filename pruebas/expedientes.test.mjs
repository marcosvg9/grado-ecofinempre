import test from "node:test";
import assert from "node:assert/strict";
import {readdir,mkdtemp,rm} from "node:fs/promises";
import {build} from "vite";
import {resolve,join} from "node:path";
import {pathToFileURL} from "node:url";
import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {casos} from "../src/datos/biblioteca.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos} from "../src/trabajos.js";

test("Expedientes con datos, dos escenarios simultáneos, evaluación y copia de progreso",async t=>{
 const dir=await mkdtemp(resolve(".prueba-exp-"));
 t.after(()=>rm(dir,{recursive:true,force:true}));
 await build({configFile:false,logLevel:"error",build:{ssr:true,outDir:dir,rollupOptions:{input:resolve("src/componentes/ExpedienteCaso.jsx"),output:{entryFileNames:"vista.mjs"}}}});
 const {Contenido,disponible}=await import(pathToFileURL(join(dir,"vista.mjs")));
 for(const archivo of await readdir("src/expedientes")){
  const id=archivo.split(".")[0];
  await t.test(id,async()=>{
   const c=casos.find(c=>c.id===id);
   const d=(await import("../src/expedientes/"+archivo)).default;
   assert.ok(c&&disponible(id));
   assert.ok(d.datos.length>=3&&d.datos.every(([k,v,u])=>k&&Number.isFinite(v)&&u));
   assert.equal(new URL(d.fuente||c.fuente).protocol,"https:");
   assert.equal(d.puentes.length,3);
   assert.equal(d.test.length,2);
   d.test.forEach(([q,op,n,r])=>assert.ok(q&&op[n]&&r));
   for(const [k,min,max,base,paso,alternativa] of d.variables){
    assert.ok(k&&paso>0&&base!==alternativa);
    for(const x of [base,alternativa])assert.ok(x>=min&&x<=max&&Math.abs((x-min)/paso-Math.round((x-min)/paso))<1e-6);
   }
   for(const a of [1,2,3,5])for(const b of [1,2,3,5]){
    const v=d.modelo(d.variables[0][a],d.variables[1][b]);
    assert.ok(v.every(Number.isFinite)&&v.length===d.salidas.length);
   }
   const fichas=await Promise.all(c.temas.map(cargarFicha));
   const k="caso-"+id+"-",notas={[k+"hipotesis"]:"Antes de leer",[k+"nota"]:"Mi dictamen",[k+"lecturas"]:"1111111111",[k+"prueba"]:"01021",[k+"test"]:"2",[k+"fin"]:"1"};
   const r=validarProgreso(JSON.stringify({estudiados:{},notas:{},repaso:{},borradores:notas}));
   assert.deepEqual(r.estado.borradores,notas);
   assert.equal(listarTrabajos(r.estado)[0].fase,"Terminados");
   const html=renderToStaticMarkup(React.createElement(Contenido,{c,d,fichas,notas,guardar(){},practica:"Práctica"}));
   assert.equal(html.match(/<fieldset/g)?.length,6);
   assert.equal(html.match(/He estudiado el apartado/g)?.length,10);
   assert.doesNotMatch(html,/NaN|\[object Object\]|Tipo de bloque desconocido/);
   assert.match(html,/Mi dictamen/);
   assert.match(html,/Antes de leer/);
  });
 }
});

import {historicos} from "../src/datos/historicos.js";
import {parsearRuta} from "../src/rutas.js";
test("Catálogo completo y recorrido histórico",async()=>{
 const ids=(await readdir("src/expedientes")).filter(s=>s.endsWith(".js")).map(s=>s.slice(0,-3));
 assert.deepEqual(ids.sort(),casos.filter(c=>c.id!=="svb").map(c=>c.id).sort());
 assert.equal(parsearRuta("#/estudios/historicos").idCaso,"historicos");
 assert.equal(new Set(historicos.map(h=>h[0])).size,12);
 historicos.forEach(([id])=>assert.equal(parsearRuta("#/estudios/"+id).idCaso,id));
});
