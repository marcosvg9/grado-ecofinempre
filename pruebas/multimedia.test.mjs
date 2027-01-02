import test from "node:test";
import assert from "node:assert/strict";
import {statSync} from "node:fs";
import {episodios,codigos,calcular,validarMedios,tiempo,capituloActual} from "../src/multimedia.js";
import guiones from "../src/datos/guiones.js";
import {parsearRuta} from "../src/rutas.js";
import {validarProgreso} from "../src/almacen.js";

test("Cada episodio tiene audio, una ruta y un escenario válido por capítulo",()=>{
  assert.equal(codigos.length,44);
  assert.deepEqual(Object.keys(guiones),codigos);
  assert.deepEqual(parsearRuta("#/multimedia"),{vista:"multimedia"});
  assert.equal(parsearRuta("#/multimedia/99.99").vista,"plan");
  for(const codigo of codigos){
    assert.deepEqual(parsearRuta("#/multimedia/"+codigo),{vista:"multimedia",episodio:codigo});
    const {duracion,capitulos}=guiones[codigo],f=episodios[codigo];
    const bytes=statSync(new URL("../public/audio/"+codigo+".mp3",import.meta.url)).size;
    // MP3 codificados a 80 kbit/s. Detecta ficheros incompletos o guiones desfasados.
    assert.ok(bytes>600000&&Math.abs(bytes/10000-duracion)<1,codigo);
    assert.equal(capitulos.length+(guiones[codigo].lectura?.length||0),["6.04","7.08"].includes(codigo)?12:6);
    assert.equal(f.escenas.length,capitulos.length);
    assert.equal(capitulos[0].inicio,0);
    for(const [j,c] of capitulos.entries()){
      assert.equal(capituloActual(capitulos,c.inicio),j);
      assert.equal(capituloActual(capitulos,c.inicio-.015),j);
      if(j)assert.equal(capituloActual(capitulos,c.inicio-.15),j-1);
    }
    for(const [i,c] of capitulos.entries()){
      assert.ok(c.inicio<duracion&&(!i||c.inicio>capitulos[i-1].inicio));
      assert.ok(c.titulo&&c.texto.length>80);
      const valores=f.escenas[i];
      assert.equal(valores.length,f.controles.length);
      f.controles.forEach(([,min,max],j)=>assert.ok(valores[j]>=min&&valores[j]<=max,codigo));
      assert.ok(calcular(codigo,valores).datos.every(([,v])=>Number.isFinite(v)));
    }
  }
  assert.equal(tiempo(88),"1:28");
});

test("El máximo vinculante reduce las ventas y deja demanda insatisfecha",()=>{
  const {precio,vendida,solicitada,escasez}=calcular("1.02",[20,100]);
  assert.deepEqual([precio,vendida,solicitada,escasez],[20,40,60,20]);
  assert.equal(calcular("1.02",[30,100]).precio,24);
});

test("IS-LM distingue expansión fiscal con y sin acomodación monetaria",()=>{
  for(const [dinero,...resultado] of [[750,3,1800,260],[825,2,1850,280]]){
    const {tipo,renta,inversion}=calcular("3.05",[360,dinero]);
    assert.deepEqual([tipo,renta,inversion],resultado);
  }
});

test("Regresión con constante, predicción y residuos",()=>{
  const {pendiente,estimar,ventas}=calcular("4.05",[1500]);
  assert.equal(pendiente,300);
  assert.equal(estimar(5),1300);
  assert.equal(ventas.reduce((s,v,i)=>s+v-estimar(i+1),0),0);
});

test("La variación exacta del CLU cambia de signo si la productividad adelanta al coste",()=>{
  assert.ok(Math.abs(calcular("10.09",[5,2]).tasa-100*3/102)<1e-9);
  assert.ok(Math.abs(calcular("10.09",[5,6]).tasa+100/106)<1e-9);
});

test("Denton respeta los tres controles anuales y suaviza el salto de enero",()=>{
  const {ajuste}=calcular("15.09",[8]);
  for(const [i,total] of [[0,0],[4,8],[8,0]]){
    assert.ok(Math.abs(ajuste.slice(i,i+4).reduce((s,v)=>s+v,0)-total)<1e-9);
  }
  assert.ok(Math.abs(ajuste[4]-ajuste[3]-16/17)<1e-9);
});

test("El progreso admite una posición fraccionaria y una rúbrica, nunca una grabación",()=>{
  const registro={pos:154.45,fin:true,rubrica:[2,1,0,2]};
  const medios={"10.09":{...registro,audio:"blob:privado"},"99.99":registro,"3.05":{pos:-1,rubrica:[1,2,3,4]}};
  assert.equal(validarMedios(medios).omitidos,2);
  const copia=validarProgreso(JSON.stringify({estudiados:{},notas:{},repaso:{},medios}));
  assert.deepEqual(copia.estado.medios,{"10.09":registro});
});
