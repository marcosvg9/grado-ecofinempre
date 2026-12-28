import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {lineas} from "../src/tfg.js";
import {analizar} from "../src/analisisTFG.js";

for(const id of lineas)for(const alt of [false,true]){
  const {valores,archivos}=analizar(id,alt);
  for(const [ext,cmd,args] of [["py","python3",["-"]],["R","Rscript",["--vanilla","-"]]]){
    const r=spawnSync(cmd,args,{input:archivos[ext],encoding:"utf8"});
    assert.equal(r.status,0,r.error?.message||r.stderr);
    const x=r.stdout.trim().split(/\r?\n/).slice(1).join(" ").trim().split(/\s+/).map(Number);
    assert.equal(x.length,valores.length);
    x.forEach((v,i)=>assert.ok(Math.abs(v-valores[i])<1e-8,`${id} ${ext} ${i}: ${v} frente a ${valores[i]}`));
    console.log(id,alt?"alternativa":"principal",ext,"OK");
  }
}
