import React, { useState, useEffect, useCallback } from "react";
import { enLinea } from "./secciones.jsx";
import { construirSesion, ordenRepaso, reencolar, hoyISO, INTERVALOS } from "../repaso.js";

const LETRAS = "abcdefgh";

/* La pregunta se muestra sin decir de qué ficha viene: reconocer una
   respuesta junto al texto que la explica no es recordarla. La procedencia
   aparece al revelar.

   Las de test se responden pulsando una opción y las corrige la aplicación;
   las abiertas las califica quien estudia, porque nadie más puede. */
export default function Repaso({ foco, preguntas, repaso, estudiados, calificar, volver, irAFicha }) {
  const [hoy] = useState(() => hoyISO());
  // La sesión se fija al montar: responder no debe reordenar lo que queda.
  const [sesion] = useState(() => construirSesion({ preguntas, repaso, estudiados, hoy }));
  const [cola, setCola] = useState(sesion.cola);
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(false);
  const [elegida, setElegida] = useState(null);
  const [hechas, setHechas] = useState({ bien: 0, mal: 0 });

  const actual = cola[i];
  const orden = React.useMemo(() => ordenRepaso(actual, hoy), [actual, hoy]);
  const esTest = !!actual?.opciones;
  const acertada = esTest && elegida === actual.correcta;

  /* k es null cuando se pulsa «No la sé»: cuenta como fallo, y evita que
     adivinar sea la única salida. */
  const elegir = useCallback((k) => {
    setElegida(k);
    setVisible(true);
  }, []);

  const responder = useCallback(
    (acierto) => {
      if (!actual) return;
      if (!actual.reintento) {
        calificar(actual.id, acierto, elegida);
        setHechas((h) => ({ bien: h.bien + (acierto ? 1 : 0), mal: h.mal + (acierto ? 0 : 1) }));
      }
      if (!acierto) setCola((c) => reencolar(c, actual));
      setVisible(false);
      setElegida(null);
      setI((n) => n + 1);
    },
    [actual, calificar, elegida]
  );

  useEffect(() => {
    const onTecla = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (!actual || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const confirmar = e.code === "Space" || e.code === "Enter";
      // Con un botón enfocado, espacio e intro ya lo pulsan: no hay que duplicarlo.
      if (confirmar && e.target.tagName === "BUTTON" && !e.target.disabled) return;

      if (esTest && !visible) {
        const tecla = e.key.toLowerCase();
        const k = /^[1-9]$/.test(tecla) ? Number(tecla) - 1 : tecla.length === 1 ? LETRAS.indexOf(tecla) : -1;
        if (k < 0 || k >= actual.opciones.length) return;
        e.preventDefault();
        elegir(orden[k]);
      } else if (esTest && confirmar) {
        e.preventDefault();
        responder(acertada);
      } else if (!esTest && !visible && confirmar) {
        e.preventDefault();
        setVisible(true);
      } else if (!esTest && visible && (e.key === "1" || e.key === "2")) {
        e.preventDefault();
        responder(e.key === "2");
      }
    };
    window.addEventListener("keydown", onTecla);
    return () => window.removeEventListener("keydown", onTecla);
  }, [actual, orden, esTest, visible, acertada, elegir, responder]);

  /* --- Nada que repasar --- */
  if (!cola.length) {
    const sinEstudiar = foco?!estudiados[foco]:!Object.keys(estudiados).length;
    const proxima = (foco?preguntas.map(p=>repaso[p.id]).filter(Boolean):Object.values(repaso))
      .map((e) => e.prox)
      .filter((p) => p > hoy)
      .sort()[0];
    return (
      <div className="envoltorio estrecho">
        <p className="eyebrow">Repaso</p>
        <h1 className="titular">Nada pendiente hoy</h1>
        <p className="lede">
          {foco?(proxima?"Próximo test de esta ficha el "+proxima+".": "Marca esta ficha como estudiada para incorporar preguntas nuevas."):sinEstudiar
            ? "Marca alguna ficha como estudiada y sus preguntas entrarán automáticamente en el repaso."
            : proxima
            ? `La siguiente pregunta vence el ${proxima}. Si quieres adelantar trabajo, estudia una ficha nueva y sus preguntas se sumarán a la cola.`
            : "No queda nada vencido. Estudia una ficha nueva y sus preguntas se sumarán a la cola."}
        </p>
        <div className="filaCampus"><button className="boton" onClick={volver}>{foco?"Volver a competencias":"Volver al plan"}</button>
          <a className="cta suave" href="#/refuerzo">Cuaderno de errores</a></div>
      </div>
    );
  }

  /* --- Sesión terminada --- */
  if (!actual) {
    const total = hechas.bien + hechas.mal;
    return (
      <div className="envoltorio estrecho">
        <p className="eyebrow">Repaso</p>
        <h1 className="titular">{foco?"Repaso de la ficha completado":"Hecho por hoy"}</h1>
        <p className="lede">
          {total} {total === 1 ? "pregunta" : "preguntas"} · {hechas.bien} acertadas ·{" "}
          {hechas.mal} para volver a ver mañana.
          {sesion.aplazadas > 0 && ` Quedan ${sesion.aplazadas} vencidas para la próxima sesión.`}
        </p>
        <div className="filaCampus"><button className="boton" onClick={volver}>{foco?"Volver a competencias":"Volver al plan"}</button>
          <a className="cta suave" href="#/refuerzo">Cuaderno de errores</a></div>
      </div>
    );
  }

  const paso = repaso[actual.id]?.paso;

  return (
    <div className="envoltorio estrecho">
      <div className="repasoCab">
        <p className="eyebrow" style={{ margin: 0 }}>Repaso{foco?" · "+foco:""}</p>
        <span className="repasoCuenta">
          {i + 1} <span>de {cola.length}</span>
        </span>
        <button className="botonMini" onClick={volver}>Dejarlo aquí</button>
      </div>

      <div className="repasoBarra">
        <i style={{ width: `${(i / cola.length) * 100}%` }} />
      </div>

      <div className="tarjeta">
        <p className="tarjetaEtiq">
          {actual.reintento
            ? "Otra vez: la has fallado hace un momento"
            : paso === undefined
            ? "Pregunta nueva"
            : `${repaso[actual.id].vistas === 1 ? "Vista una vez" : `Vista ${repaso[actual.id].vistas} veces`} · intervalo de ${INTERVALOS[paso]} ${INTERVALOS[paso] === 1 ? "día" : "días"}`}
        </p>
        <p className="tarjetaQ">{enLinea(actual.q)}</p>

        {esTest && (
          <ol className="testOpciones tarjetaOpciones">
            {orden.map((original, k) => (
              <li key={`${i}-${k}`}>
                <button
                  className="testOpcion"
                  disabled={visible}
                  data-estado={!visible ? "" : original === actual.correcta ? "bien" : original === elegida ? "mal" : "gris"}
                  onClick={() => elegir(original)}
                >
                  <span className="testLetra">{LETRAS[k]}</span>
                  <span>{enLinea(actual.opciones[original])}</span>
                </button>
              </li>
            ))}
          </ol>
        )}

        {!visible ? (
          esTest ? (
            <button className="boton" data-secundario="true" onClick={() => elegir(null)}>
              No la sé
            </button>
          ) : (
            <button className="boton" onClick={() => setVisible(true)}>
              Ver respuesta <kbd>espacio</kbd>
            </button>
          )
        ) : (
          <>
            {esTest && (
              <p className="testVeredicto" data-ok={acertada} role="status">
                {acertada
                  ? "Correcta."
                  : `${elegida === null ? "La" : "Incorrecta: la"} buena es la ${LETRAS[orden.indexOf(actual.correcta)]}.`}
              </p>
            )}
            {esTest && !acertada && elegida !== null && actual.porque?.[elegida] && (
              <p className="tarjetaA"><strong>Tu elección.</strong> {enLinea(actual.porque[elegida])}</p>
            )}
            <p className="tarjetaA">{enLinea(actual.a)}</p>
            <p className="tarjetaOrigen">
              Ficha{" "}
              <button className="enlaceFicha" onClick={() => irAFicha(actual.codigo)}>
                {actual.codigo} · {actual.titulo}
              </button>
            </p>
            <div className="repasoBotones">
              {esTest ? (
                <button className="boton" onClick={() => responder(acertada)}>
                  Continuar <kbd>espacio</kbd>
                </button>
              ) : (
                <>
                  <button className="boton" data-secundario="true" onClick={() => responder(false)}>
                    No la sabía <kbd>1</kbd>
                  </button>
                  <button className="boton" onClick={() => responder(true)}>
                    La sabía <kbd>2</kbd>
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>

      <p className="repasoPie">
        Aciertos hoy: {hechas.bien} · fallos: {hechas.mal}
        {sesion.enReserva > 0 && ` · ${sesion.enReserva} nuevas esperando turno`}
      </p>
    </div>
  );
}
