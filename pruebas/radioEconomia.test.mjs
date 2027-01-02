import test from "node:test";
import assert from "node:assert/strict";
import {colecciones,radio,serieDe} from "../src/radioEconomia.js";
import {calcular} from "../src/multimedia.js";
import guiones from "../src/datos/guiones.js";
import {parsearRuta} from "../src/rutas.js";
import {validarProgreso} from "../src/almacen.js";
import {TEMAS} from "../src/datos/temario.js";

const valores=(id,a,b)=>calcular(id,[a,b]).datos.map(f=>f[1]);
test("Once parejas con ficha, ruta, escenas, aplicación y respaldo de la posición",()=>{
  const pistas=Object.values(colecciones).flatMap(c=>c.lista);
  assert.deepEqual(pistas,Object.keys(radio));
  for(const [serie,c] of Object.entries(colecciones)){
    assert.equal(c.lista.length,2);
    assert.deepEqual(parsearRuta("#/multimedia/"+serie),{vista:"multimedia",serie});
    for(const id of c.lista){
      assert.ok(TEMAS.some(f=>f.codigo===id));
      assert.equal(serieDe(id),serie);
      const f=radio[id],p=f.prueba;
      assert.ok(p.opciones[p.correcta]&&p.razon&&f.modelo&&f.clave);
      assert.equal(guiones[id].capitulos.length,c.capitulos||6);
      if(serie==="historia")assert.match(f.fuente[1],/^https:\/\/www.federalreservehistory.org\//);
    }
  }
  const podcast={listas:[{nombre:"Ampliación",pistas}],velocidad:1};
  const copia=validarProgreso(JSON.stringify({estudiados:{},podcast,medios:{"11.06":{pos:47.44}}}));
  assert.deepEqual(copia.estado.podcast,podcast);
  assert.equal(copia.estado.medios["11.06"].pos,47.44);
});
test("Cada combinación de controles conserva las identidades del episodio",()=>{
  const cerca=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
  let total=0;
  for(const [id,f] of Object.entries(radio)){
    const rango=([,min,max,paso])=>Array.from({length:1+Math.round((max-min)/paso)},(_,i)=>min+paso*i);
    for(const a of rango(f.controles[0]))for(const b of rango(f.controles[1])){
      const [x,y,z]=valores(id,a,b);
      assert.ok([x,y,z].every(Number.isFinite));
      if(id==="3.14")cerca((100+x)*(1+y/100),100+z);
      if(id==="3.16")cerca(x+y+z,0);
      if(id==="18.09")cerca(z+a,x+b);
      if(id==="3.11")cerca(z*y/100,103-b);
      if(id==="11.04")cerca(y*a/100,x);
      if(id==="11.06")cerca(y-100,z);
      if(id==="23.12"){cerca(x,b/2);cerca(y+x,a);cerca(z+b*b/2,a*a);}
      if(id==="4.03"){
        cerca(x,2-(a+b)/2);
        const v=[2-a,2-b,2-(a+b)/2,2-(a+b)/2];
        cerca(y,25*v.filter(d=>d>0).length);cerca(z,25*v.filter(d=>!d).length);
      }
      if(id==="4.15"){cerca(x+y,10+2*a);cerca(z*(x+y),100*x);}
      if(id==="20.06")cerca(y-x,z);
      if(id==="3.13")cerca(z,1+a+x+y);
      if(id==="23.03"){cerca(x,b-a);cerca(z,-0.8*y);}
      if(id==="26.03"){cerca(x,10);cerca(5*y,4*a+z);}
      if(id==="26.04"){cerca(x,a/5);cerca(y*a+z*(499-a),a*100);}
      if(id==="10.11"){cerca(y+2*x,2*a);cerca(45*z,y);}
      if(id==="20.10"){cerca(x*a,100000);cerca(y/a,b);cerca(z,y-100000);}
      if(id==="9.12"){cerca(x+7000,1000*a);cerca(y,b);cerca(z,y-x);}
      if(id==="7.09"){cerca(x,8-y);cerca(y,b*.08);cerca(z*(a-y),100*x);}
      if(id==="31.01"){cerca(x,2500/110);cerca(y,x*a*a);cerca(z,y/x/b);}
      if(id==="31.02"){cerca(x,100+a/2);cerca(y,100+b/2);cerca(z,y-x);}
      total++;
    }
  }
  console.log(total+" escenarios comprobados");
});
test("Las soluciones de los retos se reproducen con los controles",()=>{
  assert.equal(valores("3.14",103,101)[2],1);
  assert.equal(valores("3.16",2,70)[2],-60);
  assert.equal(valores("18.09",15,5)[2],80);
  assert.equal(valores("3.11",-2,5)[2],100);
  assert.equal(valores("11.04",5,25)[1],1500);
  assert.equal(valores("11.06",4,75)[1],100);
  assert.deepEqual(valores("23.12",2,3),[1.5,.5,-.5]);
  assert.deepEqual(valores("4.03",0,3),[.5,75,0]);
  assert.deepEqual(valores("4.03",0,4),[0,25,50]);
});
