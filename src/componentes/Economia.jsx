import React, {useState} from "react";
import {Ajuste, Datos, Descargar} from "./Controles.jsx";
import {fmt} from "../practica.js";
import {mercado, monopolio, islm, solow, bono, cartera, BASE, RAMAS, desdeHojas, reconciliar} from "../modelos.js";

const colores = ["#086956","#a24b24","#4c5181"];
const euros = n => fmt(n)+" €";
const pct = n => fmt(n)+" %";
const pasos = (n, f) => Array.from({length:n+1}, (_,i) => f(i));
const escala = (a,b) => pasos(4, i => a+(b-a)*i/4);

// Coordenadas económicas, sin muestrear el cruce al píxel más próximo.
function Curvas({x,y,horizontal,vertical,series,marcas,area}){
  const X = v => 52+328*(v-x[0])/(x.at(-1)-x[0]);
  const Y = v => 206-177*(v-y[0])/(y.at(-1)-y[0]);
  const puntos = ps => ps.map(([a,b])=>X(a)+","+Y(b)).join(" ");
  const cifra = v => fmt(v,Number.isInteger(v)?0:2);
  return <figure className="diagrama">
    <svg viewBox="0 0 405 254" role="img" aria-label={vertical+" según "+horizontal+". "+series.map(s=>s[0]).join(", ")}>
      <text x="52" y="16">{vertical}</text>
      {y.map(v=><g key={v}><line x1="52" x2="380" y1={Y(v)} y2={Y(v)} stroke="#d3dfda"/>
        <text x="44" y={Y(v)+4} textAnchor="end">{cifra(v)}</text></g>)}
      {x.map(v=><text key={v} x={X(v)} y="225" textAnchor="middle">{cifra(v)}</text>)}
      <text x="380" y="248" textAnchor="end">{horizontal}</text>
      {area&&<polygon points={puntos(area)} fill="#d18436" opacity=".27"/>}
      {series.map(([nombre,ps],i)=><polyline key={nombre} fill="none" stroke={colores[i]}
        strokeWidth="2.6" strokeLinejoin="round" strokeDasharray={[undefined,"7 3","2 3"][i]} points={puntos(ps)}/>)}
      {marcas.map(([a,b],i)=><g key={i}>
        <line x1={X(a)} x2={X(a)} y1={Y(b)} y2="206" stroke="#506b62" strokeDasharray="3 4"/>
        <circle cx={X(a)} cy={Y(b)} r="5" stroke="white" strokeWidth="1.7" fill="#10312b"/></g>)}
    </svg>
    <figcaption>{series.map(([nombre],i)=><span key={nombre} style={{borderColor:colores[i]}}>{nombre}</span>)}</figcaption>
  </figure>;
}
function Experimento({pregunta,controles,grafico,datos,children,formula,nombre,filas}){
  return <>
    <p>{pregunta}</p>
    <div className="modelos"><div>{controles}</div>{grafico}</div>
    <Datos filas={datos}/>
    <div className="lectura" aria-live="polite">{children}</div>
    <details className="calculoLab"><summary>Cómo se calcula</summary><p>{formula}</p></details>
    <Descargar nombre={nombre} filas={filas}/>
  </>;
}

function Oferta(){
  const [a,A]=useState(100),[c,C]=useState(0),[p,P]=useState(40);
  const r=mercado(a,c,p), limitado=p<r.equilibrio;
  return <Experimento pregunta="Baja el precio máximo a 20 €. ¿Cuántas personas se quedarían sin comprar si cada una pidiera una unidad? Después aumenta la demanda hasta 130."
    controles={<>
      <Ajuste nombre="Demanda a precio cero" v={a} set={A} min={80} max={140} unidad="ud."/>
      <Ajuste nombre="Coste adicional por unidad" v={c} set={C} min={0} max={8} unidad="€"/>
      <Ajuste nombre="Precio máximo" v={p} set={P} min={15} max={40} unidad="€"/>
    </>}
    grafico={<Curvas horizontal="Cantidad" vertical="Precio (€)" x={[0,35,70,105,140]} y={escala(0,72)}
      series={[[ "Demanda",[[0,a/2],[a,0]] ],["Oferta",[[0,20/3+c],[140,160/3+c]]],["Tope",[[0,p],[140,p]]]]}
      marcas={limitado?[[r.vendida,p],[r.solicitada,p]]:[[r.cantidadLibre,r.equilibrio]]}/>}
    datos={[["Equilibrio libre",euros(r.equilibrio)+" · "+fmt(r.cantidadLibre)+" ud."],["Precio aplicado",euros(r.precio)],
      ["Demanda al precio aplicado",fmt(r.solicitada)],["Unidades vendidas",fmt(r.vendida)]]}
    formula={<>La demanda es Qd = {a} − 2P y la oferta es Qs = 3(P − {c}) − 20. Igualarlas da P = ({a} + 20 + 3 × {c}) / 5. Si el máximo queda por debajo de ese precio, las ventas se limitan a la oferta disponible.</>}
    nombre="Oferta-demanda" filas={[["demanda_inicial","coste_extra","tope","p_equilibrio","q_equilibrio","precio","demanda","ventas","escasez"],[a,c,p,r.equilibrio,r.cantidadLibre,r.precio,r.solicitada,r.vendida,r.escasez]]}>
    {limitado?<>Quedan <b>{fmt(r.escasez)} unidades sin atender</b>. Los dos puntos señalan la oferta y la demanda al precio máximo.</>:<>Se atiende toda la demanda. El máximo tendría que bajar de {euros(r.equilibrio)} para reducir las ventas.</>}
  </Experimento>;
}

function Monopolio(){
  const [a,A]=useState(100),[c,C]=useState(20);
  const r=monopolio(a,c);
  return <Experimento pregunta="Un proveedor controla todo el mercado y aplica un precio único. Si sube su coste marginal en 10 €, ¿cuánto repercutirá al comprador? Supón costes fijos nulos."
    controles={<>
      <Ajuste nombre="Precio de reserva máximo" v={a} set={A} min={80} max={120} unidad="€"/>
      <Ajuste nombre="Coste marginal" v={c} set={C} min={10} max={60} unidad="€"/>
    </>}
    grafico={<Curvas horizontal="Cantidad" vertical="Euros por unidad" x={escala(0,120)} y={escala(0,120)}
      series={[["Demanda",[[0,a],[a,0]]],["Ingreso marginal",[[0,a],[a/2,0]]],["Coste marginal",[[0,c],[120,c]]]]}
      marcas={[[r.cantidad,r.precio],[r.competencia,c]]} area={[[r.cantidad,r.precio],[r.cantidad,c],[r.competencia,c]]}/>}
    datos={[["Competencia",fmt(r.competencia)+" ud. a "+euros(c)],["Monopolio",fmt(r.cantidad)+" ud. a "+euros(r.precio)],
      ["Beneficio del monopolista",euros(r.beneficio)],["Excedente del consumidor",euros(r.consumidor)]]}
    formula={<>El ingreso marginal {a} − 2Q iguala el coste {c} en Q = {fmt(r.cantidad)}. La demanda P = {a} − Q fija el precio. El triángulo de pérdida mide (Q competitiva − Q de monopolio) × (P − coste) / 2.</>}
    nombre="Monopolio" filas={[["precio_maximo","coste_marginal","q_competencia","q_monopolio","precio","beneficio","excedente_consumidor","perdida"],[a,c,r.competencia,r.cantidad,r.precio,r.beneficio,r.consumidor,r.perdida]]}>
    El triángulo sombreado representa <b>{euros(r.perdida)} de excedente perdido</b> por operaciones que dejan de realizarse. Con esta demanda lineal el precio sube 5 € por cada 10 € de aumento del coste.
  </Experimento>;
}

function Politica(){
  const [g,G]=useState(300),[m,M]=useState(750);
  const r=islm(g,m);
  const fijar=(a,b)=>{G(a);M(b);};
  const tramo=(a,b)=>[Math.max(1200,a),Math.min(2200,b)];
  return <Experimento pregunta="Aumenta el gasto en 60 y observa el efecto sobre la inversión. Busca después la combinación de políticas que permite aumentar la renta en 100 sin mover el tipo."
    controles={<>
      <Ajuste nombre="Gasto público" min={240} max={420} paso={5} unidad="u." v={g} set={G}/>
      <Ajuste nombre="Saldos reales M/P" min={675} max={825} paso={5} unidad="u." v={m} set={M}/>
      <div className="opcionesLab">{[["Fiscal",360,750],["Monetaria",300,825],["Coordinada",340,800]].map(([s,a,b])=>
        <button key={s} className="chip" data-activo={a===g&&b===m} onClick={()=>fijar(a,b)}>{s}</button>)}</div>
    </>}
    grafico={<Curvas horizontal="Renta" vertical="Tipo de interés (%)" x={escala(1200,2200)} y={[-2,0,2,4,6]}
      series={[["IS",tramo(r.intercepto-300,r.intercepto+100).map(v=>[v,(r.intercepto-v)/50])],
        ["LM",tramo(2*m-200,2*m+600).map(v=>[v,(v-2*m)/100])]]} marcas={[[r.renta,r.tipo]]}/>}
    datos={[["Renta de equilibrio",fmt(r.renta)],["Tipo de interés",pct(r.tipo)],["Inversión privada",fmt(r.inversion)],["Renta si i se mantuviese al 2 %",fmt(r.rentaFija)]]}
    formula={<>Con precios fijos, C = 100 + 0,6Y e I = 320 − 20i. Sustituye en Y = C + I + G para obtener IS, Y = {fmt(r.intercepto,0)} − 50i. LM exige Y = {2*m} + 100i. El tipo i se expresa en puntos porcentuales.</>}
    nombre="IS-LM" filas={[["gasto","saldos_reales","renta","tipo_pct","inversion","renta_al_2_pct"],[g,m,r.renta,r.tipo,r.inversion,r.rentaFija]]}>
    Frente al inicio, la renta varía en <b>{fmt(r.renta-1700)}</b> y la inversión en <b>{fmt(r.inversion-280)}</b>. El cambio de inversión aporta {fmt(2.5*(r.inversion-280))} a la variación de la renta con multiplicador 2,5. {r.tipo<0&&"Este modelo lineal permite tipos negativos."}
  </Experimento>;
}

function Crecimiento(){
  const [s,S]=useState(25),[d,D]=useState(5),[g,G]=useState(2),[k,K]=useState(2);
  const r=solow(s,d,g,k), t=r.trayectoria;
  const techo=Math.max(2,Math.ceil(Math.max(k,r.k)));
  return <Experimento pregunta="Duplica el ahorro del 25 al 50 %. Compara el consumo inmediato con el de largo plazo. ¿Qué ocurre si partes con más capital del que puedes mantener?"
    controles={<>
      <Ajuste nombre="Ahorro" v={s} set={S} min={10} max={60}/>
      <Ajuste nombre="Depreciación" v={d} set={D} min={3} max={10}/>
      <Ajuste nombre="Progreso técnico" v={g} set={G} min={0} max={4}/>
      <Ajuste nombre="Capital inicial" v={k} set={K} min={1} max={15} unidad="u."/>
    </>}
    grafico={<Curvas horizontal="Años desde el inicio" vertical="Capital por unidad de trabajo efectivo" x={escala(0,60)} y={escala(0,techo)}
      series={[["Capital",t.map(f=>[f.t,f.capital])],["Equilibrio",[[0,r.k],[60,r.k]]]]} marcas={[[60,t[60].capital]]}/>}
    datos={[["Capital de equilibrio k*",fmt(r.k)],["Producción de equilibrio y*",fmt(r.y)],
      ["Consumo inicial → de equilibrio",fmt(t[0].consumo)+" → "+fmt(r.consumo)],["Capital al cabo de 60 años",fmt(t[60].capital)]]}
    formula={<>Población al 1 % y producción por unidad de trabajo efectivo y = ∛k. En tiempo continuo, dk/dt = s∛k − (δ + n + g)k. Para k positivo, k* = ({s} / {d+1+g}) elevado a 3/2. El consumo es (1 − s)y. La regla de oro sitúa el ahorro en un tercio.</>}
    nombre="Solow" filas={[["anio","ahorro_pct","depreciacion_pct","progreso_pct","poblacion_pct","capital","produccion","consumo","capital_equilibrio"],...t.map(f=>[f.t,s,d,g,1,f.capital,f.produccion,f.consumo,r.k])]}>
    {Math.abs(k-r.k)<1e-8?"El capital ya está en equilibrio.":k>r.k?"Al principio se invierte menos de lo necesario para mantener el capital por unidad efectiva.":"Al principio la inversión supera la reposición."} A largo plazo, la producción por trabajador crece al <b>{g} %</b> anual en tiempo continuo.
  </Experimento>;
}

function RentaFija(){
  const [c,C]=useState(4),[n,N]=useState(5),[y,Y]=useState(5),[shock,H]=useState(1);
  const r=bono(c,n,y,shock);
  const exactos=pasos(60,i=>[i/5,bono(c,n,i/5).precio]);
  const tangente=[0,12].map(i=>[i,bono(c,n,y,i-y).lineal]);
  const precios=[...exactos,...tangente].map(p=>p[1]);
  const bajo=Math.floor(Math.min(...precios)/100)*100,alto=Math.ceil(Math.max(...precios)/100)*100;
  return <Experimento pregunta="Un bono de 1.000 € paga cupones anuales. Calcula su precio justo después del pago de un cupón. Alarga el plazo y compara el error de las dos aproximaciones ante el mismo cambio de TIR."
    controles={<>
      <Ajuste nombre="Cupón anual" v={c} set={C} min={0} max={9} paso={.5}/>
      <Ajuste nombre="Vencimiento" v={n} set={N} min={1} max={12} unidad="años"/>
      <Ajuste nombre="TIR inicial" v={y} set={Y} min={3} max={9} paso={.25} d={2}/>
      <Ajuste nombre="Cambio de TIR" v={shock} set={H} min={-3} max={3} paso={.25} d={2} unidad="p. p."/>
    </>}
    grafico={<Curvas horizontal="TIR (%)" vertical="Precio (€)" x={escala(0,12)} y={escala(bajo,alto)}
      series={[["Precio exacto",exactos],["Tangente inicial",tangente]]} marcas={[[y,r.precio],[y+shock,r.exacto]]}/>}
    datos={[["Precio inicial → nuevo",euros(r.precio)+" → "+euros(r.exacto)],["Duración de Macaulay",fmt(r.duracion)+" años"],
      ["Duración modificada · convexidad",fmt(r.modificada)+" · "+fmt(r.convexidad)],["Solo duración",euros(r.lineal)],["Con convexidad",euros(r.cuadratico)]]}
    formula={<>Descuenta cada flujo al tipo anual y suma sus valores actuales. La duración de Macaulay pondera los plazos por su valor actual. Divídela por (1 + TIR) para obtener D modificada. La convexidad C promedia t(t+1) con esos mismos pesos y divide por (1 + TIR)². La variación relativa aproximada es −D × ΔTIR + C × (ΔTIR)² / 2, con tipos en tanto por uno.</>}
    nombre="Bono" filas={[["anio","cupon_pct","tir_pct","cambio_pp","flujo_eur","va_inicial","va_nuevo"],...r.flujos.map(f=>[f.t,c,y,shock,f.flujo,f.va,f.nuevo])]}>
    Al {pct(y+shock)}, el precio {Math.abs(shock)<1e-8?"se mantiene":shock>0?"baja":"sube"} y el cambio es de <b>{euros(r.exacto-r.precio)}</b>. El error absoluto pasa de {euros(Math.abs(r.lineal-r.exacto))} con duración a {euros(Math.abs(r.cuadratico-r.exacto))} al incorporar convexidad.
  </Experimento>;
}

function Diversificacion(){
  const [w,W]=useState(50),[rho,R]=useState(.2);
  const r=cartera(w,rho);
  const trazo=c=>pasos(200,i=>{const f=cartera(i/2,c);return [f.volatilidad,f.rendimiento];});
  return <Experimento pregunta="A ofrece una rentabilidad esperada del 8 % y una volatilidad del 15 %. En B son el 12 % y el 25 %. Sin ventas en corto, ¿puedes reducir el riesgo por debajo del de A? Prueba con correlación −1."
    controles={<>
      <Ajuste nombre="Peso en A" v={w} set={W} min={0} max={100} paso={.1}/>
      <Ajuste nombre="Correlación" v={rho} set={R} min={-1} max={1} paso={.05} d={2} unidad=""/>
      <button className="chip" onClick={()=>W(Math.round(r.pesoMinimo*10)/10)}>Usar el mínimo redondeado</button>
    </>}
    grafico={<Curvas horizontal="Volatilidad (%)" vertical="Rentabilidad esperada (%)" x={[0,5,10,15,20,25]} y={escala(8,12)}
      series={[["Carteras posibles",trazo(rho)],["Referencia ρ = 1",trazo(1)]]} marcas={[[r.volatilidad,r.rendimiento]]}/>}
    datos={[["Peso en B",pct(100-w)],["Rentabilidad esperada",pct(r.rendimiento)],["Volatilidad",pct(r.volatilidad)],
      ["Peso óptimo en A para mínimo riesgo",pct(r.pesoMinimo)],["Volatilidad mínima",pct(r.minimo)]]}
    formula={<>Con w en tanto por uno, la varianza en puntos porcentuales al cuadrado es (15w)² + [25(1 − w)]² + 750ρw(1 − w). Su raíz da la volatilidad. El peso de mínima varianza es (625 − 375ρ) / (850 − 750ρ), limitado al intervalo entre 0 y 1.</>}
    nombre="Carteras" filas={[["peso_a_pct","peso_b_pct","correlacion","rendimiento_pct","volatilidad_pct","peso_minimo_a_pct","volatilidad_minima_pct"],[w,100-w,rho,r.rendimiento,r.volatilidad,r.pesoMinimo,r.minimo]]}>
    {r.volatilidad<15?"La mezcla tiene menos riesgo que A en solitario.":r.pesoMinimo===100?"El mínimo está en el extremo con todo el peso en A.":"Hay combinaciones con menor riesgo que A."} La cartera de mínima varianza rinde en promedio <b>{pct(r.rendimientoMinimo)}</b> en el modelo.
  </Experimento>;
}

function Jerarquia(){
  const [base,B]=useState(BASE),[v,V]=useState(4);
  const cambiar=(i,x)=>B(base.map((b,j)=>j===i?x:b));
  const hojas=desdeHojas(base),ols=reconciliar(base,1,1),wls=reconciliar(base,v,2);
  const tabla=RAMAS.map((rama,i)=>[rama,base[i],hojas[i],ols[i],wls[i]]);
  return <>
    <p>Las cuatro hojas suman una previsión distinta de la publicada para el total. ¿Qué pasa si el total es más preciso? Reduce su varianza y comprueba cuánto se aleja cada solución de las previsiones de partida.</p>
    <div className="rejillaMint">{base.map((b,i)=><Ajuste key={i} nombre={RAMAS[i]} v={b} set={x=>cambiar(i,x)} min={BASE[i]-8} max={BASE[i]+8} paso={.5} unidad="M€"/>)}
      <Ajuste nombre="Varianza del total" v={v} set={V} min={.5} max={12} paso={.5} unidad="M€²"/></div>
    <div className="tablaLab"><table><caption>Previsiones en millones de euros · sumas antes del redondeo</caption>
      <thead><tr>{["Serie","Base","Bottom-up","OLS","MinT diagonal"].map(n=><th key={n}>{n}</th>)}</tr></thead>
      <tbody>{tabla.map(([rama,...valores])=><tr key={rama}><th scope="row">{rama}</th>{valores.map((x,j)=><td key={j}>{fmt(x,3)}</td>)}</tr>)}</tbody></table></div>
    <div className="lectura" aria-live="polite">La suma de las hojas menos el total base da <b>{fmt(hojas[0]-base[0])} M€</b>. Con ponderación diagonal, el total se mueve {fmt(wls[0]-base[0],3)} M€ y las ramas suman {fmt(wls[1]+wls[2],3)} M€. La coherencia por sí sola no indica qué previsión acertará más.</div>
    <details className="calculoLab"><summary>Cómo se calcula</summary>
      <p>Bottom-up suma las hojas. OLS minimiza la suma de los ajustes al cuadrado. La última columna divide cada ajuste cuadrático por su varianza antes de minimizar. Las ramas tienen varianza 2 y las hojas 1. Con 4 en el total obtienes la ponderación estructural de la ficha. Se suponen errores incorrelacionados entre series y se imponen las tres igualdades de suma.</p>
    </details>
    <Descargar nombre="Conciliacion" filas={[["serie","base","bottom_up","ols","mint_diagonal","varianza"],...tabla.map((f,i)=>[...f,i===0?v:i<3?2:1])]}/>
  </>;
}

export const MODELOS = {
  "1.02":Oferta, "2.07":Monopolio, "3.05":Politica, "3.09":Crecimiento,
  "8.02":RentaFija, "8.05":Diversificacion, "16.04":Jerarquia,
};
