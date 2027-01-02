// Caso docente ficticio. Euros sin IVA ni otras partidas. El banco cobra
// al liquidar la operación. Los anticipos se descuentan al desembolsar.
export const precios=[18,20,22,24];
export const ajustes=[-100,-50,0,50,100];
export const anticipos=Array.from({length:11},(_,i)=>10*i);
export const festival=["6.04","7.08"];
export function esPlan(v){
  return !!v&&precios.includes(v.precio)&&ajustes.includes(v.ajuste);
}
export function taquilla(precio,ajuste){
  const ventas=600-50*(precio-20)+ajuste;
  const ingreso=precio*ventas,coste=6000+8*ventas;
  return {ventas,ingreso,coste,margen:precio-8,umbral:6000/(precio-8),beneficio:ingreso-coste};
}
export function financiar(precio,ajuste,porcentaje){
  const t=taquilla(precio,ajuste);
  const bruto=t.ingreso*porcentaje/100;
  const comision=bruto*.02,anticipo=bruto-comision;
  const falta=Math.max(t.coste-4000-anticipo,0);
  const credito=Math.min(falta,5000),deficit=falta-credito;
  const intereses=Math.round(credito)/100;
  const hoy=4000+anticipo+credito-t.coste;
  const pendiente=t.ingreso-bruto;
  const final=deficit?null:hoy+pendiente-credito-intereses;
  return {...t,porcentaje,bruto,comision,anticipo,falta,credito,deficit,intereses,hoy,pendiente,final,
    neto:final===null?null:final-4000};
}
export function mejorPlan(precio,ajuste){
  return anticipos.map(a=>financiar(precio,ajuste,a)).filter(x=>!x.deficit).sort((a,b)=>b.neto-a.neto)[0];
}
export function planGuardado(medios){
  const v=medios?.["6.04"]?.plan;
  if(!esPlan(v))return null;
  const f=medios?.["7.08"]?.plan;
  const completo=f?.precio===v.precio&&f.ajuste===v.ajuste&&anticipos.includes(f.porcentaje);
  return {precio:v.precio,ajuste:v.ajuste,porcentaje:completo?f.porcentaje:null};
}

const prueba=(pregunta,opciones,correcta,razon)=>({pregunta,opciones,correcta,razon});
export const clasesFestival={
  "6.04":{
    titulo:"¿Cuánto cobrarías por la entrada?",materia:"Punto de equilibrio y demanda",
    pregunta:"Defiende tu precio ante los organizadores. ¿Qué cambia si llueve y pierdes cien ventas?",
    modelo:"Con el pronóstico central, a 20 € vendo 600 entradas y gano 1.200 €. A 18 € facturo 600 € más, pero el coste aumenta en 800 €. Si a 20 € pierdo cien ventas, cubro justo los costes. La sensibilidad al precio es un supuesto del ejercicio.",
    clave:"¿Separé ventas, margen y beneficio? ¿Expliqué qué ocurre con cien ventas menos?",
    controles:[["Precio",18,24,2,"€"],["Ajuste de demanda",-100,100,50,"entradas"]],
    base:[20,0],fin:[20,-100],escenas:[[20,-100],[20,-100],[20,-100],[20,-100],[20,-100],[20,0],[20,0],[18,0],[22,0],[20,0],[20,-100],[20,0]],
    calcular:(p,d)=>{const t=taquilla(p,d);return [["Ventas",t.ventas,"ud."],["Ingresos",t.ingreso,"€"],["Beneficio",t.beneficio,"€"]];},
    prueba:prueba("A 24 € y con la previsión central, ¿cuántas entradas enteras necesitas para evitar pérdidas?",["375","400","500"],0,"Cada entrada aporta 16 €. Las 375 primeras cubren los 6.000 € fijos. Vender 400 deja 400 € de beneficio.")
  },
  "7.08":{
    titulo:"La factura llega antes que la taquilla",materia:"Circulante y financiación a corto plazo",
    pregunta:"Explica cómo pagarías hoy a los proveedores. Cuantifica el resultado y la necesidad de crédito si vendes cien entradas menos.",
    modelo:"A 20 € con 600 ventas, el anticipo del 20 % exige 4.448 € de crédito. El resultado neto es 1.107,52 €. Con 500 ventas se necesitan 4.040 € de crédito y se pierden 80,40 € después de financiar. La venta se liquida un día después del pago.",
    clave:"¿Distinguí la fecha de pago del resultado y comprobé el límite de crédito?",
    controles:[["Ajuste de demanda",-100,100,50,"entradas"],["Anticipo",0,100,10,"%"]],
    base:[0,0],fin:[0,20],escenas:[[0,0],[0,0],[0,0],[0,0],[0,10],[0,10],[0,20],[0,20],[0,20],[0,100],[0,20],[0,20]],
    calcular:(d,a)=>{const f=financiar(20,d,a);return [["Adelanto neto",f.anticipo,"€"],["Crédito",f.credito,"€"],["Sin cubrir",f.deficit,"€"]];},
    prueba:prueba("Con 600 ventas a 20 € y un anticipo del 10 %, ¿cuánto falta después de usar el crédito máximo?",["600 €","624 €","1.200 €"],1,"Recibes 1.176 € tras la comisión. Al sumar 4.000 € de caja y 5.000 € de crédito aún faltan 624 € para pagar 10.800 €.")
  }
};
