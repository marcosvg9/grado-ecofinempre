import test from "node:test";
import assert from "node:assert/strict";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {casoDe,puntuar} from "../src/aula.js";
import {CNTR} from "../src/datos/coyuntura.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
const controles={
  "3.14":(x,i)=>{
    const base=CNTR.slice(i*4,i*4+4).map(t=>t.volumen);
    const suma=base.reduce((s,n)=>s+n);
    let nivel=base[3],total=0;
    for(let j=0;j<4;j++){nivel+=nivel*x/10000;total+=nivel;}
    return [100*(4*base[3]-suma)/suma,100*(total-suma)/suma];
  },
  "3.15":(x,i)=>{
    const p=100*[-50027+35551,-50807+38903,-40641+40432][i]/[1496277,1598588,1690012][i];
    return [p,p-x/200];
  },
  "3.16":x=>[.717*x,-.3585*x],
  "9.11":(x,i)=>{
    const coste=[405,540,540][i],ev=9*x,cpi=ev/coste;
    return [ev-[450,450,630][i],coste+(900-ev)/cpi];
  },
  "9.12":(x,i)=>{
    const maximo=[28.68,37.512,31.864][i];
    return [maximo,maximo-x];
  },
  "9.13":(x,i)=>{
    const m=[540700/27778,54800/2930,14600/831][i];
    return [m,2*m+x/4+[30,31.75,33.05][i]];
  }
};
for(const [codigo,control] of Object.entries(controles)){
  test(codigo+" · simulador, examen y descargas usan los mismos tres casos",async()=>{
    const f=await cargarFicha(codigo);
    const bloques=f.secciones.flatMap(s=>s.contenido);
    const {variantes}=bloques.find(b=>b.tipo==="escenarioCuentas");
    const {archivos}=bloques.find(b=>b.tipo==="replica");
    const csv=archivos.csv.trim().split("\n").slice(1);
    assert.equal(csv.length,3);
    for(const ext of ["R","py"])assert.ok(archivos[ext].includes(archivos.csv.trim()));
    assert.equal(variantes.length,3);
    for(const [i,v] of variantes.entries()){
      const {caso,contexto}=casoDe(f,i);
      assert.ok(contexto);
      assert.equal(caso.nombre,v.caso);
      assert.equal(csv[i].split(",")[0],v.caso);
      assert.equal(Number(csv[i].split(",")[1]),v.inicio);
      for(let x=v.min;x<=v.max;x++){
        const [a,b]=v.calcular(x),[u,w]=control(x,i);
        cerca(a,u);cerca(b,w);
        assert.ok(v.interpretar(x).length>20);
      }
      const datos=control(v.inicio,i).map((n,k)=>{
        cerca(n,caso.campos[k][1]);
        return n.toFixed(2).replace(".",",");
      });
      assert.equal(puntuar(caso,{datos,rubrica:[]}).calculo,4);
    }
  });
}
