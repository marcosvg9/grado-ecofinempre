// Convención de entrada: tipos y pesos en porcentaje, correlación en [-1, 1].
// Los cálculos conservan la precisión hasta presentarlos al estudiante.
export function mercado(demanda, coste, tope) {
  // Qd = a − 2P, Qs = 3(P − coste) − 20. El tope es un máximo.
  const equilibrio = (demanda + 20 + 3 * coste) / 5;
  const precio = Math.min(equilibrio, tope);
  const solicitada = Math.max(0, demanda - 2 * precio);
  const vendida = tope >= equilibrio ? solicitada : Math.max(0, 3 * (precio - coste) - 20);
  return { equilibrio, cantidadLibre: demanda - 2 * equilibrio, precio,
    solicitada, vendida, escasez: Math.max(0, solicitada - vendida) };
}

export function monopolio(a, coste) {
  const competencia = a - coste;
  const cantidad = competencia / 2;
  const precio = a - cantidad;
  const beneficio = (precio - coste) * cantidad;
  const consumidor = (a - precio) * cantidad / 2;
  const perdida = (precio - coste) * (competencia - cantidad) / 2;
  return { competencia, cantidad, precio, beneficio, consumidor, perdida };
}

export function islm(gasto, dinero) {
  const intercepto = (420 + gasto) / .4;
  const tipo = (intercepto - 2 * dinero) / 150;
  const renta = 2 * dinero + 100 * tipo;
  const inversion = 320 - 20 * tipo;
  return { intercepto, tipo, renta, inversion, rentaFija: intercepto - 100 };
}

export function solow(ahorro, depreciacion, progreso, inicial = 2) {
  // Solow continuo con α = 1/3 y n = 1 %. z=k^(2/3) sigue una EDO lineal.
  const s = ahorro / 100, tasa = (depreciacion + 1 + progreso) / 100;
  const k = (s / tasa) ** 1.5, y = Math.cbrt(k);
  const trayectoria = Array.from({length: 61}, (_, t) => {
    const z = s / tasa + (inicial ** (2/3) - s / tasa) * Math.exp(-2 * tasa * t / 3);
    return { t, capital: z ** 1.5, produccion: Math.sqrt(z), consumo: (1 - s) * Math.sqrt(z) };
  });
  return { k, y, consumo: (1 - s) * y, trayectoria };
}

export function bono(cupon, plazo, tir, cambio = 0) {
  const factor = 1 + tir / 100, dy = cambio / 100;
  let precio = 0, ponderado = 0, segundo = 0, exacto = 0;
  const flujos = Array.from({length: plazo}, (_, i) => {
    const t = i + 1;
    const flujo = 10 * cupon + (t === plazo ? 1000 : 0);
    const va = flujo / factor ** t, nuevo = flujo / (factor + dy) ** t;
    precio += va;
    ponderado += t * va;
    segundo += t * (t + 1) * va;
    exacto += nuevo;
    return { t, flujo, va, nuevo };
  });
  const duracion = ponderado / precio, modificada = duracion / factor;
  const convexidad = segundo / (precio * factor ** 2);
  const lineal = precio * (1 - modificada * dy);
  const cuadratico = lineal + .5 * precio * convexidad * dy ** 2;
  return { precio, duracion, modificada, convexidad, exacto, lineal, cuadratico, flujos };
}

export function cartera(peso, rho) {
  const w = peso / 100, cov = 15 * 25 * rho;
  const riesgo = a => Math.sqrt(Math.max(0,
    (15 * a) ** 2 + (25 * (1-a)) ** 2 + 2 * a * (1-a) * cov));
  const optimo = Math.min(1, Math.max(0, (625 - cov) / (850 - 2 * cov)));
  return { rendimiento: 12 - 4 * w, volatilidad: riesgo(w),
    pesoMinimo: optimo * 100, minimo: riesgo(optimo), rendimientoMinimo: 12 - 4 * optimo };
}

export const RAMAS = ["Total", "Turismo", "Industria", "Hostelería", "Transporte", "Manufactura", "Energía"];
export const BASE = [132, 57.5, 76, 32, 24.5, 55, 22];

// Proyección sobre una jerarquía de dos ramas y cuatro hojas, con W diagonal.
// Cada rama fusiona su previsión y la suma de las hojas por precisión inversa
// a la varianza. El desequilibrio superior se reparte según varianzas residuales.
export function reconciliar(base, varTotal = 4, varRama = 2) {
  const [total, turismo, industria, h, t, m, e] = base;
  const combinar = (rama, suma) => (2 * rama + varRama * suma) / (2 + varRama);
  const a = combinar(turismo, h + t), b = combinar(industria, m + e);
  const varFusion = 2 * varRama / (2 + varRama);
  const ajuste = (total - a - b) * varFusion / (varTotal + 2 * varFusion);
  const A = a + ajuste, B = b + ajuste;
  const da = (A - h - t) / 2, db = (B - m - e) / 2;
  return [A + B, A, B, h + da, t + da, m + db, e + db];
}
export function desdeHojas([,,, h, t, m, e]) {
  return [h + t + m + e, h + t, m + e, h, t, m, e];
}
