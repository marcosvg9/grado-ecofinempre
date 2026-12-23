// Solo datos sintéticos. Ninguna clave sale de la sesión ni se exporta.
export const versiones=[
  "Periodo;Indice\nT3;101,4\nT4;102,0",
  "Periodo;Indice\nT3;101,4\nT4;102,00",
  "Periodo;Indice\nT3;101,4\nT4;102,3",
];
const bytes=s=>new TextEncoder().encode(s);
const hex=buffer=>Array.from(new Uint8Array(buffer),b=>b.toString(16).padStart(2,"0")).join("");
const firma={name:"ECDSA",hash:"SHA-256"};

export async function huella(texto){
  return hex(await crypto.subtle.digest("SHA-256",bytes(texto)));
}
export async function firmarEjemplo(){
  const claves=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},false,["sign","verify"]);
  const sig=await crypto.subtle.sign(firma,claves.privateKey,bytes(versiones[0]));
  return {vista:hex(sig), verificar: texto=>crypto.subtle.verify(firma,claves.publicKey,sig,bytes(texto))};
}
export async function sellarEjemplo(){
  const clave=await crypto.subtle.generateKey({name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const contexto=t=>({name:"AES-GCM",iv,additionalData:bytes(t),tagLength:128});
  const cifrado=await crypto.subtle.encrypt(contexto("T4"),clave,bytes("Arlanza · Ventas previstas de T4 · 128 500 €"));
  return {vista:hex(cifrado), async abrir(t){
    try{
      const plano=await crypto.subtle.decrypt(contexto(t),clave,cifrado);
      return new TextDecoder().decode(plano);
    }catch(error){
      if(error.name==="OperationError")return null;
      throw error;
    }
  }};
}
