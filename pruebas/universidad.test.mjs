import test from "node:test";
import assert from "node:assert/strict";
import {modelos} from "../src/avanzado/escenariosUniversidad.js";
import {replicas} from "../src/avanzado/replicasUniversidad.js";
import {corregir} from "../src/avanzado/correccion.js";
import {TEMAS} from "../src/datos/temario.js";

const soluciones={
  "2.13":[64,4,36,40,.4,499.6],
  "2.14":[1.5,24,-2.5,5,1,6],
  "3.12":[100,20,90,10,100,100],
  "3.13":[4,2,-.4,-.1,.8,.2],
  "4.11":[40,4.90,8,2,38.78,2.84],
  "4.12":[12.8,2.23,19.95,19.15,-14.16,.54],
  "10.15":[1987,2065,37800,90,102.56,446.45],
  "12.11":[55,15,35,30,27,3.88],
  "13.11":[6.03,1.03,828,750,1.08,.3]
};
for(const [codigo,clave] of Object.entries(soluciones)){
  test(codigo+" · enlace, corrección, descargas y evaluación",async()=>{
    const {default:f}=await import("../src/datos/fichas/f"+codigo.replace(".","-")+".js");
    assert.equal(TEMAS.find(t=>t.codigo===codigo).t,f.titulo);
    const contenido=f.secciones.flatMap(s=>s.contenido);
    const ver=tipo=>contenido.find(b=>b.tipo===tipo);
    assert.equal(ver("escenarioCuentas").nombre,codigo);
    assert.equal(ver("test").items.length,4);
    assert.equal(ver("preguntas").items.length,4);
    assert.equal(ver("seminario").casos.length,3);
    const campos=ver("seminario").casos.flatMap(c=>c.campos);
    assert.equal(campos.length,clave.length);
    campos.forEach(([,v],i)=>assert.equal(corregir(clave[i].toFixed(2).replace(".",","),v),"acierto"));
    const {archivos}=ver("replica");
    assert.equal(archivos,replicas[codigo]);
    for(const k of ["py","R"])assert.ok(archivos[k].includes(archivos.csv.trim()));
  });
}

test("Cada control conserva la identidad económica de su modelo en todo el recorrido",()=>{
  const cerca=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+" y "+b);
  for(const [codigo,{min,max,calcular,etiquetas}] of Object.entries(modelos)){
    for(let x=min;x<=max;x++){
      const valores=calcular(x);
      assert.equal(valores.length,etiquetas.length);
      assert.ok(valores.every(Number.isFinite));
      const [a,b,c,d]=valores;
      switch(codigo){
        case "2.13": cerca(a+c,100);assert.ok(c>=b-1e-10);break;
        case "2.14": cerca(a*x/100+b,c);cerca(c,0);break;
        case "3.12": cerca(a+b,100);cerca(a,(132+b*(1+x/100))/(1+x/100));assert.ok(c<=100);break;
        case "3.13": cerca(a,-c);cerca(b,1+a/4);cerca(c,b*x/100+.5*a);break;
        case "4.11": assert.ok(b>=0);assert.equal(b===0,x===40);break;
        case "4.12": cerca(a/(100-a),2*x/(100-x));cerca(a-x,b);break;
        case "10.15": cerca(400*b,1000*c);cerca(a-1000,x);break;
        case "12.11": cerca(a+c+d,0);cerca(b,c);break;
        case "13.11": cerca(b-a,1000);cerca(b-c,120);break;
        default: assert.fail(codigo);
      }
    }
  }
});
