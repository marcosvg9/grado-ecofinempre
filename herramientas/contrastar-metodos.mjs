import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {prever,reconstruir,revision} from "../src/metodos.js";
import {replicaMetodos,replicaRevision,replicaTurismo} from "../src/replicaMetodos.js";

import {conjunto} from "../src/conjunto.js";
import {replicaConjunto} from "../src/replicaConjunto.js";

const casos=[];
function agregar(fn,replica,config){
  const r=fn(config);
  casos.push({codigo:replica(config,r),referencia:r.vector,config});
}
for(const [i,p] of [0,50,90,99].entries()){
  for(const j of [0,3,6,9])agregar(reconstruir,replicaMetodos,[j,p,i,j%4]);
  for(const k of [4,5,7])agregar(revision,replicaRevision,[i,k]);
}
for(const m of [0,1,2])for(const q of [0,1,2])for(const l of [10,25,100])
  agregar(prever,replicaTurismo,[m,q,l,4,q,23]);
for(const [i,nivel] of [5,15,40].entries())for(const [j,w] of [1,5,20].entries())
  for(const s of [0,1])for(const c of [0,1])
    agregar(conjunto,replicaConjunto,[(i*3+j+s)%10,nivel,w,s,c,2*s+c]);
for(const [cmd,args,k] of [["Rscript",["--vanilla","-"],"R"],["python3",["-"],"py"]]){
  const r=spawnSync(cmd,args,{input:casos.map(c=>c.codigo[k]).join("\n"),encoding:"utf8",maxBuffer:12e6});
  assert.equal(r.status,0,r.error?.message||r.stderr);
  const salida=r.stdout.trim().split("\n");
  assert.equal(salida.length,2*casos.length);
  let max=0,total=0;
  casos.forEach(({referencia,config},i)=>{
    const fila=salida[2*i+1].trim().split(/\s+/).map(Number);
    assert.equal(fila.length,referencia.length);
    fila.forEach((v,j)=>{
      total++;
      max=Math.max(max,Math.abs(v-referencia[j]));
      assert.ok(Math.abs(v-referencia[j])<1e-6,cmd+" · "+config+" · "+j+" · "+v+" frente a "+referencia[j]);
    });
  });
  console.log(cmd,casos.length,"escenarios verificados ·",total,"valores · desviación máxima",max);
}
