import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {taller} from "../src/contrastes.js";
import {opcionesTaller} from "../src/opcionesTaller.js";

for(const [id,opciones] of Object.entries(opcionesTaller)){
  const casos=opciones.reduce((a,t)=>a.flatMap(x=>Object.keys(t).map(k=>[...x,+k])),[[]]);
  for(const config of casos){
    const {archivos,valores}=taller(id,config);
    for(const [ext,cmd,args] of [["py","python3",["-"]],["R","Rscript",["--vanilla","-"]]]){
      const r=spawnSync(cmd,args,{input:archivos[ext],encoding:"utf8"});
      assert.equal(r.status,0,r.error?.message||r.stderr);
      const x=r.stdout.trim().split(/\r?\n/).slice(1).join(" ").trim().split(/\s+/).map(Number);
      assert.equal(x.length,valores.length);
      x.forEach((v,i)=>assert.ok(Math.abs(v-valores[i])<1e-8,`${id} ${config} ${ext} ${i} · ${v} frente a ${valores[i]}`));
      console.log(id,config.join("|"),ext,"OK");
    }
  }
}
