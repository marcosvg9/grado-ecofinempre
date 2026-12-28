import {PIB_EU} from "./datos/coyuntura.js";
import corte from "./datos/europa.js";
import {cuotaFrancesa} from "./coyuntura.js";

export const enlaces={
  "ue": "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/namq_10_gdp?lang=en&freq=Q&unit=CLV_PCH_PRE&s_adj=SCA&na_item=B1GQ&geo=ES&geo=EA21&lastTimePeriod=12",
  "bce": "https://data-api.ecb.europa.eu/service/data/FM/D.U2.EUR.4F.KR.DFR.LEV?lastNObservations=400&format=csvdata",
  "bde": "https://app.bde.es/bierest/resources/srdatosapp/listaSeries?idioma=es&series=D_1NBAF472&rango=30M"
};
export const fuentes={
  ue:{nombre:"Eurostat",titulo:"PIB en volumen",unidad:"Trimestral · variación respecto al trimestre anterior (%) · ajuste estacional y de calendario",serie:"namq_10_gdp · B1GQ · CLV_PCH_PRE · SCA",leyenda:["España","Zona euro (EA21)"]},
  bce:{nombre:"BCE",titulo:"Facilidad de depósito",unidad:"Diaria · % anual vigente · sin ajuste estacional",serie:"FM.D.U2.EUR.4F.KR.DFR.LEV",leyenda:["Tipo de depósito"]},
  bde:{nombre:"Banco de España",titulo:"Euríbor a doce meses",unidad:"Mensual · media en % anual · sin ajuste estacional",serie:"D_1NBAF472 · EMMI",leyenda:["Euríbor a un año"]}
};
export const guardado=corte;
const exigir=(ok)=>{if(!ok)throw Error("La fuente no ha devuelto la serie esperada.");};
function ordenar(filas){
  exigir(filas.length>1&&new Set(filas.map(f=>f.periodo)).size===filas.length);
  for(const f of filas)exigir(f.valores.every(Number.isFinite));
  return filas.sort((a,b)=>a.periodo.localeCompare(b.periodo));
}
export function eurostat(s){
  const dims={freq:"Q",unit:"CLV_PCH_PRE",s_adj:"SCA",na_item:"B1GQ"};
  exigir(s.source==="ESTAT"&&s.id.length===6&&new Set(s.id).size===6&&s.id.includes("time")&&s.id.includes("geo"));
  const indice=id=>s.dimension[id].category.index;
  const coord=(geo,time)=>s.id.reduce((n,id,i)=>{
    const j=indice(id)[({...dims,geo,time})[id]];
    exigir(Number.isInteger(j)&&j>=0&&j<s.size[i]);
    return n*s.size[i]+j;
  },0);
  const filas=Object.keys(indice("time")).map(t=>{
    exigir(/^\d{4}-Q[1-4]$/.test(t));
    const pos=["ES","EA21"].map(g=>coord(g,t));
    return {periodo:t.replace("-Q","T"),valores:pos.map(i=>s.value[i]),marcas:pos.map(i=>s.status?.[i]||"")};
  });
  for(const f of filas)exigir(f.marcas.every(m=>typeof m==="string"&&/^[a-z ]{0,16}$/i.test(m)));
  exigir(/^\d{4}-\d{2}-\d{2}/.test(s.updated));
  const completas=filas.filter(f=>f.valores.every(v=>v!=null));
  return {filas:ordenar(completas),actualizacion:s.updated?.slice(0,10),omitidas:filas.length-completas.length};
}
export function bancoEspana(res){
  exigir(res.length===1);
  const [s]=res;
  exigir(s.serie===fuentes.bde.serie.split(" ")[0]&&s.codFrecuencia==="M"&&s.simbolo==="%"&&s.fechas.length===s.valores.length);
  return {filas:ordenar(s.fechas.map((t,i)=>{
    exigir(/^\d{4}-(0[1-9]|1[0-2])-01T/.test(t));
    return {periodo:t.slice(0,7),valores:[s.valores[i]]};
  }))};
}
export function bancoCentral(csv){
  const [cab,...datos]=csv.trim().split(/\r?\n/);
  const campos=cab.split(",");
  exigir(campos[0]==="KEY"&&campos[8]==="TIME_PERIOD"&&campos[9]==="OBS_VALUE"&&campos.slice(-2).join()==="UNIT,UNIT_MULT");
  // El título puede llevar comas entrecomilladas. Las columnas necesarias están en los extremos.
  return {filas:ordenar(datos.map(linea=>{
    const f=linea.split(",");
    exigir(f[0]===fuentes.bce.serie&&f[1]==="D"&&f.at(-2)==="PCPA"&&f.at(-1)==="0"&&/^\d{4}-\d{2}-\d{2}$/.test(f[8])&&/^-?\d+(\.\d+)?$/.test(f[9]));
    exigir(new Date(f[8]).toISOString().slice(0,10)===f[8]);
    return {periodo:f[8],valores:[Number(f[9])]};
  }))};
}
export async function consulta(id,signal){
  const respuesta=await fetch(enlaces[id],{signal,cache:"no-store",credentials:"omit"});
  exigir(respuesta.ok);
  const datos=id==="bce"?bancoCentral(await respuesta.text()):id==="bde"?bancoEspana(await respuesta.json()):eurostat(await respuesta.json());
  return {...datos,consulta:new Date().toISOString()};
}

export function compararCortes(filas){
  return PIB_EU.filter(f=>f.codigo==="ES").flatMap(f=>{
    const nueva=filas.find(d=>d.periodo===f.periodo);
    if(!nueva)return [];
    return [[f.periodo,f.t_oct,f.t_dic,nueva.valores[0],nueva.valores[0]-f.t_dic]];
  });
}
export function mediasComunes(diarios,mensuales){
  // El BCE publica aquí el nivel de cada día natural. No se promedia un mes incompleto.
  return mensuales.flatMap(({periodo,valores})=>{
    const [y,m]=periodo.split("-").map(Number),dias=new Date(Date.UTC(y,m,0)).getUTCDate();
    const mes=diarios.filter(f=>f.periodo.slice(0,7)===periodo);
    if(mes.length!==dias)return [];
    const media=mes.reduce((s,f)=>s+f.valores[0],0)/dias;
    return [{periodo,valores:[valores[0],media,100*(valores[0]-media)]}];
  });
}
export function transmision(tipoAnterior,tipoNuevo,capital,plazo,propension){
  const antes=cuotaFrancesa(capital,plazo,tipoAnterior),ahora=cuotaFrancesa(capital,plazo,tipoNuevo);
  return {antes,ahora,consumo:-(ahora-antes)*propension};
}
export function taylor(inflacion,brecha,neutral=1){
  return neutral+2+1.5*(inflacion-2)+.5*brecha;
}

export const votos={b:-.5,m:0,s:.5};
const novedades=[
  {revision:.5,demanda:0,costes:.6,texto:"Se revisa a la baja el potencial. La brecha anterior sube medio punto. La energía encarece la producción."},
  {revision:0,demanda:-.8,costes:-.2,texto:"Cede la presión de costes y una caída de los pedidos exteriores debilita la demanda."},
  {revision:0,demanda:.6,costes:0,texto:"Se recuperan los pedidos. El impulso de la demanda aún no se ha trasladado por completo a los precios."}
];
export function reuniones(cadena){
  if(typeof cadena!=="string"||!/^[smb]{0,3}$/.test(cadena))throw Error("Votos inválidos");
  const historia=[{i:3,p:3,x:-2,perdida:0,texto:"La inflación supera el objetivo, pero la producción está por debajo del potencial. La estimación de actividad todavía es provisional."}];
  [...cadena].forEach((v,j)=>{
    const anterior=historia.at(-1),n=novedades[j],base=anterior.x+n.revision;
    const i=anterior.i+votos[v];
    const x=.65*base-.6*(i-3)+n.demanda;
    const p=2+.7*(anterior.p-2)+.25*base+n.costes;
    const perdida=anterior.perdida+(p-2)**2+.5*x*x;
    historia.push({i,x,p,perdida,...n});
  });
  return historia;
}
