import {PRERREQUISITOS} from "./datos/grafo.js";
import {TEMAS} from "./datos/temario.js";

export const temasPorCodigo=new Map(TEMAS.map(t=>[t.codigo,t]));
const siguientes=new Map(TEMAS.map(t=>[t.codigo,[]]));
for(const [codigo,bases] of Object.entries(PRERREQUISITOS)){
  for(const base of bases)siguientes.get(base).push(codigo);
}

// Relaciones de aplicación que no imponen nuevos requisitos para leer una ficha.
const puentes=[
  ["7.08","6.06","Compara el circulante operativo con la liquidez disponible a corto plazo."],
  ["15.11","16.01","Comprueba si ajustar las ramas por separado mantiene la suma del agregado."],
  ["28.04","7.02","Compara la cuota hipotecaria con el coste de uso y separa intereses de devolución de principal."],
  ["1.08","20.02","Convierte los supuestos de un modelo en relaciones causales que puedas discutir."],
  ["1.09","11.04","Contrasta las explicaciones de la Gran Depresión con las escuelas de pensamiento."],
  ["1.11","11.10","Compara cómo explican las distintas escuelas la divergencia entre economías."],
  ["4.11","26.04","Compara la verosimilitud de la frecuencia prevista de excepciones del VaR con la observada."],
  ["4.04","26.04","Distingue falta de evidencia contra un modelo y evidencia de que está bien calibrado."],
  ["5.03","14.06","Conecta el contenido de las cuentas anuales con las obligaciones de formulación y depósito."],
  ["5.04","6.09","Comprueba cómo el criterio de valoración afecta a la calidad del resultado."],
  ["5.12","13.05","Distingue una subvención ligada a la producción de una transferencia para invertir."],
  ["5.13","7.06","Sigue una ampliación de capital desde el patrimonio neto hasta el apalancamiento."],
  ["19.01","10.10","Documenta qué versión del fichero usaste antes de atribuir una diferencia a una revisión."],
  ["19.02","31.12","Identifica al emisor y deja constancia de la procedencia en la cadena de producción."],
  ["19.03","31.10","Distingue proteger el envío de controlar qué información puede difundirse."],
  ["3.14","23.11","Separa el crecimiento heredado de la información nueva que introduce la previsión."],
  ["3.15","18.09","Reconcilia el saldo presupuestario con B.9 antes de aislar el efecto del ciclo."],
  ["3.16","7.02","Pasa del calendario de revisión de un préstamo al gasto agregado de los hogares."],
  ["9.11","31.11","Localiza la tarea que condiciona la fecha de difusión y compárala con el avance presupuestario."],
  ["9.12","6.04","Comprueba qué costes fijos desaparecen realmente al externalizar la producción."],
  ["9.13","6.07","Examina cómo cambia la puntuación financiera al cambiar el margen y la rotación."],
  ["10.15","21.04","Comprueba cómo cambia la interpretación de una media salarial al ponderar por horas o por puestos."],
  ["10.15","31.05","Reconcilia la población cubierta por cada registro con el concepto interior de empleo."],
  ["10.09","21.09","Descompón el coste laboral y examina qué ocurre al imputar remuneración al trabajo autónomo."],
  ["10.02","10.15","Contrasta el empleo de los hogares residentes con el de las unidades productoras residentes."],
  ["23.11","15.12","Reproduce una previsión con la información disponible en su fecha original."],
  ["4.13","9.12","Valora con el dual la capacidad que libera un proveedor."],
  ["4.14","9.16","Activa un almacén mediante una variable binaria y acota sus envíos."],
  ["4.15","23.10","Compara cómo cambia una previsión al variar la fuerza de la información previa."],
  ["4.16","26.09","Compara la precisión de simulaciones independientes y trayectorias autocorrelacionadas."],
  ["4.17","9.15","Usa el coste de quedarse corto para elegir un cuantil de demanda."],
  ["4.18","25.02","Separa el uso de una media multiplicativa del supuesto de distribución Poisson."],
  ["9.14","6.03","Imputa las paradas por minutos de espera o por intervenciones y compara los incentivos."],
  ["9.15","7.08","Valora el capital inmovilizado por el tamaño de los lotes."],
  ["9.17","2.11","Asigna rutas atendiendo a la ventaja comparativa de los orígenes."],
  ["2.15","9.06","Comprueba si una política de primas consigue retener al equipo y cambia su esfuerzo."],
  ["2.16","9.08","Calcula cuánto deja de ingresar la empresa cuando un cliente puede cambiar de tarifa."],
  ["2.17","9.17","Distingue la asignación eficiente de una ruta del precio que exige el mecanismo de compra."],
  ["21.11","4.17","Contrasta la mediana de las esperas observadas con la mediana de Kaplan–Meier."],
  ["21.12","4.11","Compara una verosimilitud binaria con la verosimilitud parcial de las salidas."],
  ["21.13","4.12","Investiga por qué se observa el salario solo de quienes trabajan."],
  ["21.14","2.09","Introduce una respuesta de las horas al coste por hora."],
  ["8.01","1.06","Registra la creación simultánea del préstamo y del depósito en el balance de la empresa."],
  ["26.11","8.01","Descuenta las pérdidas esperadas del margen de intermediación."],
  ["26.12","8.09","Valora el patrimonio con una opción sobre los activos."],
  ["26.13","7.08","Identifica el día de mayor déficit de caja."],
  ["26.14","7.06","Compara ampliar capital con vender activos."],
  ["17.11","4.02","Estudia cuánto se pierde al reducir una distribución a su media."],
  ["17.12","21.01","Traduce la retirada de una ayuda a incentivos para trabajar."],
  ["22.13","4.03","Distingue la probabilidad de avisar de la de acertar dado un aviso."],
  ["23.13","4.09","Contrasta la estabilidad de la media antes de extrapolar."],
  ["24.09","29.06","Valora el carbono a lo largo de toda la cadena interior."],
  ["24.10","9.15","Relaciona la restricción del proveedor con el inventario de seguridad."],
  ["26.03","8.10","Relaciona el umbral de pérdidas con el tamaño medio de las pérdidas que lo superan."]
];

export function entorno(codigo){
 if(!temasPorCodigo.has(codigo))return null;
 const temas=ids=>ids.map(id=>temasPorCodigo.get(id));
 return {tema:temasPorCodigo.get(codigo),antes:temas(PRERREQUISITOS[codigo]),despues:temas(siguientes.get(codigo)),
  enlaces:puentes.filter(([a,b])=>codigo===a||codigo===b)
   .map(([a,b,motivo])=>({tema:temasPorCodigo.get(a===codigo?b:a),motivo}))};
}

function buscar(codigo,haciaBases){
  const vistos=new Set([codigo]),cola=[{codigo,saltos:0}];
  for(const actual of cola){
    const vecinos=haciaBases?PRERREQUISITOS[actual.codigo]:siguientes.get(actual.codigo);
    for(const c of vecinos){
      if(vistos.has(c))continue;
      vistos.add(c);
      const saltos=actual.saltos+1;
      cola.push({codigo:c,saltos,tipo:haciaBases?"Base":"Aplicación",
        motivo:haciaBases?(saltos===1?"Requisito de esta ficha":"Base previa a "+actual.codigo):
          (saltos===1?"Esta ficha se apoya en el tema actual":"Continuación a través de "+actual.codigo)});
    }
  }
  return cola.slice(1);
}

export function conexiones(codigo){
  const tema=temasPorCodigo.get(codigo);
  if(!tema)return [];
  const bases=buscar(codigo,true),usos=buscar(codigo,false);
  const afines=puentes.filter(([a,b])=>codigo===a||codigo===b)
    .map(([a,b,motivo])=>({codigo:a===codigo?b:a,motivo,tipo:"Conexión"}));
  const vecinos=[...bases,...usos].sort((a,b)=>a.saltos-b.saltos);
  const otra=[...afines,...vecinos].find(v=>temasPorCodigo.get(v.codigo).bloque!==tema.bloque);
  const salida=[];
  for(const v of [otra,bases[0],usos[0],...afines,...vecinos]){
    if(v&&!salida.some(s=>s.codigo===v.codigo))salida.push({...v,tema:temasPorCodigo.get(v.codigo)});
    if(salida.length===3)break;
  }
  return salida;
}
