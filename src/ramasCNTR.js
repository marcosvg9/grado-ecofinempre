import muestra from "./datos/ramasCNTR.js";
export const ramas=[
  ["A","Agricultura, ganadería y pesca","A"],
  ["B-E","Industria","BCDE"],
  ["F","Construcción","F"],
  ["G-I","Comercio, transporte y hostelería","GHI"],
  ["J","Información y comunicaciones","J"],
  ["K","Finanzas y seguros","K"],
  ["L","Inmobiliarias","L"],
  ["M-N","Actividades profesionales y administrativas","MN"],
  ["O-Q","Administración, educación y sanidad","OPQ"],
  ["R-T","Actividades artísticas y otros servicios","RST"]
];
const suma=a=>a.reduce((s,v)=>s+v,0);
const tasa=(b,a)=>100*(b/a-1);
const pos=c=>c.charCodeAt(0)-65;
export const periodos=muestra.slice(-3).map(f=>f.t);
export const opciones=["G","J","K","L","M-N","O-Q","S"];
const nuevos=["G","JK","L","M","NO","PQR","T"];
const viejos=["G","J","K","L","MN","OPQ","S"];
const sumar=(serie,letras)=>suma([...letras].map(c=>serie[pos(c)]));
function corte(t){
  if(!periodos.includes(t))throw Error("Falta la doble codificación");
  return muestra.findIndex(f=>f.t===t);
}
export function enlace(t){
  const i=corte(t),a=muestra[i-4],b=muestra[i];
  return opciones.map((id,j)=>{
    const base=sumar(a.epa,viejos[j]),actual=sumar(b.epa,viejos[j]),nueva=sumar(b.nueva,nuevos[j]);
    const g=tasa(actual,base),mixta=tasa(nueva,base);
    return {id,destino:[...nuevos[j]].join("+"),base,actual,nueva,g,mixta,salto:mixta-g,cociente:actual/nueva};
  });
}
function calcular(i,peso){
  const b=muestra[i],a=muestra[i-4],prev=muestra[i-1],prev0=muestra[i-5];
  const medio0=a.total/a.empleo;
  const filas=ramas.map(([id,nombre,letras],j)=>{
    const personas=sumar(b.epa,letras),base=sumar(a.epa,letras),empleo=tasa(personas,base);
    const secciones=[...letras].filter(c=>c!=="A"&&c!=="T").map(c=>{
      const k=pos(c),v0=a.etcl[k-1],v1=b.etcl[k-1];
      return {c,n:a.epa[k],v0,v1};
    });
    const gasto=x=>suma(secciones.map(z=>z.n*z[x]));
    const salarial=secciones.length?tasa(gasto("v1"),gasto("v0")):
      tasa(prev.d11[j]/prev.puestos[j],prev0.d11[j]/prev0.puestos[j]);
    const directa=empleo+salarial+empleo*salarial/100;
    const inercia=tasa(prev.d11[j],prev0.d11[j]);
    const prevista=(directa*peso+inercia*(100-peso))/100;
    const real=tasa(b.d11[j],a.d11[j]),w=a.d11[j]/a.total;
    const p0=a.puestos[j]/a.empleo,p1=b.puestos[j]/b.empleo;
    const m0=a.d11[j]/a.puestos[j],m1=b.d11[j]/b.puestos[j];
    const interno=100*(m1-m0)*(p0+p1)/(2*medio0);
    const mezcla=100*(p1-p0)*(m0+m1)/(2*medio0);
    return {id,nombre,letras,secciones,base,personas,empleo,salarial,directa,inercia,prevista,real,w,
      aporte:real*w,error:(real-prevista)*w,p0,p1,m0,m1,interno,mezcla};
  });
  const total=k=>suma(filas.map(f=>f[k]));
  const prevista=suma(filas.map(f=>f.prevista*f.w)),real=tasa(b.total,a.total);
  return {t:b.t,filas,prevista,real,brecha:real-prevista,millones:a.total*(1+prevista/100),
    medio:tasa(b.total/b.empleo,medio0),interno:total("interno"),mezcla:total("mezcla"),a,b};
}
export function escenario(t,peso){
  const i=corte(t);
  if(!Number.isInteger(peso)||peso<0||peso>100||peso%5)throw Error("Peso incorrecto");
  const historia=muestra.slice(5,i).map((_,j)=>calcular(j+5,peso));
  const mae=suma(historia.map(f=>Math.abs(f.brecha)))/historia.length;
  return {...calcular(i,peso),historia,mae,peso};
}

export function principal(filas){
  return filas.reduce((a,b)=>Math.abs(a.error)>=Math.abs(b.error)?a:b);
}
