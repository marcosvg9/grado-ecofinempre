import test from "node:test";
import assert from "node:assert/strict";
import {vacia,nueva,seleccion,validarCarpeta,informe,csvSeguro,tablaValida,faltan} from "../src/evidencias.js";
import {prepararEvidencia} from "../src/prepararEvidencia.js";
import {validarProgreso} from "../src/almacen.js";
import {parsearRuta} from "../src/rutas.js";
import {agrupar,conflictos,combinar,listarTrabajos,idsProyecto,nuevoProyecto} from "../src/trabajos.js";
import {lineas,proyecto,modificar,entregar,validarTFG,puntuacion} from "../src/tfg.js";
import {registrarHipotesis,abrirResultados,editarCitas,protocolo} from "../src/calidadTFG.js";
import {analizar} from "../src/analisisTFG.js";
import {temasTFG} from "../src/lineasTFG.js";

const pieza={...nueva("Medición"),pregunta:"¿Cambia?",datos:"Fuente · Edición",metodo:"Media",tabla:"Indicador;Dato (pp)\nCambio;-0,75",conclusion:"Cae",sensibilidad:"Submuestra",limite:"Redondeo",incluir:true};
const carpeta={...vacia(),piezas:[pieza,nueva("PRIVADO")]};
const copia=e=>validarProgreso(JSON.stringify({estudiados:{},...e}));

test("Entrega selectiva y recuperación privada de la carpeta",()=>{
  assert.deepEqual(parsearRuta("#/evidencias"),{vista:"evidencias"});
  const e={carpeta,ediciones:{carpeta:777}};
  assert.deepEqual(copia(e).estado.carpeta,carpeta);
  assert.equal(listarTrabajos(e)[0].url,"#/evidencias");
  assert.equal(agrupar(e).size,1);
  assert.deepEqual(faltan(pieza),[]);
  assert.equal(seleccion(carpeta).length,1);
  assert.ok(!informe({...carpeta,audio:"PRIVADO",borradores:{nota:"PRIVADO"}},"hoy").includes("PRIVADO"));
  assert.equal(copia({carpeta:{...carpeta,piezas:[{...pieza,incluir:"sí"}]}}).ok,false);
  assert.equal(validarCarpeta({...carpeta,piezas:[{...pieza,anexo:"constructor"}]}),null);
  const local={carpeta:vacia()};
  assert.deepEqual(conflictos(local,e),["carpeta"]);
  assert.deepEqual(combinar(local,e).carpeta,vacia());
  assert.deepEqual(combinar(local,e,{carpeta:"archivo"}).carpeta,carpeta);
  assert.deepEqual(combinar(e,{}).carpeta,carpeta);
});

test("Tablas rectangulares con cifras, CSV sin fórmulas activas",()=>{
  for(const s of ["","a;b","a;b\na;b","a;b\n1;","a;b\n1;2;3","a;b\ntexto;Infinity"])assert.equal(tablaValida(s),false);
  assert.ok(tablaValida(pieza.tabla));
  const csv=csvSeguro("Fila;Cambio\n=1+2;-4.8\n@x;3");
  assert.ok(csv.includes("'=1+2;-4,8")&&csv.includes("'@x;3"));
});

test("Los diez proyectos conservan borradores privados y generan copias editables",()=>{
  const e={proyectos:Object.fromEntries(idsProyecto.map(k=>[k,{...nuevoProyecto(k),nota:"PRIVADO"}]))};
  const items=listarTrabajos(e);
  assert.equal(items.length,idsProyecto.length);
  for(const r of items){
    const {p,opciones}=prepararEvidencia(r,e);
    assert.ok(validarCarpeta({...vacia(),piezas:[p]}));
    assert.equal(p.incluir,false);
    assert.equal(opciones.length,0);
    assert.ok(!JSON.stringify(p).includes("PRIVADO"));
  }
});

test("Registro fijo anterior a la apertura, también si se consulta sin hipótesis",()=>{
  let t=proyecto("rentas");
  assert.equal(registrarHipotesis(t),t);
  t=registrarHipotesis(modificar(t,"notas",0,"Inicial"),1000);
  t=modificar(t,"notas",0,"Corregida");
  assert.equal(registrarHipotesis(t).hipotesis.texto,"Inicial");
  assert.equal(abrirResultados(abrirResultados(t,2000),3000).apertura,2000);
  const sin=abrirResultados(modificar(proyecto("pib"),"notas",0,"Tarde"),1000);
  assert.equal(registrarHipotesis(sin).hipotesis,undefined);
  assert.equal(validarTFG({pib:{...sin,hipotesis:{ms:2222,texto:"posterior"}}}).validos.pib.hipotesis,undefined);
});

test("Memoria versionada, fuentes y dictamen separado sobreviven a la copia",()=>{
  let t=proyecto("cartera");
  for(let i=0;i<20;i++)t=entregar(modificar(t,"notas",1,"Versión "+i),1,"2026-12-29");
  assert.equal(t.historial.length,18);
  assert.equal(t.historial[0].texto,"Versión 18");
  assert.equal(t.historial.at(-1).texto,"Versión 1");
  t=editarCitas(t,[{afirmacion:"Algo",fuente:"Datos",localizador:"Fila 1"}]);
  t.revision={revisor:"Revisor",dictamen:"Replicado",nota:"Misma cifra",fecha:"2026-12-29",anterior:false};
  assert.equal(puntuacion(t),null);
  t=modificar(t,"notas",0,"Cambio");
  assert.equal(t.revision.anterior,true);
  assert.deepEqual(copia({tfg:{cartera:t}}).estado.tfg.cartera,t);
  const r=validarTFG({pib:{...t,historial:"no",citas:[{}],revision:{}}});
  assert.equal(r.omitidos,3);
  assert.equal(r.validos.pib.entregas[1].texto,"Versión 19");
});

for(const id of lineas)test("TFG "+id+" · la carpeta respeta el registro, la réplica y la selección",()=>{
  const t=entregar(modificar(proyecto(id),"notas",0,"PRIVADO"),0);
  const estado={tfg:{[id]:t}};
  const r=listarTrabajos(estado)[0];
  const antes=prepararEvidencia(r,estado);
  assert.equal(antes.p.tabla,"");
  assert.equal(antes.p.anexo,undefined);
  estado.tfg[id]=abrirResultados(t);
  const {p,opciones}=prepararEvidencia(r,estado);
  assert.equal(p.anexo,id);
  assert.equal(opciones[0].v,"PRIVADO");
  assert.ok(!JSON.stringify(p).includes("PRIVADO"));
  assert.ok(tablaValida(p.tabla));
  const guia=protocolo(id,temasTFG[id],[analizar(id),analizar(id,true)]);
  for(const tipo of ["principal","alternativa"])for(const ext of ["py","R"])assert.ok(guia.includes("TFG-"+id+"-"+tipo+"."+ext));
});
