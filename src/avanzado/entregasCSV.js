// Referencias de la edición. No se regeneran al calcular la huella de la copia.
export const entregas=[
  {id:"Pasajeros",archivo:"20.csv",bytes:3516,sha256:"965f91dbee12138c94519ac64dfbe42966552bfc5a4404ed6cbd28322b394206"},
  {id:"Índices",archivo:"indices1998.csv",bytes:13814,sha256:"899abf210e97aa8f55e9e00c20a3798c930d5a5d66edb7f0a71c98ec6327c01f"},
  {id:"TIO",archivo:"tio2022.csv",bytes:83257,sha256:"b88445154b1c288c089ef8d97de7df363ae89f4da9fe77ba3a3aa6a807091c12"},
];

export async function leerEntrega(archivo){
  switch(archivo){
    case "20.csv": return (await import("./recursos.js")).default[20].csv;
    case "indices1998.csv": return (await import("./indices1998.js")).default;
    case "tio2022.csv": return (await import("./tio2022.js")).default;
    default: throw Error("CSV desconocido");
  }
}
