import React from "react";
import {ramas as nombres} from "../ramasCNTR.js";
import {ramas} from "../datos/jerarquiaCNTR.js";
import {laboratorio,periodos,horas,observado,metas,resultadosCSV} from "../benchmarking.js";
import {replicaBenchmark} from "../replicaBenchmark.js";
import {inicial,opciones,validaBenchmark} from "../configBenchmark.js";
import {nuevos} from "../estudiosCNTR.js";
import {fmt} from "../practica.js";
import {corregir} from "../avanzado/correccion.js";
import {Replica} from "./Seminario.jsx";
import "./benchmarking.css";

const metodos=["Denton proporcional","Chow-Lin"];
const modos=["Solo total · compensa en T4","Total y servicios · compensa en T4","Solo servicios · compensa en T4","Solo total · sin compensación"];
const pasos=["Por separado","Después de prorratear","Anual + total","Anual + total + G-T"];
const etiquetas=nombres.map(([k,n])=>k+" · "+n);
const fuentes=[...nuevos.conciliacion.fuentes,["Chow-Lin · formulación y estimación","https://journal.r-project.org/articles/RJ-2024-035/"]];
const n=(x,d=2)=>fmt(Math.abs(x)<.5*10**(-d)?0:x,d);
const signo=(v,d=2)=>(v>=.5*10**(-d)?"+":"")+n(v,d);
const maxAbs=a=>Math.max(...a.map(Math.abs));
const notas=["Hipótesis · ¿Qué ramas absorberán la revisión y por qué?","Diagnóstico · Compara el prorrateo con el cierre simultáneo. Cita un importe, una rama y un trimestre.","Defensa · Elige un método. Explica qué cambia al fijar O-Q y qué comprobarías antes de publicar."];
const criterios=["Distingo los controles construidos del detalle observado y del choque simulado.","Justifico las seis ecuaciones redundantes y compruebo los T4.","Explico cómo afectan el peso, la persistencia y el dato fijo a las revisiones.","He reproducido una celda en R o Python y documentado los límites del ejercicio."];
const preguntas=[["¿Qué variación necesita el total de 2025T4 para mantener el año, en M€?",-500,"El aumento de 500 en T2 exige retirar 500 en T4."],
  ["Si servicios absorbe 350 M€ del aumento en T2, ¿cuánto corresponde en conjunto a A, B-E y F, en M€?",150,"Total menos servicios deja 500 − 350 = 150 M€ para las otras tres ramas."]];
function Selector({titulo,k,config,cambiar,textos}){
  return <label>{titulo}<select value={config[k]} onChange={e=>cambiar({[k]:Number(e.target.value)})}>
    {opciones[k].map((v,i)=><option key={v} value={v}>{textos[i]}</option>)}
  </select></label>;
}
function Mapa({valores,j,t,cambiar}){
  const max=maxAbs(valores)||1;
  return <div className="bmMapa" role="region" aria-label="Mapa de ajustes por rama y trimestre" tabIndex={0}>
    <table><thead><tr><th rowSpan={2}>CNAE</th>{[2023,2024,2025].map(a=><th key={a} colSpan={4} scope="colgroup">{a}</th>)}</tr>
      <tr>{periodos.map(p=><th key={p} scope="col">{p.slice(-2)}</th>)}</tr></thead>
      <tbody>{ramas.map((k,r)=><tr key={k}><th scope="row" title={etiquetas[r]}>{k}</th>
        {periodos.map((p,q)=>{
          const v=valores[12*r+q],f=Math.sqrt(Math.abs(v)/max);
          const fondo=f>.71?(v<0?"#9b4524":"#106250"):f>.35?(v<0?"#f3c7ac":"#a6dace"):f>.08?(v<0?"#fce9dc":"#e0f3eb"):"#f3f5f4";
          const titulo=etiquetas[r]+" · "+p+" · "+signo(v,3)+" M€";
          return <td key={p}><button title={titulo} aria-label={titulo} aria-pressed={r===j&&q===t}
            style={{background:fondo,color:f>.71?"white":"#16372f"}} onClick={()=>cambiar({6:r,7:q})}>{signo(v,0)}</button></td>;
        })}</tr>)}</tbody>
    </table>
  </div>;
}

const Sensibilidad=React.memo(function Sensibilidad({c,Tabla}){
  const {rama,rho,delta,modo}=c;
  const filas=React.useMemo(()=>{
    if(!delta)return [];
    return [1,4,16].flatMap(peso=>{
      const {metodos:ambos}=laboratorio([Math.round(rho*100),peso,rama,delta,modo,0,8,9,0]);
      return ambos.map((b,h)=>[metodos[h]+" × "+peso,...impacto(b,rama)]);
    });
  },[rama,rho,delta,modo]);
  if(!delta)return <p>Prueba el escenario de +500 M€ en servicios y total para medir cuánto revisa cada método fuera de 2025.</p>;
  return <>
    <h3>¿Cuánto se revisa antes de 2025?</h3>
    <p>Compara los pesos sobre {ramas[rama]} con O-Q libre. Las dos últimas filas fijan O-Q en 2025T2 y conservan el peso seleccionado (× {c.peso}). Cada cambio se calcula respecto a su propio cierre sin choque.</p>
    <Tabla titulo="Efecto del choque en M€ · máximo histórico por valor absoluto, con signo"
      cab={["Escenario",ramas[rama]+" 2025T2","Mayor cambio 2023–24","Rama y periodo","Σ |cambios| 2023–24"]}
      filas={[...filas,...laboratorio([Math.round(rho*100),c.peso,rama,delta,modo,1,8,9,0]).metodos.map((b,h)=>[metodos[h]+" · O-Q fija",...impacto(b,rama)])]}/>
    <details><summary>Ejemplo resuelto · ¿Por qué difieren tanto los dos repartos?</summary>
      <p>Selecciona «+500 en servicios y total». Con pesos iguales, O-Q libre y ρ = 0,90, Denton asigna +170,46 M€ a O-Q y +255,18 a G-I. Las otras cinco ramas de servicios absorben en conjunto +74,36 M€. Comprueba que 170,46 + 255,18 + 74,36 = 500. Fuera de servicios el cambio agregado es cero.</p>
      <p>En una rama con muchas horas, la misma corrección en euros altera menos el cociente. Denton tiende así a asignarle más ajuste. Chow-Lin, con igual varianza de las innovaciones en niveles, reparte de forma más uniforme. O-Q recibe +71,36 M€, cerca de 500 / 7. Las pendientes se estiman junto con los niveles, por lo que la división no es exacta.</p>
      <p>Al multiplicar por 16 el peso de O-Q, su revisión baja a +15,66 M€ con Denton y +5,15 con Chow-Lin. Si fijas la celda, ambos cambios son cero. El resto de servicios debe absorber los 500 M€ completos. Examina el coste en revisiones de años anteriores antes de recomendar el bloqueo.</p>
    </details>
    <p>Las diferencias de cocientes y la correlación de los residuos pueden conectar años contiguos. El cierre anual permite intercambiar importes entre trimestres del mismo año. La última columna suma los movimientos en ambas direcciones.</p>
  </>;
});

function impacto({revision},rama){
  const pasado=revision.map((v,i)=>i%12<8?v:0);
  const pos=pasado.findIndex(v=>Math.abs(v)===maxAbs(pasado));
  return [signo(revision[12*rama+9],3),signo(pasado[pos],3),Math.abs(pasado[pos])<1e-7?"—":ramas[Math.floor(pos/12)]+" · "+periodos[pos%12],
    n(pasado.reduce((s,v)=>s+Math.abs(v),0),3)];
}

function Resultados({r,config,cambiar,Tabla}){
  const {c,metodos:ambos}=r;
  const [,,,,,,j,t,m]=config,i=j*12+t;
  const a=ambos[m],valores=c.delta?a.revision:a.ajuste;
  const d=ambos[0].conjunto,l=ambos[1].conjunto;
  const ratio=k=>1000*d.y[k]/horas[k],pred=k=>l.beta[j]*horas[k]/1000,res=k=>l.y[k]-pred(k);
  const anio=Math.floor(t/4),k=3*j+anio;
  const maximo=Math.max(...a.conjunto.maximos);
  const mayor=valores.findIndex(v=>Math.abs(v)===maxAbs(valores));
  const filas=ambos.flatMap((b,h)=>b.etapas.map((e,p)=>[(h?"CL":"Denton")+" · "+pasos[p],...e.maximos.map(x=>n(x)),n(e.mae)]));
  return <>
    <div className="invCifras" role="status">
      <div><small>Igualdades verificadas</small><strong>{54+c.fijar}</strong></div>
      <div><small>Rango de C</small><strong>{a.conjunto.rango}</strong></div>
      <div><small>Descuadre máximo</small><strong>{maximo<1e-6?"< 0,000001":n(maximo,6)} M€</strong></div>
      <div><small>Mayor cambio absoluto</small><strong>{n(maxAbs(valores))} M€</strong></div>
    </div>
    <section className="mmPapel">
      <p className="selloCampus">02 · Comparación de métodos</p>
      <h2>¿Qué se rompe al cuadrar por turnos?</h2>
      <p>Primero ajusta cada rama a sus años. Después reparte proporcionalmente cada trimestre dentro de servicios y del resto. Las dos últimas filas de cada método vuelven al origen y resuelven todas las restricciones indicadas a la vez.</p>
      <Tabla titulo="Máximos descuadres absolutos y error absoluto medio por celda, en M€" cab={["Método · controles","Anual","Total","Servicios",...(c.fijar?["Fija"]:[]),"EAM"]} filas={filas}/>
      <p>Con Denton, el prorrateo deja hasta <b>{n(ambos[0].etapas[1].maximos[0])} M€</b> fuera del cierre anual. Solo imponer el total junto a los años deja hasta <b>{n(ambos[0].total.maximos[2])} M€</b> de diferencia en servicios.</p>
      <p>CL identifica a Chow-Lin. El EAM promedia las 120 distancias absolutas al detalle publicado. Un EAM bajo puede coexistir con un descuadre. {c.delta!==0&&"Con el choque, la referencia sigue siendo la publicación original. El EAM incluye la distancia impuesta por el escenario."} {c.fijar===1&&"La celda fijada se incluye con error cero en todas las filas."}</p>
      <details><summary>Auditar las {54+c.fijar} igualdades · {metodos[m]}</summary>
        <Tabla titulo="Suma de los cuatro trimestres estimados menos control anual, en M€" cab={["Rama","2023","2024","2025"]} filas={ramas.map((v,j)=>[v,...a.conjunto.temporal.slice(3*j,3*j+3).map(x=>n(x,7))])}/>
        <Tabla titulo="Controles trimestrales y residuos de la suma de ramas, en M€" cab={["Periodo","Total","Residuo total","Servicios","Residuo G-T"]} filas={periodos.map((p,q)=>[p,n(c.total[q],0),n(a.conjunto.nacional[q],7),n(c.servicios[q],0),n(a.conjunto.servicios[q],7)])}/>
        {c.fijar===1&&<p>Residuo de O-Q en 2025T2 · {n(a.conjunto.y[105]-observado[105],7)} M€.</p>}
      </details>
    </section>
    <section className="mmPapel">
      <p className="selloCampus">03 · Distribución de las revisiones</p>
      <h2>{c.delta?"¿Dónde se absorbe el choque?":"¿Dónde cambia más la estimación?"}</h2>
      <div className="bmBotones">{metodos.map((v,h)=><button key={v} aria-pressed={m===h} onClick={()=>cambiar({8:h})}>{v}</button>)}</div>
      <p>{c.delta?"Solución simultánea con choque menos la misma solución sin choque.":"Solución simultánea menos el ajuste anual por separado."} Cada fila suma cero dentro de cada año antes de redondear. Pulsa una celda para reconstruirla.</p>
      <div className="bmClave"><span>− Disminución</span><span>+ Aumento</span> M€ redondeados · Intensidad relativa al máximo del mapa</div>
      <Mapa {...{valores,j,t,cambiar}}/>
      <p>Mayor movimiento en <b>{ramas[Math.floor(mayor/12)]} · {periodos[mayor%12]}</b> ({signo(valores[mayor])} M€).</p>
      <div className="invAjustes">
        <Selector {...{config,cambiar}} k={6} titulo="Rama que quieres examinar" textos={etiquetas}/>
        <Selector {...{config,cambiar}} k={7} titulo="Trimestre" textos={periodos}/>
      </div>
      <h3 aria-live="polite">{etiquetas[j]} · {periodos[t]}</h3>
      <p>Horas asalariadas · {n(horas[i],1)} miles. D.1 publicada · {n(observado[i],0)} M€. Control anual de la rama · {n(metas[k],0)} M€.</p>
      <Tabla titulo="Reconstrucción de la celda, en M€" cab={["Método","Por separado","Simultánea sin choque","Simultánea actual","Cambio del mapa","Error con signo"]} filas={ambos.map((b,h)=>[metodos[h],n(b.libre.y[i]),n(b.previo.y[i]),n(b.conjunto.y[i]),signo((c.delta?b.revision:b.ajuste)[i]),signo(b.conjunto.y[i]-observado[i])])}/>
      <p><b>Denton.</b> El cociente es 1.000 × {n(d.y[i],3)} / {n(horas[i],1)} = <b>{n(ratio(i),4)} €/hora</b>. {t?"Frente a "+periodos[t-1]+" cambia "+signo(ratio(i)-ratio(i-1),4)+" €/hora. Su cuadrado entra en la función objetivo con peso "+(j===c.rama?c.peso:1)+".":"El primer cociente queda libre de penalización inicial."}</p>
      <p><b>Chow-Lin.</b> β = {n(l.beta[j],5)} €/hora. La parte explicada es {n(pred(i),3)} M€ y el residuo es {signo(res(i),3)} M€. {t?"La innovación uₜ − ρuₜ₋₁ vale "+signo(res(i)-c.rho*res(i-1),3)+" M€.":"La penalización inicial multiplica el residuo al cuadrado por 1 − ρ² y por el peso."}</p>
      <details><summary>Seguir los doce trimestres de {ramas[j]} y los saltos de año</summary>
        <Tabla titulo="D.1 en M€, cociente de Denton en €/hora e innovación de Chow-Lin en M€" cab={["Periodo","Publicada","Denton","€/hora","Δ €/hora","Chow-Lin","Innovación"]} filas={periodos.map((p,q)=>{
          const h=12*j+q;
          return [p,n(observado[h],0),n(d.y[h]),n(ratio(h),3),q?signo(ratio(h)-ratio(h-1),3):"—",n(l.y[h]),q?signo(res(h)-c.rho*res(h-1)):"—"];
        })}/>
      </details>
      <Sensibilidad {...{c,Tabla}}/>
    </section>
  </>;
}

function Teoria({c}){
  return <section className="mmPapel">
    <p className="selloCampus">04 · Derivación</p>
    <h2>Una matriz de restricciones, dos criterios</h2>
    <p>Apila los 12 trimestres de cada rama. Llama y a la remuneración en M€, x a las horas en miles y w al peso de cada rama. Las filas de C indican qué celdas sumas y b recoge los importes exigidos.</p>
    <details open><summary>Denton proporcional de primeras diferencias</summary>
      <p className="bmEq">rⱼₜ = 1.000 yⱼₜ / xⱼₜ<br/>mín Σⱼ wⱼ Σₜ₌₂¹² (rⱼₜ − rⱼ,ₜ₋₁)² &nbsp; sujeto a Cy = b</p>
      <p>Con un solo año y un único control por rama, el mínimo cero corresponde a repartir en proporción a las horas. Repetirlo año a año permite saltos bruscos en enero. Aquí la diferencia entre T4 y el T1 siguiente cuenta igual que cualquier otra.</p>
      <p>Con D de primeras diferencias y X diagonal de horas, el bloque de la matriz cuadrática es proporcional a w X⁻¹ DᵀD X⁻¹. Un cociente constante está en su núcleo. Los controles anuales determinan el nivel. Con horas nulas el cociente deja de existir y habría que revisar el indicador.</p>
    </details>
    <details><summary>Chow-Lin · de la regresión anual a los residuos trimestrales</summary>
      <p className="bmEq">yⱼₜ = βⱼ xⱼₜ / 1.000 + uⱼₜ<br/>mín Σⱼ wⱼ [(1 − ρ²)uⱼ₁² + Σₜ₌₂¹² (uⱼₜ − ρuⱼ,ₜ₋₁)²]</p>
      <p>Una pendiente sin constante por rama. Suponemos residuos AR(1) estacionarios con ρ común e innovaciones independientes entre ramas. El primer término recoge la varianza inicial. Para ρ = 0 se penalizan residuos en niveles. Con ρ alto cuesta más introducir cambios bruscos en esos residuos.</p>
      <p>Si X contiene una columna de horas por rama en millones, V tiene bloques proporcionales a ρ elevado a la distancia entre trimestres, divididos por w. Usa solo filas independientes de C. Define Z = CX y W = (CVCᵀ)⁻¹.</p>
      <p className="bmEq">β̂ = (ZᵀWZ)⁻¹ ZᵀWb<br/>ŷ = Xβ̂ + VCᵀW(b − Zβ̂)</p>
      <p>La primera ecuación estima las pendientes por mínimos cuadrados generalizados. La segunda distribuye el residuo de los controles. La réplica de R calcula estas dos expresiones. El navegador estima niveles y pendientes juntos. Con tres años por rama tratamos ρ como supuesto de sensibilidad. El peso representa precisión relativa, sin estimar covarianzas entre ramas.</p>
    </details>
    <details><summary>Restricciones simultáneas · rango, multiplicadores y compatibilidad</summary>
      <p>Hay 30 controles anuales de rama, 12 nacionales y 12 de servicios. Para cada agregado y año, el T4 es la suma de los controles anuales de sus ramas menos T1, T2 y T3. Se comprueba la compatibilidad antes de retirar seis filas. {c.fijar?"Fijar O-Q aporta otra fila independiente.":""} Quedan {48+c.fijar} restricciones independientes y {72-c.fijar} grados de libertad en los niveles.</p>
      <p className="bmEq">H z + C*ᵀ λ = 0<br/>C* z = b</p>
      <p>Estas son las condiciones de primer orden para minimizar ½ zᵀHz. En Denton, z contiene cocientes y C* incorpora las horas. En Chow-Lin, z incluye las diez pendientes y C* añade diez columnas de ceros. Los multiplicadores miden, con signo opuesto, el coste marginal de modificar un control independiente manteniendo los demás y recalculando los dependientes.</p>
      <p>Si total y servicios suben por igual, A, B-E y F mantienen su suma trimestral. Si solo sube servicios, el resto tiene que compensarlo. Un peso grande encarece la desviación del perfil. Solo una igualdad fija exactamente una celda. El sistema no impone positividad ni modeliza por separado D.11 y D.12.</p>
    </details>
  </section>;
}

export default function Benchmarking({Tabla,borradores,redactar}){
  const pref="inv-benchmarking-",leer=k=>borradores[pref+k]||"",poner=(k,v)=>redactar(pref+k,v);
  const guardado=leer("modelo"),config=validaBenchmark(guardado)?guardado.split("|").map(Number):inicial;
  const cambiar=parche=>poner("modelo",config.map((v,k)=>parche[k]??v).join("|"));
  const escenario=config.slice(0,6).join("|");
  const r=React.useMemo(()=>laboratorio([...escenario.split("|").map(Number),8,9,0]),[escenario]);
  const archivos=React.useMemo(()=>r.metodos?replicaBenchmark(r):null,[r]);
  const [mostrar,comprobar]=React.useState(false);
  const {c}=r,lista=leer("lista")||"0000";
  const nota=j=><label className="invNota">{notas[j]}<textarea rows={3} maxLength={2000} value={leer("nota"+j)} onChange={e=>poner("nota"+j,e.target.value)}/></label>;
  const sel=(k,titulo,textos)=><Selector {...{k,titulo,textos,config,cambiar}}/>;
  const texto=["Benchmarking y reconciliación multivariante · CNTR 2023–2025 · M€",
    "ρ = "+c.rho+" · Peso "+ramas[c.rama]+" × "+c.peso+" · O-Q 2025T2 "+(c.fijar?"fija":"libre"),
    "Choque simulado en 2025T2 · "+c.delta+" M€ · "+modos[c.modo],
    ...(r.metodos||[]).map((b,h)=>metodos[h]+" · Rango "+b.conjunto.rango+" · EAM "+n(b.conjunto.mae)+" · Mayor descuadre "+n(maxAbs(b.conjunto.maximos),7)+" · "+ramas[config[6]]+" "+periodos[config[7]]+" · D.1 estimada "+n(b.conjunto.y[12*config[6]+config[7]])),
    ...notas.map((s,i)=>s+"\n"+leer("nota"+i)),...preguntas.map(([s],i)=>s+"\n"+leer("valor"+i)),
    ...criterios.map((v,i)=>(lista[i]==="1"?"[x] ":"[ ] ")+v),...fuentes.map(f=>f.join(" · "))].join("\n\n");
  return <main className="envoltorio multimedia mag inv bm">
    <a className="mmVolver" href="#/laboratorio/investigacion">← Máster e investigación</a>
    <p className="selloCampus">Taller avanzado · CNTR 2023–2025 · 90 min</p>
    <h1 className="titular">Benchmarking y reconciliación multivariante</h1>
    <p className="invPregunta">Se revisa el total del trimestre. ¿Qué ramas deben cambiar para mantener los importes anuales y el subtotal de servicios?</p>
    <p>Reconstruye 120 cifras de remuneración de asalariados (D.1) con las horas asalariadas de diez ramas. Usamos series ajustadas de estacionalidad y calendario del INE, edición del 23 de diciembre de 2026.</p>
    <a className="accesoMedios" href="#/laboratorio/investigacion/cierre">Simulador de producción · Proteger la historia y cargar una jerarquía CSV →</a>
    <details><summary>Leer los datos y entender el encargo</summary>
      <p>Sumamos la D.1 trimestral publicada para construir los controles anuales. Reproducimos el total nacional y el agregado G-T con sus ramas, sin contar dos veces las manufacturas. El detalle individual solo interviene en la evaluación, salvo que fijes una celda. La D.1 incluye salarios y cotizaciones sociales a cargo de los empleadores.</p>
      <p>Es una reconstrucción retrospectiva. No es una estimación en tiempo real ni una réplica del procedimiento oficial. Las revisiones son experimentos docentes. Las series ajustadas pueden diferir de las brutas al agregarlas.</p>
      <div className="invEnlaces">{fuentes.map(([s,url])=><a key={s} href={url} target="_blank" rel="noreferrer">{s} ↗</a>)}</div>
    </details>
    <section className="mmPapel">
      <p className="selloCampus">01 · Controles de cierre</p>
      <h2>Prepara una revisión</h2>
      <p>Empieza sin choque o elige un experimento. Cada botón cambia los supuestos y conserva tus notas.</p>
      <div className="bmBotones">
        <button onClick={()=>poner("modelo",inicial.join("|"))}>Datos originales</button>
        <button onClick={()=>poner("modelo","90|1|8|500|1|0|8|9|0")}>+500 en servicios y total</button>
        <button onClick={()=>poner("modelo","90|16|8|500|2|0|8|9|0")}>Traslado entre grupos</button>
        <button onClick={()=>poner("modelo","90|1|8|500|3|0|8|9|0")}>Cierre incompatible</button>
      </div>
      <div className="invAjustes">
        {sel(3,"Choque en 2025T2",opciones[3].map(v=>signo(v,0)+" M€"))}
        {sel(4,"Controles afectados",modos)}
        {sel(2,"Rama con peso especial",etiquetas)}
        {sel(1,"Peso en la función objetivo",["× 1 · Igual peso","× 4","× 16"])}
        {sel(0,"Persistencia de Chow-Lin (ρ)",opciones[0].map(v=>n(v/100)))}
        {sel(5,"Dato de O-Q en 2025T2",["Estimar libremente","Fijar en "+n(observado[105],0)+" M€"])}
      </div>
      <p>El peso penaliza los cambios del cociente en Denton y las innovaciones en Chow-Lin. Fijar O-Q obliga a respetar su publicación. Cambiar ρ solo afecta a Chow-Lin.</p>
      {c.desfase!==0?<div className="invAviso" role="alert"><b>No existe un cierre compatible.</b>
        <p>La suma nacional de 2025 difiere de los controles anuales de las ramas en {signo(c.desfase)} M€. Omitir el T4 ocultaría el error. Corrige el control o compénsalo antes de estimar.</p>
        <button className="boton" onClick={()=>cambiar({4:0})}>Compensar en 2025T4</button></div>:
        <details><summary>Anota tu hipótesis antes de ver los resultados</summary>{nota(0)}</details>}
    </section>
    {r.metodos&&<Resultados {...{r,config,cambiar,Tabla}}/>}
    <Teoria c={c}/>
    {archivos&&<>
      <section className="mmPapel">
        <p className="selloCampus">05 · Réplica</p>
        <h2>Comprueba el cierre fuera del navegador</h2>
        <p>Los programas incorporan el escenario elegido. Los resultados siguen el orden de ramas y, dentro de cada rama, de 2023T1 a 2025T4. Las columnas de revisión comparan los dos cierres simultáneos con y sin choque. Los controles trimestrales se repiten por rama en el CSV de entrada. Toma una sola copia por trimestre.</p>
        <a className="invBoton" download="reconciliacion-resultados.csv" href={"data:text/csv;charset=utf-8,"+encodeURIComponent(resultadosCSV(r))}>Resultados de las 120 celdas ↓</a>
        <Replica archivos={archivos} nombre="benchmarking" bloque={null}/>
      </section>
      <section className="mmPapel">
        <p className="selloCampus">06 · Cuaderno de cierre</p>
        <h2>Defiende tu decisión</h2>
        <p>Ejercicio independiente del escenario. El total sube 500 M€ en 2025T2. T1 y T3 se mantienen y los importes anuales están cerrados.</p>
        <div className="invPractica">
          {preguntas.map(([s,v,ayuda],h)=>{
            const estado=corregir(leer("valor"+h),v);
            return <label key={s}>{s}<input type="text" maxLength={24} value={leer("valor"+h)} onChange={e=>{poner("valor"+h,e.target.value);comprobar(false);}}/>
              {mostrar&&<small role="status">{estado==="acierto"?"Correcto. ":estado==="formato"?"Introduce un número con signo. ":"Revisa la identidad. "}{ayuda}</small>}</label>;
          })}
          <button className="boton" onClick={()=>comprobar(true)}>Comprobar cálculos</button>
        </div>
        {nota(0)}{nota(1)}{nota(2)}
        {criterios.map((s,h)=><label className="invCheck" key={s}><input type="checkbox" checked={lista[h]==="1"} onChange={e=>poner("lista",lista.slice(0,h)+(e.target.checked?"1":"0")+lista.slice(h+1))}/>{s}</label>)}
        <p>El navegador conserva el escenario y las notas en Mis trabajos. Descarga el cuaderno antes de cambiar de escenario si quieres comparar dos entregas.</p>
        <a className="invBoton" download="cuaderno-benchmarking.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(texto.toWellFormed?.()??texto)}>Descargar cuaderno y referencias ↓</a>
      </section>
    </>}
    <a className="accesoMedios" href="#/laboratorio/investigacion/metodos">Evaluar la reconstrucción en 52 trimestres →</a>
    <div className="mmPie"><a href="#/laboratorio/investigacion/conciliacion">Caso inicial de cuatro ramas →</a><a href="#/laboratorio/datos/cnae">Masa salarial por ramas →</a><a href="#/trabajos">Mis trabajos →</a></div>
  </main>;
}
