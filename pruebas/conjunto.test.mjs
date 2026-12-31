import test from "node:test";
import assert from "node:assert/strict";
import {conjunto,ajustarConjunto} from "../src/conjunto.js";
import {estudioConjunto} from "../src/estudioConjunto.js";
import {trimestres as d,totalAjustado as total} from "../src/datos/metodos.js";
import {opciones} from "../src/opcionesMetodos.js";

const base=opciones.conjunto.base;
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-6,x+" vs "+y);
const suma=a=>a.reduce((s,x)=>s+x,0);

test("Los 130 controles anuales de D.1 y los 52 totales provienen de datos compatibles",()=>{
  for(let t=0;t<52;t++){
    assert.equal(suma(d[t].y),total[t]);
    if(t%4===0)for(let j=0;j<10;j++)
      assert.equal(suma(d.slice(t,t+4).map(f=>f.yB[j])),suma(d.slice(t,t+4).map(f=>f.y[j])));
  }
});
test("Las cuatro rutas estiman sin mirar la referencia por rama",()=>{
  const copia=structuredClone(d);
  copia.forEach(f=>f.y.fill(0));
  const a=conjunto(base),b=conjunto(base,copia);
  for(const k of ["libre","etapas","ponderada","conjunta","se"])assert.deepEqual(a[k],b[k]);
  assert.notDeepEqual(a.errores,b.errores);
  const c=[3,15,5,0,0,0],sin=conjunto(c);
  assert.deepEqual(sin.conjunta,conjunto(c,d,total.map(x=>x+100)).conjunta);
  assert.deepEqual(sin.etapas,sin.ponderada);
  assert.throws(()=>conjunto(base,d,total.map(x=>x+100)),/incompatibles/);
});
test("Se cumplen los controles de todo el panel y la incertidumbre condicional se reduce",()=>{
  for(const q of [5,15,40])for(const w of [1,5,20])for(const salto of [0,1]){
    const a=conjunto([3,q,w,salto,0,0]),b=conjunto([3,q,w,salto,1,0]);
    assert.ok(b.vector.every(Number.isFinite));
    for(let i=1;i<4;i++){
      cerca(a.controles[i][0],0);
      b.controles[i].forEach(x=>cerca(x,0));
    }
    for(let j=0;j<10;j++)for(let t=0;t<52;t++){
      assert.ok(b.se[j][t]>0&&b.se[j][t]<a.se[j][t]);
      assert.ok(b.conjunta[j][t]>0);
    }
  }
});
test("Una serie constante se conserva. La solución es equivariante a la escala monetaria",()=>{
  const pars={q:.015,w:.005,ruptura:false,transversal:true};
  const r=ajustarConjunto([Array(12).fill(100),Array(12).fill(75)],Array(12).fill(175),pars);
  r.conjunta[0].forEach(v=>cerca(v,100));
  const a=conjunto(base),b=conjunto(base,d.map(f=>({...f,yB:f.yB.map(x=>x/1000)})),total.map(x=>x/1000));
  a.conjunta.forEach((f,j)=>f.forEach((v,t)=>cerca(v,b.conjunta[j][t]*1000)));
});
test("Cambiar la ventana conserva el suavizado y actualiza la evaluación",()=>{
  const a=conjunto(base),b=conjunto([3,15,5,0,1,2]);
  assert.deepEqual(a.conjunta,b.conjunta);
  assert.equal(b.z-b.a,8);
  assert.notDeepEqual(a.errores,b.errores);
  assert.equal(a.cubiertos,40);
  assert.deepEqual(a.errores.slice(1).map(f=>+f[3][0].toFixed(2)),[314.21,190.13,223.89]);
  assert.equal(+(a.errores[2][3][0]-a.errores[3][3][0]).toFixed(2),-33.76);
});
test("El CSV de escenarios contiene las diez ramas y las bandas de cada trimestre",()=>{
  const r=estudioConjunto([8,15,5,1,1,3]);
  const filas=r.csv.trim().split("\n").slice(1).map(x=>x.split(","));
  assert.equal(filas.length,520);
  assert.equal(filas.filter(f=>f[12]==="1").length,160);
  assert.equal(r.perfil.length,16);
  assert.equal(r.archivos.csv.trim().split("\n").length,521);
  for(const f of filas){
    assert.equal(f.length,13);
    cerca(+f[2]-f[3],+f[7]);
    assert.ok(+f[8]<+f[7]&&+f[7]<+f[9]);
  }
});
