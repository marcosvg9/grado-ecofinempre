import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {casosRecorridos} from "../src/casosRecorridos.js";
import {replica} from "../src/replicaRecorridos.js";

for(const [id,casos] of Object.entries(casosRecorridos))for(const [i,c] of casos.entries()){
  const archivos=replica(id,i);
  for(const [ext,cmd,args] of [["py","python3",["-"]],["R","Rscript",["--vanilla","-"]]]){
    const r=spawnSync(cmd,args,{input:archivos[ext],encoding:"utf8"});
    assert.equal(r.status,0,r.error?.message||r.stderr);
    const x=r.stdout.trim().split(/\s+/).slice(3).map(Number);
    assert.equal(x.length,c.metas.length);
    x.forEach((v,j)=>assert.ok(Math.abs(v-c.metas[j])<1e-8,`${id} ${ext} ${i} · ${v} frente a ${c.metas[j]}`));
    console.log(id,i+1,ext,"OK");
  }
}
