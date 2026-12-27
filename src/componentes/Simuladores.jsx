import VerificarCSV from "./VerificarCSV.jsx";
import React,{useState} from "react";
import {fmt,van,clu,denton,serie,porAnio} from "../practica.js";
import {huella,versiones,firmarEjemplo,sellarEjemplo} from "../cripto.js";

import {Ajuste, Datos, Lineas, Descargar} from "./Controles.jsx";
import {MODELOS} from "./Economia.jsx";

function Inversion(){
  const [k,setK]=useState(10),[f,setF]=useState(100);
  const a=[-100,60,50,40],b=[-100,20,40,f];
  const curva=p=>Array.from({length:301},(_,i)=>van(p,i/10));
  const va=van(a,k),vb=van(b,k);
  return <>
    <p>Arlanza puede elegir una inversión o conservar el dinero. Ambas cuestan 100.000 €. A cobra antes y B depende del último año. Anticipa cuál prefieres si sube el coste de capital al 12 %.</p>
    <div className="tablaLab"><table><caption>Flujos al cierre de cada año · miles de euros</caption><thead><tr><th>Proyecto</th><th>Hoy</th><th>Año 1</th><th>Año 2</th><th>Año 3</th></tr></thead>
      <tbody>{[a,b].map((p,i)=><tr key={i}><th>{i?"B":"A"}</th>{p.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>
    <div className="modelos"><div><Ajuste nombre="Coste de capital" min={0} max={30} paso={.1} v={k} set={setK}/>
      <Ajuste nombre="B · cobro del año 3" min={65} max={150} unidad="mil €" v={f} set={setF}/>
      <Datos filas={[["VAN de A",fmt(va*1000)+" €"],["VAN de B",fmt(vb*1000)+" €"]]}/>
    </div><Lineas a={curva(a)} b={curva(b)} marca={Math.round(10*k)} leyenda={["VAN A · miles de €","VAN B · miles de €"]} eje={["0 %","10 %","20 %","30 %"]}/></div>
    <p className="lectura" aria-live="polite">{Math.max(va,vb)<0?"Ambos VAN son negativos. Mantén el dinero si puedes renunciar a ambos.":Math.abs(va-vb)<.000005?"Empate en valor actual.":`Conviene ${va>vb?"A":"B"}. Su VAN supera al otro en ${fmt(Math.abs(va-vb)*1000)} €.`} Al subir la tasa, los cobros más lejanos pierden más peso.</p>
    <Descargar nombre="VAN-Arlanza" filas={[
      ["anio","tasa_pct","flujo_A_eur","flujo_B_eur","valor_actual_A_eur","valor_actual_B_eur"],
      ...a.map((v,i)=>[i,k,1000*v,1000*b[i],1000*v/(1+k/100)**i,1000*b[i]/(1+k/100)**i])
    ]}/>
  </>;
}
function Nomina({sec}){
  const [bruto,B]=useState(2000),[ret,R]=useState(15),[imp,I]=useState(50),[prest,P]=useState(80);
  const cuota=bruto*.065,empresa=bruto*.315,irpf=bruto*ret/100,neto=bruto-irpf-cuota;
  return <>
    <p>{sec?"Añade al caso de Arlanza 100 € de salario en especie y un plan de prestaciones. Modifica D.622 sin cambiar la cotización imputada. ¿Cómo responde D.1?":"Una empleada de Arlanza cobra un sueldo bruto mensual. Si aumenta la retención, ¿qué sucede con el coste de la empresa?"} Usamos tipos didácticos del 6,5 % y 31,5 % sobre el bruto en efectivo.</p>
    <div className="modelos"><div>
      <Ajuste nombre="Bruto en efectivo" min={1500} max={4500} paso={100} unidad="€" v={bruto} set={B}/>
      {sec?<><Ajuste nombre="Imputada · D.612" min={0} max={300} paso={10} unidad="€" v={imp} set={I}/><Ajuste nombre="Prestación · D.622" min={0} max={500} paso={10} unidad="€" v={prest} set={P}/></>:
      <Ajuste nombre="Retención" min={5} max={35} v={ret} set={R}/>}
    </div><Datos filas={(sec?[["D.11 · dinero y especie",bruto+100],["D.121 · efectiva",empresa],["D.122 · imputada",imp],["D.1 · remuneración",bruto+100+empresa+imp]]:[["640 · sueldos",bruto],["642 · cuota patronal",empresa],["4751 · retención",irpf],["476 · ambas cuotas",cuota+empresa],["465 · líquido pendiente",neto]]).map(([k,v])=>[k,fmt(v)+" €"])}/></div>
    <p className="lectura">{sec?`D.122 y D.612 corresponden al mismo flujo de ${imp} €. La prestación de ${prest} € pertenece a otra operación y puede tener un importe distinto.`:`Debe y haber suman ${fmt(bruto+empresa)} €. La retención modifica el líquido que recibe la empleada. El coste para Arlanza permanece en el bruto más su cuota patronal.`}</p>
  </>;
}
function Coste(){
  const [r,R]=useState(4),[p,P]=useState(1.5);
  const cambio=clu(r,p);
  return <>
    <p>Prueba un aumento salarial con productividad estancada y después una caída de ambas magnitudes. Mantenemos una definición por hora en las dos situaciones.</p>
    <div className="modelos"><div>
      <Ajuste nombre="Remuneración por hora asalariada" min={-10} max={15} paso={.1} v={r} set={R}/>
      <Ajuste nombre="PIB real por hora trabajada" min={-10} max={15} paso={.1} v={p} set={P}/>
    </div><Datos filas={[["Variación exacta del CLU",fmt(cambio)+" %"],["Aproximación por diferencia",fmt(r-p)+" %"],["Exacta menos aproximada",fmt(cambio-r+p,3)+" p. p."]]}/></div>
    <p className="lectura">100 × [(1 + ({fmt(r,1)})/100) / (1 + ({fmt(p,1)})/100) − 1] = {fmt(cambio)} %. {cambio>0?"El coste laboral por unidad producida aumenta.":cambio<0?"El coste laboral por unidad producida disminuye.":"Las dos tasas se compensan."}</p>
  </>;
}
function Denton(){
  const [des,set]=useState([.03,.09,.15]);
  const ajuste=denton(des), plano=des.flatMap(x=>Array(4).fill(x/4));
  const salto=(i,d)=>100*((serie[i]+d[i])/(serie[i-1]+d[i-1])-1);
  const tasa=(i,d)=>fmt(salto(i,d),3)+" %";
  const base=serie.map(()=>0);
  return <>
    <p>En este supuesto se ha decidido conservar la media anual sin efecto de calendario. Varía la diferencia entre las sumas de cuatro índices y observa qué ocurre en los enlaces de año. Denton minimiza los cambios de la corrección sin penalización inicial.</p>
    <div className="modelos"><div>{des.map((v,i)=><Ajuste key={i} nombre={"Desfase "+(2023+i)} v={v} min={-.5} max={.5} paso={.01} d={2} unidad="ptos." set={x=>set(des.map((y,j)=>j===i?x:y))}/>)}</div>
    <Lineas a={ajuste} b={plano} leyenda={["Denton · puntos","Uniforme · puntos"]} eje={["23 T1","24 T2–T3","25 T4"]} d={3}/></div>
    <div className="tablaLab"><table><caption>Crecimiento intertrimestral de T1</caption><thead><tr><th>Año</th><th>Sin conciliar</th><th>Denton</th><th>Uniforme</th></tr></thead><tbody>
      {[4,8].map(i=><tr key={i}><th>{2023+i/4}</th><td>{tasa(i,base)}</td><td>{tasa(i,ajuste)}</td><td>{tasa(i,plano)}</td></tr>)}</tbody></table></div>
    <p className="lectura">Sumas de control tras Denton · {des.map((_,i)=>fmt(porAnio(serie,i)+porAnio(ajuste,i))).join(" · ")}. Ambos métodos respetan esas sumas. Compara los movimientos de T1.</p>
    <Descargar nombre="Denton-trimestral" filas={[
      ["anio","trimestre","indicador","suma_objetivo","ajuste_denton","ajuste_uniforme","serie_denton","serie_uniforme"],
      ...serie.map((v,i)=>{
        const anio=Math.floor(i/4);
        return [2023+anio,i%4+1,v,porAnio(serie,anio)+des[anio],ajuste[i],plano[i],v+ajuste[i],v+plano[i]];
      })
    ]}/>
  </>;
}
function Criptografia({id}){
  const [v,set]=useState(0),[base,B]=useState(null),[salida,S]=useState(null),[ocupado,O]=useState(false),[error,E]=useState("");
  const hash=id==="19.01", cif=id==="19.03";
  if(!globalThis.crypto?.subtle)return <p className="lectura">Tu navegador requiere un contexto seguro para Web Crypto. Abre esta aplicación con HTTPS o en localhost. Puedes hacer el ejercicio sin esta demostración.</p>;
  async function probar(){
    O(true);E("");S(null);
    try{
      if(hash){
        const original=await huella(versiones[0]),copia=await huella(versiones[v]);
        B({vista:original});S({texto:original===copia?"Las huellas coinciden.":v===1?"La huella cambia aunque el valor económico es el mismo.":"La revisión cambia la cifra y la huella.",copia});
      }else if(cif){
        const paquete=base||await sellarEjemplo();B(paquete);
        const texto=await paquete.abrir(v?"T3":"T4");
        S({texto:texto?"Verificación correcta. "+texto:"Apertura rechazada. T3 difiere del contexto T4 autenticado. No se entrega el contenido."});
      }else{
        const firma=base||await firmarEjemplo();B(firma);
        const ok=await firma.verificar(versiones[v]);
        S({texto:ok?"Firma válida para la clave temporal del ejemplo.":"La firma original no verifica sobre estos bytes. Una nueva edición requiere su propia firma."});
      }
    }catch{E("No se pudo completar la operación. Prueba en un navegador actualizado con Web Crypto.");}
    finally{O(false);}
  }
  return <><p>{hash?"Elige una copia y predice si conservará la huella del CSV original.":cif?"El envío de Arlanza está vinculado a T4 mediante AES-GCM. Elige el trimestre que espera el lector.":"Firmaremos el CSV original con una clave ECDSA temporal. Elige sobre qué versión comprobarás esa misma firma."} Los datos son ficticios y se procesan solo en tu navegador.</p>
    <div className="opcionesLab">{(cif?["T4","T3"]:["Original","Otro formato","Dato revisado"]).map((label,i)=><button key={i} className="pestana" disabled={ocupado} aria-pressed={i===v} data-activo={i===v} onClick={()=>{set(i);S(null);E("");}}>{label}</button>)}</div>
    {!cif&&<div className="muestras">{[0,v].map((j,i)=><pre key={i}>{i?"COPIA":"ORIGINAL"}{"\n"}{versiones[j]}</pre>)}</div>}
    <button className="boton" disabled={ocupado} onClick={probar}>{ocupado?"Calculando…":hash?"Comparar huellas":cif?base?"Intentar abrir":"Cifrar y probar apertura":base?"Verificar firma":"Firmar y verificar"}</button>
    {error&&<p role="alert">{error}</p>}
    {base&&<div className="resultadoCrypto"><b>{hash?"SHA-256 del original":cif?"Texto cifrado y etiqueta":"Firma del original · ECDSA con SHA-256"}</b><code>{base.vista}</code>
      {salida?.copia&&<><b>SHA-256 de la copia</b><code>{salida.copia}</code></>}</div>}
    <div aria-live="polite">{salida&&<p className="lectura">{salida.texto}</p>}</div>
    {hash&&<VerificarCSV/>}
  </>;
}
export default function Simuladores({id}){
  const [sesion,set]=useState(0);
  const Modelo=MODELOS[id];
  return <section className="panelLab">
    <div className="lineaLab"><h2>Explora el caso</h2><button className="botonMini" onClick={()=>set(x=>x+1)}>Restablecer</button></div>
    <div key={sesion}>{Modelo?<Modelo/>:id==="7.03"?<Inversion/>:id==="10.09"?<Coste/>:id==="15.09"?<Denton/>:id.startsWith("19.")?<Criptografia id={id}/>:<Nomina sec={id==="13.04"}/>}</div>
  </section>;
}
