import test from "node:test";
import assert from "node:assert/strict";
import {lineas,alDia,entregar,proyecto,guardarTrabajo,modificar,fechaValida,calendario,proximos,puntuacion,exportarTFG,validarTFG} from "../src/tfg.js";
import {analizar} from "../src/analisisTFG.js";
import {temasTFG} from "../src/lineasTFG.js";
import {validarProgreso} from "../src/almacen.js";
import {parsearRuta} from "../src/rutas.js";

const esperado={
  circulante:[[9729,8727,71.50069289,-1073.50069289],[13087,12206,123.13151499,-1004.13151499]],
  pib:[[11,.00730114,.00730114,2],[10,.00144156,.00144156,1]],
  rentas:[[24.432357,26.686453,2.233064,.021032],[25.452948,26.686453,1.226895,.006611]],
  formacion:[[1794.342404,670.996546,479.189173,3109.495635],[1529.196093,715.128197,127.544827,2930.847359]],
  cartera:[[34.313221,19.701415,-.048074,-.07107],[19.403293,19.825334,.075845,-.138621]]
};
for(const id of lineas)test("TFG · "+id+" · enrutado, controles independientes y sensibilidad",()=>{
  assert.equal(parsearRuta("#/laboratorio/tfg/"+id).id,"tfg/"+id);
  assert.equal(temasTFG[id].tribunal.length,3);
  assert.equal(temasTFG[id].guias.length,6);
  for(const alt of [false,true]){
    const {valores,tabla,archivos}=analizar(id,alt);
    valores.forEach((v,j)=>assert.ok(Math.abs(v-esperado[id][+alt][j])<1e-6));
    if(id==="rentas")assert.ok(Math.abs(valores[1]-valores[0]-valores[2]-valores[3])<1e-10);
    if(id==="pib")for(const [,a,b,r] of tabla.slice(1))assert.ok(Math.abs(a+b-r)<1e-10);
    for(const k of ["R","py"])assert.ok(archivos[k].includes(archivos.csv.trim()));
  }
});

test("TFG · días civiles, seis fechas distintas y prioridades entre trabajos",()=>{
  for(const duracion of [6,12,16]){
    const t={...proyecto("pib"),inicio:"2028-02-22",duracion};
    const c=calendario(t,"2028-02-29");
    assert.equal(c[0].fecha,duracion===16?"2028-03-07":"2028-02-29");
    assert.equal(new Set(c.map(f=>f.fecha)).size,6);
    assert.equal(Date.parse(c[5].fecha)-Date.parse(t.inicio),duracion*7*86400000);
    assert.equal(proximos({pib:t,rentas:{...t,inicio:"2027-01-01"}})[0].id,"rentas");
  }
  assert.equal(fechaValida("2026-02-29"),false);
  assert.equal(proximos({}).length,0);
});
test("TFG · la copia conserva el cuaderno antiguo, sin mezclar líneas ni importar audio",()=>{
  const antes={borradores:{"tfg-0":"Mi pregunta","integrador-nota":"Dictamen"}};
  const pib=proyecto("pib",{},antes.borradores);
  assert.equal(proyecto("cartera",{},antes.borradores).notas[0],"");
  const copia=guardarTrabajo(antes,"pib",pib);
  assert.deepEqual(copia.borradores,{"integrador-nota":"Dictamen"});
  assert.equal(copia.tfg.pib.notas[0],"Mi pregunta");
  const {validos,omitidos}=validarTFG({pib:{...pib,audio:"voz"},otro:pib,cartera:{...pib,rubrica:[5]},rentas:{...pib,inicio:"2025-02-29"}});
  assert.equal(omitidos,3);
  assert.deepEqual(validos,{pib});
});
test("TFG · edición tras la entrega, defensa mixta, nota ponderada y recuperación",()=>{
  let t=proyecto("pib");
  assert.equal(entregar(t,0),t);
  for(let i=0;i<6;i++)t=modificar(t,"notas",i,"Sección "+i);
  assert.equal(entregar(t,5),t);
  t=modificar(modificar(modificar(t,"orales",0,true),"replicas",1,"Diseño"),"replicas",2,"Conclusión");
  for(let i=0;i<6;i++)t=modificar(entregar(t,i),"rubrica",i,i===2?2:4);
  assert.equal(puntuacion(t),87.5);
  t=modificar(t,"replicas",2,"Otra conclusión");
  assert.equal(puntuacion(t),null);
  assert.equal(alDia(t,5),false);
  assert.equal(t.entregas[5].replicas[2],"Conclusión");
  const texto=exportarTFG(temasTFG.pib,t,[analizar("pib"),analizar("pib",true)]);
  assert.ok(texto.includes("Conclusión")&&texto.includes("Otra conclusión"));
  const v=validarProgreso(JSON.stringify({estudiados:{},tfg:{pib:t}}));
  assert.deepEqual(v.estado.tfg.pib,t);
});
