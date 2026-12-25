// Admitimos los dos separadores decimales, sin separadores de millares.
export function corregir(entrada, esperado) {
  const texto = entrada.trim().replace("−", "-").replace(",", ".");
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(texto) || !Number.isFinite(Number(texto))) return "formato";
  return Math.abs(Number(texto) - esperado) <= 0.005000001 ? "acierto" : "revisar";
}
