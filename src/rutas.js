/* Enrutado por hash, sin dependencias.

     #/                el plan
     #/bloque/5        el índice de un bloque
     #/ficha/5.02      una ficha
     #/repaso          el repaso espaciado
     #/ruta            la ruta de estudio
     #/buscar?consulta la búsqueda

   Se separa de App.jsx por una razón concreta: es la única pieza de la
   aplicación que traduce texto de fuera —lo que haya escrito alguien en la
   barra de direcciones— a estado interno, y eso conviene poder probarlo sin
   navegador. Una función pura de cadena a objeto.

   Todo lo que no reconoce cae en el plan. Es deliberado: un hash roto,
   pegado a medias o de una versión anterior debe llevar a algún sitio
   utilizable, nunca a una pantalla en blanco. */

export function parsearRuta(hash) {
  const h = String(hash || "").replace(/^#\/?/, "");

  if (h.startsWith("ficha/")) {
    const codigo = h.slice(6);
    return codigo ? { vista: "ficha", codigo } : { vista: "plan" };
  }

  /* El identificador de bloque llega como texto y se usa para buscar en el
     temario, así que se exige que sea un entero positivo. «bloque/abc» o
     «bloque/-1» no son un bloque que no existe: no son un bloque. */
  if (h.startsWith("bloque/")) {
    const bruto = h.slice(7);
    return /^\d+$/.test(bruto) && Number(bruto) > 0
      ? { vista: "bloque", bloque: Number(bruto) }
      : { vista: "plan" };
  }

  if (h === "repaso") return { vista: "repaso" };
  if (h === "ruta") return { vista: "ruta" };
  if (h.startsWith("buscar")) return { vista: "buscar", q: decodeURIComponent(h.slice(7)) };
  return { vista: "plan" };
}
