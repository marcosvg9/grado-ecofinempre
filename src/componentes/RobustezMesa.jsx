import Ampliable from "./Ampliable.jsx";
import React from "react";
import {Replica} from "./Seminario.jsx";
import {fmt} from "../avanzado/comun.js";
import {nombreVariante,repeticiones,bloques} from "../avanzado/robustezMesa.js";
import {periodos} from "../disenoEstadistico.js";
import "./robustezMesa.css";

const f=x=>fmt(Math.abs(x)<.000005?0:x,5);
const porcentaje=v=>fmt(v*100,1)+" %";

function Sensibilidad({s,cambiar}){
 const [orden,ordenar]=React.useState("val");
 const filas=s.opciones.slice().sort((a,b)=>a[orden]-b[orden]);
 const max=Math.max(...filas.flatMap(v=>[v.val,v.rmse]));
 return <div className="rbModelos">
   <label>Ordenar modelos por
    <select value={orden} onChange={e=>ordenar(e.target.value)}>
     <option value="val">RMSE de validación</option><option value="rmse">RMSE de prueba</option><option value="id">Identificador</option>
    </select>
   </label>
   <small>El orden de la tabla no cambia la selección. Los dos colores comparten escala.</small>
   <div className="rbFila rbCab"><span>Modelo</span><span>Validación</span><span>Prueba</span></div>
   {filas.map(v=><button type="button" className="rbFila" key={v.id} aria-pressed={v.actual}
     onClick={()=>cambiar(v.cfg.join("|"))}>
     <span><b>{v.id} · {nombreVariante(v.cfg)}</b>{v===s.ganador&&<small>Elegido en validación</small>}{v.actual&&<small>Actual</small>}</span>
     {[v.val,v.rmse].map((x,i)=><span key={i}><span className="rbSolo">{i?"Prueba":"Validación"}</span>{f(x)}
     <i style={{width:100*x/max+"%"}}/></span>)}
   </button>)}
 </div>;
}

function Intervalos({t}){
 const datos=t.muestras;
 const limite=Math.max(1e-10,...datos.flatMap(v=>[Math.abs(v.li),Math.abs(v.ls)]),Math.abs(t.delta))*1.08;
 const x=v=>50+50*v/limite;
 return <figure className="rbIntervalos">
  <figcaption>Diferencia de RMSE · Intervalo central del {t.params[0]} %</figcaption>
  <div className="rbExtremos"><span>← Mejor el actual</span><span>Mejor la referencia →</span></div>
  {datos.map(v=><div key={v.L} className={v===t.boot?"rbActiva":""}>
   <small>Bloque de {v.L} · [{f(v.li)}, {f(v.ls)}]</small>
   <div className="rbEje" aria-hidden="true">
     <i style={{left:x(v.li)+"%",width:x(v.ls)-x(v.li)+"%"}}/>
     <b style={{left:x(t.delta)+"%"}}/>
   </div>
  </div>)}
  <small>La línea central es cero. El punto marca la diferencia observada.</small>
 </figure>;
}

function Bandas({mc,nivel}){
 const [j,ver]=React.useState(0);
 const datos=mc.bandas,[fecha,y,p,li,ls,k]=datos[j];
 const max=Math.max(...datos.flatMap(v=>v.slice(1,5))),min=Math.min(...datos.flatMap(v=>v.slice(1,5)));
 const X=i=>72+507*i/(datos.length-1),Y=v=>217-189*(v-min)/(max-min||1);
 const curva=k=>datos.map((v,i)=>X(i)+","+Y(v[k]));
 const panel=<>
   <label>Explorar las bandas · <b>{fecha}</b><input type="range" min="0" max={datos.length-1} value={j} aria-valuetext={fecha} onChange={e=>ver(+e.target.value)}/></label>
   <output><span>Observado <b>{f(y)}</b></span><span>Previsión <b>{f(p)}</b></span><span>{k?"Dentro":"Fuera"} · [{f(li)}, {f(ls)}]</span></output>
 </>;
 return <figure className="mesGrafico">
   <figcaption>Intervalo predictivo del {nivel} % · Un paso</figcaption>
   <Ampliable titulo={"Intervalo predictivo del "+nivel+" % · Un paso"} panel={panel}>
   <svg viewBox="0 0 640 258" role="img" aria-label="Banda predictiva, previsión discontinua y serie observada. Los círculos marcan observaciones fuera de la banda.">
    <polygon fill="#c6dfd5" points={[...curva(3),...curva(4).reverse()].join(" ")}/>
    {[min,(max+min)/2,max].map((v,i)=><g key={i}><path d={"M72 "+Y(v)+"H579"} stroke="#adc4bc"/><text x="66" y={Y(v)+5} textAnchor="end" fill="currentColor" fontSize="16">{fmt(v,2)}</text></g>)}
    <polyline fill="none" stroke="#925017" strokeDasharray="7 4" strokeWidth="3" points={curva(2).join(" ")}/>
    <polyline fill="none" stroke="#0f564a" strokeWidth="3" points={curva(1).join(" ")}/>
    {datos.map((v,i)=>!v[5]&&<circle key={i} cx={X(i)} cy={Y(v[1])} r="5" stroke="#9e3b15" strokeWidth="2" fill="white"/>)}
    <path d={"M"+X(j)+" 18V221"} stroke="#153c39" strokeWidth="2"/>
    <circle cx={X(j)} cy={Y(y)} fill="#153c39" r="6"/>
    {[0,datos.length-1].map(i=><text key={i} x={X(i)} y="246" textAnchor="middle" fill="currentColor" fontSize="16">{datos[i][0]}</text>)}
   </svg>
   </Ampliable>
   {panel}
   <small>Verde continuo para la observación, ocre discontinuo para la previsión. Los círculos huecos señalan fallos de cobertura.</small>
 </figure>;
}

export default function RobustezMesa({paquete,config,guardar,cambiar,Tabla}){
 const {t,res,archivos}=paquete;
 const {s,mc,boot,params,r}=t;
 const [nivel,,escala]=params;
 const cambiarParametro=(i,v)=>guardar(params.map((x,j)=>j===i?+v:x).join("|"));
 const selector=(titulo,j,numeros,formato=x=>x)=><label>{titulo}
  <select value={params[j]} onChange={e=>cambiarParametro(j,e.target.value)}>
    {numeros.map(v=><option key={v} value={v}>{formato(v)}</option>)}
  </select></label>;
 return <section className="mmPapel rbMesa">
  <p className="selloCampus">03 · Robustez e incertidumbre</p>
  <h2>¿Se mantiene la conclusión?</h2>
  <p>Compara modelos, mide la incertidumbre de la ventaja y comprueba cuántas observaciones cubre la banda de predicción.</p>
  <div className="rbTramos">
   <div><small>01 · Primer ajuste</small><b>{r.filas[0][0]} a {r.filas[r.n-r.reserva-1][0]}</b></div>
   <div><small>02 · Validación</small><b>{s.desde} a {s.hasta}</b></div>
   <div><small>03 · Prueba final</small><b>{r.prueba[0][0]} a {r.prueba.at(-1)[0]}</b></div>
  </div>
  <h3>Sensibilidad a las explicativas y los retardos</h3>
  <p>Se elige la ecuación con menor error de validación. Después se amplía el ajuste hasta el inicio de la prueba. Cada tramo de evaluación dura {r.reserva} {periodos(config[0])}.</p>
  <p role="status">{res.seleccion}</p>
  <details><summary>Comparar y cargar las 20 ecuaciones</summary>
   <p>{res.etiqueta} Pulsa una fila para cargarla como modelo actual. Se conservan las notas y el modelo A. La carga reinicia las respuestas y la autoevaluación.</p>
   <Sensibilidad s={s} cambiar={cambiar}/>
  </details>
  <p className="invAviso">Si eliges una ecuación tras consultar la prueba, necesitarás otra muestra para evaluarla de forma independiente.</p>
  <h3>Bootstrap por bloques · ¿Cuánto cambia la ventaja?</h3>
  <p>Compara el error actual con {t.ref?"el modelo A guardado":"la media de entrenamiento"}. En cada una de las {fmt(repeticiones,0)} réplicas se extraen los mismos periodos para ambos modelos. Un bloque de uno trata las fechas como independientes.</p>
  <div className="invAjustes">
   {selector("Nivel de los dos intervalos",0,[80,90,95],x=>x+" %")}
   {selector("Semilla de simulación",3,[127,2027,73])}
   {selector("Longitud del bloque",1,[0,1,2],v=>["Independiente","Corto","Largo"][v]+" · "+bloques(r.reserva)[v])}
   {selector("Volatilidad futura · Monte Carlo",2,[50,100,150,200],x=>x+" % de σ")}
  </div>
  <div className="invCifras" role="status">
   <div><small>Diferencia de RMSE</small><strong>{f(t.delta)}</strong></div>
   <div><small>Extremo inferior</small><strong>{f(boot.li)}</strong></div>
   <div><small>Extremo superior</small><strong>{f(boot.ls)}</strong></div>
   <div><small>Gana el actual</small><strong>{porcentaje(boot.gana)}</strong></div>
  </div>
  <p>{res.lectura} La frecuencia describe las réplicas del ejercicio. No es una probabilidad posterior ni un valor p.</p>
  {r.reserva/boot.L<5&&<p className="invAviso">Hay menos de cinco bloques completos en la reserva. Prueba una longitud menor y considera el intervalo orientativo.</p>}
  <Intervalos t={t}/>
  <h3>Monte Carlo · ¿Qué amplitud necesita la previsión?</h3>
  <p>La desviación residual del ajuste es {f(mc.sigma)}. Con una volatilidad del {escala} %, la desviación de la perturbación futura es {f(mc.sigma*escala/100)}. La banda incorpora también la incertidumbre de los coeficientes.</p>
  <Bandas key={config.join("|")} mc={mc} nivel={nivel}/>
  <p role="status">{res.cobertura}</p>
  <p className="invAviso">La banda supone innovaciones normales independientes. Si cambia la volatilidad o los errores están correlacionados, la cobertura real puede apartarse del nivel seleccionado.</p>
  <details><summary>Práctica resuelta · Cambia un solo supuesto</summary>
   <p>Conserva la ecuación. Antes de pasar del 100 % al 200 %, predice qué ocurrirá con el RMSE y la cobertura.</p>
   <p>El RMSE permanece fijo porque la previsión central no cambia. Al duplicar σ solo para el error futuro, la amplitud aumenta en un factor √((4 + h)/(1 + h)), con h = x′(X′X)⁻¹x. El factor es menor que dos cuando h es positivo. Con la misma semilla, la cobertura puede aumentar o quedarse igual.</p>
  </details>
  <details><summary>Auditar los cálculos y las bandas</summary>
    {res.metodos.map(v=><p key={v}>{v}</p>)}
    {res.resultados.slice(1).map(v=><Tabla key={v.titulo} {...v}/>)}
  </details>
  <h3>Reproducir el análisis de robustez</h3>
  <p>El informe del cuaderno incluye los supuestos, los 20 modelos, los intervalos por bloques y la cobertura por fecha.</p>
  <div className="rbDescargas">{res.descargas.map(([id,nombre,csv])=><a key={id} className="invBoton" download={id+"-mesa.csv"} href={"data:text/csv;charset=utf-8,"+encodeURIComponent(csv)}>{nombre} ↓</a>)}</div>
  <Replica archivos={archivos} nombre="robustez-mesa" bloque={null}/>
 </section>;
}
