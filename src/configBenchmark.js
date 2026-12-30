export const inicial=[90,1,8,0,0,0,8,9,0];
export const opciones=[
  [0,50,90,98],[1,4,16],Array.from({length:10},(_,i)=>i),
  [-500,-100,0,100,500],[0,1,2,3],[0,1],
  Array.from({length:10},(_,i)=>i),Array.from({length:12},(_,i)=>i),[0,1]
];
export function validaBenchmark(x){
  const campos=x.split("|");
  return campos.length===opciones.length&&opciones.every((vs,i)=>vs.some(v=>String(v)===campos[i]));
}
