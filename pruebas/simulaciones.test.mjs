import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validarProgreso} from "../src/almacen.js";
import {parsearRuta} from "../src/rutas.js";
import {casosSim,evidencia,trayectoria,contraste} from "../src/simulaciones.js";
import {replicaSim} from "../src/replicaSim.js";
import {indicadores} from "../src/cierre.js";
import {enlaces} from "../src/panelEuropeo.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,[x,y].join(" ≠ "));
test("Las simulaciones funcionan sin servicios remotos y las consultas se limitan a las fuentes estadísticas",()=>{
  const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
  const destinos=html.match(/http-equiv="Content-Security-Policy" content="connect-src ([^"]+)"/)[1].split(" ");
  const oficiales=["https://servicios.ine.es","https://ec.europa.eu","https://data-api.ecb.europa.eu","https://app.bde.es"];
  assert.deepEqual(new Set(destinos),new Set(["'self'",...oficiales]));
  for(const url of [...indicadores.map(i=>i.url),...Object.values(enlaces)])assert.ok(destinos.includes(new URL(url).origin));
  for(const f of ["simulaciones.js","replicaSim.js","componentes/Simulaciones.jsx"]){
    assert.doesNotMatch(readFileSync(new URL("../src/"+f,import.meta.url),"utf8"),/\b(fetch|XMLHttpRequest|WebSocket|sendBeacon)\b/);
  }
});
test("Cada ronda deja intacto el pasado y las 81 trayectorias tienen réplica",()=>{
  for(const id of Object.keys(casosSim)){
    assert.equal(parsearRuta("#/laboratorio/simulaciones/"+id).id,"simulaciones/"+id);
    for(let i=0;i<27;i++){
      const s=i.toString(3).padStart(3,"0"),h=trayectoria(id,s);
      assert.deepEqual(h.slice(0,3),trayectoria(id,s.slice(0,2)));
      assert.ok(h.every(r=>Number.isFinite(r.valor)));
      assert.ok(h.slice(1).every(r=>r.registro.every(Number.isFinite)&&r.registro.length===casosSim[id].cab.length));
      const {py,R,csv}=replicaSim(id,s);
      assert.ok(py.includes("["+[...s].join(",")+"]")&&R.includes("c("+[...s].join(",")+")")&&csv.includes("\n"));
    }
  }
  assert.throws(()=>replicaSim("tesoreria","12"));
  assert.throws(()=>trayectoria("cartera","0s"));
  assert.throws(()=>trayectoria("toString","1"));
  assert.notEqual(parsearRuta("#/laboratorio/simulaciones/falso").vista,"laboratorio");
});
test("Tesorería concilia caja, crédito e intereses sin rentas anticipadas",()=>{
  const h=trayectoria("tesoreria","222");
  cerca(h[1].deuda,400.84);
  cerca(h[2].interes,8.0168);
  assert.ok(h[2].limite>900);
  for(let i=0;i<27;i++){
    const camino=trayectoria("tesoreria",i.toString(3).padStart(3,"0"));
    for(let j=1;j<=3;j++){
      const a=camino[j-1],r=camino[j];
      assert.ok(r.caja>=300-1e-8&&r.deuda>=0);
      cerca(r.caja-r.deuda,a.caja-a.deuda+r.operativo-450-r.inversion-r.interes);
    }
  }
});
test("Cartera usa el peso efectivo y mide las pérdidas dentro de cada tramo",()=>{
  const h=trayectoria("cartera","111");
  assert.equal(evidencia("cartera",0).at(-1)[0],1710);
  assert.equal(evidencia("cartera",3).at(-1)[0],1860);
  cerca(h[1].coste,0);
  assert.ok(h[2].coste>0&&h[3].valor>100&&h[3].caida>13);
  assert.ok(100*(1-h[3].valor/h[2].valor)<13);
  cerca(trayectoria("cartera","000")[1].coste,.06);
});
test("EPA respeta la ventana disponible, el supuesto escogido y la separación entre dictamen y cálculo",()=>{
  assert.deepEqual([0,1,2,3].map(j=>evidencia("politicas",j).at(-1)[0]),[2021,2023,2024,2025]);
  cerca(contraste(4,1,0),-9.154616214082974);
  cerca(contraste(6,2,3),contraste(6,1,0)-2*(-7.509844466565344+1.743401125802965)-3);
  assert.equal(trayectoria("politicas","110")[3].valor,trayectoria("politicas","111")[3].valor);
  assert.notEqual(trayectoria("politicas","110")[3].lectura,trayectoria("politicas","111")[3].lectura);
});
test("La copia de progreso acepta solo decisiones válidas y notas acotadas",()=>{
  const validos={"sim-cartera-pasos":"010","sim-politicas-nota-2":"Comprobar el supuesto","sim-tesoreria-pasos":"0"};
  const borradores={...validos,"sim-cartera-nota-3":"no","sim-politicas-pasos":"999","sim-tesoreria-nota-2":"a".repeat(501),"sim-cartera-nota-1":2};
  assert.deepEqual(validarProgreso(JSON.stringify({estudiados:{},borradores})).estado.borradores,validos);
});
