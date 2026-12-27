export const gases=["Todos los GEI","CO₂","Metano","Óxido nitroso","Otros GEI"];
export const recortes=[5,10,20,30,50], precios=[0,50,100];
export function reducir(filas,i,j,r,p){
  const total=filas.at(-1).valores[0], base=filas[i].valores[j];
  const ahorro=base*r/100;
  return {base,ahorro,resto:total-ahorro,impacto:100*ahorro/total,valor:ahorro*p/1000};
}
export const hipotesis=["Central","Fecundidad alta","Fecundidad baja","Saldo migratorio alto",
  "Saldo migratorio bajo","Fecundidad y saldo altos","Fecundidad y saldo bajos","Saldo migratorio nulo"];
export function proyectar(filas,i,j){
  const {anno,valores:v}=filas[i], base=filas[0].valores[j], n=anno-filas[0].anno;
  const poblacion=v[j],brecha=poblacion-v[0];
  return {poblacion,brecha,porcentaje:100*brecha/v[0],crecimiento:n?100*((poblacion/base)**(1/n)-1):null,
    alta:v[5]-v[1]-v[3]+v[0],baja:v[6]-v[2]-v[4]+v[0]};
}
export const variables=["PIB en volumen","Horas trabajadas","PIB por hora (aprox.)"];
export const periodosCN=["2024–2025","2024","2025"];
const productividad=(y,h)=>100*(y-h)/(100+h);
export function revisar(filas,j,k){
  const datos=filas.filter(f=>!k || f.trimestre.endsWith(String(23+k))).map(({trimestre,valores:[y,z,h,g]})=>{
    const a=[y,h,productividad(y,h)][j],b=[z,g,productividad(z,g)][j];
    const cambio=+(b-a).toFixed(12);
    return {trimestre,a,b,cambio};
  });
  const media=fn=>datos.reduce((s,f)=>s+fn(f.cambio),0)/datos.length;
  return {datos,rm:media(x=>x),ram:media(Math.abs),recm:Math.sqrt(media(x=>x*x)),
    suben:datos.filter(f=>f.cambio>0).length,bajan:datos.filter(f=>f.cambio<0).length};
}
