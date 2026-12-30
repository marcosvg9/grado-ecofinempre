// Se valida el estado sin importar los ficheros estadísticos en el arranque.
export const fases=["Depurar","Ajustar","Estimar","Revisar","Comunicar","Informe"];
export const expediente=()=>({fase:0,duplicado:"",modo:"",motivo:"",d1:"",tasa:"",dictamen:"",revision:"",causa:"",nota:"",firma:"000"});

const abiertos=[
  ["duplicado"],["modo","motivo"],["d1","tasa","dictamen"],["revision","causa"],["nota","firma"],[]
];
const tasa=s=>/^[+−-]?\d{1,3}([,.]\d{1,6})?$/.test(s);
export function listo(x,j=x.fase){
  return [x.duplicado==="retirar",x.modo!==""&&!!x.motivo.trim(),
    /^\d{1,7}$/.test(x.d1)&&tasa(x.tasa)&&!!x.dictamen.trim(),
    tasa(x.revision)&&x.causa!=="",!!x.nota.trim()&&x.firma==="111",false][j];
}
export function validarExpediente(texto){
  if(typeof texto!=="string"||texto.length>24000)return false;
  try{
    const x=JSON.parse(texto),base=expediente();
    return Number.isInteger(x.fase)&&x.fase>=0&&x.fase<=5&&Object.keys(x).length===Object.keys(base).length&&
      abiertos.every((campos,j)=>campos.every(k=>typeof x[k]==="string"&&x[k].length<=1200&&(j<=x.fase||x[k]===base[k])))&&
      ["","retirar","sumar","eliminar"].includes(x.duplicado)&&["","salarios","horas","plantilla"].includes(x.causa)&&
      /^(|[0-5])$/.test(x.modo)&&/^[01]{3}$/.test(x.firma)&&x.d1.length<=7&&x.tasa.length<=11&&x.revision.length<=11&&
      Array.from({length:x.fase},(_,j)=>listo(x,j)).every(Boolean);
  }catch{return false;}
}
export function editarExpediente(x,k,v){
  if(k==="cerrar")return listo(x)?{...x,fase:x.fase+1}:x;
  if(!abiertos[x.fase].includes(k))return x;
  const r={...x,[k]:v};
  return validarExpediente(JSON.stringify(r))?r:x;
}
