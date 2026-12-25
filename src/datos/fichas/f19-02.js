import { leccion } from "./cripto.js";

export default leccion("19.02", {
  nucleo: "El departamento financiero recibe una previsión de tesorería firmada. Hay que decidir quién la emitió, qué versión cubre la firma y si el contenido sigue intacto.",
  requiere: "19.01 Huellas digitales", abre: "19.03 Cifrado autenticado · 10.10 Revisiones",
  texto: [
    "La **firma digital** utiliza un par de claves. El emisor firma unos bytes con su clave privada. El receptor comprueba la firma con la clave pública correspondiente. Las dos partes deben acordar el algoritmo y la representación exacta del documento.",
    "Para atribuir la firma a una entidad necesitamos una relación fiable entre esa entidad y la clave pública. Un certificado vincula una clave a una identidad según las políticas del emisor. En un sistema real hay que validar la cadena de confianza, la finalidad de la clave y su estado en el momento pertinente.",
    "Una firma válida cubre el mensaje firmado. Para acreditar el período, la versión y la unidad, inclúyelos junto a la huella del fichero en un manifiesto firmado. Al recibirlo, comprueba la firma, compara los metadatos con la edición solicitada y verifica la huella del archivo. Dos ediciones distintas pueden estar correctamente firmadas.",
    "El laboratorio usa una pareja de claves ECDSA temporal para ilustrar la verificación. La clave pertenece a la sesión de demostración. La prueba carece de certificado personal y no acredita la identidad de una institución."
  ],
  caso: "Qué acredita cada comprobación", tabla: {
    cabecera: ["Resultado", "Interpretación", "Decisión"],
    filas: [["Válida, clave conocida","Integridad y vínculo con la clave","Verificar versión y autorización"],["Válida, clave sin identificar","Coincidencia criptográfica","Confirmar titularidad por otra vía"],["Inválida","La combinación no verifica","Revisar archivo, firma y clave"]]
  },
  pasos: [["Verifica el original","Abre el laboratorio y genera una firma de prueba sobre la tabla propuesta."],["Compara versiones","Elige la edición revisada y verifica con la firma del original. Explica por qué falla incluso si la revisión es legítima."],["Repite","Recupera el original y comprueba la firma otra vez. Identifica qué documento necesitaría una firma nueva."]],
  errores: [["Confundir firma y secreto","Un boletín puede ser público y estar firmado. Para limitar la lectura usa cifrado."],["Suponer que una firma acredita la calidad","La verificación tampoco comprueba definiciones ni revisa cálculos."],["Aceptar una clave solo porque acompaña al archivo","Contrasta la clave con una identidad de confianza y comprueba su uso autorizado."]],
  puente: "En un análisis de revisiones, una estimación de avance y otra definitiva pueden tener firmas válidas y distintos valores de PIB. Para reconstruir la información disponible en una fecha, necesitas identificar también el momento de difusión y la versión de cada publicación.",
  preguntas: [["¿Qué clave utiliza el destinatario para verificar?", "La clave pública correspondiente al firmante."],["¿Cómo puede ser válida una firma y errónea la previsión?", "La firma acredita integridad respecto a la clave. El modelo y las hipótesis pueden ser erróneos."],["¿Qué compruebas si recibes un CSV y un manifiesto firmado?", "La confianza en la clave, la firma del manifiesto, la versión solicitada y la huella del CSV frente a la del manifiesto."]],
  test: [
    ["El editor corrige un decimal del documento firmado. ¿Qué necesita la edición revisada?",3,
      ["Solo un nuevo nombre","Cambiar el nombre no cubre los bytes revisados."],["Otra clave pública del lector","Se usa la clave de verificación del emisor."],["Un nuevo certificado siempre","La misma clave autorizada puede firmar distintas ediciones."],["Una firma nueva","El contenido firmado es distinto."]],
    ["Una firma se verifica con una clave recién recibida cuya identidad no has confirmado. ¿Qué cuestión sigue pendiente?",0,
      ["A quién pertenece la clave","Hay que establecer el vínculo con el editor."],["Si se han usado los bytes del mensaje","El algoritmo verifica sobre el mensaje proporcionado."],["Si cabe abrir el CSV en otro equipo","La portabilidad del formato es otra cuestión."],["Cuánto ocupa la clave privada","El receptor no necesita esa clave."]],
    ["¿Qué publicarías para que terceros puedan verificar un informe firmado?",2,
      ["La clave privada de firma","Debe permanecer protegida."],["Solo el último párrafo del informe","Se necesitan los bytes cubiertos por la firma."],["Informe, firma y clave pública verificable","El destinatario necesita el contenido, la firma y una clave cuya procedencia pueda validar."],["Una captura con el nombre del autor","La imagen por sí sola no acredita el mensaje."]]
  ],
  fuentes: [["NIST · FIPS 186-5","https://csrc.nist.gov/pubs/fips/186-5/final","Digital Signature Standard."],["MDN · SubtleCrypto.verify","https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/verify","Verificación de firmas en Web Crypto."]]
});
