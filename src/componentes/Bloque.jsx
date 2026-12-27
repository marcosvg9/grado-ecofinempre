import React, { useMemo } from "react";
import { BLOQUES, AREAS, TEMAS, NIVELES } from "../datos/temario.js";
import { FICHAS } from "../datos/fichas/index.js";

const accesos={
  1:[["1.03","Medir la elasticidad del consumo"],["1.08","Contrastar una predicción"]],
  11:[["11.09","Comparar etapas de España"],["11.10","Medir la convergencia"]],
  19:[["19.01","Comprobar la integridad"],["19.03","Calcular el tamaño de la entrega"]],
  2:[["2.13","Valorar un seguro"],["2.14","Equilibrar dos mercados"]],
  3:[["3.12","Simular consumo y ahorro"],["3.13","Probar la regla de Taylor"]],
  4:[["4.11","Maximizar la verosimilitud"],["4.12","Comparar logit y probit"]],
  5:[["5.15","Evaluar la doble materialidad"]],
  6:[["6.11","Planificar la tesorería"]],
  7:[["7.11","Cubrir una factura en dólares"],["7.12","Valorar una opción real"]],
  14:[["14.04","Decidir una venta de activos"],["14.08","Comparar indemnizaciones"]],
  17:[["17.03","Auditar el mínimo personal"],["17.06","Calcular la prorrata del IVA"]],
  18:[["18.09","Conciliar presupuesto y SEC"],["18.10","Simular una votación"]],
  10:[["10.12","Simular la doble deflactación"],["10.13","Conciliar el PIB regional"],
      ["10.14","Medir el turismo"],["10.15","Delimitar el empleo de la CNTR"]],
  12:[["12.11","Explorar quién financia a quién"]],
  13:[["13.11","Del SCN 2025 a la propuesta de SEC 2030"]]
};

/* Índice de un bloque.

   No repite lo que ya hace el plan. El plan es un mapa de los temas y
   responde a «dónde estoy»; esto responde a «de qué va este bloque», y por
   eso muestra la idea clave de cada tema, que en el plan solo se ve abriendo
   el panel de uno en uno. Es la vista que faltaba para poder leer un bloque
   entero de un tirón antes de decidir por dónde entrar. */
export default function Bloque({ id, estudiados, alternar, irAFicha, irABloque, volver }) {
  const bloque = BLOQUES.find((bl) => bl.id === id);
  const temas = useMemo(() => TEMAS.filter((tm) => tm.bloque === id), [id]);

  /* Anterior y siguiente dentro del área, no del número: si el 11 se lee con
     el 1-3, saltar de él al 12 sería devolver a la persona a otra parte del
     temario. */
  const area = bloque && AREAS.find((a) => a.id === bloque.area);
  const hermanos = useMemo(
    () => (bloque ? BLOQUES.filter((bl) => bl.area === bloque.area) : []),
    [bloque]
  );

  if (!bloque) {
    return (
      <div className="envoltorio estrecho">
        <p className="vacio">
          No hay ningún bloque con el número {id}.{" "}
          <button className="navEnlace" onClick={volver}>Volver al plan</button>
        </p>
      </div>
    );
  }

  const i = hermanos.findIndex((bl) => bl.id === bloque.id);
  const anterior = hermanos[i - 1] || null;
  const siguiente = hermanos[i + 1] || null;

  const hechos = temas.filter((tm) => estudiados[tm.codigo]).length;
  const conFicha = temas.filter((tm) => FICHAS[tm.codigo]).length;
  const porNivel = [1, 2, 3, 4]
    .map((n) => ({ n, cuantos: temas.filter((tm) => tm.n === n).length }))
    .filter((x) => x.cuantos);

  return (
    <div className="envoltorio estrecho">
      <div className="metaFicha">
        <span>Bloque {String(bloque.id).padStart(2, "0")}</span>
        <span>·</span>
        <span>{area ? area.nombre : "Sin área"}</span>
        <span>·</span>
        <span>{temas.length} temas</span>
        <span>·</span>
        <span>{conFicha === temas.length ? "todos con ficha" : `${conFicha} con ficha`}</span>
      </div>

      <h1 className="titular">{bloque.nombre}</h1>
      <p className="nucleo">{bloque.resumen}</p>

      {accesos[id] && <div className="enlacesCaso enlacesFicha">
        {accesos[id].map(([codigo,titulo])=><a key={codigo} href={"#/ficha/"+codigo}>{titulo} →</a>)}
      </div>}
      {[2,3,7,8,15,16].includes(id) && <a className="abrirPractica" href={"#/proyectos/"+({2:"energia",3:"pensiones",7:"valoracion",8:"cartera",15:"prevision",16:"cartera"})[id]}><span>{temas.length} seminarios · {3*temas.length} ejercicios de cálculo</span><b>Proyecto de {({2:"transición energética",3:"pensiones",7:"valoración de empresas",8:"gestión de carteras",15:"previsión en tiempo real",16:"gestión de carteras"})[id]} →</b></a>}
      {[1,5,6,9,10,11,12,13,14,17,18].includes(id) && <a className="abrirPractica" href="#/proyectos"><span>{temas.length} seminarios · {3*temas.length} ejercicios de cálculo</span><b>Proyectos profesionales →</b></a>}
      {bloque.id===19 && <a className="abrirPractica" href="#/laboratorio/19.01"><span>3 seminarios · 9 ejercicios de cálculo</span><b>Verificar un CSV del grado →</b></a>}
      {bloque.id===4 && <a className="abrirPractica" href="#/proyectos/pib"><span>12 seminarios · 36 ejercicios de cálculo</span><b>Proyecto profesional del PIB →</b></a>}
      {bloque.id===29 && <a className="abrirPractica" href="#/ficha/29.08"><span>8 seminarios · 24 ejercicios de cálculo</span><b>Proyecto de emisiones por rama →</b></a>}
      {bloque.id===30 && <a className="abrirPractica" href="#/ficha/30.05"><span>8 seminarios · 24 ejercicios de cálculo</span><b>Proyecto de proyecciones demográficas →</b></a>}
      {bloque.id===31 && <a className="abrirPractica" href="#/ficha/31.09"><span>12 seminarios · 36 ejercicios de cálculo</span><b>Proyecto de revisiones de la CNTR →</b></a>}
      {bloque.id===27 && <a className="abrirPractica" href="#/ficha/27.07"><span>8 seminarios · 24 ejercicios de cálculo</span><b>Proyecto de ahorro automático →</b></a>}
      {bloque.id===28 && <a className="abrirPractica" href="#/ficha/28.02"><span>8 seminarios · 24 ejercicios de cálculo</span><b>Proyecto de acceso a la vivienda →</b></a>}
      {bloque.id===25 && <a className="abrirPractica" href="#/ficha/25.10"><span>10 seminarios · 30 ejercicios de cálculo</span><b>Proyecto de suministro de gas →</b></a>}
      {bloque.id===26 && <a className="abrirPractica" href="#/ficha/26.04"><span>10 seminarios · 30 ejercicios de cálculo</span><b>Proyecto de validación del VaR →</b></a>}
      {bloque.id===22 && <a className="abrirPractica" href="#/ficha/22.10"><span>12 seminarios · 36 ejercicios de cálculo</span><b>Proyecto de predicción de pasajeros →</b></a>}
      {bloque.id===24 && <a className="abrirPractica" href="#/ficha/24.05"><span>8 seminarios · 24 ejercicios de cálculo</span><b>Proyecto de empleo y producción interior →</b></a>}
      {bloque.id===23 && <a className="abrirPractica" href="#/ficha/23.11"><span>12 seminarios · 36 ejercicios de cálculo</span><b>Proyecto de previsión del PIB español →</b></a>}
      {bloque.id===20 && <a className="abrirPractica" href="#/ficha/20.04"><span>10 seminarios · 30 ejercicios de cálculo</span><b>Proyecto de evaluación del cinturón →</b></a>}
      {bloque.id===21 && <a className="abrirPractica" href="#/ficha/21.04"><span>10 seminarios · 30 ejercicios de cálculo</span><b>Proyecto salarial de la CNTR →</b></a>}
      {bloque.area==="avance"&&<a className="abrirPractica" href={"#/laboratorio/avanzado/"+id}><span>Datos reales · Ejercicio resuelto · R y Python</span><b>Simular este caso →</b></a>}
      <div className="barraProgreso">
        <span className="cuenta">
          {hechos}
          <span> / {temas.length} estudiados</span>
        </span>
        <span className="nota">
          {porNivel.map(({ n, cuantos }) => (
            <span className="nivelPastilla" key={n}>
              <i className="punto" style={{ background: NIVELES[n].color }} />
              {cuantos} de nivel {n}
            </span>
          ))}
        </span>
      </div>

      <div className="accesosEx"><a href={"#/examen/"+id}>Examen del bloque {id} →</a><a href="#/progreso">Ver mi progreso →</a></div>

      <ol className="indiceBloque">
        {temas.map((tm) => {
          const tieneFicha = !!FICHAS[tm.codigo];
          const hecho = !!estudiados[tm.codigo];
          return (
            <li className="indiceTema" key={tm.codigo} data-hecho={hecho ? "true" : undefined}>
              <button
                className="indiceCab"
                onClick={() => (tieneFicha ? irAFicha(tm.codigo) : null)}
                disabled={!tieneFicha}
                aria-label={`${tm.codigo}. ${tm.t}${tieneFicha ? "" : " (sin ficha)"}`}
              >
                <span className="barraNivel" style={{ background: NIVELES[tm.n].color }} />
                <span className="codigo">{tm.codigo}</span>
                <span className="tituloTema">
                  {tm.t}
                  {tieneFicha && <span className="insignia">Ficha</span>}
                </span>
              </button>
              <p className="indiceIdea">{tm.k}</p>
              <p className="indicePie">
                <span className="indiceFuente">{tm.b}</span>
                <button
                  className="botonMini"
                  style={{ marginLeft: "auto" }}
                  onClick={() => alternar(tm.codigo)}
                >
                  {hecho ? "Marcar pendiente" : "Marcar estudiado"}
                </button>
              </p>
            </li>
          );
        })}
      </ol>

      <div className="pieFicha">
        <button className="botonMini" style={{ marginLeft: 0 }} onClick={volver}>
          Volver al plan
        </button>
        {anterior && (
          <button className="botonMini" onClick={() => irABloque(anterior.id)}>
            ← {String(anterior.id).padStart(2, "0")} {anterior.nombre}
          </button>
        )}
        {siguiente && (
          <button className="botonMini" onClick={() => irABloque(siguiente.id)}>
            {String(siguiente.id).padStart(2, "0")} {siguiente.nombre} →
          </button>
        )}
      </div>
    </div>
  );
}
