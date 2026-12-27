import test from "node:test";
import assert from "node:assert/strict";
import { cargarFicha } from "../src/datos/fichas/index.js";
import { corregir } from "../src/avanzado/correccion.js";
import { replica } from "../src/avanzado/replica21.js";
import { CNTR_OCTUBRE as CNTR } from "../src/datos/coyuntura.js";
import temas from "../src/avanzado/b21.js";

test("Corrección numérica con coma, punto, signo, cero y tolerancia de redondeo",()=>{
  for (const t of ["", " ", "2.3.4", "1,55%", "0x0", "1e2", "Infinity", "-", "."])
    assert.equal(corregir(t,0),"formato");
  for (const t of ["−2,83", "-2.83", " -2,8302 "]) assert.equal(corregir(t,-2.830189),"acierto");
  assert.equal(corregir("0",0),"acierto");
  assert.equal(corregir("0,01",0),"revisar");
  assert.equal(corregir("2.83",-2.83),"revisar");
});

test("Diez seminarios, 30 supuestos y 60 resultados con unidades y pistas",async()=>{
  const claves=[
    [[17,57],[18,54],[17,54]],
    [[8.33,8.33],[17.35,24.61],[8.33,2.02]],
    [[3,1.8],[0,0],[3.5,-1.5]],
    [[2.8,-2.2],[1.8,4.4],[1,0]],
    [[21.6,31.6],[16,36],[28.8,32.8]],
    [[.3,60],[.3,30],[.3,15]],
    [[9.5,8],[10.4,20],[15,15]],
    [[22,-2.83],[31,0],[17,-7.41]],
    [[48.77,56.09],[48.56,56.21],[47.88,55.57]],
    [[8.95,7.29],[10,0],[11.25,-15.56]]
  ];
  for (const [i,pares] of claves.entries()){
    const ficha=await cargarFicha("21."+String(i+1).padStart(2,"0"));
    const bloques=ficha.secciones.flatMap(s=>s.contenido);
    const {casos}=bloques.find(b=>b.tipo==="seminario");
    assert.equal(casos.length,3);
    assert.equal(new Set(casos.map(c=>c.nombre)).size,3);
    for(const tipo of ["preguntas","test"]) assert.equal(bloques.find(b=>b.tipo===tipo).items.length,4);
    for (const [j,c] of casos.entries()){
      assert.ok(c.enunciado&&c.pista&&c.solucion.length>=2);
      assert.equal(c.campos.length,2);
      for(const [k,[nombre,valor,pista]] of c.campos.entries()){
        assert.ok(nombre&&Number.isFinite(valor)&&pista);
        assert.equal(corregir(String(pares[j][k]),valor),"acierto",ficha.codigo+" "+c.nombre+" "+nombre);
        assert.equal(corregir(String(valor+1),valor),"revisar");
      }
    }
  }
});

test("El CSV del proyecto conserva las series originales y el periodo de la solución",()=>{
  const filas=replica.csv.split("\n").slice(1);
  assert.equal(filas.length,15);
  for(const [i,l] of filas.entries()){
    const [t,...datos]=l.split(","), f=CNTR[i];
    assert.equal(t,f.periodo);
    assert.deepEqual(datos.map(Number),[f.d11,f.d12,f.etcAsa,f.horasAsa]);
    assert.equal(f.d11+f.d12,f.d1);
  }
  for(const codigo of [replica.R,replica.py]) assert.ok(codigo.includes(replica.csv));
  const tabla=temas[3].seminario.proyecto.contenido.find(b=>b.tipo==="tabla");
  assert.deepEqual(tabla.cabecera.slice(1),["2025T3","2026T3"]);
  assert.equal(tabla.filas.length,4);
});
