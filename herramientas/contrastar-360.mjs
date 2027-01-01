import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {opciones} from "../src/opcionesMetodos.js";
import {estudioFiscal} from "../src/avanzado/fiscalidad.js";
import {estudioCiclo} from "../src/avanzado/ciclo.js";

import {comparar,costes,replicaValidacion} from "../src/avanzado/validacionCiclo.js";
const programas=[];
for(const codigo of ["17.11","17.12","22.13","23.13","24.09","24.10"]){
  const {default:f}=await import("../src/datos/fichas/f"+codigo.replace(".","-")+".js");
  const contenido=f.secciones.flatMap(s=>s.contenido);
  const {variantes}=contenido.find(p=>p.tipo==="escenarioCuentas");
  const filas=variantes.flatMap(({min,max,calcular},g)=>Array.from({length:max-min+1},(_,i)=>[g,i+min,...calcular(i+min)]));
  programas.push({codigo,archivos:contenido.find(p=>p.tipo==="replica").archivos,filas});
}
const n=programas.reduce((s,p)=>s+p.filas.length,0);
for(const [id,estudio] of Object.entries({reformairpf:estudioFiscal,recesiones:estudioCiclo})){
  const configs=opciones[id].campos.reduce((a,[,o])=>a.flatMap(c=>Object.keys(o).map(v=>[...c,+v])),[[]]);
  for(const config of configs){
    const {vector,archivos}=estudio(config);
    programas.push({codigo:id+" "+config,archivos,filas:[vector]});
  }
}
for(const k of costes){
  programas.push({codigo:"Validación Sahm "+k,archivos:replicaValidacion(k),filas:[comparar(k).vector]});
}
for(const idioma of ["R","py"]){
  const r=idioma==="R";
  const codigo=programas.map(({archivos})=>r?"local({\n"+archivos.R+"\n})":"exec("+JSON.stringify(archivos.py)+",{})").join("\n");
  const salida=execFileSync(r?"Rscript":"python3",r?["--vanilla","-"]:["-"],{input:codigo,encoding:"utf8",maxBuffer:8e6}).trim().split("\n");
  for(const {codigo,filas} of programas){
    assert.match(salida.shift(),/^(grupo |variacion_MEUR |VP |h nivel )/);
    for(const esperada of filas){
      const leida=salida.shift().trim().split(/\s+/).map(Number);
      assert.equal(leida.length,esperada.length,codigo);
      leida.forEach((v,j)=>assert.ok(Math.abs(v-esperada[j])<1e-6,idioma+" "+codigo+" campo "+j+" · "+v+" vs "+esperada[j]));
    }
  }
  assert.equal(salida.length,0);
  console.log(idioma+" · "+(programas.length-6-costes.length)+" configuraciones de laboratorio y "+n+" simulaciones de las seis fichas y "+costes.length+" validaciones de Sahm contrastadas.");
}
