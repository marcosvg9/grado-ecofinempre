import {serie,ramas} from "./datos/jerarquiaCNTR.js";

// Árbol didáctico. Los pesos solo generan el detalle que falta por debajo de A10.
const composicion=[
  [["A","A",1]], [["B-D","B",.05],["B-D","C",.78],["B-D","D",.12],["E","E",.05]],
  [["F","F",1]], [["G-H","G",.48],["G-H","H",.29],["I","I",.23]],
  [["J","J",1]],[["K","K",1]],[["L","L",1]],[["M","M",.55],["N","N",.45]],
  [["O-P","O",.35],["O-P","P",.30],["Q","Q",.35]],
  [["R-S","R",.4],["R-S","S",.4],["T","T",.2]]
];
export const cabecera="rama,a15,a10,periodo,indicador,previa,anual,total,meta_a10,tipo_a10,meta_a15,tipo_a15,fija";
export const tipos=["libre","blanda","exacta"];
const red=x=>+x.toFixed(7);
export function ejemplo({delta=500,compensa=true,a10="exacta",a15="blanda"}={}){
  const filas=[cabecera];
  composicion.forEach((hojas,j)=>hojas.forEach(([grupo,hoja,w],k)=>{
    serie.forEach(({t,y,h},q)=>{
      const anual=q%4?"":red(serie.slice(q,q+4).reduce((s,f)=>s+f.y[j],0)*w);
      const total=j||k?"":y.reduce((a,b)=>a+b)+(q===9?delta:q===11&&compensa?-delta:0);
      const control=j===8&&!k&&q===9;
      const meta=(tipo,v)=>control&&tipo!=="libre"?[red(v),tipo]:["",""];
      filas.push([hoja,grupo,ramas[j],t,red(h[j]*w),red(y[j]*w),anual,total,
        ...meta(a10,y[j]+.6*delta),...meta(a15,y[j]*.65+.48*delta),""].join(","));
    });
  }));
  return filas.join("\n");
}

function fallo(m){throw Error(m);}
function valor(s,fila,positivo=false){
  if(!/^(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:[eE][+-]?\d+)?$/.test(s))fallo("Fila "+fila+" · Importe ausente o inválido. Usa números sin separador de miles.");
  const x=Number(s.replace(",","."));
  if(x>1e10||(positivo&&x<=0))fallo("Fila "+fila+" · Revisa la escala y los indicadores. Las horas deben ser positivas.");
  return x;
}
function registrar(m,k,v,fila){
  if(m.has(k)&&m.get(k)!==v)fallo("Fila "+fila+" · Valores contradictorios para "+k+".");
  m.set(k,v);
}
export function leerPanel(csv){
  if(typeof csv!=="string"||csv.length>300000)fallo("El CSV debe ocupar como máximo 300.000 caracteres.");
  const filas=csv.replace(/^\uFEFF/,"").trim().split(/\r?\n/);
  const sep=filas[0].includes(";")?";":",";
  const partes=s=>s.split(sep).map(x=>x.trim().replace(/^"([^"]*)"$/,"$1"));
  if(partes(filas.shift()).join(",")!==cabecera)fallo("Cabecera incorrecta. Conserva las trece columnas de la plantilla en su orden original.");
  const asignacion=new Map(),padres=new Map(),datos=new Map(),metas=new Map(),fechas=new Set();
  filas.forEach((linea,i)=>{
    const fila=i+2,c=partes(linea);
    if(c.length!==13)fallo("Fila "+fila+" · Se esperan trece columnas.");
    const [rama,a15,a10,t,x,y,anual,total,m10,t10,m15,t15,fija]=c;
    for(const id of [rama,a15,a10])if(!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,23}$/.test(id))fallo("Fila "+fila+" · Código de rama o grupo inválido.");
    if(!/^[12]\d{3}T[1-4]$/.test(t))fallo("Fila "+fila+" · Usa un periodo como 2025T2.");
    registrar(asignacion,rama,a15,fila);
    registrar(padres,a15,a10,fila);
    const clave=rama+" "+t;
    if(datos.has(clave))fallo("Fila "+fila+" · Duplicado de "+clave+".");
    fechas.add(t);
    datos.set(clave,{rama,a15,a10,t,x:valor(x,fila,true),previa:valor(y,fila),fija:fija===""?"":valor(fija,fila)});
    function meta(nivel,id,p,s,tipo){
      if(!s&&!tipo)return;
      if(!s||!["exacta","blanda"].includes(tipo))fallo("Fila "+fila+" · Indica importe y tipo exacta o blanda en "+nivel+".");
      registrar(metas,[nivel,id,p].join(" "),tipo+" "+valor(s,fila),fila);
    }
    if(anual)meta("Anual",rama,t.slice(0,4),anual,"exacta");
    if(total)meta("Total","Total",t,total,"exacta");
    meta("A10",a10,t,m10,t10);
    meta("A15",a15,t,m15,t15);
  });
  const periodos=[...fechas].sort(),hojas=[...asignacion.keys()],n=hojas.length*periodos.length;
  if(!n||n>480||periodos.length%4||periodos.length>40||periodos.some((t,i)=>t!==(Number(periodos[0].slice(0,4))+Math.floor(i/4))+"T"+(1+i%4)))
    fallo("Usa de 1 a 10 años completos consecutivos desde T1, con un máximo de 480 celdas.");
  const celdas=hojas.flatMap(j=>periodos.map(t=>datos.get(j+" "+t)??fallo("Falta "+j+" en "+t+".")));
  const controles=[];
  function agregar(nivel,id,p,ids,obligatoria=false){
    const clave=[nivel,id,p].join(" "),v=metas.get(clave);
    if(v===undefined){
      if(obligatoria)fallo("Falta el control "+clave+".");
      return;
    }
    const [tipo,x]=v.split(" ");
    controles.push({nivel,id,p,ids,tipo,b:+x});
  }
  const T=periodos.length;
  hojas.forEach((id,j)=>{
    for(let t=0;t<T;t+=4)agregar("Anual",id,periodos[t].slice(0,4),[0,1,2,3].map(q=>j*T+t+q),true);
  });
  const grupos={A10:[...new Set(padres.values())],A15:[...padres.keys()]};
  periodos.forEach((p,t)=>{
    const ids=hojas.map((_,j)=>j*T+t);
    agregar("Total","Total",p,ids,true);
    for(const [nivel,lista] of Object.entries(grupos))for(const id of lista)
      agregar(nivel,id,p,ids.filter(i=>celdas[i][nivel.toLowerCase()]===id));
  });
  celdas.forEach(({rama,t,fija},i)=>{
    if(fija!=="")controles.push({nivel:"Fija",id:rama,p:t,ids:[i],tipo:"exacta",b:fija});
  });
  return {celdas,controles,periodos,hojas,grupos,T,n};
}
