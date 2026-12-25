import { leccion } from "./cripto.js";

export default leccion("19.01", {
  nucleo: "Dos analistas descargan el mismo indicador y obtienen cifras distintas. Antes de revisar los cálculos, comprueba si partieron del mismo fichero.",
  requiere: "Ninguno. Puedes empezar aquí", abre: "19.02 Firma digital · 19.03 Cifrado autenticado",
  texto: [
    "Una **función hash criptográfica** resume una secuencia de bytes en una huella de longitud fija. Al aplicar SHA-256 a una entrada obtenemos 256 bits. Cada dígito hexadecimal representa cuatro bits, así que escribimos la huella con 64 caracteres. La longitud del resumen es la misma para una celda y para la tabla completa.",
    "Para comprobar una descarga, calcula su huella y compárala con una referencia que hayas obtenido por una vía fiable. Si difieren, las secuencias de bytes son distintas. Si coinciden, tienes evidencia muy sólida de igualdad. La referencia debe corresponder al mismo formato, período y versión.",
    "Un CSV incluye separadores, codificación y saltos de línea. Cambiar 3,0 por 3,00 mantiene su valor económico pero modifica los bytes. Decide antes de comparar si quieres reproducir el archivo original o contrastar los valores de la tabla. Para la segunda tarea conviene acordar una representación común y conservar también los originales.",
    "Cualquiera puede calcular la huella de un fichero. Si la misma persona te entrega un CSV y su huella, la coincidencia por sí sola deja abierta la identidad del editor. La firma de la ficha 19.02 permite comprobar la procedencia cuando conocemos la clave pública adecuada."
  ],
  caso: "Tres entregas de una misma serie", tabla: {
    cabecera: ["Fichero", "Última observación", "Frente al original"],
    filas: [["Original", "T4 | 102,0", "Referencia"],["Copia con otro formato", "T4 | 102,00", "Distintos bytes, mismo valor"],["Revisión", "T4 | 102,3", "Cambian bytes y valor"]],
    nota: "Ejemplo simulado. Registra la fecha de extracción, el identificador de edición y el algoritmo empleado. Conserva los bytes originales antes de transformar los datos."
  },
  pasos: [["Predice", "En el laboratorio elige la versión con un cero decimal adicional. Anticipa qué ocurrirá con el valor y con la huella."],["Comprueba", "Calcula las huellas SHA-256. Compara los resúmenes completos y vuelve al original."],["Argumenta", "Escribe qué evidencia te faltaría para atribuir esa entrega al editor."]],
  errores: [["Usar el hash para ocultar el contenido","Una huella comprueba integridad frente a una referencia. Para mantener los datos en secreto se usa cifrado y control de acceso."],["Confundir versión y valor","La misma cifra admite diferentes representaciones, y una publicación puede revisar otra columna."],["Tomar la huella por una clave de anonimización","Aplicar una función determinista a un identificador permite vincular registros repetidos. Los microdatos requieren una evaluación de divulgación específica."]],
  puente: "Para reproducir una revisión de la CNTR de 10.10, guarda el fichero original, su huella, la fecha de extracción y el código de cálculo. Si la huella coincide y el resultado cambia, revisa el tratamiento de los datos, los parámetros y las versiones del software.",
  preguntas: [["¿Cuántos bytes ocupa el resumen binario SHA-256?", "256 bits divididos entre ocho dan 32 bytes. Su representación hexadecimal ocupa 64 dígitos."],["¿Por qué puede cambiar la huella si todos los importes son iguales?", "Puede cambiar la codificación, el formato de los decimales, el orden de las filas o los saltos de línea."],["¿Qué ganas al obtener la referencia de una fuente de confianza?", "Puedes contrastar la descarga con una versión identificada por el editor."]],
  test: [
    ["Al calcular SHA-256 sobre los bytes recibidos, la huella difiere de una referencia SHA-256 fiable de la misma edición. ¿Qué puedes concluir?",1,
      ["Se ha revisado una cifra","Hay cambios de formato que bastan para modificar los bytes."],["Los bytes difieren","La misma entrada siempre da el mismo resultado con SHA-256."],["Ha cambiado el editor","La identidad se comprueba por otros medios."],["La serie contiene errores","La revisión podría ser correcta."]],
    ["¿Qué dato permite comparar de forma directa dos copias binarias?",2,
      ["La fecha de modificación","Dos ficheros distintos pueden tener la misma marca temporal."],["El número de registros","Las mismas filas pueden contener valores diferentes."],["Sus huellas SHA-256","Compara resúmenes calculados con el mismo algoritmo sobre todos los bytes."],["El nombre del documento","El nombre puede conservarse entre ediciones."]],
    ["¿Cuántos dígitos hexadecimales ocupa una huella completa de SHA-256?",0,
      ["64","Cada dígito representa cuatro bits."],["256","Es el número de bits."],["32","Es el número de bytes."],["128","Cada byte se representa con dos dígitos."]]
  ],
  fuentes: [["NIST · FIPS 180-4","https://csrc.nist.gov/pubs/fips/180-4/upd1/final","Estándar de funciones de resumen."],["MDN · SubtleCrypto.digest","https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest","Cálculo en el navegador."]]
});
