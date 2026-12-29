export const dictamenes=["Replicado","Con discrepancias","Pendiente de datos"];
export const limites={afirmacion:350,fuente:400,localizador:180};
export const citaVacia=()=>({afirmacion:"",fuente:"",localizador:""});
export const citaCompleta=c=>Object.keys(limites).every(k=>c[k].trim());
export function registrarHipotesis(t,ms=Date.now()){
  if(t.hipotesis||t.apertura||!t.notas[0].trim())return t;
  return {...t,hipotesis:{ms,texto:t.notas[0]}};
}
export function abrirResultados(t,ms=Date.now()){
  if(t.apertura)return t;
  return {...t,apertura:ms};
}
export function editarCitas(t,citas){
  const copia={...t,citas};
  if(t.revision)copia.revision={...t.revision,anterior:true};
  if(!citas.length)delete copia.citas;
  return copia;
}
export function validarCalidad(t,validaFecha){
  const extras={};
  let omitidos=0;
  const fecha=n=>Number.isSafeInteger(n)&&n>0&&n<=8640000000000000;
  const texto=(s,n)=>typeof s==="string"&&s.length<=n;
  if(t.apertura!==undefined){
    if(fecha(t.apertura))extras.apertura=t.apertura;
    else omitidos++;
  }
  if(t.hipotesis!==undefined){
    const h=t.hipotesis;
    if(h&&fecha(h.ms)&&texto(h.texto,5000)&&h.texto.trim()&&(!extras.apertura||h.ms<=extras.apertura))
      extras.hipotesis={ms:h.ms,texto:h.texto};
    else omitidos++;
  }
  if(t.citas!==undefined){
    if(Array.isArray(t.citas)&&t.citas.length<=10&&t.citas.every(c=>c&&Object.keys(limites).every(k=>texto(c[k],limites[k]))))
      extras.citas=t.citas.map(({afirmacion,fuente,localizador})=>({afirmacion,fuente,localizador}));
    else omitidos++;
  }
  if(t.historial!==undefined){
    if(Array.isArray(t.historial)&&t.historial.length<=18&&t.historial.every(e=>e&&Number.isInteger(e.i)&&e.i>=0&&e.i<6&&
      validaFecha(e.fecha)&&texto(e.texto,5000)&&e.texto.trim()&&(e.i!==5||
      Array.isArray(e.replicas)&&e.replicas.length===3&&e.replicas.every(s=>texto(s,1500))&&
      Array.isArray(e.orales)&&e.orales.length===3&&e.orales.every(x=>typeof x==="boolean"))))
      extras.historial=t.historial.map(({i,fecha,texto,replicas,orales})=>({i,fecha,texto,...(i===5?{replicas,orales}:{})}));
    else omitidos++;
  }
  if(t.revision!==undefined){
    const v=t.revision;
    if(v&&texto(v.revisor,100)&&texto(v.nota,1800)&&["",...dictamenes].includes(v.dictamen)&&
      (v.fecha===""||validaFecha(v.fecha))&&typeof v.anterior==="boolean")
      extras.revision={revisor:v.revisor,fecha:v.fecha,nota:v.nota,dictamen:v.dictamen,anterior:v.anterior};
    else omitidos++;
  }
  return {extras,omitidos};
}
export function referencias(citas=[]){
  return citas.filter(citaCompleta).map((c,i)=>(i+1)+". "+c.afirmacion+"\n"+c.fuente+" · "+c.localizador).join("\n\n");
}
export function resumenCalidad(t){
  const v=t.revision;
  return [
    t.hipotesis&&"Hipótesis registrada en este dispositivo · "+new Date(t.hipotesis.ms).toLocaleString("es-ES")+"\n"+t.hipotesis.texto,
    t.apertura&&"Primera apertura registrada · "+new Date(t.apertura).toLocaleString("es-ES"),
    referencias(t.citas)&&"Fuentes por afirmación\n"+referencias(t.citas),
    v&&["Revisión independiente declarada"+(v.anterior?" · versión anterior":""),v.fecha,v.revisor,v.dictamen,v.nota].join("\n")
  ].filter(Boolean);
}
export function protocolo(id,c,ambos){
  return ["Protocolo de réplica · "+c.titulo,c.fuente,...c.fuentes.map(([titulo,url])=>titulo+" · "+url),
    c.metodo,"Conserva la muestra original y anota la versión de Python 3 y R. Cada programa incluye los datos del CSV. Si modificas el CSV, debes trasladar ese cambio al programa para repetir el análisis.",
    ...ambos.map((a,i)=>{
      const nombre="TFG-"+id+(i?"-alternativa":"-principal");
      return [c.opciones[i],"python3 "+nombre+".py","Rscript --vanilla "+nombre+".R",
        ...c.medidas.map((m,j)=>m+" · "+a.valores[j].toPrecision(15))].join("\n");
    }),
    "Contrasta cada cifra sin redondear. La diferencia absoluta con la referencia debe ser inferior a 0,00000001. Si hay discrepancia, registra versión, fila, unidad y resultado obtenido. Explica qué conclusión cambia y devuelve el dictamen al autor.",
    "Revisión independiente\nRevisor y fecha\nEntorno y versión\nCifra replicada y diferencia\nLimitación\nDictamen y correcciones"
  ].join("\n\n");
}
