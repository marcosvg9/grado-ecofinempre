import Ampliable from "./Ampliable.jsx";
import React from "react";
import {Replica} from "./Seminario.jsx";
import {fmt} from "../practica.js";
import {corregir} from "../avanzado/correccion.js";
import {opciones,validaMetodos} from "../opcionesMetodos.js";
import {preparar} from "../resultadosMetodos.js";
import {informe} from "../informeMetodos.js";
import {ramas} from "../datos/jerarquiaCNTR.js";
import "./metodos.css";
import RobustezMesa from "./RobustezMesa.jsx";
import {robustezMesa,opcionesRiesgo} from "../avanzado/robustezMesa.js";
import {replicaRobustez} from "../avanzado/replicaRobustez.js";
import {resumenRobustez,anexarRobustez} from "../avanzado/informeRobustez.js";
import {validaRobustez,camposMesa} from "../disenoEstadistico.js";
import {GuardarMesa,GraficoMesa} from "./MesaEstadistica.jsx";
import GraficoTerritorio from "./GraficoTerritorio.jsx";
import Estructural from "./Estructural.jsx";
import ImpulsoMonetario from "./ImpulsoMonetario.jsx";
import Regimenes from "./Regimenes.jsx";
import {ajustarRegimenes,compararRegimenes,anexoRegimenes,fuentesRegimenes} from "../avanzado/regimenes.js";
import ValidacionCiclo from "./ValidacionCiclo.jsx";
import {comparar,tablasComparacion,metodoComparacion} from "../avanzado/validacionCiclo.js";

const estadosMes=["Expansión sin aviso","Recesión omitida","Falsa alarma","Recesión detectada"];
function CalendarioCiclo({filas,indice,seleccionar}){
  return <div className="calendarioCiclo">
    <strong>Alertas mes a mes</strong>
    <p>Selecciona un mes para ver su distancia al umbral en el gráfico.</p>
    <table aria-label="Clasificación mensual del ciclo">
      <thead><tr><th scope="col">Año</th>{Array.from("EFMAMJJASOND",(m,i)=><th key={i} scope="col">{m}</th>)}</tr></thead>
      <tbody>{filas.filter((_,i)=>i%12===0).map(([mes],j)=><tr key={mes}>
        <th scope="row">{mes.slice(0,4)}</th>
        {filas.slice(12*j,12*j+12).map(([t,,a,y],k)=>{
          const estado=a*2+y,i=12*j+k;
          return <td key={t}><button type="button" aria-label={t+" · "+estadosMes[estado]} aria-pressed={i===indice}
            data-estado={estado} onClick={()=>seleccionar(i)}>{["·","−","+","✓"][estado]}</button></td>;
        })}
      </tr>)}</tbody>
    </table>
    <small>✓ Recesión detectada · + Falsa alarma · − Recesión omitida · Los puntos indican expansión sin aviso.</small>
    <p role="status">{filas[indice][0]} · {estadosMes[2*filas[indice][2]+filas[indice][3]]} · Distancia {fmt(filas[indice][1],3)}</p>
  </div>;
}

function Perfil({r}){
  const [indice,seleccionar]=React.useState(r.indiceInicial??0);
  const fila=r.perfil[indice];
  const escala=Math.max(.001,...r.perfil.flatMap(f=>f.slice(1).map(Math.abs)),...(r.banda||[]).flat().map(Math.abs));
  const borde=j=>r.banda.map((f,i)=>x(i)+","+y(f[j]));
  const x=i=>14+612*i/(r.perfil.length-1);
  const y=v=>107-91*v/escala;
  const panel=<>
    <label>Explorar el gráfico · <strong>{fila[0]}</strong>
      <input type="range" min="0" max={r.perfil.length-1} value={indice} aria-valuetext={fila[0]} onChange={e=>seleccionar(+e.target.value)}/>
    </label>
    <div className="extremosPerfil"><small>{r.perfil[0][0]}</small><small>{r.perfil.at(-1)[0]}</small></div>
    <output>{r.etiquetas.map((t,i)=><span key={t}>{t} · <b>{fmt(fila[i+1],3)}</b></span>)}</output>
    {r.banda&&<p role="status">Banda predictiva del 95 % en naranja claro · {fmt(r.banda[indice][0],3)} a {fmt(r.banda[indice][1],3)} · {fila[1]>=r.banda[indice][0]&&fila[1]<=r.banda[indice][1]?"Dentro":"Fuera"}</p>}
    {r.recesion&&<p role="status">Fondo sombreado en meses objetivo de recesión · Umbral punteado de {r.corte} pb<br/>{fila[0]} · {r.recesion[indice]?"Recesión":"Expansión"} · {r.etiquetas.map((t,j)=>t+" ("+(fila[j+1]<r.corte?"aviso":"sin aviso")+")").join(" · ")}</p>}
    </>;
  return <figure className="mtPerfil">
    <figcaption>{r.eje}</figcaption>
    <Ampliable titulo={r.eje} panel={panel}>
    <svg viewBox="0 0 640 214" aria-hidden="true">
      {r.recesion?.map((v,i)=>v?<rect key={i} x={x(i)-306/(r.perfil.length-1)} y="8" width={612/(r.perfil.length-1)} height="198" fill="#e1d3c4"/>:null)}
      {r.banda&&<polygon points={[...borde(0),...borde(1).reverse()].join(" ")} fill="#f3d9bd"/>}
      <path d="M14 107H626" stroke="#79918e"/>
      {r.corte!=null&&<path d={"M14 "+y(r.corte)+"H626"} stroke="#42445b" strokeWidth="2" strokeDasharray="3 4"/>}
      <path d={"M"+x(indice)+" 8v198"} stroke="#79918e" strokeDasharray="4 4"/>
      {r.etiquetas.map((t,j)=><g key={t} stroke={j?"#a14b1c":"#00685d"}>
        <polyline strokeWidth="3" strokeDasharray={j?"7 4":undefined} fill="none" points={r.perfil.map((f,i)=>x(i)+","+y(f[j+1])).join(" ")}/>
        <circle cx={x(indice)} cy={y(fila[j+1])} r="5" fill="white" strokeWidth="3"/>
      </g>)}
    </svg>
    </Ampliable>
    {panel}
    {r.clasificacion&&<CalendarioCiclo filas={r.clasificacion} indice={indice} seleccionar={seleccionar}/>}
  </figure>;
}

function Supervivencia({r}){
  const [indice,seleccionar]=React.useState(r.indiceInicial);
  const fila=r.perfil[indice],fin=r.perfil.length-1;
  const x=i=>36+382*i/fin,y=v=>174-1.56*v;
  const marcas=[0,Math.floor(fin/2),fin];
  const panel=<>
    <label>Tiempo hasta el reempleo · <strong>{fila[0]}</strong>
      <input type="range" min="0" max={fin} value={indice} aria-valuetext={fila[0]} onChange={e=>seleccionar(+e.target.value)}/>
    </label>
    <output>{r.etiquetas.map((t,j)=><span key={t}>{t} · <b>{fmt(fila[j+1],2)} %</b><br/>{r.riesgos[indice][j]} en seguimiento al cierre</span>)}</output>
  </>;
  return <figure className="mtPerfil">
    <figcaption>{r.eje}</figcaption>
    <Ampliable titulo={r.eje} panel={panel}>
    <svg viewBox="0 0 442 203" role="img" aria-label="Curvas escalonadas de Kaplan–Meier. La tabla por intervalos ofrece los valores exactos de seguimiento.">
      {[0,25,50,75,100].map(v=><g key={v}>
        <path d={"M36 "+y(v)+"H418"} stroke="#79918e" opacity={v===50?1:.4}/>
        <text x="30" y={y(v)+4} fontSize="13" textAnchor="end" fill="currentColor">{v}</text>
      </g>)}
      {marcas.map(i=><text key={i} x={x(i)} y="194" fontSize="13" textAnchor="middle" fill="currentColor">{i*2}</text>)}
      <path d={"M"+x(indice)+" 10V174"} stroke="currentColor" strokeDasharray="3 3"/>
      {r.etiquetas.map((t,j)=><g key={t} stroke={j?"#a14b1c":"#00685d"} strokeWidth="2.6">
        <path fill="none" strokeDasharray={j?"6 3":undefined} d={r.perfil.map((f,i)=>i?"H"+x(i)+"V"+y(f[j+1]):"M36 18").join(" ")}/>
        <circle cx={x(indice)} cy={y(fila[j+1])} r="4" fill="white"/>
      </g>)}
    </svg>
    </Ampliable>
    {panel}
    </figure>;
}

function MapaBanca({r,config,cambiar}){
  return <div className="mapaBanca">
    <h3>Metas incumplidas por escenario</h3>
    <p>Selecciona una celda para actualizar el informe. Las filas indican el aumento de APR y las columnas el de salidas brutas.</p>
    <table><thead><tr><th scope="col">APR</th>{r.mapa[0].celdas.map(c=><th key={c.f} scope="col">+{c.f} %</th>)}</tr></thead>
      <tbody>{r.mapa.map(({a,celdas})=><tr key={a}><th scope="row">+{a} %</th>
        {celdas.map(({f,estado,cet,liq})=><td key={f}><button type="button" data-estado={estado}
          aria-label={"APR +"+a+" %, salidas +"+f+" %, objetivos incumplidos · "+estado}
          title={"CET1 "+fmt(cet,2)+" % · LCR "+fmt(liq,2)+" %"}
          aria-pressed={a===config[2]&&f===config[3]}
          onClick={()=>cambiar([config[0],config[1],a,f,config[4]].join("|"))}><span className="bancaLargo">{estado}</span><span className="bancaCorto">{{Capital:"C",Liquidez:"L",Ambos:"C+L",Ninguno:"✓"}[estado]}</span></button></td>)}
      </tr>)}</tbody></table>
    <p className="bancaCorto">✓ Cumple ambas metas · C Falta capital · L Falta liquidez · C+L Faltan ambos</p>
    <p role="status">Con APR +{config[2]} % y salidas +{config[3]} % · CET1 <b>{r.cifras[0][1]}</b> · LCR <b>{r.cifras[1][1]}</b></p>
  </div>;
}

function Balance({delta,actual,elegir}){
  const max=Math.max(.001,...delta.map(Math.abs));
  const sectores=opciones.conjunto.campos[0][1];
  return <div className="mtBalance">
    <h3>Ganancia de precisión por rama</h3>
    <p>Selecciona una rama para explorarla. Las barras a la derecha indican cuánto baja el MAE conjunto frente a las etapas ponderadas, en M€.</p>
    <div className="mtEscala"><span>Mayor error</span><span>Menor error</span></div>
    {delta.map((v,i)=><button type="button" key={ramas[i]} aria-pressed={i===actual}
      title={sectores[i]} aria-label={sectores[i]+" · ganancia de "+fmt(v)+" millones"}
      onClick={()=>elegir(i)}>
      <b>{ramas[i]}</b>
      <span aria-hidden="true"><i style={{width:50*Math.abs(v)/max+"%",[v<0?"right":"left"]:"50%",background:v<0?"#a14b1c":"#00685d"}}/></span>
      <strong>{v>0?"+":""}{fmt(v)}</strong>
    </button>)}
  </div>;
}

const rubrica=["Identifico la fuente y la unidad de medida.","Distingo datos observados y supuestos del ejercicio.","Reproduzco los dos cálculos.","Defiendo la conclusión ante un cambio de escenario."];
export default function Metodos({id,Tabla,borradores,redactar}){
  const c=opciones[id],pref="inv-"+id+"-";
  const leer=k=>borradores[pref+k]||"",poner=(k,v)=>redactar(pref+k,v);
  const codigo=validaMetodos(id,leer("modelo"))?leer("modelo"):c.base.join("|");
  const config=codigo.split("|").map(Number);
  const ref=id==="mesa"&&validaMetodos(id,leer("referencia"))?leer("referencia"):"";
  const r=React.useMemo(()=>preparar[id](codigo.split("|").map(Number),ref?ref.split("|").map(Number):undefined),[id,codigo,ref]);
  const riesgo=validaRobustez(leer("robustez"))?leer("robustez"):opcionesRiesgo.join("|");
  const paquete=React.useMemo(()=>{
    if(id!=="mesa")return null;
    const cfg=codigo.split("|").map(Number);
    const t=robustezMesa(cfg,r.guardado,riesgo.split("|").map(Number));
    return {t,res:resumenRobustez(cfg,t),archivos:replicaRobustez(cfg,t)};
  },[id,codigo,r,riesgo]);
  const campos=r.mesa?camposMesa(config):c.campos;
  const marcas=leer("lista")||"0000",notas=[0,1,2].map(i=>leer("nota"+i));
  const [incluir,incluirNotas]=React.useState(false);
  const [coste,abierto]=(leer("prueba")||"2|0").split("|").map(Number);
  const contraste=React.useMemo(()=>id==="recesiones"?comparar(coste):null,[id,coste]);
  const [peso,umbral,prueba]=(leer("regimenes")||"2|0|0").split("|").map(Number);
  const ajuste=React.useMemo(()=>id==="recesiones"?ajustarRegimenes():null,[id]);
  const prob=React.useMemo(()=>ajuste&&compararRegimenes(ajuste,peso,umbral),[ajuste,peso,umbral]);
  const archivo=React.useMemo(()=>{
    const anexo=contraste&&abierto?{...r,
      datos:[...r.datos,...tablasComparacion(contraste)],
      metodo:[...r.metodo,"Caso guiado independiente. Cada omisión cuesta "+coste+" puntos. La regla de menor coste previo usa cambios a "+contraste.regla[0]+" meses, umbral "+fmt((contraste.regla[1]-1)/2,1)+" y persistencia de "+contraste.regla[2]+" meses.",...metodoComparacion]}:r;
    const extra=prob&&anexoRegimenes(ajuste,prob,prueba);
    const resultado=extra?{...anexo,datos:[...anexo.datos,...extra.datos],metodo:[...anexo.metodo,...extra.metodo],
      links:[...anexo.links,...fuentesRegimenes]}:anexo;
    return informe(id,codigo.split("|").map(Number),paquete?anexarRobustez(resultado,paquete.res):resultado,incluir?notas:[]);
  },[id,codigo,r,paquete,incluir,...notas,contraste,abierto,coste,ajuste,prob,prueba]);
  function cambiar(v){
    if(codigo===v)return;
    poner("modelo",v);
    for(const k of ["valor0","valor1","lista"])if(leer(k))poner(k,"");
  }
  function nota(i,titulo,ayuda){
    return <label className="invNota">{titulo}<small>{ayuda}</small>
      <textarea rows={3} maxLength={2000} value={notas[i]} onChange={e=>poner("nota"+i,e.target.value)}/></label>;
  }
  const max=Math.max(r.escalaBarras||0,...r.barras.map(b=>b[1]),1e-10);
  return <main className="envoltorio multimedia mag inv mt">
    <a className="mmVolver" href="#/laboratorio/investigacion">← Máster e investigación</a>
    <p className="selloCampus">{c.tipo} · {c.muestra}</p>
    <h1 className="titular">{c.titulo}</h1>
    <p className="invPregunta">{c.texto}</p>
    <p>{r.fuente}</p>
    <nav className="invEnlaces" aria-label="Fuentes del estudio">{(prob?[...r.links,...fuentesRegimenes]:r.links).map(([t,u])=><a target="_blank" rel="noreferrer" key={t} href={u}>{t} ↗</a>)}</nav>
    {id==="monetario"&&<a className="abrirPractica" href="#/laboratorio/investigacion/estructural"><span>Tercera práctica · Identificación</span><b>Comparar Jordà, signos y descomposición histórica →</b></a>}
    {id==="bvar"&&<a className="abrirPractica" href="#/laboratorio/investigacion/monetario"><span>Segunda práctica · BVAR estructural</span><b>Simular una sorpresa de tipos →</b></a>}
    {prob&&<Regimenes a={ajuste} r={prob} Tabla={Tabla} abierto={!!prueba} guardar={(k,u,v)=>poner("regimenes",[k,u,Number(v)].join("|"))}/>}
    {contraste&&<ValidacionCiclo r={contraste} Tabla={Tabla} abierto={!!abierto} guardar={(k,v)=>poner("prueba",k+"|"+Number(v))}/>}
    <section className="mmPapel">
      <p className="selloCampus">{contraste?"01 · Simulador libre":"01 · Diseña el contraste"}</p>
      <h2>{id==="fabrica"?"Organiza la producción":"¿Qué información vas a utilizar?"}</h2>
      <p>{r.contexto}</p>
      <details><summary>Escribe tu hipótesis antes de calcular</summary>{nota(0,"Hipótesis",r.hipotesis)}</details>
      <div className="invAjustes">{campos.map(([t,o],i)=><label key={t}>{t}
        <select disabled={!!r.mesa&&config[4]===0&&(i===3||i===5)} value={config[i]} onChange={e=>cambiar(config.map((v,j)=>j===i?+e.target.value:v).join("|"))}>
          {Object.entries(o).map(([v,s])=><option key={v} value={v}>{s}</option>)}
        </select></label>)}</div>
      {r.mesa&&<GuardarMesa {...{r,config,cambiar}} guardar={v=>poner("referencia",v)}/>}
      <button className="boton" disabled={codigo===c.base.join("|")} onClick={()=>cambiar(c.base.join("|"))}>Restaurar escenario inicial</button>
      <p><small>Al cambiar de escenario se conservan las notas y se reinician los cálculos del cuaderno y la autoevaluación.</small></p>
      <div className="invCifras" role="status">{r.cifras.map(([t,x])=><div key={t}><small>{t}</small><strong>{x}</strong></div>)}</div>
      <h3>{r.leyenda}</h3>
      <div className="invBarras">{r.barras.map(([t,x],i)=><div key={t}><span>{t}</span>
        <div aria-hidden="true"><i style={{width:100*x/max+"%",background:i%2?"#985224":"#176d60"}}/></div><b>{fmt(x,r.decimalesBarras??3)} {r.unidad}</b></div>)}</div>
      <p>{r.lectura}</p>
      {r.tablas.map(t=><Tabla key={t.titulo} {...t}/>)}
      {id!=="fabrica"&&id!=="duracion"&&id!=="banca"&&id!=="reformairpf"&&!r.graficoES&&!["recesiones","curva","fusiones","monetario","estructural"].includes(id)&&<small>MAE es el error absoluto medio. RMSE es la raíz del error cuadrático medio.</small>}
    </section>
    <section className="mmPapel">
      <p className="selloCampus">02 · Examina el resultado</p>
      <h2>{r.detalle}</h2>
      {r.explicacion.slice(0,2).map(s=><p key={s}>{s}</p>)}
      {r.delta&&<Balance delta={r.delta} actual={config[0]} elegir={i=>cambiar([i,...config.slice(1)].join("|"))}/>}
      {r.mesa?<GraficoMesa key={codigo} r={r}/>:r.graficoES?<GraficoTerritorio key={codigo} r={r}/>:id==="estructural"?<Estructural {...{r,config,cambiar}}/>:id==="monetario"?<ImpulsoMonetario {...{r,config,cambiar}}/>:r.mapa?<MapaBanca {...{r,config,cambiar}}/>:r.riesgos?<Supervivencia key={codigo} r={r}/>:<Perfil key={codigo} r={r}/>}
      {r.explicacion.slice(2).map(s=><p key={s}>{s}</p>)}
      {r.mesa?<details><summary>Ver los pronósticos por fecha</summary><Tabla {...r.datos[0]}/></details>:r.datos.map(t=><Tabla key={t.titulo} {...t}/>)}
      {r.ejemplo&&<details><summary>{r.tituloEjemplo||"Caso resuelto · ¿Por qué empeora una rama al cuadrar el total?"}</summary><p>{r.ejemplo}</p></details>}
      <p className="invAviso">{r.limite}</p>
      <details><summary>Supuestos, fórmulas y orden de salida</summary>{r.metodo.map(s=><p key={s}>{s}</p>)}</details>
      {r.csv&&<a className="invBoton" download={r.nombreCSV||"ajuste-conjunto-resultados.csv"} href={"data:text/csv;charset=utf-8,"+encodeURIComponent(r.csv)}>{r.textoCSV||"Descargar las 520 estimaciones y sus bandas"} ↓</a>}
      <Replica nombre={"investigacion-"+id} archivos={r.archivos} bloque={null}/>
    </section>
    {paquete&&<RobustezMesa {...{paquete,config,cambiar,Tabla}} guardar={v=>poner("robustez",v)}/>}
    <section className="mmPapel">
      <p className="selloCampus">{paquete?"04":"03"} · Cuaderno de investigación</p>
      <h2>Defiende tu decisión</h2>
      <div className="invPractica">
        <p>Responde con dos decimales, sin separadores de miles. Para comprobar los cálculos se usa la precisión completa.</p>
        {r.preguntas.map(([t,x,ayuda],i)=>{
          const k="valor"+i,v=leer(k),estado=corregir(v,x);
          return <div key={k}><label>{t}<input value={v} maxLength={24} inputMode="decimal" onChange={e=>poner(k,e.target.value)}/></label>
            <span role="status">{v&&(estado==="formato"?"Introduce un número.":estado==="acierto"?"Correcto.":ayuda)}</span>
            <details><summary>Ver solución</summary><p>{ayuda} Resultado aproximado de {fmt(x,4)}.</p></details></div>;
        })}
      </div>
      {nota(1,"Conclusión","Incluye una cifra, la alternativa de comparación y la principal limitación.")}
      {nota(2,"Sensibilidad",r.reto)}
      <p><b>Autoevaluación · {marcas.split("1").length-1} de 4 criterios</b></p>
      {rubrica.map((t,i)=><label key={t} className="invCheck"><input type="checkbox" checked={marcas[i]==="1"} onChange={e=>poner("lista",marcas.slice(0,i)+(e.target.checked?"1":"0")+marcas.slice(i+1))}/>{t}</label>)}
      {prob&&<p>El informe recoge los tres modelos y sus parámetros. {prueba?"Incluye también la prueba de probabilidades de 2020–2024.":"Abre la prueba de los tres modelos para añadir sus resultados de 2020–2024."}</p>}
      {contraste&&<p>{abierto?"El anexo del informe incluye los resultados del caso guiado.":"Para incluir el caso guiado en el informe abre antes la prueba 2020–2024."}</p>}
      <p>El informe HTML incluye el escenario, el gráfico de barras, la interpretación y las tablas. Puedes imprimirlo o guardarlo como PDF desde el navegador.</p>
      <label className="invCheck"><input type="checkbox" checked={incluir} onChange={e=>incluirNotas(e.target.checked)}/>Incluir mis notas en el informe local</label>
      <a className="invBoton" download={"informe-"+id+".html"} href={"data:text/html;charset=utf-8,"+encodeURIComponent(archivo)}>Descargar informe ↓</a>
    </section>
    {id==="monetario"&&<a className="accesoMedios" href="#/laboratorio/investigacion/estructural">Continuar con proyecciones locales, signos y descomposición histórica →</a>}
    {id==="bvar"&&<a className="accesoMedios" href="#/laboratorio/investigacion/monetario">Continuar con impulsos monetarios y descomposición de la varianza →</a>}
    {id==="metodos"&&<a className="accesoMedios" href="#/laboratorio/investigacion/conjunto">Estimar el ajuste y el benchmarking conjuntamente →</a>}
    <a className="accesoMedios" href={r.siguiente[0]}>{r.siguiente[1]} →</a>
    <div className="mmPie"><a href={r.otro[0]}>{r.otro[1]} →</a><a href="#/trabajos">Mis trabajos →</a></div>
  </main>;
}
