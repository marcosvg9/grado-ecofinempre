import {programa} from "./programa.js";

const num=x=>x.toLocaleString("es-ES",{useGrouping:false,maximumFractionDigits:8});
const resultado=x=>x.toLocaleString("es-ES",{maximumFractionDigits:2});
const letras=["x","y","z","w","u","v"];
export function seminario(titulo,marco,pregunta,respuesta,datos,variables,salidas,formulas,calcular){
  const {fuente,enlaces,filas,nota="El resto se mantiene fijo. Es una sensibilidad aritmética. Otros saldos podrían tener que ajustarse para cerrar las cuentas."}=datos;
  const entradas=variables.split("|"),etiquetas=salidas.split("|"),[pyA,pyB]=formulas.split("|");
  const [f,g]=datos.expresiones??[pyA,pyB].map(s=>s.replaceAll("sqrt(","√(").replaceAll("**","^").replaceAll("*"," × ").replaceAll("/", " / "));
  const args=letras.slice(0,entradas.length);
  const dic=entradas.map((v,i)=>args[i]+" = "+v).join(", ");
  if(entradas.length>letras.length || filas.some(f=>f.length!==args.length+1))throw Error("Datos incompatibles en "+titulo);
  const casos=filas.map(([nombre,...v])=>{
    const [a,b]=calcular(...v);
    const paso=(expr,y)=>expr.replace(/\b[xyzwuv]\b/g,k=>"("+num(v[letras.indexOf(k)])+")").replace(/\ba\b/g,()=>"("+num(y)+")");
    return {nombre:String(nombre),negativos:true,
      enunciado:`${nombre} · ${entradas.map((t,i)=>t+" ("+args[i]+") = "+num(v[i])).join(" · ")}. ${fuente}`,
      campos:[[etiquetas[0],a,"Revisa la primera identidad. Calcula "+f+"."],[etiquetas[1],b,(/\ba\b/.test(g)?"Usa el primer resultado a sin redondear. ":"")+"Calcula "+g+"."]],
      pista:`${dic}. Calcula a = ${f} y después b = ${g}.`,
      solucion:[`${etiquetas[0]} · ${paso(f)} ≈ ${resultado(a)}.`,`${etiquetas[1]} · ${paso(g,a)} ≈ ${resultado(b)}.`,respuesta]};
  });
  const escenarios=filas.map(([base,x,...fijos],i)=>({
    caso:String(base),
    esSEC:true,
    texto:`Partimos de ${base}. Cambia solo ${entradas[0]} como porcentaje del valor de partida (${num(x)}). ${nota}`,
    control:entradas[0]+" respecto a la base",min:datos.min??90,max:datos.max??110,inicio:100,etiquetas,
    calcular:t=>calcular(x*(t/100),...fijos),
    interpretar:t=>`Con x = ${num(x*(t/100))}, el primer resultado cambia en ${resultado(calcular(x*(t/100),...fijos)[0]-casos[i].campos[0][1])} respecto a la base. ${respuesta}`
  }));
  const modeloSEC=escenarios[0];
  const archivos=programa(fuente+" "+dic+". a = "+etiquetas[0]+", b = "+etiquetas[1],
    [["caso",...args],...filas].map(v=>v.join(",")).join("\n"),"caso a b",
    `from math import sqrt, exp${formulas.includes("floor(")?", floor":""}${formulas.includes("ceiling(")?", ceil as ceiling":""}
for caso, *fila in datos:
    ${args.join(", ")}${args.length===1?",":""} = map(float, fila)
    a = ${pyA}
    b = ${pyB}
    print(caso, a, b)`,
    `options(digits=16)
for (i in seq_len(nrow(d))) {
${args.map(k=>"  "+k+" <- as.numeric(d$"+k+"[i])").join("\n")}
  a <- ${pyA}
  b <- ${pyB}
  cat(d$caso[i], a, b, "\\n")
}`);
  return {titulo,marco,pregunta,respuesta,casos,modeloSEC,escenarios,archivos,fuente,enlaces,dic,etiquetas};
}

export function integrar(f,material,referencias=[]){
  const k=f.codigo,t=material[k];
  const i=f.secciones.findIndex(s=>s.titulo.startsWith("Errores"));
  if(!t || i<0)throw Error("Falta seminario o sección de errores en "+k);
  const esSEC=referencias.length>0;
  f.secciones.splice(i,0,
    {titulo:t.titulo,atajo:"Seminario",contenido:[
      {tipo:"parrafos",items:[t.marco]},
      {tipo:"acordeon",items:[{t:t.pregunta,d:t.respuesta}]}
    ]},
    {titulo:"Taller de cálculo",atajo:"Practicar",contenido:[{tipo:"seminario",casos:t.casos}]},
    {titulo:"Simulación y réplica",atajo:"Simular y replicar",contenido:[
      {tipo:"escenarioCuentas",nombre:k,modeloSEC:t.modeloSEC,...(esSEC?{}:{variantes:t.escenarios})},
      {tipo:"parrafos",items:[t.fuente,t.dic+". Las columnas de salida son a ("+t.etiquetas[0]+") y b ("+t.etiquetas[1]+"). Reproduce las tres filas y explica qué necesitarías para interpretar el resultado."]},
      {tipo:"fuentes",items:[...t.enlaces,...referencias]},
      {tipo:"replica",archivos:t.archivos,nombre:(esSEC?"sec-":"seminario-")+k.replace(".","-"),bloque:null},
      {tipo:"acordeon",items:[{t:"Resultados de control · a y b",d:t.casos.map(c=>c.nombre+" → "+c.campos.map(v=>resultado(v[1])).join(" y ")).join(". ")+". "+t.respuesta}]}
    ]});
  return f;
}
