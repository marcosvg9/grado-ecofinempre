import React, { useState, useEffect, useCallback } from "react";
const Cola=React.lazy(()=>import("./componentes/Cola.jsx"));
const Multimedia=React.lazy(()=>import("./componentes/Multimedia.jsx"));
const Proyectos=React.lazy(()=>import("./componentes/Proyectos.jsx"));
import {guardarTrabajo} from "./tfg.js";
import {actualizarIntegrador} from "./registroIntegradores.js";
import Examen,{verIntento} from "./componentes/Examen.jsx";
import Competencias from "./componentes/Competencias.jsx";
import {registrarCaso,rutaMapa} from "./competencias.js";
import Progreso from "./componentes/Progreso.jsx";
import Refuerzo from "./componentes/Refuerzo.jsx";
import {registrarRespuesta,sincronizar,actualizarRonda} from "./refuerzo.js";
import {avanzar,vence,indiceTest} from "./evaluacion.js";
import Itinerarios from "./componentes/Itinerarios.jsx";
import {porItinerario} from "./itinerarios.js";
import Laboratorio from "./componentes/Laboratorio.jsx";
import {registrarTaller} from "./coyuntura.js";
import { registrar, fechaLocal } from "./practica.js";
import Inicio from "./componentes/Inicio.jsx";
import Navegacion from "./componentes/Navegacion.jsx";
import EvaluacionGuiada from "./componentes/EvaluacionGuiada.jsx";
import Plan,{Copias} from "./componentes/Plan.jsx";
import Ficha from "./componentes/Ficha.jsx";
import Repaso from "./componentes/Repaso.jsx";
import Buscador from "./componentes/Buscador.jsx";
import Ruta from "./componentes/Ruta.jsx";
import Bloque from "./componentes/Bloque.jsx";
import { FICHAS, cargarFicha } from "./datos/fichas/index.js";
import { TEMAS } from "./datos/temario.js";
import { editarBorrador, leerProgreso, guardarProgreso, exportarProgreso, leerArchivoProgreso } from "./almacen.js";
import { programar, hoyISO, contarVencidas } from "./repaso.js";
import { parsearRuta } from "./rutas.js";

/* El análisis del hash vive en rutas.js, que es una función pura y se puede
   probar sin navegador. Aquí solo se lee la barra de direcciones. */
const rutaActual = () => parsearRuta(window.location.hash);

export default function App() {
  const [ruta, setRuta] = useState(rutaActual);
  const [sinGuardar, avisar] = useState(false);
  const [estado, setEstado] = useState(() => leerProgreso());
  const [ficha, setFicha] = useState(null);
  const [errorFicha, setErrorFicha] = useState(null);
  const [preguntas, setPreguntas] = useState(null);
  const [indiceBusqueda, setIndiceBusqueda] = useState(null);

  const indice=React.useMemo(()=>preguntas&&indiceTest(preguntas),[preguntas]);
  useEffect(()=>{
    if(!indice)return;
    setEstado(prev=>{
      const refuerzo=sincronizar(prev,indice);
      return refuerzo===prev.refuerzo?prev:{...prev,refuerzo};
    });
  },[indice,estado.examenes,!!estado.refuerzo]);

  const registrarTest=useCallback((p,r,origen)=>{
    const dia=hoyISO();
    setEstado(prev=>({...prev,refuerzo:registrarRespuesta(prev.refuerzo,p,r,origen,dia)}));
  },[]);
  const accionRonda=useCallback(accion=>{
    const dia=hoyISO();
    setEstado(prev=>({...prev,refuerzo:actualizarRonda(prev.refuerzo,accion,indice,dia)}));
  },[indice]);

  /* El índice de preguntas pesa bastante y no hace falta para leer fichas:
     se trae en un chunk aparte cuando el navegador ya ha pintado. */
  useEffect(() => {
    let vivo = true;
    import("./datos/preguntas.js").then((m) => vivo && setPreguntas(m.default));
    return () => { vivo = false; };
  }, []);

  useEffect(() => {
    const onHash = () => {
      setRuta(rutaActual());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  /* El índice de búsqueda pesa más que el de preguntas y no hace falta para
     nada más: se trae la primera vez que se entra en la búsqueda. */
  useEffect(() => {
    if (ruta.vista !== "buscar" || indiceBusqueda) return;
    let vivo = true;
    import("./datos/busqueda.js").then((m) => vivo && setIndiceBusqueda(m));
    return () => { vivo = false; };
  }, [ruta.vista, indiceBusqueda]);

  useEffect(() => {
    avisar(!guardarProgreso(estado));
  }, [estado]);

  /* Barra inclinada para buscar desde cualquier sitio, salvo si se está
     escribiendo en un campo. */
  useEffect(() => {
    const onTecla = (e) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      e.preventDefault();
      window.location.hash = "#/buscar";
    };
    window.addEventListener("keydown", onTecla);
    return () => window.removeEventListener("keydown", onTecla);
  }, []);

  useEffect(() => {
    let vigente = true;
    setErrorFicha(null);
    setFicha(null);
    if (ruta.vista === "ficha" && Object.hasOwn(FICHAS,ruta.codigo)) {
      cargarFicha(ruta.codigo)
        .then(f => { if (vigente) setFicha(f); })
        .catch(() => { if (vigente) setErrorFicha(ruta.codigo); });
    }
    return () => { vigente = false; };
  }, [ruta]);

  const alternar = useCallback((codigo) => {
    setEstado((prev) => {
      const estudiados = { ...prev.estudiados };
      if (estudiados[codigo]) delete estudiados[codigo];
      else estudiados[codigo] = hoyISO();
      return { ...prev, estudiados };
    });
  }, []);

  const anotarCaso=useCallback((id,accion)=>{
    const dia=hoyISO();
    setEstado(prev=>registrarCaso(prev,id,accion,dia));
  },[]);
  const redactar=useCallback((id,texto)=>{
    setEstado(prev=>editarBorrador(prev,id,texto));
  },[]);

  const guardarTFG=useCallback((id,trabajo)=>{
    setEstado(prev=>guardarTrabajo(prev,id,trabajo));
  },[]);
  const guardarIntegrador=useCallback((id,registro)=>{
    setEstado(prev=>actualizarIntegrador(prev,id,registro));
  },[]);
  const accionExamen=useCallback(accion=>{
    const ahora=Date.now();
    setEstado(prev=>{
      const examenes=avanzar(prev.examenes,accion,ahora);
      return examenes===prev.examenes?prev:{...prev,examenes};
    });
  },[]);
  const enCurso=estado.examenes?.[0]?.fin===null?estado.examenes[0]:null;
  const inicio=enCurso?.inicio;
  const plazo=enCurso?vence(enCurso):Infinity;
  useEffect(()=>{
    if(!Number.isFinite(plazo))return;
    let id;
    const comprobar=()=>{
      clearTimeout(id);
      const ms=plazo-Date.now();
      if(ms<=0)accionExamen({tipo:"entregar",inicio});
      else id=setTimeout(comprobar,Math.min(ms,60000));
    };
    comprobar();
    document.addEventListener("visibilitychange",comprobar);
    window.addEventListener("focus",comprobar);
    return ()=>{
      clearTimeout(id);
      document.removeEventListener("visibilitychange",comprobar);
      window.removeEventListener("focus",comprobar);
    };
  },[inicio,plazo,accionExamen]);

  const anotar = useCallback((id,resultado) => {
    const hoy = fechaLocal();
    setEstado(prev => ({ ...prev, practicas: {
      ...prev.practicas, [id]: registrar(prev.practicas?.[id], resultado, hoy),
    }}));
  }, []);

  const anotarTaller = useCallback((id,puntos) => {
    const hoy=fechaLocal();
    setEstado(prev=>({...prev,talleres:{
      ...prev.talleres,[id]:registrarTaller(prev.talleres?.[id],puntos,hoy),
    }}));
  }, []);

  const anotarAvanzado = useCallback((id,puntos)=>{
    const hoy=fechaLocal();
    setEstado(prev=>({...prev,avanzados:{...prev.avanzados,[id]:registrarTaller(prev.avanzados?.[id],puntos,hoy)}}));
  },[]);

  const calificar = useCallback((id, acierto, elegida) => {
    const hoy = hoyISO();
    setEstado((prev) => ({
      ...prev,
      repaso: { ...prev.repaso, [id]: programar(prev.repaso[id], acierto, hoy) },
      refuerzo:indice.has(id)?registrarRespuesta(prev.refuerzo,indice.get(id),elegida??-1,"repaso",hoy):prev.refuerzo,
    }));
  }, [indice]);

  /* Importar sustituye el progreso, asi que no se aplica nada sin que la
     persona vea antes que hay dentro del archivo y que va a perder. */
  const importar = useCallback(
    async (archivo) => {
      const r = await leerArchivoProgreso(archivo);
      if (!r.ok) {
        window.alert(`No se ha podido importar el progreso.\n\n${r.error}`);
        return;
      }
      const { estudiados, repaso, descartados } = r.resumen;
      const actuales = Object.keys(estado.estudiados).length;
      const plural = (n, singular, prural) => `${n} ${n === 1 ? singular : prural}`;
      const aviso =
        `El archivo contiene ${plural(estudiados, "ficha estudiada", "fichas estudiadas")} ` +
        `y ${plural(repaso, "pregunta en repaso", "preguntas en repaso")}. Casos con intentos · ${Object.keys(r.estado.practicas || {}).length}.` +
        ` Casos avanzados · ${Object.keys(r.estado.avanzados||{}).length}.` +
        ` Borradores · ${Object.keys(r.estado.borradores||{}).length}.` +
        ` TFG · ${Object.keys(r.estado.tfg||{}).length}.` +
        ` Casos integradores · ${Object.keys(r.estado.integradores||{}).length}.` +
        ` Exámenes · ${r.estado.examenes?.length||0}.` +
        ` Casos con datos reales · ${Object.keys(r.estado.talleres||{}).length}.` +
        ` Itinerarios · ${Object.keys(r.estado.perfil?.resultados||{}).length}. Arlanza · ${r.estado.empresa?"sí":"sin escenario"}.` +
        (descartados ? `\nSe descartará${descartados === 1 ? "" : "n"} ${plural(descartados, "entrada no reconocida", "entradas no reconocidas")}.` : "") +
        `\n\nEsto sustituirá el progreso multimedia, tus evidencias de aplicación, tu cuaderno de errores, diagnóstico, preferencias, examen de desarrollo, exámenes integradores, trabajos de fin de grado, borradores, exámenes, prácticas, casos con datos reales, itinerarios, decisiones de Arlanza y tu progreso actual, que tiene ${plural(actuales, "ficha estudiada", "fichas estudiadas")}.` +
        `\n\n¿Continuar?`;
      if (!window.confirm(aviso)) return;
      setEstado(r.estado);
    },
    [estado]
  );

  const rutaPersonal=porItinerario[estado.perfil?.activo];
  const datosRuta={
    perfil:estado.perfil, estudiados:estado.estudiados, historial:estado.practicas||{},
  };
  const irAFicha = (codigo) => { window.location.hash = `#/ficha/${codigo}`; };
  const irABloque = (id) => { window.location.hash = `#/bloque/${id}`; };
  const [escucha,escuchar]=useState(null);
  useEffect(()=>{if(ruta.episodio||ruta.clase)escuchar(null);},[ruta.episodio,ruta.clase]);
  const actualizarMedios=useCallback((codigo,cambios)=>setEstado(prev=>({
    ...prev,medios:{...prev.medios,[codigo]:{...prev.medios?.[codigo],...cambios}}
  })),[]);
  const guardarAula=useCallback(cambios=>setEstado(prev=>({...prev,aula:{...prev.aula,...cambios}})),[]);
  const volver = () => { window.location.hash = "#/plan"; };

  const siguiente = ficha
    ? TEMAS[TEMAS.findIndex((t) => t.codigo === ficha.codigo) + 1] || null
    : null;

  const vencidas = contarVencidas(estado.repaso, hoyISO());

  return (
    <>
      <Navegacion ruta={ruta} estudiados={estado.estudiados} vencidas={vencidas}/>
      {escucha&&!ruta.episodio&&!ruta.clase&&<React.Suspense fallback={null}><Cola key={escucha} codigo={escucha} seleccionar={escuchar} registro={estado.medios?.[escucha]} actualizar={actualizarMedios}/></React.Suspense>}
      <div data-escucha={!!escucha} id="contenido" tabIndex={-1} className="contenidoCampus" data-grande={!!estado.aula?.grande}>
      {sinGuardar && <div role="alert" className="envoltorio avisoLocal">
        El navegador ha bloqueado el guardado. Exporta tu progreso desde Preferencias antes de cerrar.
      </div>}

      {enCurso&&ruta.vista!=="examen"&&<div className="recordatorioEx"><a href={verIntento(enCurso)}>Continuar examen en curso →</a>{enCurso.limite>0&&" · El reloj sigue en marcha"}</div>}

      {ruta.vista==="multimedia"&&<React.Suspense fallback={<p role="status">Abriendo el aula multimedia…</p>}>
        <Multimedia clase={ruta.clase} borradores={estado.borradores} redactar={redactar} escuchar={escuchar} episodio={ruta.episodio} medios={estado.medios} actualizar={actualizarMedios}/>
      </React.Suspense>}
      {ruta.vista==="competencias"&&<Competencias key={ruta.grupo||"mapa"} grupo={ruta.grupo} estado={estado}/>}
      {(ruta.vista==="progreso"||ruta.vista==="examen")&&(!preguntas?
        <div className="envoltorio"><p role="status">Cargando banco de preguntas…</p></div>:
        ruta.vista==="progreso"?<Progreso banco={preguntas} estado={estado}/>:
        <Examen key={ruta.intento||ruta.bloque||0} banco={preguntas} lista={estado.examenes} accion={accionExamen} bloque={ruta.bloque} intento={ruta.intento}/>)}

      {ruta.vista === "itinerario" && (
        <Itinerarios key={ruta.id} id={ruta.id} {...datosRuta} banco={preguntas}
          guardar={perfil=>setEstado(prev=>({...prev,perfil}))}/>
      )}

      {ruta.vista==="proyectos" && <React.Suspense fallback={<p role="status">Cargando proyectos…</p>}><Proyectos id={ruta.id}/></React.Suspense>}

      {ruta.vista === "laboratorio" && (
        <Laboratorio trabajos={estado.tfg} guardarTFG={guardarTFG} integradores={estado.integradores} guardarIntegrador={guardarIntegrador} borradores={estado.borradores} redactar={redactar} key={ruta.id || "lista"} id={ruta.id} historial={estado.practicas || {}} anotar={anotar}
          talleres={estado.talleres} anotarTaller={anotarTaller} avanzados={estado.avanzados} anotarAvanzado={anotarAvanzado}
          empresa={estado.empresa} guardarEmpresa={empresa=>setEstado(prev=>({...prev,empresa}))} rutaPersonal={rutaPersonal}/>
      )}

      {ruta.vista==="refuerzo"&&(indice?
        <Refuerzo key={ruta.tema||(ruta.sesion?"sesion":"lista")} ruta={ruta} indice={indice}
          refuerzo={estado.refuerzo} estudiados={estado.estudiados} actuar={accionRonda}/>:
        <p role="status" className="envoltorio">Cargando el cuaderno…</p>)}
      {ruta.vista==="plan"&&<Inicio estado={estado} banco={preguntas}/>}
      {ruta.vista==="temario"&&<Plan estudiados={estado.estudiados} perfil={estado.perfil} area={ruta.area}/>}
      {ruta.vista==="ajustes"&&<Copias estado={estado} guardar={guardarAula} importar={importar}
        exportar={()=>exportarProgreso(estado)} reiniciar={()=>{
          if(window.confirm("¿Borrar todo tu progreso, exámenes y borradores de este navegador?"))setEstado({estudiados:{},notas:{},repaso:{}});
        }}/>}
      {["diagnostico","desarrollo"].includes(ruta.vista)&&(preguntas?
        <EvaluacionGuiada registrarTest={registrarTest} key={ruta.vista} vista={ruta.vista} banco={preguntas} estado={estado} guardar={guardarAula}/>:
        <p className="envoltorio" role="status">Cargando preguntas…</p>)}
      {ruta.vista === "bloque" && (
        <Bloque
          id={ruta.bloque}
          estudiados={estado.estudiados}
          alternar={alternar}
          irAFicha={irAFicha}
          irABloque={irABloque}
          volver={volver}
        />
      )}

      {ruta.vista === "ruta" && (
        <main className="envoltorio contenido">
          <Ruta {...datosRuta} irAFicha={irAFicha} alternar={alternar} />
        </main>
      )}

      {ruta.vista === "buscar" && (
        <main className="envoltorio contenido">
          <Buscador indiceBusqueda={indiceBusqueda} irAFicha={irAFicha} inicial={ruta.q || ""} />
        </main>
      )}

      {ruta.vista === "repaso" &&
        (preguntas ? (
          <Repaso key={ruta.foco||"general"} foco={ruta.foco}
            preguntas={ruta.foco?preguntas.filter(p=>p.codigo===ruta.foco&&p.opciones):preguntas}
            repaso={estado.repaso}
            estudiados={estado.estudiados}
            calificar={calificar}
            volver={ruta.foco?()=>{window.location.hash=rutaMapa(ruta.foco);}:volver}
            irAFicha={irAFicha}
          />
        ) : (
          <div className="envoltorio estrecho">
            <p className="vacio">Cargando preguntas…</p>
          </div>
        ))}

      {ruta.vista === "ficha" &&
        (ficha && ficha.codigo === ruta.codigo ? (
          <Ficha casosGuardados={estado.casos} anotarCaso={anotarCaso} practicar={ruta.practicar} registrarTest={registrarTest} refuerzo={estado.refuerzo} estudiados={estado.estudiados} key={ficha.codigo} rutaPersonal={rutaPersonal}
            ficha={ficha} borradores={estado.borradores} redactar={redactar} sinGuardar={sinGuardar}
            estudiado={!!estado.estudiados[ficha.codigo]}
            alternar={alternar}
            volver={volver}
            siguiente={siguiente}
            irA={irAFicha}
          />
        ) : (
          <div className="envoltorio estrecho">
            <p className="vacio">
              {!Object.hasOwn(FICHAS,ruta.codigo) ? "No existe esa ficha." : errorFicha === ruta.codigo ? "No se pudo cargar la ficha. Comprueba la conexión." : "Cargando ficha…"}{" "}
              <button className="navEnlace" onClick={volver}>Volver al plan</button>
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
