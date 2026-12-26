// Cada resultado conserva la precisión original hasta la corrección.
export function taller(nombres,datos,calcular){
  return datos.map((fila,i)=>{
    const [enunciado,a,b,pista,...solucion]=calcular(...fila);
    return {nombre:nombres[i],enunciado,campos:[a,b],pista,solucion,
      negativos:a[1]<0 || b[1]<0};
  });
}
