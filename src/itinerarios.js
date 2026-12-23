import {nivelDe, fechaLocal} from "./practica.js";

// Cada objetivo enlaza tres parejas de fundamento y aplicación.
// El diagnóstico orienta la práctica y mantiene intacto el historial real.
export const ITINERARIOS = [
  {id:"empresa",titulo:"Microeconomía y empresa",meta:"Precios, poder de mercado y costes de personal",
    tramos:[["1.01","1.02"],["2.06","2.07"],["5.02","5.14"]]},
  {id:"macro",titulo:"Macroeconomía y empleo",meta:"Demanda, crecimiento y productividad",
    tramos:[["3.04","3.05"],["2.04","3.09"],["1.07","10.09"]]},
  {id:"mercados",titulo:"Finanzas y mercados",meta:"Inversión, renta fija y diversificación",
    tramos:[["7.01","7.03"],["7.02","8.02"],["4.02","8.05"]]},
  {id:"cntr",titulo:"Contabilidad nacional y series",meta:"Remuneración, Denton y previsiones coherentes",
    tramos:[["12.03","13.04"],["15.01","15.09"],["16.02","16.04"]]},
  {id:"datos",titulo:"Protección de datos estadísticos",meta:"Integridad, procedencia y confidencialidad",
    tramos:[[null,"19.01"],["19.01","19.02"],["19.02","19.03"]]},
];
export const porItinerario = Object.fromEntries(ITINERARIOS.map(r=>[r.id,r]));
export const nivelInicial = n => n<3?"Fundamentos":n<5?"Aplicación":"Profundización";

export function pruebaDeNivel(ruta,banco,azar=Math.random){
  const seleccion=[];
  for(const [,id] of ruta.tramos){
    const disponibles=banco.filter(p=>p.codigo===id && p.opciones);
    if(disponibles.length<2)throw new Error("Faltan preguntas en "+id);
    for(let i=0;i<2;i++){
      const indice=Math.floor(azar()*disponibles.length);
      seleccion.push(disponibles.splice(indice,1)[0]);
    }
  }
  return seleccion;
}
export function evaluar(preguntas,respuestas){
  const puntos=[0,0,0];
  preguntas.forEach((p,i)=>{ if(p.correcta===respuestas[i]) puntos[Math.floor(i/2)]++; });
  return {puntos,fecha:fechaLocal()};
}

export function pasosDeRuta(ruta,resultado,estudiados,historial,hoy=fechaLocal()){
  const pasos=[], vistos=new Set();
  const agregar=(codigo,tipo,motivo)=>{
    if(!codigo||vistos.has(tipo+codigo))return;
    if(tipo==="ficha" && estudiados[codigo])return;
    vistos.add(tipo+codigo);
    pasos.push({codigo,tipo,motivo});
  };
  const temas=ruta.tramos.map(([base,id],i)=>({
    base,id,puntos:resultado.puntos[i],nivel:nivelDe(historial[id],hoy),
  }));
  temas.sort((a,b)=>a.puntos-b.puntos);
  for(const {base,id,puntos,nivel} of temas){
    if(nivel==="Dominado" || nivel==="Aplicado")continue;
    if(nivel==="Comprobar"){agregar(id,"laboratorio","Confirma el dominio");continue;}
    if(puntos===0)agregar(base,"ficha","Repasa la base");
    if(puntos<2 || nivel!=="Pendiente")agregar(id,"ficha","Revisa el ejemplo");
    agregar(id,"laboratorio",nivel==="Pendiente"?"Prueba sin pistas":"Vuelve a intentarlo");
  }
  return pasos;
}
