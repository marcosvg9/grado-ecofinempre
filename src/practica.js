import {mercado, monopolio, islm, solow, bono, cartera} from "./modelos.js";
import { sumarDias } from "./repaso.js";

export const CASOS = [
  ["7.03", "VAN y TIR", "¿Qué inversión crea más valor?", "Finanzas"],
  ["5.14", "La nómina de Arlanza", "Del sueldo bruto al asiento contable", "Contabilidad"],
  ["13.04", "Remuneración de asalariados", "Del asiento de personal al D.1", "SEC 2010"],
  ["10.09", "Coste laboral unitario", "Cómo separar coste y productividad", "Empleo"],
  ["15.09", "Denton aditivo", "Qué cambia al conciliar tres años", "Series"],
  ["1.02", "Oferta y demanda", "¿Cuándo genera escasez un precio máximo?", "Microeconomía"],
  ["2.07", "Poder de mercado", "Del beneficio del monopolio al coste social", "Microeconomía"],
  ["3.05", "Política fiscal y monetaria", "Mover la renta y los tipos en el modelo IS-LM", "Macroeconomía"],
  ["3.09", "Crecimiento de Solow", "Seguir el capital durante sesenta años", "Macroeconomía"],
  ["8.02", "Precio de un bono", "Medir la duración y la convexidad", "Mercados"],
  ["8.05", "Carteras de dos activos", "Encontrar la cartera de mínima varianza", "Mercados"],
  ["16.04", "Conciliación de previsiones", "Comparar bottom-up, OLS y MinT diagonal", "Series"],
  ["19.01", "Huellas SHA-256", "¿Es la misma versión del archivo?", "Criptografía"],
  ["19.02", "Firma digital", "Comprobar el origen de una tabla", "Criptografía"],
  ["19.03", "Cifrado autenticado", "Enviar un informe bajo embargo", "Criptografía"],
].map(([id,titulo,objetivo,area])=>({id,titulo,objetivo,area}));
export const porId = Object.fromEntries(CASOS.map(c => [c.id,c]));
export const fmt = (n,d=2)=>n.toLocaleString("es-ES",{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:"always"});
export const van = (flujos,k)=>flujos.reduce((v,f,i)=>v+f/(1+k/100)**i,0);
export const clu = (rem,prod)=>100*((1+rem/100)/(1+prod/100)-1);
export const sumar = a=>a.reduce((s,n)=>s+n,0);
export const serie = [99.06,99.62,100.47,100.82,101.33,101.81,102.42,103.35,104,104.75,104.95,106.15];
export const porAnio = (a,i)=>sumar(a.slice(i*4,i*4+4));

// Min ||Δd||² sujeto a C d = desfases. Condición inicial libre.
// Sistema de Lagrange [Δ'Δ C'; C 0]. No hay que invertir Δ'Δ.
export function denton(desfases) {
  const n=desfases.length*4, m=n+desfases.length;
  const a=Array.from({length:m},()=>Array(m+1).fill(0));
  for(let i=0;i<n;i++){
    if(i>0){ a[i][i]++; a[i-1][i-1]++; a[i][i-1]--; a[i-1][i]--; }
    const y=n+Math.floor(i/4);
    a[i][y]=a[y][i]=1;
  }
  desfases.forEach((v,i)=>{a[n+i][m]=v;});
  for(let j=0;j<m;j++){
    let p=j;
    for(let i=j+1;i<m;i++) if(Math.abs(a[i][j])>Math.abs(a[p][j])) p=i;
    [a[j],a[p]]=[a[p],a[j]];
    const div=a[j][j];
    if(Math.abs(div)<1e-12)throw new Error("Restricciones incompatibles");
    for(let k=j;k<=m;k++) a[j][k]/=div;
    for(let i=0;i<m;i++){
      if(i===j)continue;
      const factor=a[i][j];
      for(let k=j;k<=m;k++) a[i][k]-=factor*a[j][k];
    }
  }
  return a.slice(0,n).map(f=>f[m]);
}

export function numero(entrada){
  const s=String(entrada).trim().replace(/−/g,"-").replace(/\s*[€%]$/,"");
  if(/^[+-]?\d{1,3}([. ]\d{3})+(,\d+)?$/.test(s) && (s.includes(",")||s.includes(" ")))
    return Number(s.replace(/[. ]/g,"").replace(",","."));
  if(!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(s))return null;
  const n=Number(s.replace(",","."));
  return Number.isFinite(n)?n:null;
}
export function correcta(p,s){
  if(p.opciones) return s===p.respuesta;
  const n=numero(s);
  return n!==null && Math.abs(n-p.respuesta)<=0.005000001;
}
export function reto(id, azar=Math.random){
  const entero=(a,b)=>a+Math.floor(azar()*(b-a+1));
  const dinero=n=>fmt(n,0)+" €";
  const ejercicio=(q,respuesta,pista,solucion,unidad="€")=>({q,respuesta,pista,solucion,unidad});
  if(id==="7.03"){
    const i=entero(8,24)*1000,f=entero(35,63)*100,k=entero(4,16),n=entero(3,6);
    const va=f*(1-(1+k/100)**(-n))/(k/100);
    return ejercicio(`Arlanza invierte ${dinero(i)} hoy y cobra ${dinero(f)} al final de cada año durante ${n} años. Con un coste de capital del ${k} % y sin valor residual, ¿cuál es el VAN?`,va-i,
      "Descuenta cada cobro hasta hoy y resta el desembolso una sola vez.",
      `Los cobros valen ${f} × [1 − (1 + ${k}/100)⁻ⁿ] / (${k}/100) = ${fmt(va)} € con n = ${n}. Al restar ${dinero(i)} quedan ${fmt(va-i)} €. ${va>=i?"La inversión cubre el rendimiento exigido.":"La inversión no cubre el rendimiento exigido."}`);
  }
  if(id==="5.14"){
    const b=entero(16,45)*100,r=entero(10,25),t=entero(5,8),p=entero(25,33);
    const neto=b*(100-r-t)/100;
    return ejercicio(`Sueldo bruto de ${dinero(b)}, retención del ${r} %, cotización del trabajador del ${t} % y patronal del ${p} %. Todos los porcentajes se aplican al bruto en este supuesto. ¿Qué importe líquido se transfiere?`,neto,
      "Distingue las deducciones del trabajador de los gastos propios de la empresa.",
      `${b} − ${b*r/100} − ${b*t/100} = ${fmt(neto)} €. Los ${dinero(b*p/100)} de la cuota patronal se suman al coste de la empresa. La deuda total con la Seguridad Social es ${dinero(b*(t+p)/100)}.`);
  }
  if(id==="13.04"){
    const w=entero(10,45)*10,s=entero(2,9),c=entero(23,78),i=entero(3,10),b=entero(11,22);
    return ejercicio(`En millones de euros, salarios brutos en efectivo ${w}, salario en especie ${s}, cotizaciones patronales efectivas ${c}, D.612 = ${i} y prestaciones D.622 = ${b}. ¿Cuánto vale D.1?`,w+s+c+i,
      "D.11 incluye la especie. ¿Qué flujo corresponde a D.122 en la distribución secundaria?",
      `D.11 = ${w} + ${s}. D.12 = ${c} + ${i}, porque D.122 = D.612. D.1 suma ${w+s+c+i} millones. Los ${b} de prestaciones no se añaden.`,"M€");
  }
  if(id==="10.09"){
    const w=entero(-12,75)/10,p=entero(-31,44)/10;
    return ejercicio(`La remuneración por hora asalariada varía un ${fmt(w,1)} % y la productividad real por hora trabajada un ${fmt(p,1)} %. Calcula la variación exacta del CLU nominal por hora en porcentaje.`,clu(w,p),
      "Divide los factores de crecimiento y resta uno. Expresa el resultado en porcentaje.",
      `100 × [(1 + (${fmt(w,1)})/100) / (1 + (${fmt(p,1)})/100) − 1] = ${fmt(clu(w,p))} %. Restar las tasas da ${fmt(w-p)} %.`,"%");
  }
  if(id==="15.09"){
    const y=entero(390,455),b=entero(378,389),d=[entero(1,43)/10,entero(1,29)/10,entero(-38,16)/10];
    return ejercicio(`El flujo trimestral suma ${b} millones y la referencia anual vinculante es ${y}. Las correcciones de T1, T2 y T3 son ${d.map(x=>fmt(x,1)).join(" / ")} millones. ¿Qué corrección falta en T4 para cuadrar?`,y-b-sumar(d),
      "La suma de las cuatro correcciones debe ser igual al total anual menos la suma inicial.",
      `El desfase es ${y-b} millones. Ya has repartido ${fmt(sumar(d))}. Faltan ${fmt(y-b-sumar(d))}. El cuadre es necesario, pero para comprobar la suavidad debes examinar la trayectoria completa.`,"M€");
  }
  if(id==="1.02"){
    const a=entero(85,145), p=entero(10,30), r=mercado(a,0,p);
    return ejercicio(`La demanda es Qd = ${a} − 2P y la oferta Qs = 3P − 20. Si el precio máximo es ${p} €, ¿cuántas unidades de demanda quedan sin atender?`,r.escasez,
      "Comprueba antes si el máximo está por debajo del equilibrio libre.",
      `El cruce está en P = (${a} + 20) / 5 = ${fmt(r.equilibrio)}. A ${fmt(r.precio)} € se piden ${fmt(r.solicitada)} unidades y se venden ${fmt(r.vendida)}. Faltan ${fmt(r.escasez)}.`,"unidades");
  }
  if(id==="2.07"){
    const a=entero(75,130), c=entero(10,50), r=monopolio(a,c);
    return ejercicio(`La demanda inversa es P = ${a} − Q. Con coste marginal constante de ${c} €, precio único y sin costes fijos, ¿cuál es la pérdida de excedente total del monopolio frente a la competencia?`,r.perdida,
      "Calcula las dos cantidades y usa el área del triángulo entre demanda y coste marginal.",
      `En competencia Q = ${r.competencia}. Igualar ${a} − 2Q a ${c} da Q = ${fmt(r.cantidad)} y P = ${fmt(r.precio)}. La pérdida es (${r.competencia} − ${fmt(r.cantidad)}) × (${fmt(r.precio)} − ${c}) / 2 = ${fmt(r.perdida)} €.`);
  }
  if(id==="3.05"){
    const g=entero(51,80)*5,m=entero(140,160)*5,r=islm(g,m);
    return ejercicio(`Con IS dada por Y = ${fmt(r.intercepto,1)} − 50i y LM por Y = ${2*m} + 100i, ¿cuál es la renta de equilibrio?`,r.renta,
      "Iguala las dos expresiones. Despeja i y sustitúyelo sin redondear.",
      `i = (${fmt(r.intercepto,1)} − ${2*m}) / 150 ≈ ${fmt(r.tipo)} %. Al sustituir el tipo sin redondear en LM, Y ≈ ${fmt(r.renta)}.`,"unidades");
  }
  if(id==="3.09"){
    const s=entero(15,50),d=entero(4,9),g=entero(0,3),r=solow(s,d,g);
    return ejercicio(`En Solow continuo, y = ∛k. Se ahorra el ${s} %, la depreciación es del ${d} %, el empleo crece al 1 % y la eficiencia al ${g} %. Calcula el capital estacionario positivo por unidad de trabajo efectivo.`,r.k,
      "Iguala el ahorro por unidad efectiva a la reposición. Simplifica por la raíz cúbica de k.",
      `Al dividir ambos lados por ∛k queda k elevado a 2/3 = ${s} / (${d} + 1 + ${g}). Eleva ese cociente a 3/2 para obtener ${fmt(r.k)}.`,"unidades de capital");
  }
  if(id==="8.02"){
    const c=entero(0,8),n=entero(2,8),y=entero(2,9),r=bono(c,n,y);
    return ejercicio(`Un bono de nominal 1.000 € paga un cupón anual del ${c} %. Vence dentro de ${n} años y su TIR anual es del ${y} %. Los años se cuentan completos desde hoy. Calcula el precio actual.`,r.precio,
      "Descuenta el nominal al vencimiento y suma el valor de los cupones.",
      `El nominal vale hoy ${fmt(1000/(1+y/100)**n)} €. Añade ${10*c} € × [1 − (1 + ${y}/100)^(−${n})] / (${y}/100). El precio suma ${fmt(r.precio)} €.`);
  }
  if(id==="8.05"){
    const w=entero(2,18)*5,rho=entero(-10,10)/10,r=cartera(w,rho);
    return ejercicio(`Una cartera invierte el ${w} % en A y el resto en B. Sus volatilidades son 15 % y 25 %, con correlación ${fmt(rho,1)}. ¿Cuál es la volatilidad de la cartera en porcentaje?`,r.volatilidad,
      "Incluye dos veces la covarianza ponderada y toma la raíz al final.",
      `Las exposiciones ponderadas son a = ${fmt(w*.15)} y b = ${fmt((100-w)*.25)}. La raíz de a² + b² + 2 × (${fmt(rho,1)}) × a × b da ${fmt(r.volatilidad)} %.`,"%");
  }
  if(id==="16.04"){
    const t=entero(90,125),a=entero(32,54),b=entero(42,72),v=entero(1,5);
    const ajuste=(a+b-t)*v/(v+2);
    return ejercicio(`Tres previsiones en M€ dan un total de ${t} y dos ramas de ${a} y ${b}. Si las varianzas de sus errores son ${v}, 1 y 1, con covarianzas nulas, ¿qué total da MinT diagonal?`,t+ajuste,
      "El total absorbe una fracción de la diferencia entre la suma de las ramas y su previsión inicial. Esa fracción es su varianza sobre la suma de varianzas.",
      `Descuadre = ${a} + ${b} − ${t} = ${a+b-t}. El total corregido es ${t} + (${a+b-t}) × ${v} / ${v+2} = ${fmt(t+ajuste)} M€. Cada rama absorbe el ajuste de signo contrario que le corresponde.`,"M€");
  }
  const preguntas={
    "19.01":[
      ["Una exportación cambia de 1,2 a 1,20. ¿Qué se conserva?","El valor numérico","La huella del archivo","La longitud en bytes","El cero cambia el texto y sus bytes aunque la cantidad representada sea idéntica."],
      ["El CSV y su huella vienen juntos en un correo de origen desconocido. Coinciden. ¿Qué falta?","Una referencia de confianza","Más filas en el CSV","Calcular la misma huella dos veces","La coincidencia interna no identifica al autor."],
      ["¿Qué comprobarías para saber si dos programas han leído exactamente la misma copia?","La huella del fichero de entrada","La media de la primera columna","La fecha del último registro","Se pueden obtener las mismas medias y fechas con bytes diferentes."]],
    "19.02":[
      ["Una firma verifica, pero la clave pública no tiene procedencia acreditada. ¿Qué sigue sin probarse?","La identidad del editor","El resultado de la verificación","La existencia de una firma","La clave se debe asociar de forma fiable a su titular."],
      ["Una institución firma dos versiones del PIB que difieren. Ambas firmas verifican. ¿Qué necesitas para estudiar la primera publicación?","La fecha y versión de difusión","El tamaño de la firma digital","El valor más reciente de la serie","La verificación por sí sola no determina qué información estaba disponible en una fecha."],
      ["¿Qué puedes enviar a un analista externo para que verifique una firma sin poder firmar por ti?","Tu clave pública de verificación","Tu clave privada de firma","El documento sin la firma","Comparte la clave pública de forma verificable junto con el mensaje y la firma."]],
    "19.03":[
      ["Se recibe un informe cifrado para T4. El trimestre está autenticado y al abrirlo se indica T3. ¿Qué debe ocurrir?","La apertura se rechaza","Se muestra el informe sin el título","El programa cambia el trimestre","El contexto autenticado debe coincidir exactamente."],
      ["Dos departamentos conocen la misma clave simétrica. ¿Qué acredita por sí sola una apertura válida?","Integridad bajo esa clave","Qué departamento concreto lo envió","Exactitud de las cifras de cierre","Ambos departamentos pueden crear mensajes válidos con la clave compartida."],
      ["¿Qué se comparte con un lector autorizado por una vía protegida, separado del envío de datos?","La clave de descifrado","El número de registros","El período de referencia","La clave requiere un control de acceso independiente."]]
  };
  if(!preguntas[id])throw new Error("Caso desconocido");
  const [q,respuesta,b,c,solucion]=preguntas[id][entero(0,2)];
  const opciones=[b,c];
  opciones.splice(entero(0,2),0,respuesta);
  return {q,opciones,respuesta,solucion,pista:"Distingue la integridad del contenido, la identidad y la confidencialidad. ¿Cuál de ellas se está comprobando?"};
}

export function registrar(anterior,resultado,hoy){
  const a=anterior||{};
  const limpio=resultado==="acierto";
  const inicio=limpio?(a.inicio||hoy):null;
  return {intentos:(a.intentos||0)+1,aciertos:(a.aciertos||0)+Number(limpio),
    ultima:hoy,inicio,resultado};
}
export function nivelDe(a,hoy){
  if(!a)return "Pendiente";
  if(!a.inicio)return a.resultado==="ayuda"?"Con ayuda":"Revisar";
  if(a.ultima>=sumarDias(a.inicio,3))return "Dominado";
  return hoy>=sumarDias(a.inicio,3)?"Comprobar":"Aplicado";
}
export function recomendar(historial,hoy){
  const orden=["Revisar","Comprobar","Con ayuda","Pendiente","Aplicado","Dominado"];
  return [...CASOS].sort((a,b)=>orden.indexOf(nivelDe(historial[a.id],hoy))-orden.indexOf(nivelDe(historial[b.id],hoy)))[0];
}

// Las sesiones diarias se comparan por fecha civil en el dispositivo.
export function fechaLocal(ahora=new Date()){
  return [ahora.getFullYear(),String(ahora.getMonth()+1).padStart(2,"0"),String(ahora.getDate()).padStart(2,"0")].join("-");
}
