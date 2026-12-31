import test from "node:test";
import assert from "node:assert/strict";
import {TEMAS} from "../src/datos/temario.js";
import {competencias,porTema,mapa,evidencias,registrarCaso,validarCasos,siguientePaso,rutaMapa} from "../src/competencias.js";
import {programar,sumarDias} from "../src/repaso.js";
import {validarProgreso} from "../src/almacen.js";
import {parsearRuta} from "../src/rutas.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import preguntas from "../src/datos/preguntas.js";

const hoy="2026-03-01",codigo="26.04",tema=TEMAS.find(t=>t.codigo===codigo);
const base={estudiados:{},notas:{},repaso:{}};
const caso=codigo+"#s0",p=codigo+"#t0",q=codigo+"#t1";
const leer=estado=>evidencias(tema,estado,hoy);
test("mapa completo y sin doble cómputo, con tres casos y al menos dos preguntas por ficha",async()=>{
  const datos=mapa(base,hoy);
  const excepciones=competencias.flatMap(c=>c.excepciones);
  assert.equal(new Set(excepciones).size,excepciones.length);
  assert.ok(excepciones.every(k=>porTema.has(k)));
  assert.equal(datos.grupos.length,10);
  assert.equal(datos.total,350);
  assert.equal(datos.grupos.reduce((a,g)=>a+g.total,0),datos.total);
  assert.equal(new Set(datos.grupos.flatMap(c=>c.filas.map(f=>f.tema.codigo))).size,datos.total);
  for(const g of datos.grupos){
    assert.ok(new Set(g.filas.map(f=>f.tema.bloque)).size>1);
    for(const {tema:{codigo:k}} of g.filas){
      assert.deepEqual(parsearRuta(rutaMapa(k)),{vista:"competencias",grupo:g.id});
      const ficha=await cargarFicha(k);
      const casos=ficha.secciones.flatMap(s=>s.contenido).filter(b=>b.tipo==="seminario");
      assert.equal(casos.length,1,k);
      assert.equal(casos[0].casos.length,3,k);
      assert.ok(preguntas.filter(p=>p.codigo===k&&p.opciones).length>=2,k);
    }
  }
});
test("la lectura, los apuntes y los borradores no resuelven un caso. Dos casos distintos sí",()=>{
  const a={...base,estudiados:{[codigo]:hoy},borradores:{[caso+".0"]:"5,56"}};
  assert.ok(leer(a).estudiada);
  assert.equal(leer(a).casos,0);
  const b=registrarCaso(a,caso,"resolver",hoy);
  const c=registrarCaso(b,caso,"resolver",hoy);
  assert.equal(leer(c).aplicada,false);
  const d=registrarCaso(c,codigo+"#s1","resolver",hoy);
  assert.equal(leer(d).aplicada,true);
  assert.equal(leer(d).retenida,false);
  assert.equal(mapa(d,hoy).aplicada,1);
  assert.equal(mapa(d,hoy).grupos.find(g=>g.id==="riesgo").aplicada,1);
  assert.equal(siguientePaso(mapa(d,hoy).filas).url,"#/repaso/26.04");
  assert.deepEqual(validarProgreso(JSON.stringify(d)).estado,d);
});
test("la solución bloquea el intento incluso tras importar. Reiniciar respeta el resto",()=>{
  const a={...base,borradores:{[caso+".0"]:"2",[caso+".1"]:"7","26.04#s2.0":"3"}};
  const b=registrarCaso(a,caso,"solucion",hoy);
  const c=validarProgreso(JSON.stringify(b)).estado;
  assert.deepEqual(c,b);
  assert.equal(registrarCaso(c,caso,"resolver",hoy),c);
  const d=registrarCaso(c,caso,"reiniciar",hoy);
  assert.deepEqual(d.borradores,{"26.04#s2.0":"3"});
  assert.equal(leer(d).casos,0);
  const logro=registrarCaso(d,caso,"resolver",hoy);
  assert.equal(leer(registrarCaso(logro,caso,"solucion",hoy)).casos,1);
  assert.equal(leer(registrarCaso(logro,caso,"reiniciar",hoy)).casos,1);
  assert.equal(leer(b).casos,0);
});
test("retención a 31 días, revisión de fallos y vencimiento por día civil",()=>{
  let e=programar(null,true,hoy);
  for(let i=0;i<2;i++)e=programar(e,true,e.prox);
  const dia=e.prox;
  assert.equal(dia,sumarDias(hoy,31));
  const dos=e=>({...base,repaso:{[p]:e,[q]:e}});
  assert.equal(evidencias(tema,dos(e),sumarDias(dia,-1)).retenida,false);
  const madura=programar(e,true,dia),estado=dos(madura);
  assert.equal(evidencias(tema,estado,dia).retenida,true);
  assert.equal(evidencias(tema,{repaso:{[p]:madura,"26.04#0":madura}},dia).retenida,false);
  assert.equal(evidencias(tema,{...estado,refuerzo:{errores:{[p]:{confirmada:null}}}},dia).retenida,false);
  assert.equal(evidencias(tema,dos({...madura,vistas:1}),dia).retenida,false);
  assert.equal(evidencias(tema,estado,madura.prox).retenidas,0);
  assert.equal(evidencias(tema,estado,madura.prox).vencidas,2);
  assert.equal(siguientePaso(mapa(estado,madura.prox).filas).url,"#/repaso/26.04");
  assert.equal(evidencias(tema,dos(programar(madura,false,madura.prox)),madura.prox).retenidas,0);
});
test("una copia parcial no introduce logros falsos por formato o identificador inválido",()=>{
  const bien={guiado:false,logro:hoy};
  const casos={[caso]:bien,"26.04#s1":{...bien,logro:"2026-02-31"},"26.04#s3":bien,"0.01#s0":bien,"26.04#s2":{guiado:1,logro:null}};
  assert.deepEqual(validarCasos(casos),{validos:{[caso]:bien},omitidos:4});
  const copia=validarProgreso(JSON.stringify({...base,casos}));
  assert.equal(copia.resumen.descartados,4);
  assert.equal(leer(copia.estado).casos,1);
});
test("el repaso por ficha y el acceso al seminario admiten solo códigos válidos",()=>{
  assert.deepEqual(parsearRuta("#/repaso/26.04"),{vista:"repaso",foco:codigo});
  assert.deepEqual(parsearRuta("#/practicar/26.04"),{vista:"ficha",codigo,practicar:true});
  for(const ruta of ["#/competencias/nada","#/practicar/0.00","#/repaso/99.01"])assert.deepEqual(parsearRuta(ruta),{vista:"plan"});
});
