import {TEMAS} from "../datos/temario.js";

export function unidad(codigo,t){
  const tema=TEMAS.find(x=>x.codigo===codigo);
  const siguiente=TEMAS.find(x=>x.bloque===tema.bloque&&x.idx===tema.idx+1);
  const s=t.seminario;
  const parte=(titulo,tipo,items)=>({titulo,contenido:[{tipo,items}]});
  return {
    codigo,titulo:t.titulo,nivel:tema.n,bloque:tema.bloqueNombre,
    tiempo:s ? (s.proyecto ? "90–120 min" : "60–80 min") : "35–50 min",nucleo:t.nucleo,requiere:t.requiere,
    abre:siguiente?siguiente.codigo+" "+siguiente.t:"Caso con datos reales y examen del bloque",
    secciones:[
      parte("Desarrollo","parrafos",s ? ["**Objetivo del seminario.** "+s.objetivo,...t.texto] : t.texto),
      ...(s ? [{...parte(s.titulo,"parrafos",s.modelo),atajo:"Modelo"}] : []),
      parte("Ejemplo resuelto · "+t.caso,"pasos",t.pasos),
      ...(s ? [
        {...parte(s.aplicacion,"pasos",s.analisis),atajo:"Aplicación"},
        {titulo:"Taller de cálculo",atajo:"Practicar",contenido:[{tipo:"seminario",casos:s.casos}]},
        ...(s.proyecto ? [s.proyecto] : []),
      ] : []),
      parte("Errores típicos","acordeon",t.errores.map(([t,d])=>({t,d}))),
      {titulo:t.tituloPuente||"Puente con la contabilidad nacional",contenido:[{tipo:"destacado",parrafos:[t.puente]}]},
      {...parte("Compruébate","preguntas",t.preguntas.map(([q,a])=>({q,a}))),...(s ? {atajo:"Autoevaluación"} : {})},
      parte("Test","test",t.test.map(([q,correcta,...opciones])=>({
        q,correcta,opciones:opciones.map(par=>par[0]),porque:opciones.map(par=>par[1]),
      }))),
      parte("Para profundizar","fuentes",t.fuentes.map(([ref,url,nota])=>({ref,url,nota})))
    ]
  };
}
