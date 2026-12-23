// Distribuciones Arlanza, S.L. Todos los importes internos están en euros.
// El desglose de D.1 y consumos intermedios es un supuesto didáctico adicional.
export const INICIO = {
  ventas:1200000, coste:780000, produccion:420000, servicios:92000, vab:328000,
  personal:200000, ebitda:128000, amortizacion:52000, ebit:76000,
  intereses:12000, impuesto:16000, beneficio:48000, inversion:72000,
  existencias:180000, clientes:240000, proveedores:220000, nof:200000,
  incremento:60000, explotacion:40000, libre:-23000, dividendo:30000,
  credito:32000, deuda:272000, caja:30000, fijo:450000, patrimonio:408000,
  activo:900000, pasivoPN:900000,
};

export const ETAPAS = [
  { nombre:"Precio y volumen", clave:"precio", ajuste:"Variación del precio", min:-8,max:8,paso:1,unidad:"%",
    texto:"Un competidor entra en tu zona. El volumen tendencial crece un 3 % anual y responde al precio con elasticidad constante de −1,6. Tu decisión fija el precio relativo durante los cinco ejercicios.",
    pregunta:"¿Puede caer la facturación y aumentar el margen comercial a la vez?",
    fichas:["1.03","2.05","9.08"] },
  { nombre:"Cobros y liquidez", clave:"dias", ajuste:"Plazo de cobro", min:35,max:105,paso:1,unidad:"días",
    texto:"Renegocia el cobro desde el segundo año. El cambio no altera las ventas ni el riesgo de impago en este supuesto. El almacenamiento y el pago a proveedores conservan su relación inicial con el coste de ventas.",
    pregunta:"Si cobras antes, ¿por qué mejora la caja mucho más el primer año que el siguiente?",
    fichas:["5.14","6.06","6.08","7.08","14.07"] },
  { nombre:"Inversión logística", clave:"equipo", ajuste:"Nueva instalación", min:0,max:120,paso:10,unidad:"mil €",
    texto:"Al cierre del tercer año puedes automatizar el almacén. Cada 10.000 € de inversión reducen los servicios contratados en 2.800 € anuales desde el cuarto año. El equipo se amortiza en cinco años.",
    pregunta:"¿Por qué puede aumentar la deuda al invertir si el beneficio de ese año no cambia?",
    fichas:["5.06","7.03","7.04","9.09"] },
  { nombre:"Salarios y VAB", clave:"subida", ajuste:"Aumento de D.1", min:0,max:15,paso:1,unidad:"%",
    texto:"Revisa la remuneración de toda la plantilla desde el cuarto año, sobre una base de 200.000 € que ya incluye las cotizaciones patronales. Mantén constantes las horas y la productividad.",
    pregunta:"Si sube D.1, ¿qué ocurre con el valor añadido y con el excedente bruto de explotación?",
    fichas:["12.02","12.03","13.04","17.04"] },
  { nombre:"Dividendos y valoración", clave:"reparto", ajuste:"Reparto del beneficio previo", min:0,max:100,paso:5,unidad:"%",
    texto:"La junta estudia qué parte del beneficio positivo del cuarto año repartir. Compara la deuda neta al cierre y el valor actual de la empresa. Mantén el coste medio del capital fijo para aislar el efecto.",
    pregunta:"¿Es lo mismo reducir la caja con un dividendo que reducir el flujo libre operativo?",
    fichas:["7.05","7.07","7.09","14.04"] },
];
export const NEUTRO = {precio:0,dias:73,equipo:0,subida:0,reparto:0,wacc:7.08};
export function esEscenario(s) {
  return !!s && typeof s==="object" && Object.keys(s).length===6 &&
    ETAPAS.every(({clave,min,max,paso})=>Number.isInteger(s[clave]) && s[clave]>=min &&
      s[clave]<=max && (s[clave]-min)%paso===0) &&
    Number.isFinite(s.wacc) && s.wacc>=5 && s.wacc<=14 && Math.abs(100*s.wacc-Math.round(100*s.wacc))<1e-8;
}

export function simularEmpresa(s) {
  const anios=[INICIO];
  for(let i=1;i<=5;i++){
    const ant=anios[i-1];
    const precio=1+s.precio/100, volumen=1.03**i * precio**(-1.6);
    const ventas=INICIO.ventas*volumen*precio, coste=INICIO.coste*volumen;
    const produccion=ventas-coste, equipo=i>=4?s.equipo*1000:0;
    const servicios=92000-equipo*.28, personal=200000*(1+(i>=4?s.subida/100:0));
    const vab=produccion-servicios, ebitda=vab-personal;
    const amortizacion=52000+equipo/5, ebit=ebitda-amortizacion;
    const intereses=ant.deuda*.045, impuesto=Math.max(0,ebit-intereses)*.25;
    const beneficio=ebit-intereses-impuesto;
    const existencias=180000*volumen, clientes=ventas*(i>=2?s.dias:73)/365;
    const proveedores=220000*volumen, nof=existencias+clientes-proveedores;
    const incremento=nof-ant.nof, explotacion=beneficio+amortizacion-incremento;
    const inversion=52000+(i===3?s.equipo*1000:0);
    const libre=ebit-Math.max(0,ebit)*.25+amortizacion-incremento-inversion;
    const dividendo=i===5?Math.max(0,ant.beneficio)*s.reparto/100:0;
    const saldo=ant.caja+explotacion-inversion-dividendo;
    const credito=Math.max(0,20000-saldo), caja=saldo+credito, deuda=ant.deuda+credito;
    const fijo=ant.fijo+inversion-amortizacion, patrimonio=ant.patrimonio+beneficio-dividendo;
    const activo=fijo+existencias+clientes+caja, pasivoPN=patrimonio+proveedores+deuda;
    anios.push({ventas,coste,produccion,servicios,vab,personal,ebitda,amortizacion,ebit,
      intereses,impuesto,beneficio,inversion,existencias,clientes,proveedores,nof,incremento,
      explotacion,libre,dividendo,credito,deuda,caja,fijo,patrimonio,activo,pasivoPN});
  }
  // Régimen estable desde N+6. La reposición mantiene la capacidad del último ejercicio.
  const k=s.wacc/100, ultimo=anios[5];
  const explicito=anios.slice(1).reduce((s,a,i)=>s+a.libre/(1+k)**(i+1),0);
  const residual=(ultimo.ebit-Math.max(0,ultimo.ebit)*.25)/k/(1+k)**5;
  const valor=explicito+residual;
  return {anios,explicito,residual,valor,fondos:valor-INICIO.deuda+INICIO.caja};
}
