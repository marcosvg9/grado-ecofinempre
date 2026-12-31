export const informe="https://www.santander.com/content/dam/santander-com/en/documentos/otra-informacion-relevante/2026/02/hr-2026-02-25-2025-pillar-3-disclosures-report-en.pdf";
export const km1=["Santander · Pilar 3 de 2025",informe+"#page=14","Tabla 1, KM1. Compara los importes de diciembre y la nota sobre la media de doce meses del LCR."];
export const cr6=["Santander · Crédito minorista",informe+"#page=97","Tabla 28, CR6, páginas 97, 99 y 100. Lee EAD, PD media, LGD media y pérdida esperada por banda sin sumar los desgloses."];
export const basilea=["Basilea · CRE35","https://www.bis.org/committees/bcbs/basel-framework/standard/cre/35/inforce/2019-12-15/published/2019-12-15","Distingue la tasa de pérdida esperada de su importe y del tratamiento de los activos ya en incumplimiento."];
export const cobertura=["Basilea · LCR40","https://www.bis.org/committees/bcbs/basel-framework/standard/lcr/40/inforce/2019-12-15/published/2023-03-30","Revisa el límite general a las entradas en el horizonte de treinta días."];
export const eba=["EBA · Ejercicio europeo de 2025","https://www.eba.europa.eu/publications-and-media/press-releases/eba-publishes-results-its-2025-eu-wide-stress-test","Separa el escenario hipotético a tres años de las observaciones históricas."];
export const nike=["NIKE · Balance consolidado","https://www.sec.gov/Archives/edgar/data/320187/000032018725000047/R5.htm","Cierre de mayo de 2025 en millones de dólares. Reconstruye los pasivos por diferencia."];
export const balance={capital:84739,apr:629430,liquidos:299005,salidas:281191,entradas:77400,neto:203792,asf:1217021,rsf:968518};
export const segmentos=["Garantía residencial","Crédito renovable cualificado","Otro minorista"];
export const bandas=["0–0,15","0,15–0,25","0,25–0,50","0,50–0,75","0,75–2,50","2,50–10","10–100"];
// CR6 · 2025. Siete bandas principales por cartera. Se excluyen impagos, subtotales y líneas de memoria.
// Millones de euros, PD y LGD en porcentaje, EL publicada en millones.
export const carteras=[
  [[34272,.09,25.62,9],[21268,.22,22.28,13],[75460,.37,13.07,41],[81319,.61,11.30,60],
   [47089,1.38,13.46,91],[12721,4.09,14.04,82],[4039,32.78,13,179]],
  [[3358,.09,74.83,2],[2810,.20,95.26,6],[289,.35,74.57,1],[579,.63,85.98,3],
   [1636,1.29,83.69,18],[1337,4.66,81.18,55],[646,28.41,85.21,175]],
  [[2864,.09,37.16,1],[5531,.21,29.48,3],[6494,.38,38.63,9],[9889,.64,40.29,25],
   [17792,1.45,44.22,111],[8336,4.56,48.22,183],[2831,32.31,45.93,429]]
];
export const suma=a=>a.reduce((s,x)=>s+x,0);
export const perdida=([ead,p,l],factor=1,puntos=0)=>ead*Math.min(100,p*factor)*Math.min(100,l+puntos)/10000;
export const ratio=(capital,apr)=>100*capital/apr;
export const netas=(salidas,entradas)=>salidas-Math.min(.75*salidas,entradas);
export const lcr=(h,s,i)=>100*h/netas(s,i);
export const objetivo=12;
export function tension([factor,puntos,crecimiento,fuga,recorte]){
  const b=balance;
  const filas=carteras.map((grupo,i)=>{
    const inicial=suma(grupo.map(f=>perdida(f)));
    const final=suma(grupo.map(f=>perdida(f,factor,puntos)));
    return {nombre:segmentos[i],ead:suma(grupo.map(f=>f[0])),publicada:suma(grupo.map(f=>f[3])),inicial,final,extra:final-inicial};
  });
  const inicial=suma(filas.map(f=>f.inicial)),final=suma(filas.map(f=>f.final)),extra=final-inicial;
  const k=b.capital-extra,apr=b.apr*(1+crecimiento/100),cet=ratio(k,apr);
  const h=b.liquidos*(1-recorte/100),s=b.salidas*(1+fuga/100),neto=netas(s,b.entradas),liq=lcr(h,s,b.entradas);
  const margen=k-objetivo*apr/100,caja=h-neto;
  const maxApr=100*(k/(objetivo*b.apr/100)-1),maxFuga=100*((h+b.entradas)/b.salidas-1);
  const vector=[inicial,final,extra,k,apr,cet,margen,h,s,neto,liq,caja,maxApr,maxFuga,...filas.map(f=>f.extra)];
  return {filas,inicial,final,extra,k,apr,cet,margen,h,s,neto,liq,caja,maxApr,maxFuga,vector};
}

// Integral de la normal estándar en el dominio de las prácticas.
function normal(x){
  const paso=x/240;
  let s=1+Math.exp(-x*x/2);
  for(let i=1;i<240;i++)s+=(i%2?4:2)*Math.exp(-.5*(i*paso)**2);
  return .5+paso*s/(3*Math.sqrt(2*Math.PI));
}
export const activo=36579,deuda=activo-13213;
export function merton(vol,caida){
  const v=activo*(1-caida/100),sigma=vol/100;
  const distancia=drift=>(Math.log(v/deuda)+drift-sigma**2/2)/sigma;
  const dd=distancia(.06),d2=distancia(.03);
  return {v,dd,p:100*normal(-dd),q:100*normal(-d2),equity:v*normal(d2+sigma)-deuda*Math.exp(-.03)*normal(d2)};
}
export const choques=[0,10,25];
export const descuentos=[0,10,20];
export const ejemplos=[
  {min:1,max:8,inicio:2,calcular:(g,x)=>{
    const f=carteras[g][5],p=perdida(f,x);
    return [p,p-perdida(f)];}},
  {min:12,max:60,inicio:30,calcular:(g,x)=>{
    const {p,q,dd,equity}=merton(x,choques[g]);return [p,q,dd,equity];}},
  {min:0,max:65,inicio:20,calcular:(g,x)=>{
    const h=balance.liquidos*(1-descuentos[g]/100),s=balance.salidas*(1+x/100);
    return [lcr(h,s,balance.entradas),h-netas(s,balance.entradas)];}},
  {min:0,max:30,inicio:10,calcular:(g,x)=>{
    const k=balance.capital-g*4000,apr=balance.apr*(1+x/100);
    return [ratio(k,apr),k-objetivo*apr/100];}}
];
