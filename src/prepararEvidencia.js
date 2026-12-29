import {talleres,etiquetas} from "./talleresInvestigacion.js";
import {taller} from "./contrastes.js";
import {temasTFG} from "./lineasTFG.js";
import {analizar} from "./analisisTFG.js";
import {referencias} from "./calidadTFG.js";
import {expedientes} from "./avanzado/expedientes.js";
import {ejercicios,archivo} from "./avanzado/mesaPIB.js";
import {nueva} from "./evidencias.js";

const textoTabla=filas=>filas.map(f=>f.map(s=>String(s).replaceAll("; ",", ").replaceAll(";",",")).join(";")).join("\n");
export function prepararEvidencia(trabajo,estado){
  const {clave,titulo,fuente}=trabajo;
  const [grupo,id,periodo]=clave.split("/");
  const p={...nueva(titulo),datos:fuente||""};
  const opciones=[];
  const proponer=(k,label,v)=>{
    if(v?.trim())opciones.push({k,label,v});
  };
  if(grupo==="tfg"){
    const c=temasTFG[id],t=estado.tfg?.[id];
    p.pregunta=c.titulo;
    p.datos=[c.fuente,...c.fuentes.map(x=>x[1])].join("\n");
    p.metodo=c.metodo;
    if(t?.apertura){
      const a=analizar(id),b=analizar(id,true);
      p.tabla=textoTabla([["Indicador",...c.opciones],...c.medidas.map((m,i)=>[m,a.valores[i].toFixed(9),b.valores[i].toFixed(9)])]);
      p.anexo=id;
    }
    proponer("pregunta","Pregunta entregada",t?.entregas[0]?.texto);
    proponer("metodo","Método entregado",t?.entregas[2]?.texto);
    proponer("sensibilidad","Resultados y sensibilidad entregados",t?.entregas[3]?.texto);
    proponer("limite","Limitaciones entregadas",t?.entregas[4]?.texto);
    proponer("referencias","Referencias completas",referencias(t?.citas));
  }else if(grupo==="proyectos"){
    const t=estado.proyectos[clave.slice(10)],pib=id==="pib";
    const e=expedientes[id];
    if(pib){
      const d=archivo.find(f=>f.periodo===periodo);
      p.datos+=" · "+periodo+" · "+d.fechaAvance+" / "+d.fechaPosterior;
      p.pregunta="¿Cuánto cambia la estimación del PIB de "+periodo+" entre las dos publicaciones?";
    }else{
      p.pregunta=e.encargo;
      p.datos=[e.descripcion,...e.fuentes.map(x=>x.join(" · "))].join("\n");
      p.metodo=e.guia;
    }
    if(t&&(pib?t.paso===3:t.fase===2)){
      proponer("tabla","Mis cálculos entregados",textoTabla([["Medida","Mi cálculo"],...(pib?ejercicios:e.ejercicios).map(([m],i)=>[m,t.valores[i]])]));
      proponer("conclusion","Dictamen entregado",t.nota);
    }
  }else if(grupo==="investigacion"&&Object.hasOwn(talleres,id)){
    const c=talleres[id],modelo=estado.borradores?.["inv-"+id+"-modelo"];
    const r=taller(id,modelo?.split("|").map(Number));
    p.pregunta=c.encargo;
    p.datos=[c.referencia,...c.fuentes.map(x=>x[1]),...(r.urls||[])].filter((x,i,a)=>a.indexOf(x)===i).join("\n");
    p.metodo=r.metodo+". "+c.diccionario;
    p.tabla=textoTabla([["Indicador","Resultado"],...etiquetas[id].map((k,i)=>[k,r.valores[i].toFixed(6)])]);
    proponer("conclusion","Interpretación del cuaderno",estado.borradores?.["inv-"+id+"-nota1"]);
    proponer("sensibilidad","Extensión del cuaderno",estado.borradores?.["inv-"+id+"-nota2"]);
  }else if(grupo==="integradores"){
    proponer("conclusion","Informe del último examen cerrado",estado.integradores?.[id]?.historial[0]?.informe);
  }else if(grupo==="recorridos"){
    const cerradas=estado.recorridos[id].etapas.filter(e=>e.cierre);
    proponer("conclusion","Última etapa cerrada",cerradas.at(-1)?.texto);
    proponer("sensibilidad","Revisión de la etapa",cerradas.at(-1)?.revision);
  }
  return {p,opciones};
}
