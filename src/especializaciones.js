// El progreso se deriva de las respuestas. Nunca se importa una nota precalculada.
export const especializaciones={
  econometria:{
    titulo:"Econometría avanzada y ciencia de datos",serie:"inferencia",
    pregunta:"¿Cómo distinguir una buena predicción de una explicación causal?",
    tema:"Control sintético para el País Vasco",fuente:"Synth · 1955–1997",
    fichas:["4.15","4.16","4.12","23.12","20.01","20.06","20.07","20.04"],
    claves:[1,2,0,1],soluciones:[2,0,1,2,1,0],
    objetivos:[0.07696564,0.18033933,-0.82641233,-0.58105787]
  },
  macro:{
    titulo:"Macroeconomía y bancos centrales",serie:"bancos",
    pregunta:"¿Qué parte de la caída industrial atribuirías a la política monetaria?",
    tema:"La industria de EE. UU. en abril de 2020",fuente:"FRED · 1989–2024",
    fichas:["3.13","3.16","23.01","23.10","23.03","23.04","23.05","23.13"],
    claves:[2,1,0,2],soluciones:[1,2,0,1,0,2],
    objetivos:[-18.43246236,-17.35417963,-1.07828273,-7.12817939]
  },
  finanzas:{
    titulo:"Finanzas cuantitativas",serie:"riesgo",
    pregunta:"¿Puede un modelo de riesgo acertar la frecuencia de pérdidas y fallar cuando más importa?",
    tema:"Auditoría del VaR de una cartera europea",fuente:"EuStockMarkets · DAX y CAC",
    fichas:["8.05","26.01","26.03","8.10","26.04","26.05","26.13","26.14"],
    claves:[2,0,1,2],soluciones:[1,0,2,1,2,0],
    objetivos:[38,6.18106588,36,4.51103050]
  },
  politicas:{
    titulo:"Políticas públicas",serie:"bienestar",
    pregunta:"¿Qué hogares ganan con una transferencia y cuánto influye la escala elegida?",
    tema:"Redistribución y tamaño del hogar en España",fuente:"BudgetFood · España, 1980",
    fichas:["10.11","12.06","17.11","17.12","20.04","20.05","20.10","18.01"],
    claves:[1,2,0,1],soluciones:[2,1,0,2,0,1],
    objetivos:[0.29710169,4.52338767,0.31116252,4.70518114]
  },
  empresa:{
    titulo:"Estrategia empresarial y dirección financiera",serie:"direccion",
    pregunta:"¿Cuándo destruye valor una inversión que hace crecer la empresa?",
    tema:"El coste de crecer en Inditex",fuente:"Inditex · Ejercicio 2024",
    fichas:["9.02","9.04","9.12","6.01","6.08","7.04","7.09","7.05"],
    claves:[1,0,2,1],soluciones:[2,1,0,1,2,0],
    objetivos:[3250.18766592,62639.88417924,4875.28149888,88440.92176497]
  },
  estadistica:{
    titulo:"Estadística oficial avanzada",serie:"encuestas",
    pregunta:"Con el mismo presupuesto, ¿cuánta precisión ganas al cambiar el reparto de la muestra?",
    tema:"Veinte estados para estimar la renta media estatal",fuente:"EE. UU. · state.x77 · 1974",
    fichas:["31.01","4.03","31.02","31.04","31.03","31.09","31.10","31.11"],
    claves:[2,1,0,2],soluciones:[0,2,1,2,0,1],
    objetivos:[97.58228515364907,90.83404463453176,7,13.352639529387666]
  }
};
export const etapas=["Diagnóstico","Seminarios","Examen","Proyecto","Defensa"];
const elegida=x=>Number.isInteger(x)&&x>=0&&x<=2;
const vector=(v,n,regla)=>Array.isArray(v)&&v.length===n&&Array.from(v).every(regla);
const texto=n=>x=>typeof x==="string"&&x.length<=n;
export function validarEspecializaciones(datos){
  const validos={};let omitidos=0;
  if(!datos||typeof datos!=="object"||Array.isArray(datos))return {validos,omitidos:1};
  for(const [id,v] of Object.entries(datos)){
    if(!Object.hasOwn(especializaciones,id)||!v||typeof v!=="object"||Array.isArray(v)){omitidos++;continue;}
    const r={};
    const reglas={
      etapa:x=>Number.isInteger(x)&&x>=0&&x<etapas.length,
      entrada:x=>vector(x,4,y=>y===null||elegida(y)),examen:x=>vector(x,6,y=>y===null||elegida(y)),
      diagnostico:x=>x===true,corregido:x=>x===true,comprobado:x=>x===true,
      notas:x=>vector(x,4,texto(1500)),valores:x=>vector(x,4,texto(22)),
      informe:texto(5000),rubrica:x=>vector(x,4,elegida)
    };
    for(const [k,x] of Object.entries(v)){
      if(Object.hasOwn(reglas,k)&&reglas[k](x))r[k]=x;else omitidos++;
    }
    if(Object.keys(r).length)validos[id]=r;
  }
  return {validos,omitidos};
}
export function coincide(texto,valor){
  const entrada=(texto??"").trim().replace("−","-");
  // El panel en español usa puntos para agrupar miles y coma decimal.
  // Un punto aislado se sigue interpretando como separador decimal.
  const agrupada=/^[-+]?[1-9]\d{0,2}(?:\.\d{3})+,\d+$/.test(entrada);
  const s=(agrupada?entrada.replaceAll(".",""):entrada).replace(",",".");
  return /^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(s)&&Math.abs(Number(s)-valor)<=0.00051;
}
export const caracteres=s=>(s||"").replace(/\s+/g," ").trim().length;
export function avance(id,r={}){
  const {claves,soluciones,objetivos}=especializaciones[id];
  const nota=(clave,respuestas,entregado)=>entregado&&vector(respuestas,clave.length,elegida)?clave.filter((n,i)=>n===respuestas[i]).length:null;
  const diagnostico=nota(claves,r.entrada,r.diagnostico),examen=nota(soluciones,r.examen,r.corregido);
  const notas=claves.map((_,i)=>caracteres(r.notas?.[i])>=80);
  const cifras=objetivos.map((v,i)=>coincide(r.valores?.[i],v));
  const defensa=r.rubrica?.reduce((a,b)=>a+b,0)??null;
  const hitos=[diagnostico!==null,notas.every(Boolean),examen>=5,!!r.comprobado&&cifras.every(Boolean)&&caracteres(r.informe)>=300,defensa>=6&&r.rubrica.every(Boolean)];
  const n=hitos.filter(Boolean).length,pendiente=hitos.indexOf(false);
  return {diagnostico,examen,notas,cifras,defensa,hitos,n,pendiente,
    paso:n+"/5 · "+(pendiente<0?"Recorrido completado":"Siguiente paso · "+etapas[pendiente])};
}
