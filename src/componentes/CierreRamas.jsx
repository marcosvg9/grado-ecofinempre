import React from "react";
import {leerPanel,ejemplo,tipos} from "../panelCierre.js";
import {preparar,cerrar,resumir,politicas,confianzas,baseCierre,validoCierre,salidaCSV,controlCSV} from "../motorCierre.js";
import {replicaCierre} from "../replicaCierre.js";
import {fmt} from "../practica.js";
import {corregir} from "../avanzado/correccion.js";
import {Replica} from "./Seminario.jsx";
import "./benchmarking.css";
import "./cierre.css";

const n=(x,d=2)=>fmt(Math.abs(x)<.5*10**(-d)?0:x,d);
const signo=v=>(v>=.005?"+":"")+n(v);
const peso=x=>n(x,x<1&&x>0?1:0);
const notas=["Hipótesis · ¿Qué rama protegerías y qué total es vinculante?","Diagnóstico · Compara dos valores de λ y cuantifica el coste en revisiones y en suavidad.","Dictamen de cierre · Justifica un peso y explica qué harías con la diferencia de la meta blanda."];
const lista=["Verifiqué los importes anuales y todos los totales trimestrales.","Distingo la restricción exacta de la aproximación a una meta.","He revisado los cambios por rama y el mayor cambio histórico.","He contrastado los resultados o documentado una limitación."];
const preguntas=[["Si el total aumenta 500 M€ y O-Q absorbe 300 M€, ¿cuánto corresponde al resto de A10?",200,"Resta 300 del incremento nacional de 500 M€."],
  ["Si O-P aumenta 235,05 M€ y O-Q debe aumentar 300 M€, ¿cuánto debe aumentar Q?",64.95,"La diferencia entre el grupo y O-P debe completarla Q."]];
function Descargar({nombre,texto,children}){
  const mime=nombre.endsWith(".csv")?"text/csv":"text/plain";
  return <a className="invBoton" download={nombre} href={"data:"+mime+";charset=utf-8,"+encodeURIComponent(texto.toWellFormed?.()??texto)}>{children} ↓</a>;
}
function Campo({titulo,valores,etiquetas,actual,cambiar,disabled}){
  return <label>{titulo}<select disabled={disabled} value={actual} onChange={e=>cambiar(valores[e.target.selectedIndex])}>
    {valores.map((v,i)=><option key={v} value={v}>{etiquetas?.[i]??v}</option>)}
  </select></label>;
}
function Importar({cargar,csv}){
  const [mensaje,avisar]=React.useState(""),[leyendo,esperar]=React.useState(false);
  async function leer(e){
    const archivo=e.target.files?.[0];
    e.target.value="";
    if(!archivo)return;
    esperar(true);
    avisar("");
    try{
      if(archivo.size>300000)throw Error("El archivo supera 300 kB.");
      const texto=await archivo.text();
      const panel=leerPanel(texto);
      preparar(panel);
      cargar(texto);
    }catch(error){avisar(error.message);}
    finally{esperar(false);}
  }
  return <details className="ciImportar" open={!!csv||!!mensaje||undefined}>
    <summary>Usar mis propios datos · plantilla CSV</summary>
    <p>El archivo se procesa en la memoria del navegador. Se descarta al salir o recargar. Los datos importados quedan fuera de Mis trabajos y de la copia de progreso. Las descargas de este escenario sí contienen tus cifras.</p>
    <div className="bmBotones"><Descargar nombre="plantilla-cierre.csv" texto={ejemplo()}>Plantilla con ejemplo</Descargar>
      {csv&&<button disabled={leyendo} onClick={()=>{cargar("");avisar("");}}>Descartar datos locales</button>}</div>
    <label>Selecciona un CSV de hasta 300 kB<input type="file" accept=".csv,text/csv" disabled={leyendo} onChange={leer}/></label>
    {mensaje&&<p role="alert" className="invAviso">{mensaje} Se mantiene el escenario anterior.</p>}
    <details><summary>Cómo rellenar las trece columnas</summary>
      <p>Usa UTF-8 y separa con coma o punto y coma. Para decimales con coma utiliza punto y coma entre campos. Evita separadores de miles. El panel admite hasta 480 celdas y de uno a diez años completos consecutivos.</p>
      <ul>
        <li><b>rama, a15, a10</b> · Códigos de hasta 24 caracteres, con letras latinas sin acentos o cifras al inicio. Admiten punto, guion y guion bajo. Cada hijo debe tener un único padre en toda la muestra. Puedes usar otras cantidades de grupos.</li>
        <li><b>periodo, indicador, previa</b> · Una fila por rama final y trimestre (2025T1). Indicador positivo en unidades comunes, por ejemplo miles de horas, y estimación de la edición anterior en M€.</li>
        <li><b>anual, total</b> · Importe anual por rama y total nacional por trimestre, ambos obligatorios en M€. Basta con escribir cada control una vez en una fila del periodo y ámbito correspondiente. Las repeticiones deben coincidir.</li>
        <li><b>meta_a10, tipo_a10, meta_a15, tipo_a15</b> · Objetivo trimestral del grupo en M€ y tipo <code>exacta</code> o <code>blanda</code>. Deja vacías las dos columnas de cada control que no utilices.</li>
        <li><b>fija</b> · Importe exacto de esa celda en M€, opcional. Un cero fija el valor en cero. Deja vacío para estimar.</li>
      </ul>
    </details>
  </details>;
}
function Politicas({variantes,r,s,elegir}){
  const max=Math.max(...variantes.map(f=>f.historia),1e-10);
  return <section className="mmPapel">
    <p className="selloCampus">02 · Coste de proteger el pasado</p>
    <h2>¿Cuánto revisarías para seguir el indicador?</h2>
    {!s.historico.length?<p>Con un solo año no hay trimestres anteriores que proteger. Añade un segundo año al CSV para comparar políticas.</p>:
    s.bloquear?<p>Los {s.historico.length} datos anteriores al último año se han fijado en sus niveles previos. Cambiar λ ya no modifica el resultado.</p>:<>
      <p>Elige una fila. Una barra más corta indica menos revisión histórica. Compara también cuánto varía el cociente entre remuneración e indicador y cuánto se alejan las metas blandas.</p>
      <div className="ciFrontera">
        <div aria-hidden="true"><span>λ</span><span>Revisión histórica</span><span>Variación</span><span>Desvío</span></div>
        {variantes.map(f=><button key={f.lambda} aria-label={"Usar lambda "+peso(f.lambda)+", revisión "+n(f.historia)+" M€, variación "+n(f.rugosidad)+", desvío "+n(f.desvio)} aria-pressed={f.lambda===r.lambda} onClick={()=>elegir(f.lambda)}>
          <b>{peso(f.lambda)}</b><span><i style={{width:100*f.historia/max+"%"}}/>{n(f.historia)}</span><span>{n(f.rugosidad)}</span><span>{n(f.desvio)}</span>
        </button>)}
      </div>
      <small>Magnitudes en M€ con norma euclídea. La variación usa el cociente escalado. El desvío agrupa todas las metas blandas.</small>
    </>}
    <details><summary>Función objetivo y criterio de decisión</summary>
      <p className="bmEq">rⱼₜ = m · yⱼₜ / xⱼₜ<br/>mín Σ (Δrⱼₜ)² + λ Σ histórico (yⱼₜ − pⱼₜ)² + μ Σ blandas (Sᵢ y − bᵢ)²<br/>sujeto a C y = d</p>
      <p>y es el nivel buscado, x el indicador, p la edición previa y m la mediana de todos los indicadores ({n(s.mediana,3)}). Escalar todos los cocientes por la misma mediana da a los tres términos unidades comparables y permite cambiar la unidad del indicador sin alterar el ajuste.</p>
      <p>El primer término es Denton proporcional multivariante. Aplica primeras diferencias dentro de cada rama, incluso entre T4 y T1. Las dos penalizaciones adicionales son decisiones de este simulador. Los pesos miden costes relativos, sin estimar la precisión de las fuentes.</p>
      <p>En cada columna se muestra la raíz de la suma de cuadrados antes de ponderar. Por ejemplo, λ = 10 multiplica por diez el coste cuadrático de revisar la historia. El máximo absoluto y la suma de cambios absolutos son diagnósticos distintos.</p>
      <p>El sistema comprueba la compatibilidad de las ecuaciones exactas, retira las filas redundantes y resuelve las condiciones de Lagrange. Se auditan todas al final. No se imponen cotas de signo. Una cifra negativa exige revisar el escenario.</p>
      <a href="https://www.elibrary.imf.org/display/book/9781475589870/ch006.xml" target="_blank" rel="noreferrer">FMI · Manual de cuentas trimestrales, capítulo 6, apartado 6.93 ↗</a>
    </details>
  </section>;
}

function Arbol({s,r,Tabla}){
  const [p,cambiar]=React.useState(""),[g,seleccionar]=React.useState("");
  const periodo=s.periodos.includes(p)?p:s.periodos.at(-3);
  const grupo=s.grupos.A10.includes(g)?g:s.grupos.A10.includes("O-Q")?"O-Q":s.grupos.A10[0];
  const t=s.periodos.indexOf(periodo),filas=resumir(s,r,t);
  const hijos=filas.filter(f=>f.nivel==="A15"&&f.padre===grupo);
  const detalle=hijos.flatMap(f=>[f,...filas.filter(h=>h.nivel==="Rama"&&h.padre===f.id)]);
  const raiz=filas.filter(f=>f.nivel==="Total"||f.nivel==="A10");
  const cab=["Nivel · código","Previa","Estimada","Revisión","Objetivo","Residuo"];
  const tabla=f=>[f.nivel+" · "+f.id,n(f.previa),n(f.actual),signo(f.cambio),f.control?n(f.control.b)+" · "+f.control.tipo:"—",f.control?signo(f.control.error):"—"];
  const previo=filas.find(f=>f.nivel==="A10"&&f.id===grupo);
  const cambios=s.historico.slice().sort((i,j)=>Math.abs(r.revision[j])-Math.abs(r.revision[i])).slice(0,8);
  return <section className="mmPapel">
    <p className="selloCampus">03 · Total → A10 → A15 → ramas</p>
    <h2>Sigue el ajuste hasta la última rama</h2>
    <div className="invAjustes">
      <Campo titulo="Trimestre de análisis" valores={s.periodos} actual={periodo} cambiar={cambiar}/>
      <Campo titulo="Desglosar grupo A10" valores={s.grupos.A10} actual={grupo} cambiar={seleccionar}/>
    </div>
    <Tabla titulo={"Total y contribuciones al cambio en "+periodo+" · M€"} cab={cab} filas={raiz.map(tabla)}/>
    <Tabla titulo={"Detalle de "+grupo+" · Cada subtotal A15 precede a sus ramas, en M€"} cab={cab} filas={[previo,...detalle].map(tabla)}/>
    <p>La revisión de {grupo} es <b>{signo(previo.cambio)} M€</b>. Los grupos {hijos.map(f=>f.id).join(", ")} suman ese importe antes de redondear. Contar también sus ramas duplicaría la revisión.</p>
    {!!cambios.length&&r.maximo>1e-6&&<details><summary>Localizar las mayores revisiones históricas</summary>
      <Tabla titulo="Celdas anteriores al último año, ordenadas por cambio absoluto · M€" cab={["Rama · periodo","Previa","Estimada","Revisión"]} filas={cambios.map(i=>[s.celdas[i].rama+" · "+s.celdas[i].t,n(s.celdas[i].previa),n(r.y[i]),signo(r.revision[i])])}/>
    </details>}
    <details><summary>Auditar las {s.filas.length} restricciones</summary>
      <p>{s.exactas.length} exactas, {s.base.length} linealmente independientes y {s.blandas.length} blandas. Residuo = estimación menos objetivo. Las blandas admiten diferencias aunque los cierres contables sean exactos.</p>
      <Tabla titulo="Controles originales, incluidas las filas redundantes · M€" cab={["Control","Tipo","Meta","Resultado","Residuo"]} filas={r.auditoria.map(f=>[f.nivel+" · "+f.id+" · "+f.p,f.tipo,n(f.b),n(f.calculado),n(f.error,7)])}/>
    </details>
  </section>;
}

function Cuaderno({leer,poner,s,r,config}){
  const [mostrar,comprobar]=React.useState(false),marcas=leer("lista")||"0000";
  const texto=["Cierre multivariante · ejercicio docente CNTR 2023–2025",
    "Choque "+config[0]+" M€ · A10 "+tipos[config[2]]+" · A15 "+tipos[config[3]],
    "λ "+r.lambda+" · μ "+r.mu+" · Histórico fijo "+(s.bloquear?"sí":"no"),
    "Revisión histórica L2 "+n(r.historia)+" · Mayor cambio "+n(r.maximo)+" · Variación "+n(r.rugosidad)+" · Desvío "+n(r.desvio)+" M€",
    ...preguntas.map(([v],i)=>v+"\n"+leer("valor"+i)),...notas.map((v,i)=>v+"\n"+leer("nota"+i)),
    ...lista.map((v,i)=>(marcas[i]==="1"?"[x] ":"[ ] ")+v)].join("\n\n");
  return <section className="mmPapel">
    <p className="selloCampus">05 · Comité de revisión</p><h2>Defiende tu política de cierre</h2>
    <p>Ejercicio fijo sobre el caso inicial, en millones de euros. Puedes volver a «Cierre de referencia» sin perder las notas.</p>
    <div className="invPractica">
      {preguntas.map(([v,esperado,ayuda],i)=><label key={v}>{v}
        <input maxLength={24} value={leer("valor"+i)} onChange={e=>{comprobar(false);poner("valor"+i,e.target.value);}}/>
        {mostrar&&<small role="status">{corregir(leer("valor"+i),esperado)==="acierto"?"Correcto. ":"Revisa el cálculo. "}{ayuda}</small>}
      </label>)}
      <button className="boton" onClick={()=>comprobar(true)}>Comprobar cálculos</button>
    </div>
    <details><summary>Solución razonada · Cierre de referencia</summary>
      <p>En 2025T2 el total pasa de 202.113 a 202.613 M€. El control exacto de O-Q exige pasar de 55.335 a 55.635 M€. Las demás ramas de A10 absorben 500 − 300 = 200 M€.</p>
      <p>Con λ = 1 y μ = 10, O-P sube 235,05 M€ frente al objetivo de 240. Su residuo es −4,95 M€. Q completa el grupo con 300 − 235,05 = 64,95 M€. Si haces exacta la meta de O-P, Q debe absorber 60 M€. Compara cuánto cambia la historia antes de decidir.</p>
    </details>
    {notas.map((v,i)=><label key={v} className="invNota">{v}<textarea rows={3} maxLength={2000} value={leer("nota"+i)} onChange={e=>poner("nota"+i,e.target.value)}/></label>)}
    {lista.map((v,i)=><label key={v} className="invCheck"><input type="checkbox" checked={marcas[i]==="1"} onChange={e=>poner("lista",marcas.slice(0,i)+(e.target.checked?"1":"0")+marcas.slice(i+1))}/>{v}</label>)}
    <p>El escenario docente y el cuaderno se conservan en Mis trabajos.</p>
    <Descargar nombre="dictamen-cierre.txt" texto={texto}>Descargar dictamen</Descargar>
  </section>;
}
function Replicar({s,r}){
  const archivos=React.useMemo(()=>replicaCierre(s,r),[s,r]);
  return <section className="mmPapel">
    <p className="selloCampus">04 · Entrega y reproducción</p>
    <h2>Exporta el cierre y verifica las cifras</h2>
    <div className="bmBotones"><Descargar nombre="niveles-cierre.csv" texto={salidaCSV(s,r)}>Niveles y revisiones</Descargar>
      <Descargar nombre="controles-cierre.csv" texto={controlCSV(r)}>Auditoría de controles</Descargar></div>
    <p>Las réplicas devuelven las {s.n} cifras en el orden de «Niveles y revisiones». R usa descomposición QR y Python resuelve el sistema de Lagrange. Ambos comprueban todas las restricciones exactas. El CSV numérico de réplica incluye indicador y valor previo (x), ecuaciones independientes (C), metas blandas (S) y auditoría (A). Los índices empiezan en 1.</p>
    <Replica archivos={archivos} nombre="replica-cierre" bloque={null}/>
  </section>;
}
function escenario(csv,config){
  const [delta,compensa,a10,a15,lambda,mu,fijo]=config;
  try{
    const panel=leerPanel(csv||ejemplo({delta,compensa:!!compensa,a10:tipos[a10],a15:tipos[a15]}));
    const s=preparar(panel,!!fijo);
    const variantes=(fijo||!s.historico.length?[lambda]:politicas).map(l=>cerrar(s,l,mu));
    return {s,r:variantes.find(f=>f.lambda===lambda),variantes};
  }catch(error){return {error:error.message};}
}
export default function Cierre({Tabla,borradores,redactar}){
  const pref="inv-cierre-",leer=k=>borradores[pref+k]||"",poner=(k,v)=>redactar(pref+k,v);
  const [csv,archivo]=React.useState(""),[local,ajustar]=React.useState(baseCierre);
  const guardado=leer("modelo");
  const cadena=csv?local.join("|"):validoCierre(guardado)?guardado:baseCierre.join("|");
  const config=cadena.split("|").map(Number);
  const {s,r,variantes,error}=React.useMemo(()=>escenario(csv,cadena.split("|").map(Number)),[csv,cadena]);
  function cambiar(k,v){
    const c=config.slice();c[k]=v;
    if(csv)ajustar(c);else poner("modelo",c.join("|"));
  }
  const campo=(k,titulo,valores,etiquetas,disabled=false)=><Campo {...{titulo,valores,etiquetas,disabled}} actual={config[k]} cambiar={v=>cambiar(k,v)}/>;
  return <main className="envoltorio multimedia mag inv bm ci">
    <a className="mmVolver" href="#/laboratorio/investigacion/benchmarking">← Benchmarking y reconciliación multivariante</a>
    <p className="selloCampus">Simulador de producción · Denton multivariante</p>
    <h1 className="titular">El cierre trimestral, rama a rama</h1>
    <p className="invPregunta">¿Qué parte de la historia estás dispuesto a revisar para encajar las nuevas cifras del trimestre?</p>
    <section className="mmPapel">
      <p className="selloCampus">01 · {csv?"CSV local · solo en memoria":"Caso docente · CNTR 2023–2025"}</p>
      <h2>{csv?"Política para tu panel":"Configura la nueva edición"}</h2>
      {!csv&&<>
        <p>Partimos de la D.1 y las horas asalariadas ajustadas de la CNTR. Los datos hasta A10 proceden del INE. La división en 15 grupos y 20 ramas, los controles de revisión y las dos ediciones del ejercicio son simulados.</p>
        <div className="bmBotones">
          <button onClick={()=>poner("modelo",baseCierre.join("|"))}>Cierre de referencia</button>
          <button onClick={()=>poner("modelo","500|1|2|2|1|10|0")}>Dos metas exactas</button>
          <button onClick={()=>poner("modelo","500|1|2|1|1|10|1")}>Congelar 2023 y 2024</button>
          <button onClick={()=>poner("modelo","500|0|2|1|1|10|0")}>Provocar descuadre</button>
        </div>
        <div className="invAjustes">
          {campo(0,"Cambio del total en 2025T2",[-500,0,500],["−500 M€","0 M€","+500 M€"])}
          {campo(1,"Contrapartida en 2025T4",[1,0],["Compensar íntegramente","Sin compensar"])}
          {campo(2,"A10 · O-Q en 2025T2",[0,1,2],tipos)}
          {campo(3,"A15 · O-P en 2025T2",[0,1,2],tipos)}
        </div>
        <p>El objetivo de O-Q es variar {signo(.6*config[0])} M€ y el de O-P, {signo(.48*config[0])} M€. Una meta libre se omite. Una blanda admite un residuo penalizado. Una exacta debe cumplirse.</p>
        <details><summary>Origen del panel y supuestos de desagregación</summary>
          <p>Edición del 23 de diciembre de 2026. La remuneración de asalariados se expresa en millones de euros corrientes y las horas en miles. Los controles anuales suman los cuatro trimestres ajustados. No son una fuente independiente.</p>
          <p>Los grupos docentes dividen B-E en B-D y E, G-I en G-H e I, M-N en M y N, O-Q en O-P y Q, y R-T en R-S y T. Dentro de O-Q repartimos el 35 % a O, el 30 % a P y el 35 % a Q. Aplicamos las mismas proporciones fijas a las horas y a la D.1. La plantilla contiene el detalle de todas las ramas.</p>
          <p>El ejercicio compara el ajuste con esos niveles previos. Incluso sin choque puede haber cambios por el criterio de Denton. Las revisiones no representan diferencias observadas entre publicaciones del INE.</p>
          <div className="invEnlaces">{[67825,67827].map((id,i)=><a key={id} href={"https://www.ine.es/jaxiT3/Tabla.htm?t="+id} target="_blank" rel="noreferrer">INE · {i?"Horas asalariadas":"Remuneración"} ↗</a>)}</div>
        </details>
      </>}
      <Importar {...{csv}} cargar={v=>{archivo(v);ajustar(baseCierre);}}/>
      <div className="invAjustes">
        {campo(6,"Historia anterior al último año",[0,1],["Permitir revisiones","Fijar todos los niveles previos"],s?.T===4)}
        {campo(4,"Penalización histórica · λ",politicas,politicas.map(peso),!!config[6]||s?.T===4)}
        {campo(5,"Peso de las metas blandas · μ",confianzas,confianzas.map(peso),s?.blandas.length===0)}
      </div>
      {error?<div className="invAviso" role="alert"><b>Estimación detenida</b><p>{error}</p>
        {!csv&&!config[1]&&<button className="boton" onClick={()=>cambiar(1,1)}>Compensar en T4</button>}
        {!!config[6]&&<button className="boton" onClick={()=>cambiar(6,0)}>Permitir revisiones</button>}</div>:
        <><p>{s.hojas.length} ramas · {s.T} trimestres · {s.n} niveles · {s.base.length} ecuaciones independientes</p>
          <div className="invCifras" role="status">
            <div><small>Mayor residuo exacto</small><strong>{r.error<1e-6?"< 1 €":"1 €"}</strong></div>
            <div><small>Mayor revisión histórica</small><strong>{n(r.maximo)} M€</strong></div>
            <div><small>Σ revisiones absolutas históricas</small><strong>{n(r.coste)} M€</strong></div>
            <div><small>Desvío de metas blandas</small><strong>{n(r.desvio)} M€</strong></div>
          </div>
          {!!r.negativos&&<p role="alert" className="invAviso">Hay {r.negativos} estimaciones negativas. Revisa los controles antes de utilizar estas cifras.</p>}
        </>}
    </section>
    {!error&&<>
      <Politicas {...{variantes,r,s}} elegir={v=>cambiar(4,v)}/>
      <Arbol key={csv?"local":"ejemplo"} {...{s,r,Tabla}}/>
      <Replicar {...{s,r}}/>
      {!csv&&<Cuaderno {...{leer,poner,s,r,config}}/>}
    </>}
    <div className="mmPie"><a href="#/laboratorio/investigacion">Máster e investigación →</a><a href="#/trabajos">Mis trabajos →</a></div>
  </main>;
}
