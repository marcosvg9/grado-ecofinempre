import test from "node:test";
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import banco from "../src/datos/preguntas.js";
import {BLOQUES,TEMAS} from "../src/datos/temario.js";
import {PRERREQUISITOS} from "../src/datos/grafo.js";
import {conexiones,temasPorCodigo} from "../src/conexiones.js";
import {catalogoRetos,transferencia} from "../src/transferencia.js";
import {ordenRepaso,reencolar} from "../src/repaso.js";

test("El informe reproduce las fichas y detecta enunciados idénticos",()=>{
  execFileSync(process.execPath,[fileURLToPath(new URL("../herramientas/auditoria-pedagogica.mjs",import.meta.url)),"--check"]);
});

test("Los requisitos de iniciación pueden estudiarse sin salir del primer nivel",()=>{
  for(const t of TEMAS.filter(t=>t.n===1)){
    for(const c of PRERREQUISITOS[t.codigo])assert.equal(temasPorCodigo.get(c).n,1,t.codigo+" → "+c);
  }
});

test("Los casos del selector llegan al enunciado y al modelo correctos desde todos los bloques",()=>{
  const catalogo=catalogoRetos(conexiones);
  assert.ok(catalogo.length>=66);
  assert.equal(new Set(catalogo.map(c=>c.codigo)).size,catalogo.length);
  assert.equal(new Set(catalogo.map(c=>c.pregunta)).size,catalogo.length);
  for(const {codigo,otro,pregunta} of catalogo){
    assert.equal(conexiones(codigo)[0].codigo,otro,codigo);
    const caso=transferencia(codigo,otro);
    assert.deepEqual(caso,transferencia(otro,codigo));
    assert.equal(caso.pregunta,pregunta);
    assert.ok(caso.modelo.length>100,codigo);
  }
  const conCaso=TEMAS.filter(t=>transferencia(t.codigo,conexiones(t.codigo)[0].codigo));
  assert.ok(conCaso.length>=86);
  assert.deepEqual(new Set(conCaso.map(t=>t.bloque)),new Set(BLOQUES.map(b=>b.id)));
});

test("El repaso cambia las letras al reintentar sin cambiar la clave, el identificador ni la explicación",()=>{
  const hoy="2026-12-29";
  assert.deepEqual(ordenRepaso(undefined,hoy),[]);
  for(const p of banco){
    const orden=ordenRepaso(p,hoy);
    if(!p.opciones){assert.deepEqual(orden,[]);continue;}
    assert.deepEqual(orden,ordenRepaso(p,hoy));
    assert.deepEqual([...orden].sort(),p.opciones.map((_,i)=>i));
    const letras=new Set();
    let intento=p;
    for(let i=0;i<orden.length;i++){
      const indices=ordenRepaso(intento,hoy);
      const letra=indices.indexOf(p.correcta);
      assert.notEqual(letra,-1);
      letras.add(letra);
      assert.equal(intento.id,p.id);
      assert.equal(intento.porque[indices[letra]],p.porque[p.correcta]);
      intento=reencolar([],intento)[0];
    }
    assert.equal(letras.size,orden.length,p.id);
    assert.equal(p.intento,undefined);
  }
});

test("Se conservan los resultados de los casos de doble deflactación, composición y muestreo",()=>{
  const decimal=x=>x.toFixed(2).replace(".",",");
  const vab=(231/1.10-144/1.20)/(200-120);
  assert.ok(transferencia("10.12","1.07").modelo.includes(decimal(100*(vab-1)).replace(/0$/,"")+" %"));
  const simpson=transferencia("27.01","4.02").modelo;
  for(const k of [9+60,80+5])assert.ok(simpson.includes(decimal(100*k/110)+" %"));
  assert.ok(transferencia("31.01","4.03").modelo.includes(Math.round(.8*60+.2*30)+" %"));
});

test("Los requisitos de los cuatro niveles son accesibles y las ampliaciones siguen siendo opcionales",async()=>{
  const {puntosDePartida}=await import("../src/datos/puntoPartida.js");
  const {ordenTopologico}=await import("../src/ruta.js");
  assert.deepEqual(ordenTopologico(PRERREQUISITOS).blandas,[]);
  for(const t of TEMAS){
    for(const c of PRERREQUISITOS[t.codigo]){
      assert.ok(temasPorCodigo.get(c).n<=t.n,t.codigo+" → "+c);
    }
  }
  assert.equal(Object.keys(puntosDePartida).length,28);
  assert.equal(Object.values(puntosDePartida).flatMap(p=>p.ampliaciones).length,37);
  for(const [codigo,p] of Object.entries(puntosDePartida)){
    const inicio=temasPorCodigo.get(codigo);
    assert.ok(p.pregunta.includes("¿")&&p.solucion.length>=85&&p.uso.length>=28,codigo);
    assert.ok(PRERREQUISITOS[codigo].length,codigo);
    for(const c of p.ampliaciones){
      assert.ok(temasPorCodigo.get(c).n>inicio.n,c);
      assert.ok(!PRERREQUISITOS[codigo].includes(c),c);
    }
    assert.ok(transferencia(codigo,conexiones(codigo)[0].codigo),codigo);
  }
});

test("Toda ficha incluye dos referencias y las nuevas lecturas tienen enlace y actividad",async()=>{
  const {cargarFicha}=await import("../src/datos/fichas/index.js");
  for(const t of TEMAS){
    const ficha=await cargarFicha(t.codigo);
    const fuentes=ficha.secciones.flatMap(s=>s.contenido.filter(b=>b.tipo==="fuentes").flatMap(b=>b.items));
    assert.ok(fuentes.length>=2,t.codigo);
    if(t.bloque>=20){
      assert.ok(new Set(fuentes.map(f=>f.url).filter(Boolean)).size>=2,t.codigo);
      for(const f of fuentes.slice(0,2)){
        assert.equal(new URL(f.url).protocol,"https:",t.codigo);
        assert.ok(f.nota?.trim().length>0&&f.ref?.trim().length>0,t.codigo);
      }
    }
  }
});

test("Recalcular los contrastes numéricos de los nuevos retos",()=>{
  function contiene(c,...numeros){
    const {modelo}=transferencia(c,conexiones(c)[0].codigo);
    for(const n of numeros){
      const cifra=n.toLocaleString("es-ES",{maximumFractionDigits:2,minimumFractionDigits:2});
      assert.ok(modelo.replaceAll("−","-").includes(cifra),c+" · "+cifra);
    }
  }
  contiene("3.03",100*(1080-960)/1080);
  contiene("7.11",150000/1.1,150000/1.1-105000);
  const a=10000*(1.05*.99)**2,b=10000*(1.05*.998)**2;
  contiene("8.11",a,b,b-a);
  contiene("11.04",100*(1.01/.96-1));
  contiene("11.05",100*90/135);
  contiene("15.01",100*(110/120-1));
  contiene("15.03",206/Math.exp(.03),206-206/Math.exp(.03),100*Math.expm1(.03));
  contiene("17.02",100*(1-.75/.8));
  contiene("17.09",2*1.1*.95,2*1.1*.05);
});
