// Verifica las réplicas de las 81 trayectorias en solo dos procesos.
import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {casosSim,trayectoria} from "../src/simulaciones.js";
import {replicaSim} from "../src/replicaSim.js";

const casos=[];
for(const id of Object.keys(casosSim)){
  for(let i=0;i<27;i++){
    const cadena=i.toString(3).padStart(3,"0");
    const esperado=trayectoria(id,cadena).slice(1).map((a,k)=>[k+1,...(
      id==="tesoreria"?[a.caja,a.deuda,a.activo,a.valor]:
      id==="cartera"?[a.valor,a.peso,a.caida,a.acumulado]:
      [a.registro[1],a.registro[2],a.simple,a.sesgo,a.valor]
    )]);
    casos.push({id,cadena,esperado,...replicaSim(id,cadena)});
  }
}
for(const [ext,cmd,args] of [["py","python3",["-"]],["R","Rscript",["--vanilla","-"]]]){
  const res=spawnSync(cmd,args,{input:casos.map(c=>c[ext]).join("\n"),encoding:"utf8"});
  assert.equal(res.status,0,res.error?.message||res.stderr);
  const lineas=res.stdout.trim().split(/\r?\n/);
  assert.equal(lineas.length,4*casos.length);
  for(const [k,c] of casos.entries()){
    c.esperado.forEach((esperado,j)=>{
      const valores=lineas[k*4+1+j].trim().split(/\s+/).map(Number);
      assert.equal(valores.length,esperado.length);
      esperado.forEach((x,l)=>assert.ok(Math.abs(valores[l]-x)<1e-8,
        [ext,c.id,c.cadena,j,l,valores[l],x].join(" ")));
    });
  }
  console.log(cmd,casos.length,"trayectorias reproducidas");
}
