// Los datos de los dos proyectos se cargan solo al abrir el bloque correspondiente.
export const criticos={90:1.644854,95:1.959964,99:2.575829};
export function intervalo(f,nivel){
  const radio=criticos[nivel]*f.error;
  return {automatica:f.base+f.efecto,inf:f.efecto-radio,sup:f.efecto+radio};
}

export const superficies=[60,80,100], salarios=[1,2], porcentajes=[70,80,90],
  plazos=[20,25,30], choques=[0,1,2];

export function amortizar(capital,tipo,meses){
  const i=tipo/1200;
  return i===0 ? capital/meses : capital*i/(-Math.expm1(-meses*Math.log1p(i)));
}
export function comparar(f,metros,sueldos,porcentaje,plazo,choque){
  function escenario([precio,salario,tipo]){
    const valor=metros*precio,capital=valor*porcentaje/100;
    const cuota=amortizar(capital,tipo,12*plazo);
    return {valor,entrada:valor-capital,cuota,esfuerzo:100*cuota/(sueldos*salario),
      anualidades:valor/(12*sueldos*salario),tipo};
  }
  const inicio=f.datos.slice(0,3),fin=f.datos.slice(3);
  fin[2]+=choque;
  const antes=escenario(inicio),despues=escenario(fin);
  const aportes=[0,0,0];
  // Descomposición de Shapley en puntos de esfuerzo, promediando todos los órdenes.
  for(const orden of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
    const vector=inicio.slice();
    let previo=antes.esfuerzo;
    for(const j of orden){
      vector[j]=fin[j];
      const actual=escenario(vector).esfuerzo;
      aportes[j]+=(actual-previo)/6;
      previo=actual;
    }
  }
  return {antes,despues,aportes,cambio:despues.esfuerzo-antes.esfuerzo};
}
