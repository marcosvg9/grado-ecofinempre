import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {replica} from "../src/avanzado/replicaTerritorio.js";
import {espacial,sintetico,desigualdad} from "../src/avanzado/motorTerritorio.js";
const escenarios={espacial:[[1970,1980,1990,1997],[1,2]],sintetico:[[1955,1960],[1,10],[0,10,14]],desigualdad:[[0,1,2],[0,10,25],[0,1]]};
for(const [id,campos] of Object.entries(escenarios)){
  const configs=campos.reduce((a,b)=>a.flatMap(x=>b.map(y=>[...x,y])),[[]]);
  let max=0,total=0;
  for(const c of configs){
    const programas=replica(id,c),v={espacial,sintetico,desigualdad}[id](c).vector;
    for(const lang of ["R","py"]){
      const res=execFileSync(lang==="R"?"Rscript":"python3",lang==="R"?["--vanilla","-"]:["-"],{input:programas[lang],encoding:"utf8"});
      const datos=res.trim().split(/\s+/).map(Number);
      assert.equal(datos.length,v.length);
      datos.forEach((y,i)=>{
        const error=Math.abs(y-v[i]);
        assert.ok(error<1e-7,[id,lang,c,i,y,v[i],error].join(" · "));
        max=Math.max(max,error);
      });
    }
    total+=v.length;
  }
  console.log(id,configs.length,total,max);
}
