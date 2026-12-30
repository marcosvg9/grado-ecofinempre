import {numero} from "./mesaFuentes.js";
export const nuevaMesa=()=>({fase:0,t:"2026T3",salto:"",criterio:"",peso:100,justifica:"",rama:"",composicion:"",nota:""});
const abiertos=[["t","salto","criterio"],["peso","justifica"],["rama","composicion","nota"],[]];
export function listo(x,j=x.fase){
  return [!!x.criterio&&Number.isFinite(numero(x.salto)),!!x.justifica.trim(),
    !!x.rama&&Number.isFinite(numero(x.composicion))&&!!x.nota.trim(),false][j];
}
export function validarMesa(s){
  if(typeof s!=="string"||s.length>24000)return false;
  try{
    const x=JSON.parse(s),base=nuevaMesa();
    return Number.isInteger(x.fase)&&x.fase>=0&&x.fase<4&&Object.keys(x).length===Object.keys(base).length&&
      abiertos.every((grupo,i)=>grupo.every(k=>(i<=x.fase||x[k]===base[k])&&(k==="peso"||
        typeof x[k]==="string"&&x[k].length<=(["salto","composicion"].includes(k)?10:1600))))&&
      Number.isInteger(x.peso)&&x.peso>=0&&x.peso<=100&&x.peso%5===0&&
      /^2026T[123]$/.test(x.t)&&["","igual","agrupar","ignorar"].includes(x.criterio)&&
      ["","A","B-E","F","G-I","J","K","L","M-N","O-Q","R-T"].includes(x.rama)&&
      abiertos.slice(0,x.fase).every((_,j)=>listo(x,j));
  }catch{return false;}
}
export function paso(x,k,v){
  if(k==="fijar")return listo(x)?{...x,fase:x.fase+1}:x;
  if(!abiertos[x.fase].includes(k))return x;
  const r=k==="t"&&v!==x.t?{...nuevaMesa(),t:v}:{...x,[k]:v};
  return validarMesa(JSON.stringify(r))?r:x;
}
