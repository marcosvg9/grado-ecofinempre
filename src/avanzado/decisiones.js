import {TEMAS} from "../datos/temario.js";
import {unidad} from "./unidad.js";
import {seminario,integrar} from "./seminarioNumerico.js";

export const ine=tabla=>({ref:"INE · Tabla "+tabla,url:"https://www.ine.es/jaxiT3/Tabla.htm?t="+tabla});
export const inditex={ref:"Inditex · Resultados del ejercicio 2024",url:"https://www.inditex.com/itxcomweb/api/media/16843322-c524-4f36-b84f-133989e4e569/INDITEXFullYear2024Results.pdf?t=1741760450878"};

// Se conserva el mismo caso al pasar del seminario al examen o al código descargable.
export function decision(codigo,t){
  const tema=TEMAS.find(x=>x.codigo===codigo);
  const f=unidad(codigo,{...t,titulo:tema.t,nucleo:tema.k});
  f.tiempo="90–120 min";
  f.secciones.splice(1,0,{titulo:t.metodo,atajo:"Modelo",contenido:[{tipo:"parrafos",items:t.modelo}]});
  const m=seminario(t.taller,t.marco,t.pregunta,t.respuesta,t.datos,t.entradas,t.salidas,t.formulas,t.calcular);
  if(t.replica)m.archivos=t.replica(m.archivos.csv);
  const [control,unidadControl,min,max,interpretar]=t.control;
  m.escenarios=t.datos.filas.map(([nombre,inicio,...fijos],i)=>({
    caso:nombre,esSEC:true,control,unidad:unidadControl,min,max,inicio,etiquetas:m.etiquetas,
    texto:m.casos[i].enunciado+" "+t.experimento,
    calcular:x=>t.calcular(x,...fijos),
    interpretar:x=>interpretar(...t.calcular(x,...fijos),x,...fijos)
  }));
  m.modeloSEC=m.escenarios[0];
  const resultado=integrar(f,{[codigo]:m});
  const j=resultado.secciones.findIndex(s=>s.titulo==="Errores típicos");
  resultado.secciones.splice(j,0,{titulo:"Decisión profesional",contenido:[
    {tipo:"parrafos",items:[t.encargo]},
    {tipo:"acordeon",items:[{t:"Contrasta tu recomendación",d:t.dictamen}]}
  ]});
  return resultado;
}
