import React from "react";
import {Ajuste,Lineas} from "./Controles.jsx";
import {Replica} from "./Seminario.jsx";
import {fmt} from "../practica.js";
import {datos,simular,aciertos,replica} from "../integracionEmpleo.js";
import {iniciar,editar,valido,etapas,completo,numero} from "../mesaFuentes.js";
import "./ediciones.css";
import "./integracionEmpleo.css";

const firmar=["He distinguido personas, altas y puestos de trabajo.","He cuantificado el cambio de estimación y la diferencia con la CNTR.","He identificado una limitación y un contraste que podría cambiar mi conclusión."];
const acciones=["Comprobar las unidades","Fijar estimación de octubre","Abrir el contraste con la CNTR","Entregar la defensa"];
const enPct=(v,n=2)=>fmt(v,n)+" %";
const pp=v=>(v>=.005?"+":"")+fmt(v)+" pp";
const hoy=datos.at(-1),base=datos.at(-5);
const serie=id=>"https://www.ine.es/consul/serie.do?L=0&d=true&s="+id;
const fuentes=[
  ["EPA · Asalariados · EPA450287",serie("EPA450287")],
  ["TGSS · Afiliación media por regímenes","https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/EST8/EST10/EST290/EST291?changeLanguage=es"],
  ["ETCL · Coste salarial · ETCL14396",serie("ETCL14396")],
  ["CNTR · Personas asalariadas · CNTR7935",serie("CNTR7935")],
  ["CNTR · Puestos asalariados · CNTR8019",serie("CNTR8019")],
  ["CNTR · ETC asalariados · CNTR8097",serie("CNTR8097")],
  ["CNTR · Horas asalariadas · CNTR8175",serie("CNTR8175")],
  ["CNTR · Sueldos y salarios · CNTR7495",serie("CNTR7495")]
];
function Tabla({titulo,cab,filas}){
  return <div className="edTabla" tabIndex={0} role="region" aria-label={titulo}>
    <table><caption>{titulo}</caption><thead><tr>{cab.map(v=><th key={v} scope="col">{v}</th>)}</tr></thead>
    <tbody>{filas.map(([t,...datos])=><tr key={t}><th scope="row">{t}</th>{datos.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table>
  </div>;
}
function Cifras({items}){
  return <dl className="edCifras" aria-live="polite">{items.map(([t,v])=><div key={t}><dt>{t}</dt><dd>{v}</dd></div>)}</dl>;
}
function Historia({r,diciembre}){
  const k=diciembre?"diciembre":"octubre";
  const variantes=[...new Set([0,50,r.peso,100])].sort((a,b)=>a-b).map(simPeso=>simular(simPeso));
  return <div>
    <h3>¿Cómo habría funcionado en los 17 trimestres anteriores?</h3>
    <p>De 2022T2 a 2026T2. Se reserva 2026T3 para la evaluación. Compara la trayectoria de la masa salarial con la serie original de la CNTR.</p>
    <Lineas a={r.historia.map(f=>f.observado)} b={r.historia.map(f=>f[k])}
      leyenda={["D.11 observada (%)","Estimación (%)"]} eje={["2022T2","2023T2","2024T2","2025T2","2026T2"]} d={1}/>
    <Tabla titulo="Errores en pp · Observado menos estimado" cab={["Peso EPA","MAE puestos","Media D.11","MAE D.11","RMSE D.11"]}
      filas={variantes.map(z=>[(z.peso===r.peso?"Tu mezcla · ":"")+z.peso+" %",fmt(z.emp),...(diciembre?z.dic:z.oct).map(v=>fmt(v))])}/>
    <details><summary>Ver las tasas y los errores por trimestre</summary>
      <p>MAE es la media de los errores absolutos. RMSE eleva al cuadrado cada error, calcula la media y extrae la raíz. Penaliza más los errores grandes. La media con signo positiva indica infraestimación. Las tasas interanuales se solapan y esta muestra corta no demuestra superioridad futura.</p>
      <Tabla titulo="Tasas interanuales y error de D.11" cab={["Periodo","EPA","TGSS","Empleo sintético","ETCL usada","Estimación D.11","CNTR D.11","Error"]}
        filas={r.historia.map(f=>[f.t,...[f.epa,f.af,f.empleo,diciembre?f.salario:f.rezago,f[k],f.observado].map(v=>enPct(v)),pp(f.observado-f[k])])}/>
    </details>
  </div>;
}
function Descomponer({f}){
  return <>
    <h3>¿Qué parte de la discrepancia viene del empleo?</h3>
    <Tabla titulo="Asalariados · CNTR sin ajustar · Crecimiento interanual" cab={["Concepto","2025T3","2026T3","Tasa"]}
      filas={[["Personas (miles)","personas"],["Puestos (miles)","puestos"],["ETC (miles)","etc"],["Horas (miles)","horas"],["D.11 (M€)","d11"]].map(([t,k])=>
        [t,fmt(base[k],k==="d11"?0:1),fmt(hoy[k],k==="d11"?0:1),enPct(k==="d11"?f.observado:f[k],4)])}/>
    <p>La D.11 por puesto crece un {enPct(f.medio,4)}. Se obtiene dividiendo la masa de cada trimestre por sus puestos antes de calcular la tasa. En la ETCL el coste salarial por trabajador crece un {enPct(f.salario,4)}.</p>
    <div className="edPrueba">
      <b>De la estimación de diciembre a la cifra observada</b>
      <p>Al sustituir el empleo sintético por los puestos de la CNTR, la contribución es de <b>{pp(f.cantidad)}</b>. Al sustituir el salario de la ETCL por la D.11 por puesto, es de <b>{pp(f.precio)}</b>.</p>
      <p>La suma da la brecha sin redondear. Esta atribución contable no identifica causas. El componente salarial también recoge diferencias de composición y cobertura.</p>
      <details><summary>Cómo se reparte la interacción</summary>
        <p>Calcula el cambio primero sustituyendo el empleo y después el salario. Repite en orden inverso y promedia las dos contribuciones de cada factor. Así no se asigna toda la interacción al último factor sustituido.</p>
        <p>Con tasas en %, e y s estimadas, E y S observadas, el empleo aporta (E − e) × [1 + (s + S)/200] y el salario aporta (S − s) × [1 + (e + E)/200] puntos porcentuales.</p>
      </details>
    </div>
  </>;
}

export default function IntegracionEmpleo({borradores={},redactar}){
  const guardado=borradores["ed-fuentes"];
  const x=valido(guardado)?JSON.parse(guardado):iniciar();
  const j=x.fase,r=simular(x.peso),f=r.actual,ok=aciertos(x,f);
  const guardar=(k,v)=>redactar("ed-fuentes",JSON.stringify(editar(x,k,v)));
  const elegir=(k,t,ops)=><label>{t}<select value={x[k]} onChange={e=>guardar(k,e.target.value)}>
    <option value="">Elige una opción</option>{ops.map(([id,n])=><option key={id} value={id}>{n}</option>)}</select></label>;
  const escribir=(k,t)=><label>{t}<textarea rows={4} maxLength={1600} value={x[k]} onChange={e=>guardar(k,e.target.value)}/></label>;
  const cifra=(k,t)=><label>{t}<input type="text" maxLength={10} value={x[k]} onChange={e=>guardar(k,e.target.value)}/>
    <small>{x[k]&&!Number.isFinite(numero(x[k]))?"Escribe un número sin unidades.":"Usa dos decimales y conserva el signo."}</small></label>;
  const puntos=ok.filter(Boolean).length;
  const informe=j===4?[
    "Comité técnico · España · 2026T3 · D.11 a precios corrientes sin ajustar",
    "Simulación retrospectiva con series consultadas el 30/12/2026. Variaciones interanuales.",
    "EPA "+enPct(f.epa)+" · TGSS "+enPct(f.af)+" · Peso EPA "+x.peso+" % · Empleo combinado "+enPct(f.empleo),
    "Octubre · ETCL anterior "+enPct(f.rezago)+" · D.11 estimada "+enPct(f.octubre),x.motivo,
    "Diciembre · ETCL corriente "+enPct(f.salario)+" · D.11 estimada "+enPct(f.diciembre)+" · Actualización "+pp(f.cambio),x.revision,
    "MAE histórico de D.11 · Octubre "+fmt(r.oct[1])+" pp · Diciembre "+fmt(r.dic[1])+" pp",
    "CNTR · "+enPct(f.observado)+" · Brecha "+pp(f.brecha)+" · Empleo "+pp(f.cantidad)+" · Salario "+pp(f.precio),
    "Defensa",x.defensa,"Controles automáticos "+puntos+"/5 · Autoevaluación 3/3",
    ...fuentes.map(([n,url])=>n+" · "+url)
  ].join("\n\n"):"";
  return <main className="envoltorio laboratorio datos mmCierre edLab intLab">
    <div className="lineaLab"><a href="#/laboratorio/datos">← Datos reales</a><a href="#/trabajos">Mis trabajos →</a></div>
    <p className="selloCampus">Estadística oficial · España · 2026T3</p>
    <h1 className="titular">Cuatro fuentes para estimar la masa salarial</h1>
    <p className="lede">¿Cuánto crecieron los sueldos y salarios? Combina la EPA y la afiliación, incorpora el coste salarial de la ETCL y defiende la estimación ante el comité.</p>
    <div className="cnFases">{etapas.map((t,i)=><span key={t} aria-current={j===i?"step":undefined}>{i<j?"✓":i+1} {t}</span>)}</div>
    <section className="panelLab" key={j}>
      <p className="selloCampus" role="status">{j+1} de 5 · {etapas[j]}</p>
      {j===0&&<>
        <h2>¿Qué mide cada fuente?</h2>
        <p>El objetivo es la tasa interanual de la D.11 en euros corrientes, sin ajuste de calendario ni estacionalidad. La D.1 incorpora además las cotizaciones sociales de los empleadores. Mantén el mismo tratamiento en todas las series.</p>
        <div className="intFuentes">{[
          ["EPA","Personas","Asalariados residentes en viviendas familiares. Una persona con varios empleos se cuenta una vez según su empleo principal."],
          ["Afiliación","Altas","Aproximación por cuenta ajena. Una persona puede generar varias altas. El registro tiene reglas propias y no cubre todo el empleo."],
          ["ETCL","Euros por trabajador y mes","Encuesta a cuentas de cotización. La cobertura de industria, construcción y servicios deja fuera, entre otros, agricultura y hogares empleadores."],
          ["CNTR","Empleo interior","Actividad de unidades productoras residentes. Distingue personas, puestos, equivalentes a tiempo completo (ETC) y horas efectivamente trabajadas."]
        ].map(([n,u,t])=><article key={n}><strong>{n}</strong><b>{u}</b><p>{t}</p></article>)}</div>
        {elegir("unidad","Si una persona ocupa dos empleos asalariados, ¿qué magnitud cuenta ambos con independencia de la jornada?",[["personas","Personas asalariadas"],["puestos","Puestos asalariados"],["etc","Puestos ETC"]])}
        {elegir("coste","Para aproximar la D.11 con un indicador de puestos, ¿qué serie de la ETCL elegirías?",[["laboral","Coste laboral total por trabajador"],["hora","Coste salarial por hora"],["salarial","Coste salarial total por trabajador"]])}
      </>}
      {j===1&&<>
        <h2>Elige cuánto peso dar al registro</h2>
        <p className="edPrueba">{ok[0]?"Bien identificados los puestos.":"Una persona con dos empleos aporta dos puestos. Los ETC dependen de la jornada."} {ok[1]?"El coste salarial por trabajador es la referencia más cercana.":"Usamos coste salarial por trabajador. El coste laboral añade otros conceptos y una tarifa por hora exigiría una estimación de horas."}</p>
        <p>La EPA del 27 de octubre ya está disponible. Como aún falta la ETCL de 2026T3, mantén la última tasa interanual de coste salarial, la de 2026T2. Combina tasas de empleo para aproximar puestos.</p>
        <Tabla titulo="España · Miles · Series originales" cab={["Fuente","2025T3","2026T3","Interanual"]}
          filas={[["EPA · Personas",fmt(base.epa,1),fmt(hoy.epa,1),enPct(f.epa,4)],["TGSS · Altas",fmt(base.af,1),fmt(hoy.af,1),enPct(f.af,4)]]}/>
        <details><summary>Auditar la afiliación de julio a septiembre</summary>
          <Tabla titulo="Altas medias por cuenta ajena aproximadas · Unidades" cab={["Mes","2025","2026"]}
            filas={["Julio","Agosto","Septiembre"].map((mes,i)=>[mes,fmt(base.ss[i]),fmt(hoy.ss[i])])}/>
          <p>Sumamos Régimen General sin sistemas especiales, agrario, hogar, mar por cuenta ajena y carbón. Los cuidadores ya están incluidos. Se excluyen autónomos y mar por cuenta propia. Damos el mismo peso a cada mes, sin ponderar por días laborables. La tasa compara las dos medias trimestrales.</p>
        </details>
        <details><summary>Auditoría · ¿Puede haber menos puestos que personas?</summary>
          <p>En 2021T2, las series originales de asalariados recogen {fmt(datos[1].personas,1)} miles de personas y {fmt(datos[1].puestos,1)} miles de puestos. ¿Qué comprobarías antes de corregir una de las dos cifras?</p>
          <details><summary>Ver el control de coherencia</summary>
            <p>La diferencia es de {fmt((datos[1].personas-datos[1].puestos)*1000,0)} personas por encima del número de puestos. Con el mismo universo y periodo, si cada persona ocupa al menos un puesto, cabría esperar el orden contrario. La discrepancia requiere revisión.</p>
            <p>Comprueba en la <a href="https://www.ine.es/jaxiT3/Tabla.htm?t=67827" target="_blank" rel="noreferrer">tabla 67827 del INE ↗</a> la situación profesional, la rama total, el dato base y la ausencia de ajuste. El CSV y la API coinciden. Conserva los valores, solicita aclaración metodológica y documenta el efecto sobre la tasa interanual de puestos de 2022T2. Las cifras por sí solas no explican el origen.</p>
          </details>
        </details>
        <div className="intPeso"><Ajuste nombre="Peso de la EPA" min={0} max={100} paso={5} v={x.peso} set={v=>guardar("peso",v)}/>
          <div className="intBarra" aria-hidden="true"><span style={{width:x.peso+"%"}}/></div>
          <div><span>EPA {x.peso} %</span><span>TGSS {100-x.peso} %</span></div></div>
        <Cifras items={[["Empleo sintético",enPct(f.empleo)],["Salario · ETCL 2026T2",enPct(f.rezago)],["D.11 · Octubre",enPct(f.octubre)]]}/>
        <p>Si e es la tasa ponderada de empleo y s la salarial, la tasa de la masa es e + s + e × s / 100. El último término recoge su interacción. Se combinan tasas porque las unidades y coberturas de los niveles difieren.</p>
        <Historia r={r} diciembre={false}/>
        {escribir("motivo","Justifica tu ponderación frente a otra. ¿Qué diferencia de cobertura revisarías antes de publicar?")}
      </>}
      {j===2&&<>
        <h2>El 17 de diciembre llega la ETCL</h2>
        <p>El coste salarial por trabajador y mes pasa de {fmt(base.etcl)} € en 2025T3 a {fmt(hoy.etcl)} € en 2026T3. Mantén el empleo en {enPct(f.empleo,4)} con un peso EPA del {x.peso} %. Sustituye únicamente la señal salarial.</p>
        <Tabla titulo="Dos estimaciones de la misma tasa interanual" cab={["Información","Salario","D.11 estimada"]}
          filas={[["Octubre · ETCL T2",enPct(f.rezago,4),enPct(f.octubre,4)],["Diciembre · ETCL T3",enPct(f.salario,4),enPct(f.diciembre,4)]]}/>
        {cifra("cambio","¿Cuánto cambia la estimación? Diciembre menos octubre, en pp")}
        <p>Con tu peso, el error absoluto medio histórico de D.11 pasa de {fmt(r.oct[1])} a {fmt(r.dic[1])} pp. La actualización de tu modelo es distinta de la revisión de una publicación oficial.</p>
        <details><summary>Revisar el historial con la ETCL del trimestre</summary><Historia r={r} diciembre/></details>
        {escribir("revision","Explica la actualización y qué riesgo sigue abierto aunque ya conozcas el dato salarial.")}
      </>}
      {j>=3&&<>
        <h2>{j===3?"El comité contrasta tu cifra":"Informe para el comité técnico"}</h2>
        <Cifras items={[["Tu modelo · Diciembre",enPct(f.diciembre,4)],["CNTR · 23 dic.",enPct(f.observado,4)],["Actualización del modelo",pp(f.cambio)]]}/>
        <p>Tu modelo estima {fmt(f.euros,1)} millones de euros frente a los {fmt(hoy.d11,0)} millones observados. Ambos importes corresponden a sueldos y salarios brutos del trimestre. El cálculo parte de la D.11 del mismo trimestre del año anterior.</p>
        {j===3&&<>
          {cifra("brecha","Calcula la brecha en pp · CNTR menos estimación de diciembre")}
          <Descomponer f={f}/>
          <h3>«¿Por qué no usamos directamente las altas?»</h3>
          {elegir("respuesta","Elige la respuesta que defenderías",[["error","Toda divergencia prueba un error muestral de la EPA"],["puente","Debemos conciliar pluriempleo, cobertura y residencia antes de equiparar las series"],["fraude","La diferencia mide exactamente el empleo no declarado"]])}
          <details><summary>Recuperar tus decisiones</summary><p>EPA {x.peso} % · Octubre {enPct(f.octubre)}. {x.motivo}</p><p>{x.revision}</p></details>
          {escribir("defensa","Ensaya una intervención de 90 segundos. Resume la evidencia, contesta a la objeción y propone un contraste por ramas.")}
          <fieldset><legend>Autoevaluación de la defensa</legend>{firmar.map((t,i)=><label key={t}><input type="checkbox" checked={x.rubrica[i]==="1"} onChange={e=>guardar("rubrica",x.rubrica.slice(0,i)+(e.target.checked?"1":"0")+x.rubrica.slice(i+1))}/> {t}</label>)}</fieldset>
        </>}
        {j===4&&<>
          <p><b>{puntos}/5 controles automáticos</b> · Defensa autoevaluada por separado. Tolerancia de 0,005 pp en los cálculos.</p>
          <Tabla titulo="Corrección del primer envío" cab={["Pregunta","Referencia","Resultado"]} filas={[
            ["Unidad","Puestos asalariados"],["ETCL","Coste salarial por trabajador"],["Actualización · "+x.cambio+" pp",pp(f.cambio)],["Brecha · "+x.brecha+" pp",pp(f.brecha)],["Objeción","Conciliar coberturas"]
          ].map((v,i)=>[...v,ok[i]?"Correcto":"Revisar"])}/>
          <p>El registro puede contar varias relaciones por persona y la residencia del trabajador no determina la de la unidad productora. Con estas tablas agregadas no se identifica cuánto de la brecha se debe a cada diferencia.</p>
          <blockquote>{x.defensa}</blockquote>
          <a className="cta" download="comite-fuentes-2026T3.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(informe.toWellFormed?.()??informe)}>Descargar informe ↓</a>
          <details><summary>Revisar el reparto y mis decisiones</summary><p>EPA {x.peso} % · Octubre {enPct(f.octubre)}. {x.motivo}</p><p>{x.revision}</p><Descomponer f={f}/></details>
          <details><summary>Reproducir la estimación con R, Python y CSV</summary>
            <p>Las columnas mes1, mes2 y mes3 del CSV recogen las altas medias mensuales en unidades. EPA, personas, puestos, ETC y horas se expresan en miles, la ETCL en euros mensuales y la D.11 en millones de euros. Los programas incluyen tu peso de la EPA del {x.peso} %.</p>
            <Replica archivos={replica(x.peso)} nombre={"integracion-empleo-epa-"+x.peso} bloque={null}/>
          </details>
          <details><summary>Consultar las ocho referencias de datos</summary>
            <ul>{fuentes.map(([n,url])=><li key={n}><a href={url} target="_blank" rel="noreferrer">{n} ↗</a></li>)}</ul>
          </details>
        </>}
      </>}
      {j<4&&<button className="cta" disabled={!completo(x)} onClick={()=>{guardar("fijar");window.scrollTo(0,0);}}>{acciones[j]}</button>}
      <p className="nota">Simulación retrospectiva con series originales de 2021T1 a 2026T3 consultadas el 30/12/2026. Se reproduce el calendario de llegada de las señales usando una sola edición. Las series históricas pueden contener revisiones. El modelo es docente y no reproduce el procedimiento interno del INE.</p>
      <p className="nota">Cada paso fija tus respuestas. El borrador se guarda en este navegador y en tu copia de progreso.</p>
      {guardado&&<button className="boton" onClick={()=>{if(window.confirm("¿Borrar este ejercicio y volver a elegir los pesos?"))redactar("ed-fuentes","");}}>Empezar de nuevo</button>}
    </section>
    <div className="enlacesCampus"><a href="#/ficha/10.15">Empleo en contabilidad nacional →</a><a href="#/proyectos/registros">Integrar un registro con la EPA →</a><a href="#/laboratorio/datos/produccion">Cierre de empleo y rentas →</a></div>
  </main>;
}
