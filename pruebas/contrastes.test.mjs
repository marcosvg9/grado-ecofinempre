import test from "node:test";
import assert from "node:assert/strict";
import {taller} from "../src/contrastes.js";
import {analizar} from "../src/analisisTFG.js";
import {validarProgreso} from "../src/almacen.js";
import {prepararEvidencia} from "../src/prepararEvidencia.js";
import {listarTrabajos} from "../src/trabajos.js";
import {tablaValida} from "../src/evidencias.js";
import {estudios} from "../src/investigacion.js";
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+" ≠ "+y);
test("NSW · la selección puede invertir el signo dejando intacto el tramo previo",()=>{
  const base=taller("anticipacion"),perdidas=taller("anticipacion",[0,10]);
  cerca(base.valores[0],276.59928114);
  cerca(base.valores[1],analizar("formacion",true).valores[0]);
  assert.deepEqual(perdidas.medias.slice(0,2),base.medias.slice(0,2));
  cerca(perdidas.valores[1],-379.43532295);
  assert.equal(perdidas.valores[4],167);
  const a=taller("anticipacion",[500,10]).valores;
  cerca(a[0]-base.valores[0],500);
  cerca(a[1],a[2]-500+a[3]);
  assert.equal(a[3],perdidas.valores[3]);
});
test("API · expansión, calibrado, corrección finita y error observado",()=>{
  const a=taller("incertidumbre"),b=taller("incertidumbre",[2000,1,0]);
  cerca(a.valores[0],131317/200);
  cerca(a.valores[1],9.249722039);
  cerca(a.valores[4],a.valores[0]-4117230/6194);
  cerca(b.valores[0],656.78158095);
  cerca(b.valores[1],9.19635096);
  for(const g of b.grupos)cerca(g.n*g.peso,g.m);
  const c=taller("incertidumbre",[1999,0,0]),d=taller("incertidumbre",[1999,1,0]);
  assert.ok(d.valores[1]>c.valores[1]&&Math.abs(d.valores[4])<Math.abs(c.valores[4]));
});
test("CNTR · la revisión corresponde a las tasas interanuales y es independiente de la muestra",()=>{
  const a=taller("incertidumbre"),b=taller("incertidumbre",[2000,0,1]);
  assert.deepEqual([a.f.periodo,a.f.h1,a.f.h2,a.valores[5]],["2024T2",2.1,2.4,.3]);
  assert.deepEqual([b.f.periodo,b.f.h1,b.f.h2,b.valores[5]],["2024T3",.9,.9,0]);
  assert.deepEqual(a.valores.slice(0,5),b.valores.slice(0,5));
  assert.ok(b.urls.every(x=>x.endsWith("CNTR3T24.htm")));
});
test("Nike · los tres puentes cierran y los proveedores invierten el signo en 2025",()=>{
  for(const alt of [false,true]){
    const {tabla,valores}=analizar("circulante",alt);
    for(const f of tabla.slice(2))cerca(f[4],f[5]+f[6]);
    cerca(valores[1]-valores[0],valores[2]+valores[3]);
    assert.equal(tabla.at(-1)[4],alt?260:-368);
  }
});
for(const [id,m] of [["anticipacion","500|10"],["incertidumbre","1999|1|1"]]){
  test(id+" · copia, reanudación, respuestas y evidencia sin notas privadas",()=>{
    const k="inv-"+id+"-",borradores={[k+"modelo"]:m,[k+"nota1"]:"privado",[k+"nota0"]:"secreto"};
    const copia=b=>validarProgreso(JSON.stringify({estudiados:{},borradores:b}));
    const {estado}=copia(borradores);
    assert.deepEqual(estado.borradores,borradores);
    assert.equal(copia({[k+"modelo"]:m+"|2"}).ok,false);
    const t=listarTrabajos(estado).find(t=>t.clave==="investigacion/"+id);
    assert.equal(t.url,"#/laboratorio/investigacion/"+id);
    const {p,opciones}=prepararEvidencia(t,estado);
    assert.ok(tablaValida(p.tabla));
    assert.doesNotMatch(JSON.stringify(p),/privado|secreto/);
    assert.deepEqual(opciones.map(o=>o.v),["privado"]);
    const r=taller(id);
    estudios[id].respuestas.forEach((v,i)=>cerca(v,r.valores[id==="incertidumbre"&&i===1?5:i]));
  });
}
