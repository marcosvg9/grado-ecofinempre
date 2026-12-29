export const baseTaller={anticipacion:[0,0],incertidumbre:[2000,0,0]};
export const opcionesTaller={
  anticipacion:[{0:"Sin anticipación",500:"+500 dólares",1500:"+1.500 dólares",2000:"+2.000 dólares"},{0:"Todas las personas",10:"Omitir el 10 % superior",20:"Omitir el 20 % superior"}],
  incertidumbre:[{1999:"API de 1999",2000:"API de 2000"},{0:"Peso de diseño",1:"Calibrado por tipo"},{0:"2024T2",1:"2024T3"}]
};
export function validaTaller(id,x){
  const v=x.split("|"),o=opcionesTaller[id];
  return o?.length===v.length&&v.every((s,i)=>Object.hasOwn(o[i],s));
}
