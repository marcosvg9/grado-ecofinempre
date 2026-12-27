import test from "node:test";
import assert from "node:assert/strict";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {corregir} from "../src/avanzado/correccion.js";
import {predecir,serie,validacion,prueba} from "../src/avanzado/prevision22.js";
import {impacto,ramas} from "../src/avanzado/impacto24.js";

const claves={
  29:[
    [[1026,51.3],[900,45],[816,40.8]],
    [[80,800],[50,3000],[40,300]],
    [[42,-80],[60,50],[78,80]],
    [[630,45],[720,45],[630,0]],
    [[150,150],[-37.5,-37.5],[40.55,-40.55]],
    [[60,10],[50,0],[40,-10]],
    [[8,7],[24,68],[12,-3]],
    [[90,240],[40,150],[95,275]]
  ],
  30:[
    [[400,50],[200,-60],[50,0]],
    [[12,-6],[-12,-8],[6,11]],
    [[12.9,4.1],[9.5,7.5],[12.75,4.25]],
    [[1.002,1.635],[1.133,1.379],[.658,.973]],
    [[220,20],[200,0],[170,-30]],
    [[62,64.58],[66,63.46],[60,59.41]],
    [[75,0],[110,36],[80,0]],
    [[15.5,23.1],[25,25],[-1,19.8]]
  ],
  31:[
    [[80,20],[60,60],[100,50]],
    [[80,980],[-45,855],[-30,870]],
    [[1,2.31],[9,4],[4,4.62]],
    [[28.5,1.5],[27,1.41],[24.6,1.34]],
    [[960,60],[1200,200],[1000,50]],
    [[9,50],[81,90],[6,40]],
    [[140,-2400],[80,3600],[120,0]],
    [[400,240],[200,120],[300,225]],
    [[-.02,.1],[.06,.5],[-.16,0]],
    [[20,25],[27.27,27.27],[50,18.75]],
    [[13,3],[14,0],[12,0]],
    [[10,5],[3,-2],[5,0]]
  ],
  27:[
    [[-5,-1],[15,17],[-20,-12]],
    [[10,10],[30.77,47.06],[40,25]],
    [[6,-0.38],[30,2.51],[-10,-1.98]],
    [[36,24],[144,72],[100,80]],
    [[-25,9],[12,0],[-32,0]],
    [[7,25],[45,-13],[-1,32]],
    [[2.4,-2.1],[1.6,0.6],[-0.8,0.6]],
    [[660,7.6],[200,2],[-420,-0.4]]
  ],
  28:[
    [[8,4],[13,11],[4,5]],
    [[130,21],[160,6],[160,0]],
    [[226.8,8],[231,10],[206.04,-1.89]],
    [[208.2,208.2],[208.2,216.88],[200,210.53]],
    [[150,140.41],[200,181.74],[300,264.38]],
    [[180,152.73],[0,-18.18],[-20,-38.18]],
    [[88,6.25],[100,10],[140,30]],
    [[696,612],[840,744],[984,876]]
  ],
  25:[
    [[-45,25],[22,-18],[-24,-44]],
    [[22.14,97.71],[-25.92,59.27],[0,80]],
    [[120,-30],[180,30],[150,0]],
    [[35,-5],[35,-17],[23,4]],
    [[5,-22],[-5,-26],[0,-24]],
    [[5,5.13],[0,0],[-6,-5.82]],
    [[120,25.2],[122.4,27.6],[124.8,30]],
    [[36,-10],[40,0],[46,15]],
    [[6,-7.5],[6,0],[6,7.5]],
    [[.38,.50],[.38,.68],[.36,.68]]
  ],
  26:[
    [[40,.9],[70,0],[90,.4]],
    [[4,-.4],[4,0],[4,.4]],
    [[12,12],[6,9.2],[6,10]],
    [[5.56,50],[11.11,0],[20,20]],
    [[7,5.74],[4,3.46],[3.25,2.60]],
    [[15.24,20],[7.14,7.14],[1.43,1.43]],
    [[18,-18],[-9,0],[3,12]],
    [[.5,.5],[2,.13],[10,.03]],
    [[1.33,.30],[-1.33,.30],[0,.50]],
    [[2.76,.96],[1.80,0],[.84,-.96]]
  ],
  22:[
    [[.16,-.09],[.33,.08],[.41,.16]],
    [[1,1.33],[.5,0],[1.5,-.63]],
    [[19,10],[70.6,70],[100,100]],
    [[2,8],[-1,3],[0,0]],
    [[-24,1.24],[16,.84],[0,1]],
    [[.5,5],[.8,6.8],[.25,3.5]],
    [[34,9],[25,0],[16,-9]],
    [[-6,62.5],[0,25],[30,6.25]],
    [[6,4],[4,2],[1.5,-.5]],
    [[0,50],[3,25],[-5,-25]],
    [[4,1.15],[0,1.73],[-2,.58]],
    [[-40,4960],[0,5000],[150,5150]]
  ],
  24:[
    [[116,124],[105,117],[105,125]],
    [[.2,.5],[.3,.3],[-.05,.45]],
    [[10,62.5],[30,50],[15,57.5]],
    [[80,40],[100,50],[200,150]],
    [[30,66.67],[65,7.69],[10,100]],
    [[44,104],[80,80],[116,56]],
    [[2,-5],[1,-10],[.5,-20]],
    [[70,50],[75,60],[30,12.5]]
  ]
};
for(const [bloque,temas] of Object.entries(claves)){
  test(bloque+" · talleres y autoevaluación",async()=>{
    for(const [i,pares] of temas.entries()){
      const codigo=bloque+"."+String(i+1).padStart(2,"0");
      const ficha=await cargarFicha(codigo);
      const partes=ficha.secciones.flatMap(s=>s.contenido);
      const {casos}=partes.find(p=>p.tipo==="seminario");
      assert.equal(casos.length,3);
      assert.equal(new Set(casos.map(c=>c.nombre)).size,3);
      for(const tipo of ["test","preguntas"])assert.equal(partes.find(p=>p.tipo===tipo).items.length,4);
      assert.equal(partes.filter(p=>p.tipo==="replica").length,["22.10","24.05","25.10","26.04","27.07","28.02","29.08","30.05","31.09"].includes(codigo)?1:0);
      casos.forEach((c,j)=>{
        assert.ok(c.pista && c.solucion.length>=2);
        assert.equal(c.campos.length,2);
        c.campos.forEach(([nombre,v,ayuda],k)=>{
          assert.ok(nombre && ayuda && (v>=0 || c.negativos));
          assert.equal(corregir(String(pares[j][k]).replace(".",","),v),"acierto",codigo+" "+c.nombre+" "+nombre);
        });
      });
    }
  });
}
test("22 · la predicción solo usa observaciones disponibles en su origen",()=>{
  assert.equal(serie.length,144);
  assert.equal(prueba.k,12);
  assert.equal(prueba.mae.toFixed(5),"13.47725");
  assert.equal(prueba.referencia.toFixed(5),"47.58333");
  for(const grupo of [...validacion,prueba]){
    assert.equal(grupo.filas.length,24);
    for(const f of grupo.filas){
      const t=serie.findIndex(d=>d.mes===f.mes);
      assert.ok(f.vecinos.every(v=>v<f.mes));
      assert.equal(predecir(serie.slice(0,t),t,grupo.k).pronostico,f.pronostico);
    }
  }
});
test("24 · 64 multiplicadores INE y balance de cada producto",()=>{
  assert.equal(ramas.length,64);
  assert.equal(new Set(ramas.map(r=>r.id)).size,64);
  for(const [j,rama] of ramas.entries()){
    const {total,efectos}=impacto(j);
    assert.ok(Math.abs(efectos[0][1]-rama.control)<1e-10);
    for(const [i,{a}] of ramas.entries()){
      assert.equal(a.length,64);
      const compras=a.reduce((s,v,k)=>s+v*total[k],0);
      assert.ok(Math.abs(total[i]-compras-Number(i===j))<1e-11);
    }
    if(rama.id==="20")assert.deepEqual(efectos.map(e=>(e[1]*10).toFixed(3)),["18.768","5.169","2.616","57.683"]);
    if(rama.id==="55")assert.equal((efectos[3][1]*10).toFixed(2),"184.32");
  }
});
