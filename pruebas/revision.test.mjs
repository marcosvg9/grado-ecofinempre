import test from "node:test";
import assert from "node:assert/strict";
import {readFile,readdir} from "node:fs/promises";
import {aMathML} from "../src/formula.js";
import banco from "../src/datos/preguntas.js";

const directorio=new URL("../src/datos/fichas/",import.meta.url);
const informes=new URL("../revision/",import.meta.url);
const fichas=new Map();
for(const archivo of (await readdir(directorio)).filter(n=>/^f\d+-\d+\.js$/.test(n))){
  const {default:f}=await import(new URL(archivo,directorio));
  assert.equal(archivo,"f"+f.codigo.replace(".","-")+".js");
  fichas.set(f.codigo,f.secciones.flatMap(s=>s.contenido));
}
const bloques=(codigo,tipo)=>fichas.get(codigo).filter(b=>b.tipo===tipo);
const celdas=f=>f.celdas??f;
const valor=s=>parseFloat(s.replace(/\./g,"").replace(",",".").replace("−","-"));
const cerca=(x,y,tol)=>assert.ok(Math.abs(x-y)<=tol,x+" ≉ "+y);

test("El registro académico cubre una vez cada ficha",async()=>{
  const codigos=[];
  const indice=await readFile(new URL("README.md",informes),"utf8");
  for(const nombre of ["fundamentos","empresa","estadistica","normativa","presupuestos","ampliacion"]){
    const md=await readFile(new URL(nombre+".md",informes),"utf8");
    const fila=indice.split("\n").find(l=>l.includes("]("+nombre+".md)"));
    assert.equal(Number(fila.split("|").at(-2)),md.match(/^\| *\d+\.\d+ *\|/gm).length,nombre);
    for(const fila of md.split("\n").filter(l=>/^\|\s*\d+\.\d+\s*\|/.test(l))){
      const [,codigo,control,nota]=fila.split("|").map(s=>s.trim());
      assert.ok(control?.length&&nota?.length,fila);
      codigos.push(codigo);
    }
  }
  assert.equal(fichas.size,312);
  assert.deepEqual(codigos.sort(),[...fichas.keys()].sort());
});

test("El banco conserva cada opción, su explicación y la clave de la ficha",()=>{
  const preguntas=banco.filter(p=>p.opciones);
  assert.equal(preguntas.length,1077);
  for(const codigo of fichas.keys()){
    const originales=bloques(codigo,"test").flatMap(b=>b.items);
    const indexadas=preguntas.filter(p=>p.codigo===codigo);
    assert.equal(indexadas.length,originales.length,codigo);
    originales.forEach((p,i)=>{
      assert.equal(new Set(p.opciones.map(o=>o.trim())).size,4,p.q);
      assert.ok(Number.isInteger(p.correcta)&&p.correcta>=0&&p.correcta<4,p.q);
      assert.ok(p.porque.length===4&&p.porque.every(t=>t.trim()),p.q);
      for(const k of ["q","opciones","porque","correcta"])assert.deepEqual(indexadas[i][k],p[k],codigo+" "+k);
    });
  }
});

test("El banco conserva las preguntas abiertas y sus respuestas de repaso",()=>{
  const abiertas=banco.filter(p=>!p.opciones);
  assert.equal(abiertas.length,1327);
  for(const codigo of fichas.keys()){
    const originales=bloques(codigo,"preguntas").flatMap(b=>b.items);
    const indexadas=abiertas.filter(p=>p.codigo===codigo);
    assert.deepEqual(indexadas.map(({q,a})=>({q,a})),originales.map(({q,a})=>({q,a})),codigo);
  }
});

test("10.11 · Gini agrupado por áreas de los trapecios de Lorenz",()=>{
  const tabla=bloques("10.11","tabla").find(t=>t.cabecera.includes("Gini"));
  for(const fila of tabla.filas.slice(0,2)){
    const datos=celdas(fila);
    let suma=0,dobleArea=0;
    for(const cuota of datos.slice(1,6).map(v=>valor(v)/100)){
      dobleArea+=(2*suma+cuota)/5;
      suma+=cuota;
    }
    cerca(suma,1,1e-10);
    cerca(1-dobleArea,valor(datos[6]),0.0005);
  }
});

test("11.07–11.10 · Valores en frontera, capital, posición relativa y crecimiento compuesto",()=>{
  const filas=bloques("11.07","tabla")[0].filas.map(celdas);
  const valores=filas.map(f=>valor(f[1]));
  assert.equal(valores.slice(0,4).reduce((a,c)=>a+c),valores[4]);
  assert.equal(valores[1]+valores[2],valores[5]);
  for(const f of filas)cerca(valor(f[1])/valores[4]*100,valor(f[2]),1e-8);
  const p=bloques("11.07","test")[0].items[0];
  assert.equal(valor(p.opciones[p.correcta]),valores[5]);
  bloques("11.08","grafico")[0].series.slice(0,3).forEach(({puntos},i)=>{
    for(const [x,y] of puntos)cerca(100*(1-x/[3,8,15][i]),y,0.05);
  });
  const puntos=new Map(bloques("11.09","grafico")[0].series[0].puntos);
  for(const fila of bloques("11.09","tabla")[0].filas){
    const [periodo,inicio,fin,tasa]=celdas(fila);
    const [a,b]=periodo.slice(0,9).split("-").map(Number);
    assert.equal(puntos.get(a),valor(inicio));
    assert.equal(puntos.get(b),valor(fin));
    cerca(((valor(fin)/valor(inicio))**(1/(b-a))-1)*100,valor(tasa),0.005);
  }
  bloques("11.10","grafico")[0].series.forEach(({puntos},i)=>{
    for(const [x,y] of puntos)assert.equal(Math.round(100*(1+[.06,.03,.02,.01][i])**x),y);
  });
  for(const fila of bloques("11.10","tabla")[0].filas){
    const [r,d,m,v]=celdas(fila),g=valor(r)/100;
    assert.equal(valor(d),Math.round(70/valor(r)));
    cerca(valor(m.slice(1)),(1+g)**50,.05);
    if(v!=="—")cerca(valor(v.slice(1)),((1+g)/1.01)**50,.05);
  }
});

test("15.01 · Desestacionalización con media móvil centrada 2 × 4",()=>{
  const [bruta,ajustada]=bloques("15.01","grafico")[0].series.map(serie=>serie.puntos.map(p=>p[1]));
  const razones=bruta.slice(2,-2).map((x,i)=>x*8/bruta.slice(i,i+5).reduce((a,v,j)=>a+v*[1,2,2,2,1][j],0));
  const factores=[2,3,0,1].map(i=>4*(razones[i]+razones[i+4])/razones.reduce((a,b)=>a+b,0));
  bruta.forEach((v,i)=>cerca(v/factores[i%4],ajustada[i],.005));
});

test("16.04 y 16.05 · Coherencia de previsiones y rango de la matriz centrada",()=>{
  for(const col of [2,3,4]){
    const [total,turismo,industria,h,t,m,e]=bloques("16.04","tabla")[0].filas.map(f=>valor(celdas(f)[col]));
    cerca(total,turismo+industria,.00151);
    cerca(turismo,h+t,.00151);
    cerca(industria,m+e,.00151);
  }
  const p=bloques("16.05","test")[0].items[0];
  assert.match(p.opciones[p.correcta],/^119\b/);
});

test("Los delimitadores del redondeo hacia arriba se representan en MathML",()=>{
  const html=aMathML("\\lceil x \\rceil");
  assert.match(html,/⌈/);
  assert.match(html,/⌉/);
});
