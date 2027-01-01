const clave="grado.lectura.v1";
export const tonos=["Papel","Sepia","Noche"];
export const cuerpos=["Auto",17,20,23];
export const escalas=[100,125,150,175,200,250,300];

export function opcionesLectura(v){
  return {
    tono:tonos.includes(v?.tono)?v.tono:"Papel",
    cuerpo:cuerpos.includes(v?.cuerpo)?v.cuerpo:"Auto",
    libro:v?.libro!==false
  };
}
export function recuperarLectura(codigo,total){
  try{
    const v=JSON.parse(localStorage.getItem(clave));
    const i=Number(localStorage.getItem(clave+"."+codigo));
    return {opciones:opcionesLectura(v),marca:Number.isInteger(i)&&i>0&&i<total?i:null};
  }catch{return {opciones:opcionesLectura(),marca:null};}
}
export function guardarLectura(codigo,opciones,indice){
  try{
    localStorage.setItem(clave,JSON.stringify(opcionesLectura(opciones)));
    if(indice>=0)localStorage.setItem(clave+"."+codigo,String(indice));
  }catch{/* La ficha sigue disponible si el navegador restringe el almacenamiento. */}
}
// Un apartado breve al pie también se debe poder alcanzar.
export function ubicacion(top,limite,alFinal){
  if(alFinal)return top.length-1;
  return top.findLastIndex(y=>y<=limite);
}

export function zoomInicial(ancho){
  return ancho<420?175:ancho<640?150:100;
}
export function centroNuevo(desde,visible,longitud,nuevaLongitud){
  if(longitud<=visible)return Math.max(0,(nuevaLongitud-visible)/2);
  return Math.max(0,(desde+visible/2)*nuevaLongitud/longitud-visible/2);
}
