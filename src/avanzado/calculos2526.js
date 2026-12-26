// Funciones puras. Las instantáneas de cada proyecto se cargan con su bloque.
const suma=xs=>xs.reduce((a,b)=>a+b,0);
export const periodos=["anual","diciembre"], reposiciones=[0,25,50,100], reservas=[0,1,3];
export function tension(datos,periodo,id,reposicion,dias){
  const flujos=datos.map(x=>x[periodo]);
  const total=suma(flujos),corte=datos.find(x=>x.id===id)[periodo];
  const hhi=suma(flujos.map(x=>(x/total)**2));
  const diario=total/(periodo==="anual"?365:31);
  const alternativa=corte*reposicion/100;
  const stock=Math.min(dias*diario,corte-alternativa);
  const falta=corte-alternativa-stock;
  return {total,hhi,efectivos:1/hhi,corte,alternativa,stock,falta,
    porcentaje:100*falta/total,diasMinimos:(corte-alternativa)/diario};
}

export const pesos=[20,60,100], ventanas=[100,200], niveles=[95,99];
export function kupiec(n,x,p){
  const termino=(k,prob)=>k===0?0:k*Math.log((k/n)/prob);
  return 2*(termino(x,p)+termino(n-x,1-p));
}
export function auditoria(datos,peso,ventana,nivel){
  const w=peso/100,p=(100-nivel)/100,k=Math.round(ventana*p);
  const perdidas=datos.slice(1).map((f,i)=>
    -100*(w*(f.dax/datos[i].dax-1)+(1-w)*(f.cac/datos[i].cac-1)));
  const filas=[];
  let x=0,racha=0,maxima=0;
  // Primera previsión en la sesión 1361, incluso al usar la ventana más corta.
  for(let i=200;i<perdidas.length;i++){
    const orden=perdidas.slice(i-ventana,i).sort((a,b)=>b-a);
    const umbral=orden[k],es=suma(orden.slice(0,k))/k;
    const perdida=perdidas[i],excepcion=Number(perdida>umbral);
    x+=excepcion;
    racha=excepcion?racha+1:0;
    maxima=Math.max(maxima,racha);
    filas.push({sesion:datos[i+1].sesion,perdida,umbral,es,excepcion});
  }
  return {filas,x,maxima,esperadas:filas.length*p,lr:kupiec(filas.length,x,p)};
}
