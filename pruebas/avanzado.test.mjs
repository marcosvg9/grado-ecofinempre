import test from "node:test";
import assert from "node:assert/strict";
import {casos,porBloque,escenario,archivos} from "../src/avanzado/modelos.js";
import {resultadoTaller} from "../src/coyuntura.js";
import {validarProgreso} from "../src/almacen.js";
import {TEMAS} from "../src/datos/temario.js";
import {parsearRuta} from "../src/rutas.js";
import {indiceTest,preparar,tamanos} from "../src/evaluacion.js";
import banco from "../src/datos/preguntas.js";

test("Todas las fichas de especialización tienen un laboratorio de su propia materia",()=>{
  const nuevas=TEMAS.filter(t=>t.area==="avance");
  assert.equal(nuevas.length,64);
  assert.deepEqual([...new Set(nuevas.map(t=>t.bloque))],casos.map(c=>c.id));
  for(const c of casos){
    assert.ok(nuevas.some(t=>t.codigo===c.tema&&t.bloque===c.id));
    assert.deepEqual(parsearRuta("#/laboratorio/avanzado/"+c.id),{vista:"laboratorio",id:"avanzado/"+c.id});
  }
  assert.equal(parsearRuta("#/laboratorio/avanzado/25").vista,"plan");
});

test("Los 460 escenarios tienen datos completos, corrección a dos decimales y programas autocontenidos",()=>{
  let n=0;
  for(const c of casos){
    const [a,b]=c.controles;
    for(const x of a.valores)for(const y of b.valores){
      const s=escenario(c,[x,y]);
      const {csv,R,py}=archivos(c,s.seleccion);
      assert.deepEqual(s.seleccion,[x,y]);
      assert.equal(s.preguntas.length,3);
      assert.ok(s.valores.every(Number.isFinite));
      assert.ok(s.filas.length>1&&s.filas.every(f=>f.length===s.cab.length&&f.slice(1).every(Number.isFinite)));
      assert.ok(s.lectura.opciones[s.lectura.correcta]);
      const respuestas=s.valores.map(v=>v.toFixed(2).replace(".",","));
      assert.equal(resultadoTaller(s,respuestas,s.lectura.correcta).puntos,4);
      assert.equal(resultadoTaller(s,["","",""],-1).puntos,0);
      assert.ok(R.includes(csv)&&py.includes(csv));
      assert.ok(R.includes(a.variable+" <- "+x+"\n"+b.variable+" <- "+y+"\n"));
      assert.ok(py.includes(a.variable+", "+b.variable+" = "+x+", "+y+"\n"));
      n++;
    }
  }
  assert.equal(n,460);
});

test("Identidades y límites de los seis métodos",()=>{
  const valores=(id,...p)=>escenario(porBloque[id],p).valores;
  const cerca=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+" ≠ "+b);
  cerca(valores(20)[2],-2632/11);
  for(const i of porBloque[21].controles[0].valores)for(const j of [0,1]){
    const [a,b,c]=valores(21,i,j);
    cerca(a+b+a*b/100,c);
  }
  cerca(valores(22,1960,0)[0],2*valores(22,1960,1)[0]);
  cerca(valores(23,0,100)[0],100/(104+.01));
  cerca(valores(24,100,100)[1],313);
  cerca(valores(24,100,0)[2],37);
  for(let i=0;i<50;i++){
    const [m,a,e]=valores(31,50,i);
    cerca(m,4435.8);cerca(m,a);cerca(e,0);
  }
});

test("La copia conserva los casos válidos, el examen de 125 preguntas y los intentos previos",()=>{
  const h={intentos:1,mejor:4,ultimo:4,fecha:"2026-12-25"};
  const leer=x=>validarProgreso(JSON.stringify({estudiados:{},...x}));
  const r=leer({avanzados:{31:h,25:h,24:{...h,mejor:5},20:{...h,intentos:0}}});
  assert.deepEqual(r.estado.avanzados,{31:h});
  assert.equal(r.resumen.descartados,3);
  assert.deepEqual(tamanos(0),[25,50,75,125]);
  const indice=indiceTest(banco);
  for(const [bloque,cantidad,limite] of [[0,125,15000],[0,95,11400],[31,20,600]]){
    const ex=preparar(indice,{bloque,cantidad,limite});
    assert.equal(ex.items.length,cantidad);
    assert.deepEqual(leer({examenes:[ex]}).estado.examenes,[ex]);
  }
});
