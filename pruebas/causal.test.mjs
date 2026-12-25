import test from "node:test";
import assert from "node:assert/strict";
import { cargarFicha } from "../src/datos/fichas/index.js";
import { corregir } from "../src/avanzado/correccion.js";
import { replica, contrastes } from "../src/avanzado/replica20.js";
import { porBloque } from "../src/avanzado/modelos.js";

test("20 · Los treinta ejercicios corrigen el signo y la escala de ambos resultados",async()=>{
  const claves=[
    [[5,15],[-5,10],[-23,-15]],
    [[-18,7.5],[24.5,9],[7.5,6]],
    [[60,20],[10,20],[40,-15]],
    [[-197.50,-208.26],[-33.75,-31.52],[32.5,18.41]],
    [[6,0],[7,3],[10,-2]],
    [[6,20],[0,0],[-3,-15]],
    [[66.67,10],[75,-5],[0,0]],
    [[15,3],[0,2],[-3,1.85]],
    [[6.2,9.2],[-1.6,4.4],[7,7]],
    [[-702.95,10.63],[3015.87,7.97],[3616.24,7.79]]
  ];
  for (const [i,pares] of claves.entries()){
    const ficha=await cargarFicha("20."+String(i+1).padStart(2,"0"));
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
        assert.equal(corregir(String(pares[j][k]).replace(".",","),valor),"acierto",ficha.codigo+" "+c.nombre);
        assert.equal(corregir(String(valor+1),valor),"revisar");
        if(valor<0)assert.ok(c.negativos);
      }
    }
  }
});

test("20.04 · Los intervalos usan los mismos meses y se conservan los dos placebos",()=>{
  const datos=replica.csv.split("\n").slice(1).map(l=>l.split(","));
  assert.equal(datos.length,192);
  assert.equal(datos.find(f=>+f[3]===1)[0],"1983-02");
  for(const src of [replica.R,replica.py]) assert.ok(src.includes(replica.csv));
  assert.equal(contrastes.length,12);
  assert.equal(new Set(contrastes.map(f=>f.inicio+"-"+f.n)).size,12);
  for (const {inicio,n,medias,aditivo,multiplicativo,relativo} of contrastes){
    const resultado=porBloque[20].calcular(inicio,n).valores;
    const [a,b,c,d]=medias;
    assert.ok(Math.abs(aditivo-resultado[2])<1e-8);
    assert.ok(Math.abs((c-multiplicativo)*b-a*d)<1e-8);
    assert.ok(Math.abs(100*multiplicativo/(c-multiplicativo)-relativo)<1e-8);
  }
  assert.deepEqual(contrastes.filter(c=>c.n===11).map(c=>c.aditivo.toFixed(2)),["-11.55","0.18","-239.27"]);
  assert.equal(contrastes.at(-1).multiplicativo.toFixed(2),"-226.22");
  assert.equal(contrastes.at(-1).relativo.toFixed(2),"-29.02");
});

test("20.04 · Recursos y controles de los dos proyectos quedan separados",async()=>{
  for(const [codigo,tipo] of [["20.04","sensibilidad"],["21.04","tabla"]]){
    const f=await cargarFicha(codigo);
    const proyecto=f.secciones.find(s=>s.contenido.some(b=>b.tipo==="replica"));
    assert.ok(proyecto.contenido.some(b=>b.tipo===tipo));
    const {archivos}=proyecto.contenido.find(b=>b.tipo==="replica");
    assert.equal(archivos.csv===replica.csv,codigo==="20.04");
  }
});
