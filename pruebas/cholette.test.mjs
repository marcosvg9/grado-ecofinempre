import test from "node:test";
import assert from "node:assert/strict";
import {leerPanel,ejemplo} from "../src/panelCierre.js";
import {cerrar,compararCierre,recomendar,perfilEdad,preparar,validoCierre,baseCierre} from "../src/motorCierre.js";
import {covarianza,precision,matrizCSV,leerCovarianza,pesosEdad,persistencias} from "../src/covarianzaCierre.js";
import {validarProgreso} from "../src/almacen.js";
const s=preparar(leerPanel(ejemplo()));
const propuesta={rho:.9,persistencia:.9,grupo:0,gamma:.5,razon:4};
const cerca=(v,w)=>assert.ok(Math.abs(v-w)<1e-6,[v,w].join(" ≠ "));

test("La matriz por bloques respeta A10 y la precisión invierte la covarianza",()=>{
  const V=covarianza(s,0,.75),W=precision(V,20);
  assert.equal(V[0][1],0);
  assert.equal(V[1][2],.75);
  assert.equal(covarianza(s,1,.75)[0][1],.75);
  V.forEach((f,j)=>f.forEach((_,k)=>cerca(f.reduce((a,x,i)=>a+x*W[i][k],0),+(j===k))));
  assert.deepEqual(leerCovarianza(matrizCSV(s.hojas,V),s.hojas),V);
});
test("La importación admite covarianzas negativas y reordena los dos ejes sin aceptar matrices inválidas",()=>{
  const hojas=["A","B"];
  assert.deepEqual(leerCovarianza("rama;B;A\nB;2;-0,3\nA;-0,3;1",hojas),[[1,-.3],[-.3,2]]);
  for(const texto of ["rama,B,A\nA,0,1\nB,1,1","rama,A,B\nA,1,1\nB,1,1","rama,A,B\nA,1,2\nB,2,1","rama,A,B\nA,1,0\nB,0,-1","rama,A,A\nA,1,0\nB,0,1","rama,A,B\nA,1,0\nB,,1","rama,A,B\nA,1,0\nC,0,1"])
    assert.throws(()=>leerCovarianza(texto,hojas));
});
test("La antigüedad conserva el peso histórico medio, excluye el año actual y respeta congelaciones",()=>{
  for(const T of [4,8,12,40]){
    const w=pesosEdad(T,16);
    cerca(w.reduce((a,v)=>a+v,0),T-4);
    if(T>4)cerca(w[0]/w[T-5],16);
    assert.deepEqual(w.slice(-4),[0,0,0,0]);
  }
  const bloqueado=preparar(leerPanel(ejemplo()),true);
  cerca(cerrar(bloqueado,10,1,propuesta).maximo,0);
  assert.deepEqual(cerrar(s,0,10,propuesta).y,cerrar(s,0,10,{...propuesta,razon:1}).y);
});
test("Al acercarse la persistencia a uno, Cholette-Dagum converge hacia el mismo Denton multivariante",()=>{
  const denton=cerrar(s,1,10,{...propuesta,rho:1});
  const distancia=rho=>Math.hypot(...cerrar(s,1,10,{...propuesta,rho}).y.map((v,i)=>v-denton.y[i]));
  assert.ok(distancia(.999)<distancia(.99)&&distancia(.99)<distancia(.9));
  assert.throws(()=>cerrar(s,1,10,{rho:1.2}));
});
test("Con un indicador proporcional a la previa y controles compatibles no hay corrección",()=>{
  const p=leerPanel(ejemplo({delta:0}));
  p.celdas.forEach(f=>{f.x=3*f.previa;});
  for(const rho of [0,.9,1]){
    const r=cerrar(preparar(p),0,1,{rho,gamma:.5});
    r.revision.forEach(v=>cerca(v,0));
  }
});
test("Las dos parametrizaciones y los límites de persistencia conservan todas las igualdades",()=>{
  for(const rho of persistencias)for(const grupo of [0,1])for(const gamma of [0,.9]){
    const r=cerrar(s,1,10,{rho,grupo,gamma,razon:16});
    assert.ok(r.error<1e-6);
    r.auditoria.filter(f=>f.tipo==="exacta").forEach(f=>cerca(f.error,0));
  }
});
test("La recomendación respeta el máximo, el signo de las cifras y la variación del perfil",()=>{
  const {variantes,metodos,r,uniforme}=compararCierre(s,1,10,propuesta);
  assert.equal(recomendar(variantes,100).lambda,10);
  assert.equal(recomendar(variantes,1),undefined);
  assert.equal(recomendar(variantes.map(f=>({...f,negativos:1})),1000),undefined);
  assert.equal(metodos[1],r);
  cerca(r.maximo,125.8521537485);
  const perfil=perfilEdad(s,r,uniforme);
  cerca(Math.hypot(...perfil.map(f=>f.actual)),r.historia);
  cerca(Math.hypot(...perfil.slice(0,4).map(f=>f.actual)),298.59878468);
  cerca(Math.hypot(...perfil.slice(4).map(f=>f.actual)),403.89888165);
});
test("Se conservan los escenarios anteriores y los nuevos, sin admitir parámetros arbitrarios",()=>{
  for(const cadena of [baseCierre.slice(0,7).join("|"),"500|1|2|1|1|10|0|1|0.9|0|0.5|4"]){
    assert.ok(validoCierre(cadena));
    const borradores={"inv-cierre-modelo":cadena};
    assert.deepEqual(validarProgreso(JSON.stringify({estudiados:{},borradores})).estado.borradores,borradores);
  }
  for(const sufijo of ["|1|1|0|0|4","|0|0.9|0|0.5|17","|0|0.9|1|1|4","|1"])assert.equal(validoCierre(baseCierre.slice(0,7).join("|")+sufijo),false);
});
