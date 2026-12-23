// Tablas de datos locales con etiquetas fijas. El separador es compatible con la coma decimal.
export function textoCSV(filas,salto="\r\n"){
  function campo(x){
    if(typeof x==="number")return String(+x.toFixed(9)).replace(".",",");
    const s=String(x);
    return /[;"\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;
  }
  return "\ufeff"+filas.map(f=>f.map(campo).join(";")).join(salto)+salto;
}
