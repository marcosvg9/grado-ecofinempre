import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {opciones} from "../src/opcionesMetodos.js";
import {ejemplos,tension} from "../src/avanzado/banca.js";
import {replicaFicha,replicaBanca} from "../src/avanzado/replicaBanca.js";

const configs=opciones.banca.campos.reduce((a,[,valores])=>a.flatMap(c=>Object.keys(valores).map(v=>[...c,Number(v)])),[[]]);
const fichas=ejemplos.map(({min,max,calcular},i)=>({
  archivos:replicaFicha(i),filas:[0,1,2].flatMap(g=>Array.from({length:max-min+1},(_,j)=>[g,min+j,...calcular(g,min+j)]))
}));
const programas=[...fichas,...configs.map(c=>({archivos:replicaBanca(c),filas:[tension(c).vector]}))];
for(const lenguaje of ["R","py"]){
  const r=lenguaje==="R";
  const codigo=programas.map(({archivos})=>r?"local({\n"+archivos.R+"\n})":"exec("+JSON.stringify(archivos.py)+",{})").join("\n");
  const salida=execFileSync(r?"Rscript":"python3",r?["--vanilla","-"]:["-"],{input:codigo,encoding:"utf8",maxBuffer:8e6}).trim().split("\n");
  for(const [i,{filas}] of programas.entries()){
    assert.match(salida.shift(),i<4?/^grupo control /:/^EL_base /);
    for(const esperada of filas){
      const leida=salida.shift().trim().split(/\s+/).map(Number);
      assert.equal(leida.length,esperada.length);
      leida.forEach((v,j)=>assert.ok(Math.abs(v-esperada[j])<1e-6,lenguaje+" programa "+i+" campo "+j+" · "+v+" vs "+esperada[j]));
    }
  }
  assert.equal(salida.length,0);
  console.log(lenguaje+" · "+configs.length+" escenarios bancarios y "+fichas.flatMap(f=>f.filas).length+" simulaciones de las cuatro fichas contrastados.");
}
