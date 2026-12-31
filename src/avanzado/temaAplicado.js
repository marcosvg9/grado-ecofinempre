export const caso=(nombre,enunciado,campos,pista,...solucion)=>({nombre,enunciado,campos,pista,solucion,negativos:true});
export function proyecto(id,texto,variantes,archivos,prefijo="laboral"){
  return {titulo:"Simulación y réplica",atajo:"Simular",contenido:[
    {tipo:"parrafos",items:[texto]},
    {tipo:"escenarioCuentas",nombre:id,variantes},
    {tipo:"replica",nombre:prefijo+"-"+id.replace(".","-"),archivos,bloque:null}
  ]};
}
export function tema(t){
  const [titulo,objetivo,...modelo]=t.modelo;
  const [aplicacion,...analisis]=t.aplicacion;
  return {...t,tituloPuente:"Aplicación en otra materia",seminario:{titulo,objetivo,modelo,aplicacion,analisis,casos:t.casos,proyecto:t.proyecto},
    test:t.test.map(([p,i,...op])=>[p,i,...op.map(x=>x.split("|"))])};
}
