import React,{useState} from "react";
import {entregas,leerEntrega} from "../avanzado/entregasCSV.js";
import {huella} from "../cripto.js";

export default function VerificarCSV(){
  const [indice,elegir]=useState(0);
  const [convertir,cambiar]=useState(false);
  const [resultado,mostrar]=useState(null);
  const [ocupado,esperar]=useState(false);
  const ficha=entregas[indice];
  async function comprobar(){
    esperar(true);
    mostrar(null);
    try{
      const original=await leerEntrega(ficha.archivo);
      const csv=convertir?original.replace(/\r?\n/g,"\r\n"):original;
      const bytes=new TextEncoder().encode(csv).length;
      const digest=await huella(csv);
      mostrar({bytes,digest,csv});
    }catch{
      mostrar({error:"No se pudo leer o verificar el CSV. Comprueba la conexión e inténtalo de nuevo."});
    }finally{
      esperar(false);
    }
  }
  return <section className="resultadoCrypto">
    <h3>Verifica un CSV del grado</h3>
    <p>Compara una copia con la referencia guardada para esta edición. Prueba después a cambiar los saltos de línea de LF a CRLF. Los datos se procesan en este navegador.</p>
    <div className="opcionesLab" role="group" aria-label="CSV de referencia">
      {entregas.map((e,i)=><button type="button" className="pestana" key={e.archivo} disabled={ocupado} aria-pressed={i===indice} data-activo={i===indice} onClick={()=>{elegir(i);mostrar(null);}}>{e.archivo}</button>)}
    </div>
    <p><label><input type="checkbox" checked={convertir} disabled={ocupado} onChange={e=>{cambiar(e.target.checked);mostrar(null);}}/> Usar saltos de línea CRLF</label></p>
    <b>Referencia · {ficha.bytes} bytes · SHA-256</b><code>{ficha.sha256}</code>
    <button type="button" className="boton" disabled={ocupado} onClick={comprobar}>{ocupado?"Verificando…":"Verificar CSV"}</button>
    <div aria-live="polite">
      {resultado?.error && <p role="alert">{resultado.error}</p>}
      {resultado?.digest && <>
        <p className="lectura">{resultado.digest===ficha.sha256?"La copia coincide con la referencia.":convertir?"La huella es distinta. El cambio de saltos de línea conserva las cifras y modifica los bytes.":"La copia difiere de la referencia. Comprueba la edición antes de usarla."}</p>
        <b>Copia · {resultado.bytes} bytes · SHA-256</b><code>{resultado.digest}</code>
        <a className="descargaLab" download={(convertir?"CRLF-":"")+ficha.archivo} href={"data:text/csv;charset=utf-8,"+encodeURIComponent(resultado.csv)}>Descargar la copia comprobada ↓</a>
      </>}
    </div>
    <p>Esta referencia viaja con la aplicación. Para acreditar el origen, comprueba también la firma del emisor con una clave de confianza.</p>
  </section>;
}
