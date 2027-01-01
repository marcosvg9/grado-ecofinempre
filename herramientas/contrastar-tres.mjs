import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {opciones} from "../src/opcionesMetodos.js";
import {estudioFusion as fusiones} from "../src/avanzado/fusiones.js";
import {estudioBvar as bvar} from "../src/avanzado/bvar.js";
import {estudioCurva as curva} from "../src/avanzado/curva.js";

for(const [id,estudio] of Object.entries({fusiones,bvar,curva})){
  const configs=opciones[id].campos.reduce((a,[,o])=>a.flatMap(c=>Object.keys(o).map(v=>[...c,+v])),[[]]);
  const replicas=configs.map(config=>{
    const {vector,archivos,filas}=estudio(config);
    return {config,archivos,filas:filas??[vector]};
  });
  for(const lang of ["R","py"]){
    const R=lang==="R";
    const input=replicas.map(({archivos:a})=>R?"local({\n"+a.R+"\n})":"exec("+JSON.stringify(a.py)+",{})").join("\n");
    const salida=execFileSync(R?"Rscript":"python3",R?["--vanilla","-"]:["-"],{input,encoding:"utf8",maxBuffer:8e6}).trim().split("\n");
    let n=0,max=0;
    for(const {config,filas} of replicas){
      const campos=salida.shift().trim().split(/\s+/);
      for(const [i,f] of filas.entries()){
        const valores=salida.shift().trim().split(/\s+/).map(Number);
        assert.equal(valores.length,campos.length);
        assert.equal(valores.length,f.length);
        valores.forEach((v,j)=>{
          const error=Math.abs(v-f[j]);
          assert.ok(error<1e-7,[lang,id,config,i,campos[j],v,f[j]].join(" · "));
          max=Math.max(max,error);
          n++;
        });
      }
    }
    assert.equal(salida.length,0);
    console.log(lang,id,configs.length,"escenarios",n,"resultados · diferencia máxima",max);
  }
}
