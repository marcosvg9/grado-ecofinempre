import {TEMAS} from "./datos/temario.js";
import estructura from "./datos/estructuraTest.js";
import {INTERVALOS,hoyISO,sumarDias} from "./repaso.js";

// Una competencia principal por ficha para que los totales del mapa sean aditivos.
// Los códigos específicos tienen preferencia sobre la asignación del bloque.
export const competencias=[
  ["decidir","Explicar decisiones e incentivos","Comparar alternativas, anticipar respuestas y reconocer sesgos.",[1,2,27],["18.10","21.01","21.06"]],
  ["ciclo","Interpretar la coyuntura","Relacionar perturbaciones, instituciones y políticas con la evolución de la economía.",[3,11,25],["1.06","10.01"]],
  ["inferir","Estimar y evaluar efectos","Elegir un método, contrastar sus supuestos y distinguir predicción de causalidad.",[4,20,22],["21.02","21.03","28.03"]],
  ["gestionar","Dirigir y analizar empresas","Leer estados financieros, comparar costes y justificar decisiones de gestión.",[5,6,9,14],["7.08","7.10"]],
  ["riesgo","Valorar inversiones y riesgos","Valorar activos, medir pérdidas y decidir cómo financiar o cubrir una posición.",[7,8,26],["28.04","28.05","28.06","25.06","25.07"]],
  ["cuentas","Construir y conciliar cuentas","Pasar de operaciones a agregados y comprobar la coherencia de los saldos.",[10,12,13,24],["3.01","18.09","29.08"]],
  ["prever","Ajustar y predecir series","Separar señales, reconciliar previsiones y medir el efecto de una revisión.",[15,16,23],["3.14","4.09","4.10","10.10","22.10"]],
  ["fiscal","Evaluar las finanzas públicas","Interpretar impuestos, gasto, saldo y deuda y razonar sobre su sostenibilidad.",[17,18],["3.11","3.15","10.03","10.04","10.05","30.08"]],
  ["datos","Producir y proteger estadísticas","Diseñar fuentes, documentar la calidad de los datos y proteger su intercambio.",[19,31],["1.07","22.12"]],
  ["sectores","Analizar mercados y población","Medir cambios en empleo, vivienda, energía y demografía y evaluar sus consecuencias.",[21,28,29,30],["3.03","10.02","10.09","10.15"]]
].map(([id,nombre,objetivo,bloques,excepciones])=>({id,nombre,objetivo,bloques,excepciones}));

export const porTema=new Map(TEMAS.map(t=>[t.codigo,competencias.find(c=>c.excepciones.includes(t.codigo))||competencias.find(c=>c.bloques.includes(t.bloque))]));
export const rutaMapa=codigo=>"#/competencias/"+porTema.get(codigo).id;
const fecha=f=>typeof f==="string"&&/^[1-9]\d{3}-\d\d-\d\d$/.test(f)&&f<"9999"&&Number.isFinite(Date.parse(f))&&new Date(f).toISOString().slice(0,10)===f;

export function validarCasos(datos){
  const validos={};
  let omitidos=0;
  if(!datos||typeof datos!=="object"||Array.isArray(datos))return {validos,omitidos:1};
  for(const [id,v] of Object.entries(datos)){
    if(!/^\d{1,2}\.\d\d#s[0-2]$/.test(id)||!porTema.has(id.split("#")[0])||
       typeof v?.guiado!=="boolean"||!(fecha(v.logro)||v.logro===null&&v.guiado)){
      omitidos++;continue;
    }
    validos[id]={logro:v.logro,guiado:v.guiado};
  }
  return {validos,omitidos};
}

// El modo guiado sobrevive al cambio de caso, a cerrar la solución y a la recarga.
// Reiniciar limpia únicamente los campos del caso elegido. Conserva los logros previos.
export function registrarCaso(estado,id,accion,dia){
  const casos={...estado.casos},prev=casos[id]||{logro:null,guiado:false};
  if(accion==="solucion")casos[id]={...prev,guiado:true};
  else if(accion==="resolver"&&!prev.guiado)casos[id]={logro:dia,guiado:false};
  else if(accion==="reiniciar"){
    const borradores={...estado.borradores};
    for(const k of Object.keys(borradores))if(k.startsWith(id+"."))delete borradores[k];
    estado={...estado,borradores};
    if(!Object.keys(borradores).length)delete estado.borradores;
    if(prev.logro)casos[id]={...prev,guiado:false};
    else delete casos[id];
  }else return estado;
  return {...estado,casos};
}

export function evidencias(tema,estado,hoy=hoyISO()){
  const {codigo}=tema;
  const estudiada=fecha(estado.estudiados?.[codigo])&&estado.estudiados[codigo]<=hoy;
  const casos=[0,1,2].filter(i=>{
    const f=estado.casos?.[codigo+"#s"+i]?.logro;
    return fecha(f)&&f<=hoy;
  }).length;
  let retenidas=0,vencidas=0,nuevas=0,proxima=null,pendientes=0;
  estructura[codigo].forEach((_,i)=>{
    const id=codigo+"#t"+i,e=estado.repaso?.[id],error=estado.refuerzo?.errores?.[id];
    if(error&&!error.confirmada)pendientes++;
    if(!e){if(estudiada)nuevas++;return;}
    if(!fecha(e.prox))return;
    if(e.prox<=hoy){vencidas++;return;}
    if(!proxima||e.prox<proxima)proxima=e.prox;
    // En el paso 4 ya se ha respondido tras el intervalo del paso 3 (21 días).
    if(Number.isInteger(e.paso)&&e.paso>=4&&e.paso<INTERVALOS.length&&
       e.vistas>=e.paso&&fecha(e.ultima)&&e.ultima<=hoy&&
       e.prox===sumarDias(e.ultima,INTERVALOS[e.paso])&&(!error||error.confirmada))retenidas++;
  });
  return {tema,estudiada,casos,aplicada:casos>=2,retenidas,retenida:retenidas>=2,vencidas,nuevas,proxima,pendientes};
}

export function recuento(filas){
  const contar=k=>filas.filter(f=>f[k]).length;
  return {total:filas.length,estudiada:contar("estudiada"),aplicada:contar("aplicada"),retenida:contar("retenida")};
}

export function mapa(estado,hoy=hoyISO()){
  const filas=TEMAS.map(t=>evidencias(t,estado,hoy));
  const grupos=competencias.map(c=>{
    const temas=filas.filter(f=>porTema.get(f.tema.codigo)===c);
    return {...c,filas:temas,...recuento(temas)};
  });
  return {grupos,filas,...recuento(filas)};
}

export function siguientePaso(filas){
  const pasos=[
    [f=>f.vencidas,"repaso","Recuperar preguntas vencidas"],
    [f=>f.estudiada&&!f.aplicada&&f.casos,"practicar","Resolver otro caso"],
    [f=>f.estudiada&&!f.aplicada,"practicar","Aplicar lo estudiado"],
    [f=>f.nuevas,"repaso","Empezar el repaso espaciado"],
    [f=>!f.estudiada,"ficha","Estudiar la ficha"]
  ];
  for(const [buscar,ruta,accion] of pasos){
    const fila=filas.find(buscar);
    if(fila)return {tema:fila.tema,accion,url:"#/"+ruta+"/"+fila.tema.codigo};
  }
  return null;
}
