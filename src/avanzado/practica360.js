import {caso,proyecto} from "./temaAplicado.js";
import {fmt} from "./comun.js";

export function practica(id,variantes,archivos,texto){
  const casos=variantes.map(v=>{
    const resultados=v.calcular(v.inicio);
    return caso(v.caso,v.enunciado,v.etiquetas.map((e,j)=>[e,resultados[j],v.ayudas[j]]),
      v.pista,v.resolver(v.inicio),v.etiquetas.map((e,i)=>e+" = "+fmt(resultados[i])).join(" · ")+". "+v.interpretar(v.inicio));
  });
  return {casos,proyecto:proyecto(id,texto+" Los programas recorren las variantes 0, 1 y 2 y cada posición del control. Redondea solo al final.",
    variantes.map(v=>({...v,esSEC:true})),archivos,"practica")};
}
