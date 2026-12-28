import test from "node:test";
import assert from "node:assert/strict";
import {edicionLocal,inicial,unirSeries,indicadores,evaluar,cierre,descomponer,periodosComunes,filasEdicion} from "../src/cierre.js";
import {temporada,clases} from "../src/temporada.js";
import {calcular,episodios} from "../src/multimedia.js";
import {TEMAS} from "../src/datos/temario.js";
import {parsearRuta} from "../src/rutas.js";
import {validarProgreso} from "../src/almacen.js";
const a=inicial.datos,b=edicionLocal.datos;
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
const crear=()=>indicadores.map(({codigo,id},j)=>({
  COD:codigo,FK_Unidad:[133,7,11,207][j],FK_Escala:[1,13,4,4][j],
  Data:b.map(t=>({FK_Periodo:18+Number(t.periodo.at(-1)),Anyo:Number(t.periodo.slice(0,4)),Valor:t[id]})).reverse()
}));
test("Cuatro series por código y trimestre, incluso con orden distinto",()=>{
  const datos=unirSeries(crear().reverse());
  assert.deepEqual(filasEdicion({datos,etiqueta:"b"}),filasEdicion({datos:b,etiqueta:"b"}));
  assert.deepEqual(parsearRuta("#/laboratorio/datos/cierre"),{vista:"laboratorio",id:"datos/cierre"});
});
test("Rechaza series truncadas, con huecos, duplicadas, secretas o en otra escala",()=>{
  for(const romper of [s=>s.pop(),s=>s[1].Data.shift(),s=>s[2].Data.push(s[2].Data[0]),s=>s[0].Data[2].Secreto=true,
    s=>s[3].FK_Unidad=0,s=>s[2].FK_Escala=1,s=>s.forEach(t=>t.Data.splice(2,1)),s=>s[3].Data[3].Valor=null]){
    const s=crear();romper(s);assert.throws(()=>unirSeries(s));
  }
});
test("Cierre del tercer trimestre, tasas por hora y por ETC con distinta frecuencia",()=>{
  const r=cierre(b,"2026T3");
  assert.deepEqual(evaluar(r,[.70,.18,3.82]),[true,true,true]);
  assert.deepEqual(evaluar(r,[null,0,3.83]),[false,false,false]);
  cerca(r.productividad,100*((1+r.pib/100)/(1+r.horas/100)-1));
  cerca(r.remuneracion,100*((1+r.d1/100)/(1+r.puestos/100)-1));
  assert.throws(()=>cierre(b,"2019T1"));
});
test("Los efectos cierre y base agotan la revisión sin depender del orden",()=>{
  const periodos=periodosComunes(a,b);
  assert.ok(periodos.length>=10);
  for(const p of periodos){
    const d=descomponer(a,b,p),inversa=descomponer(b,a,p);
    cerca(d.base+d.cierre,cierre(b,p).pib-cierre(a,p).pib);
    cerca(d.cierre,-inversa.cierre);cerca(d.base,-inversa.base);
  }
  cerca(descomponer(a,b,"2026T3").revision,.06589691058578317);
});
test("El borrador del cierre se puede recuperar sin mezclar trimestres",()=>{
  const datos={repaso:{},estudiados:{},borradores:{"cierre-2026T3":"Borrador","cierre-2026T7":"Error"}};
  assert.deepEqual(validarProgreso(JSON.stringify(datos)).estado.borradores,{"cierre-2026T3":"Borrador"});
});
test("Tres clases cubren los diez episodios sin duplicados",()=>{
  assert.equal(new Set(temporada).size,10);
  assert.deepEqual(clases.flatMap(c=>c.lista),temporada);
  for(const codigo of temporada){
    assert.ok(TEMAS.some(t=>t.codigo===codigo));
    const f=episodios[codigo];
    for(const [a,b] of [f.base,f.fin,...f.escenas])assert.ok(calcular(codigo,[a,b]).datos.every(([,v])=>Number.isFinite(v)));
  }
});
test("Los ocho modelos reproducen las conclusiones de las locuciones",()=>{
  for(const [id,p,x] of [
    ["10.15",[1,380],[10,11,9.5]],["13.04",[500,600],[1500,2000,2600]],
    ["21.04",[70,21],[17.7,15.5,2.2]],["15.01",[81,.9],[-32.5,90,-10]],
    ["15.03",[21,103],[2163,-37/22,3]],["15.08",[100.2,101],[1,80/100.2,80/100.2-1]],
    ["23.11",[1,.1],[-1,-.1,.3]],["10.10",[.6,.4],[.6,260/98,20/100.4]]
  ])calcular(id,p).datos.forEach(([,v],i)=>cerca(v,x[i]));
});

import {corregirIntegrador,muestraRevisiones,resumenRevisiones} from "../src/integrador.js";
test("Examen integrador con error frente al avance y revisión sin redondeo prematuro",()=>{
  assert.equal(corregirIntegrador(["0,63","0.70","0,07","0,18","3,82","0,13"]).filter(x=>x.acierto).length,6);
  assert.equal(corregirIntegrador(["","","0,10","","","0,20"]).filter(x=>x.acierto).length,0);
});
test("El análisis de sensibilidad excluye el máximo en valor absoluto",()=>{
  const muestra=muestraRevisiones(),total=resumenRevisiones(muestra);
  const recorte=resumenRevisiones(muestra.filter(d=>d.periodo!==total.maximo.periodo));
  assert.equal(total.n,recorte.n+1);
  assert.ok(recorte.absoluta<=total.absoluta);
  assert.ok(Math.abs(total.media)<=total.absoluta);
  const borradores={"tfg-4":"Método","tfg-6":"Otro","integrador-nota":"Dictamen","integrador-1":"0,70"};
  assert.deepEqual(validarProgreso(JSON.stringify({estudiados:{},repaso:{},borradores})).estado.borradores,
    {"tfg-4":"Método","integrador-nota":"Dictamen","integrador-1":"0,70"});
});
