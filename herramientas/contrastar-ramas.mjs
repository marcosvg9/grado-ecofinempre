import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {replicaRamas} from "../src/replicaRamas.js";
import {escenario,periodos,enlace} from "../src/ramasCNTR.js";

const casos=[];
for(const t of periodos)for(let peso=0;peso<=100;peso+=5){
  const r=escenario(t,peso);
  casos.push({codigo:replicaRamas(t,peso),referencia:[r.prevista,r.real,r.brecha,r.mae,r.medio,r.interno,r.mezcla,
    ...enlace(t).slice(0,2).map(f=>f.salto),...["prevista","aporte","error","interno","mezcla"].flatMap(k=>r.filas.map(f=>f[k]))]});
}
for(const [cmd,args,k] of [["Rscript",["--vanilla","-"],"R"],["python3",["-"],"py"]]){
  const input=casos.map(c=>c.codigo[k]).join("\n");
  const r=spawnSync(cmd,args,{input,encoding:"utf8",maxBuffer:12e6});
  assert.equal(r.status,0,r.error?.message||r.stderr);
  const salida=r.stdout.trim().split("\n");
  assert.equal(salida.length,2*casos.length);
  casos.forEach(({referencia},i)=>{
    const fila=salida[2*i+1].trim().split(/\s+/).map(Number);
    assert.equal(fila.length,referencia.length);
    fila.forEach((v,j)=>assert.ok(Math.abs(v-referencia[j])<1e-8,cmd+" · "+i+" · "+j+" · "+v+" frente a "+referencia[j]));
  });
  console.log(cmd,casos.length,"escenarios verificados · 59 resultados por caso");
}
