import test from "node:test";
import assert from "node:assert/strict";
import {laboratorio,horas,observado,periodos,datosCSV,resultadosCSV} from "../src/benchmarking.js";
import {publicado,periodos as periodoBase} from "../src/conciliacion.js";
import {inicial} from "../src/configBenchmark.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos} from "../src/trabajos.js";
import {parsearRuta} from "../src/rutas.js";
import {ramas} from "../src/datos/jerarquiaCNTR.js";
import {ramas as cnae} from "../src/ramasCNTR.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-6,[x,y].join(" ≠ "));
const caso=(peso=1,modo=1,fija=0,rho=90)=>laboratorio([rho,peso,8,500,modo,fija,8,9,0]);
test("El detalle de D.1 reproduce las cuatro ramas del primer laboratorio",()=>{
  assert.deepEqual(periodos,periodoBase);
  assert.deepEqual(ramas,cnae.map(f=>f[0]));
  assert.ok(horas.every(v=>v>0));
  for(let t=0;t<12;t++){
    for(let j=0;j<3;j++)cerca(observado[12*j+t],publicado[j][t]);
    cerca(ramas.slice(3).reduce((s,_,j)=>s+observado[36+12*j+t],0),publicado[3][t]);
  }
});
test("Denton y Chow-Lin cierran también los seis T4 redundantes",()=>{
  for(const [h,m] of laboratorio().metodos.entries()){
    assert.deepEqual([m.libre.rango,m.total.rango,m.conjunto.rango],[30,39,48]);
    assert.equal(Number(m.etapas[1].maximos[0].toFixed(5)),[9.17584,10.90639][h]);
    assert.ok(m.total.maximos[2]>300);
    m.conjunto.maximos.forEach(v=>cerca(v,0));
    assert.ok(m.conjunto.y.every(v=>v>0));
  }
});
test("Un choque compensado respeta cada rama y año, con y sin ancla",()=>{
  for(const modo of [0,1,2])for(const fija of [0,1])for(const m of caso(16,modo,fija,98).metodos){
    assert.equal(m.conjunto.rango,48+fija);
    m.conjunto.maximos.forEach(v=>cerca(v,0));
    if(fija)for(const e of m.etapas)cerca(e.y[105],observado[105]);
    for(let i=0;i<120;i+=4)cerca(m.revision.slice(i,i+4).reduce((s,v)=>s+v),0);
    for(let t=0;t<12;t++){
      const delta=t===9?500:t===11?-500:0;
      const mov=ramas.map((_,j)=>m.revision[12*j+t]);
      cerca(mov.reduce((s,v)=>s+v),modo===2?0:delta);
      cerca(mov.slice(3).reduce((s,v)=>s+v),modo===0?0:delta);
    }
  }
});
test("Peso finito, dato fijo y persistencia son decisiones distintas",()=>{
  const base=caso(),alto=caso(16),fijo=caso(1,1,1),cero=caso(1,1,0,0);
  for(const [h,m] of base.metodos.entries()){
    assert.ok(m.revision[105]>alto.metodos[h].revision[105]);
    assert.ok(alto.metodos[h].revision[105]>0);
    cerca(fijo.metodos[h].revision[105],0);
  }
  cerca(base.metodos[0].revision[105],170.45926481);
  cerca(base.metodos[1].revision[105],71.36070898);
  assert.deepEqual(base.metodos[0].conjunto.y,cero.metodos[0].conjunto.y);
  assert.ok(Math.abs(base.metodos[1].conjunto.mae-cero.metodos[1].conjunto.mae)>1);
});
test("No se estima con un control incoherente ni se exportan celdas vacías por accidente",()=>{
  assert.equal(caso(1,3).c.desfase,500);
  assert.equal(caso(1,3).metodos,undefined);
  assert.throws(()=>laboratorio([100,...inicial.slice(1)]));
  const r=caso(1,1,1);
  for(const [csv,n] of [[datosCSV(r),8],[resultadosCSV(r),13]]){
    const filas=csv.split("\n");
    assert.equal(filas.length,121);
    for(const f of filas)assert.equal(f.split(",").length,n);
  }
});
test("El trabajo se recupera desde la copia y el catálogo, se descartan valores fuera de rango",()=>{
  const k="inv-benchmarking-modelo",borradores={[k]:inicial.join("|"),"inv-benchmarking-nota0":"Ensayo"};
  const validar=b=>validarProgreso(JSON.stringify({estudiados:{},borradores:b}));
  const estado=validar(borradores).estado;
  assert.deepEqual(estado.borradores,borradores);
  const f=listarTrabajos(estado).find(v=>v.clave==="investigacion/benchmarking");
  assert.equal(parsearRuta(f.url).id,"investigacion/benchmarking");
  assert.equal(validar({[k]:"90|1|8|0|0|0|10|9|0"}).ok,false);
});
