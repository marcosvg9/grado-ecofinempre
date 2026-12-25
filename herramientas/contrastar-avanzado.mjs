// Ejecuta los mismos archivos autocontenidos que se descargan en la web.
import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {casos,escenario,archivos} from "../src/avanzado/modelos.js";
import {readFileSync} from "node:fs";

const todos=[];
for(const c of casos){
  const [a,b]=c.controles;
  for(const x of a.valores)for(const y of b.valores){
    const s=escenario(c,[x,y]);
    todos.push({id:c.id,s,descarga:archivos(c,s.seleccion)});
  }
}
function comprobar(cmd,args,input,esperados){
  const p=spawnSync(cmd,args,{input,encoding:"utf8",maxBuffer:10e6,env:{...process.env,PYTHONDONTWRITEBYTECODE:"1"}});
  if(p.error)throw p.error;
  if(p.status!==0)throw Error(cmd+" · "+p.stderr.slice(-900));
  const filas=p.stdout.trim().split(/\r?\n/);
  assert.equal(filas.length,esperados.length);
  filas.forEach((f,i)=>{
    const {id,s}=esperados[i],serie=f.trim().split(/\s+/).map(Number);
    assert.equal(serie.length,3);
    serie.forEach((n,j)=>assert.ok(Math.abs(n-s.valores[j])<1e-7,[cmd,id,s.seleccion,n,s.valores[j]].join(" ")));
  });
  console.log(cmd+" · "+filas.length+" escenarios y "+3*filas.length+" cifras coincidentes");
}
for(const c of casos){
  const base=escenario(c);
  const csv=readFileSync(new URL("../practicas/avanzado/"+c.id+".csv",import.meta.url),"utf8");
  assert.equal(archivos(c,base.seleccion).csv,csv);
}
comprobar("python3",["-"],todos.map(t=>"exec("+JSON.stringify(t.descarga.py)+", {})").join("\n"),todos);
comprobar("Rscript",["--vanilla","-"],todos.map(t=>"local({\n"+t.descarga.R+"\n})").join("\n"),todos);
