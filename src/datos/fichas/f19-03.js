import { leccion } from "./cripto.js";

export default leccion("19.03", {
  nucleo: "Arlanza debe entregar su previsión de ventas antes del cierre. Solo el equipo autorizado puede leerla y cualquier alteración debe detectarse antes de usarla.",
  requiere: "19.01 Huellas digitales · 19.02 Firma digital", abre: "14.10 Protección de datos · 10.10 Revisiones",
  texto: [
    "El **cifrado simétrico** permite a quienes comparten una clave proteger y recuperar un mensaje. Un esquema de cifrado autenticado como AES-GCM incorpora una etiqueta de autenticación. La aplicación solo debe entregar el contenido cuando la comprobación final haya tenido éxito.",
    "Cada cifrado con una misma clave exige un vector de inicialización (IV) único. El IV puede guardarse junto al resultado. La clave debe mantenerse protegida y accesible solo a participantes autorizados. Para reproducir la apertura hay que conservar también la etiqueta y los bytes exactos de los datos adicionales.",
    "Hay metadatos que interesa autenticar aunque se transmitan en claro. Por ejemplo, el período y la edición de un informe se pueden vincular al mensaje como **datos adicionales autenticados**. Si el lector utiliza una edición diferente a la asociada al enviar, la operación de apertura falla. Para controlar la vigencia, el destinatario también debe saber qué edición esperaba recibir.",
    "Cualquier participante con la clave compartida podría generar un mensaje válido. Si hace falta atribuir el documento a un editor concreto, combina este mecanismo con la firma de 19.02 y con una gestión adecuada de identidades."
  ],
  caso: "Un informe antes y después del cierre", tabla: {
    cabecera: ["Fase", "Necesidad", "Medida"],
    filas: [["Borrador interno","Lectura restringida","Permisos y cifrado autenticado"],["Entrega a dirección","Identificación del emisor","Firma y validación de la clave"],["Publicación","Verificar la edición","Manifiesto firmado y huella del archivo"]]
  },
  pasos: [["Prepara la entrega","En el laboratorio cifra el informe de ejemplo para la edición T4. El navegador genera una clave de demostración temporal."],["Comprueba el contexto","Intenta abrirlo indicando T3 y luego T4. Compara los resultados de la autenticación."],["Distingue responsabilidades","Explica qué parte del ejercicio cambiarías si varias unidades compartiesen la clave y necesitasen identificar al autor individual."]],
  errores: [["Enviar la clave junto con los datos","La distribución de claves requiere un canal de confianza y un control de acceso independiente."],["Reutilizar un IV con la misma clave","Usa una biblioteca consolidada y una estrategia que garantice la unicidad por clave."],["Dar por autorizada cualquier entrega cifrada","Comprueba los permisos, el contexto y la finalidad del tratamiento antes de facilitar acceso."]],
  puente: "Antes de difundir una estimación trimestral, limita el acceso a los agregados en preparación. Después de la difusión, conserva la versión publicada y documenta cada revisión. El cifrado del envío y la evaluación del secreto estadístico del contenido resuelven problemas diferentes.",
  preguntas: [["¿Qué debe conservar el receptor para abrir el ejemplo?", "La clave autorizada, el IV, el texto cifrado con su etiqueta y los mismos datos adicionales autenticados."],["¿Qué información podría permanecer visible?", "Por ejemplo, el período asociado como dato adicional. El sistema protege su integridad sin ocultarlo."],["¿Qué hacer si falla la autenticación?", "Interrumpir la entrega y revisar con el emisor autorizado la versión, el contexto y las credenciales aplicables."]],
  test: [
    ["¿Qué medida protege la confidencialidad del contenido del informe durante la entrega?",1,
      ["Una huella publicada junto al documento","La huella permite contrastar los bytes."],["Cifrarlo con la clave protegida","Solo quien tenga acceso autorizado a la clave podrá recuperar el contenido."],["Una firma digital sobre el texto en claro","La firma deja el contenido legible."],["Especificar la fecha de publicación","La fecha no restringe la lectura."]],
    ["El trimestre se incluye como dato adicional autenticado. ¿Qué ocurre si el receptor proporciona otro trimestre?",3,
      ["Se recupera una versión histórica","El cifrado no archiva ediciones."],["Se actualiza la etiqueta automáticamente","La apertura comprueba la etiqueta recibida."],["Se obtiene el informe con la fecha nueva","El contexto tiene que coincidir."],["Falla la autenticación","Los datos adicionales forman parte de la comprobación."]],
    ["Si varias unidades conocen una misma clave simétrica, ¿qué hace falta para atribuir un informe a una unidad concreta?",0,
      ["Una firma individual verificable","Una clave de firma identificada permite atribuir el documento al titular autorizado."],["Guardar una copia extra del texto cifrado","La copia mejora disponibilidad."],["Un nombre de archivo que incluya la unidad","Se puede modificar el nombre."],["Aumentar el número de decimales","La precisión carece de relación con la identidad."]]
  ],
  fuentes: [["NIST · SP 800-38D","https://csrc.nist.gov/pubs/sp/800/38/d/final","Cifrado autenticado GCM y datos adicionales."],["MDN · AesGcmParams","https://developer.mozilla.org/en-US/docs/Web/API/AesGcmParams","Parámetros que utiliza el laboratorio."]]
});
