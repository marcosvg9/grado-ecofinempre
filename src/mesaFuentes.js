export const etapas=["Cobertura","Octubre","Diciembre","Comité","Informe"];
export const iniciar=()=>({fase:0,unidad:"",coste:"",peso:50,motivo:"",cambio:"",revision:"",brecha:"",respuesta:"",defensa:"",rubrica:"000"});
const campos=[["unidad","coste"],["peso","motivo"],["cambio","revision"],["brecha","respuesta","defensa","rubrica"],[]];
export const numero=v=>/^[+−-]?\d{1,3}([,.]\d{1,5})?$/.test(v)?Number(v.replace(",",".").replace("−","-")):NaN;
export function completo(x,j=x.fase){
  return [!!x.unidad&&!!x.coste,!!x.motivo.trim(),Number.isFinite(numero(x.cambio))&&!!x.revision.trim(),
    Number.isFinite(numero(x.brecha))&&!!x.respuesta&&!!x.defensa.trim()&&x.rubrica==="111",false][j];
}
export function valido(s){
  if(typeof s!=="string"||s.length>30000)return false;
  try{
    const x=JSON.parse(s),base=iniciar();
    return Number.isInteger(x.fase)&&x.fase>=0&&x.fase<etapas.length&&Object.keys(x).length===Object.keys(base).length&&
      campos.every((grupo,i)=>grupo.every(k=>(i<=x.fase||x[k]===base[k])&&(k==="peso"||
        typeof x[k]==="string"&&x[k].length<=(["brecha","cambio"].includes(k)?10:1600))))&&
      Number.isInteger(x.peso)&&x.peso>=0&&x.peso<=100&&x.peso%5===0&&
      ["","personas","puestos","etc"].includes(x.unidad)&&["","salarial","laboral","hora"].includes(x.coste)&&
      ["","fraude","puente","error"].includes(x.respuesta)&&/^[01]{3}$/.test(x.rubrica)&&
      campos.slice(0,x.fase).every((_,j)=>completo(x,j));
  }catch{return false;}
}
export function editar(x,k,v){
  if(k==="fijar")return completo(x)?{...x,fase:x.fase+1}:x;
  if(!campos[x.fase].includes(k))return x;
  const r={...x,[k]:v};
  return valido(JSON.stringify(r))?r:x;
}
