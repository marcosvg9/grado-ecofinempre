import test from "node:test";
import assert from "node:assert/strict";
import { cargarFicha } from "../src/datos/fichas/index.js";
import { corregir } from "../src/avanzado/correccion.js";
import { datos, enlaces, prever, origenes, evaluar } from "../src/avanzado/pib23.js";

test("23 · Doce seminarios, 36 ejercicios y 72 resultados",async()=>{
  const claves=[
    [[.22,.71],[-.48,.94],[-.47,.35]],
    [[.75,2.25],[.65,1.69],[-.2,.16]],
    [[-.1,-.7],[.15,.45],[-.45,-1.83]],
    [[80,44.44],[28.57,50],[50,50]],
    [[-.35,-.05],[.1,.5],[-.29,.89]],
    [[3,3],[6,1],[0,3]],
    [[100.8,1.6],[100,1.33],[101.71,1.14]],
    [[.8,.65],[.48,.49],[-.33,.14]],
    [[.2,.9],[-.2,.45],[0,.8]],
    [[.18,.6],[.48,.73],[.8,.66]],
    [[-.15,-.15],[-.01,.09],[-.12,-.02]],
    [[.1,.12],[.1,.11],[.1,.11]]
  ];
  for (const [i,pares] of claves.entries()){
    const ficha=await cargarFicha("23."+String(i+1).padStart(2,"0"));
    const bloques=ficha.secciones.flatMap(s=>s.contenido);
    const {casos}=bloques.find(b=>b.tipo==="seminario");
    assert.equal(casos.length,3);
    for(const tipo of ["preguntas","test"])assert.equal(bloques.find(b=>b.tipo===tipo).items.length,4);
    for(const [j,c] of casos.entries()){
      assert.equal(c.campos.length,2);
      for(const [k,[nombre,valor,pista]] of c.campos.entries()){
        assert.ok(nombre&&Number.isFinite(valor)&&pista);
        assert.equal(corregir(String(pares[j][k]).replace(".",","),valor),"acierto",ficha.codigo+" "+c.nombre);
        if(valor<0)assert.ok(c.negativos);
      }
    }
  }
});

test("23.11 · La información posterior al corte no puede cambiar la previsión",()=>{
  assert.equal(new Set(datos.flatMap(f=>enlaces(f.periodo))).size,33);
  for(const f of datos)assert.ok(f.fechaIPI<f.fechaAvance&&f.fechaAvance<f.fechaPosterior);
  assert.equal(origenes.length,7);
  for(const [i,f] of origenes.entries()){
    assert.equal(f.n,4+i);
    const perturbados=datos.map(x=>({...x,posterior:500, avance:x.fechaAvance<f.fechaIPI?x.avance:300,ipi:x.fechaIPI>f.fechaIPI?100:x.ipi}));
    assert.deepEqual(prever(perturbados,f),prever(datos,f));
    assert.equal(f.combinada,(f.base+f.industrial)/2);
  }
  assert.equal(origenes[0].industrial.toFixed(5),"0.72173");
  assert.equal(origenes.at(-1).combinada.toFixed(5),"0.72124");
});
test("23.12 · Una revisión cambia el objetivo de evaluación",()=>{
  for(const [i,k] of ["base","industrial","combinada"].entries()){
    const a=evaluar(origenes,k,"avance"),b=evaluar(origenes,k,"posterior");
    assert.equal(a[2].toFixed(5),["0.11032","0.12318","0.11461"][i]);
    assert.equal(b[2].toFixed(5),["0.10365","0.12174","0.11066"][i]);
    assert.ok(Math.abs(b[0]-a[0]-.2/7)<1e-10);
  }
});
