import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {financiar} from "../src/festival.js";
import {replicaFestival} from "../src/replicaFestival.js";
for(const [cmd,lang,args] of [["python3","py",["-"]],["Rscript","R",["--vanilla","-"]]]){
  const texto=execFileSync(cmd,args,{input:replicaFestival[lang],encoding:"utf8"});
  const datos=texto.trim().split("\n").slice(1);
  assert.equal(datos.length,220);
  const vistos=new Set();
  for(const s of datos){
    const [p,d,a,...valores]=s.trim().split(/\s+/).map(v=>v==="NA"?null:Number(v));
    vistos.add([p,d,a].join());
    const f=financiar(p,d,a);
    const esperado=["ventas","ingreso","coste","beneficio","anticipo","credito","deficit","intereses","final","neto"];
    assert.equal(valores.length,esperado.length);
    valores.forEach((v,i)=>{
      const x=f[esperado[i]];
      assert.ok(v===null||x===null?v===x:Math.abs(v-x)<1e-8,[cmd,p,d,a,esperado[i],v,x].join(" · "));
    });
  }
  assert.equal(vistos.size,220);
  console.log(cmd,"· 220 escenarios, 2.200 importes y recuentos verificados");
}
