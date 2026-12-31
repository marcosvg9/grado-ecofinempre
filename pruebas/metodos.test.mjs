import test from "node:test";
import assert from "node:assert/strict";
import {prever,reconstruir,revision,estimar,kalman} from "../src/metodos.js";
import {meses,trimestres} from "../src/datos/metodos.js";
import {serie} from "../src/datos/jerarquiaCNTR.js";
import {preparar} from "../src/resultadosMetodos.js";
import {opciones,validaMetodos} from "../src/opcionesMetodos.js";
import {informe} from "../src/informeMetodos.js";
import {validarProgreso} from "../src/almacen.js";
import {listarTrabajos} from "../src/trabajos.js";
import {parsearRuta} from "../src/rutas.js";

const suma=a=>a.reduce((s,x)=>s+x,0);
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-6,x+" vs "+y);
test("Instantáneas públicas y controles anuales de los diez sectores",()=>{
  assert.deepEqual(trimestres.slice(-12).map(({t,y,h})=>({t,y,h})),serie);
  assert.equal(meses.length,60);
  assert.ok(meses.every(f=>f.x.length===4&&f.x.every(x=>x>0)));
  for(const [m,p] of [0,50,90,99].entries()){
    const r=reconstruir([3,p,m,m]);
    for(const [j,g] of r.panel.entries()){
      for(const path of [...g.series,r.cierre[j]])g.b.forEach((v,i)=>cerca(v,suma(path.slice(4*i,4*i+4))));
    }
    cerca(r.residuo,0);
    r.errores.forEach(f=>cerca(f[0],0));
  }
});
test("Denton reproduce una proporción constante y no se usan trimestres ocultos en el reparto",()=>{
  const x=[3,5,4,8,7,9,8,4];
  for(const m of [0,1,2])estimar(x,[40,56],.9,m).forEach((v,i)=>cerca(v,2*x[i]));
  const d=structuredClone(trimestres);
  d[0].y[3]+=10;
  d[1].y[3]-=10;
  const config=opciones.metodos.base;
  const a=reconstruir(config),b=reconstruir(config,d);
  assert.deepEqual(a.series,b.series);
  assert.notDeepEqual(a.cierre,b.cierre);
  cerca(b.cierre[3][0]-a.cierre[3][0],1);
  cerca(a.errores[0][1],368.198214);
  cerca(a.errores[4][1],305.079143);
  const reciente=reconstruir([3,90,3,0]);
  cerca(reciente.errores[0][1],184.669553);
  cerca(reciente.errores[4][1],199.319330);
});
test("Revisiones en pp con exclusión de un solo par",()=>{
  for(let v=0;v<4;v++){
    const r=revision([v,5]);
    assert.equal(r.pares.length,11);
    assert.ok(r.vector.every(Number.isFinite));
    cerca(r.errores[0][0]*11,r.errores[1][0]*5+r.errores[2][0]*6);
    assert.ok(r.errores[3][2]<=r.errores[0][2]);
  }
});
test("La señal no mira al futuro y admite bloques aún incompletos",()=>{
  cerca(kalman(.04,.01,1).ganancia,5/6);
  for(const modo of [0,1,2]){
    const c=[modo,1,25,4,0,23],d=structuredClone(meses);
    const r=prever(c);
    d[59].x[0]*=3;
    if(modo!==0)d[58].x[1]*=2;
    assert.deepEqual(prever(c,d).mes.metodos,r.mes.metodos);
    assert.equal(r.mes.n,modo);
    for(const f of r.pruebas){
      f.metodos.slice(1).forEach(p=>cerca(p[0],suma(p.slice(1))));
      f.intervalo.forEach(([a,b],i)=>assert.ok(a>0&&a<f.metodos[0][i+1]&&f.metodos[0][i+1]<b));
    }
  }
  for(const f of prever([1,1,100,4,0,0]).pruebas)assert.deepEqual(f.metodos[3],f.metodos[4]);
});
test("Rutas, informes sin HTML de usuario y recuperación de los escenarios",()=>{
  for(const [id,c] of Object.entries(opciones)){
    const k="inv-"+id+"-modelo",s=c.base.join("|"),borradores={[k]:s,["inv-"+id+"-nota0"]:"Hipótesis"};
    assert.ok(validaMetodos(id,s));
    assert.ok(!validaMetodos(id,s+"|1")&&!validaMetodos(id,"900"+s));
    const estado=validarProgreso(JSON.stringify({estudiados:{},borradores})).estado;
    assert.deepEqual(estado.borradores,borradores);
    const f=listarTrabajos(estado).find(t=>t.clave==="investigacion/"+id);
    assert.equal(parsearRuta(f.url).id,"investigacion/"+id);
    const r=preparar[id](c.base);
    const html=informe(id,c.base,r,["<img src=x>"]);
    assert.ok(html.includes("&lt;img")&&!html.includes("<img")&&!html.includes("undefined"));
    for(const [t,u] of r.links)assert.match(u,/^https:\/\//,t);
    assert.ok(r.preguntas.every(p=>Number.isFinite(p[1])));
  }
});
