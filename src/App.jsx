import React, { useState, useEffect, useCallback } from "react";
const Tutor=React.lazy(()=>import("./componentes/Tutor.jsx"));
const Evidencias=React.lazy(()=>import("./componentes/Evidencias.jsx"));
const Estudios=React.lazy(()=>import("./componentes/Estudios.jsx"));
const Cola=React.lazy(()=>import("./componentes/Cola.jsx"));
const Multimedia=React.lazy(()=>import("./componentes/Multimedia.jsx"));
const Especializaciones=React.lazy(()=>import("./componentes/Especializaciones.jsx"));
const Recorridos=React.lazy(()=>import("./componentes/Recorridos.jsx"));
const Proyectos=React.lazy(()=>import("./componentes/Proyectos.jsx"));
import Trabajos,{RevisarCopia} from "./componentes/Trabajos.jsx";
import {actualizarProyecto,conFecha,grupoBorrador,recuperarSesion,limpiarSesion} from "./trabajos.js";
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
import {baseCampus,catalogo} from "./miCampus.js";
import {Guardar,Estanteria} from "./componentes/Estanteria.jsx";
import MapaTemas from "./componentes/MapaTemas.jsx";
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
import { editarBorrador, leerProgreso, abrirGuardado, exportarProgreso, leerArchivoProgreso } from "./almacen.js";
import { programar, hoyISO, contarVencidas } from "./repaso.js";
import { parsearRuta } from "./rutas.js";

/* El análisis del hash vive en rutas.js, que es una función pura y se puede
   probar sin navegador. Aquí solo se lee la barra de direcciones. */
const rutaActual = () => parsearRuta(window.location.hash);

export default function App() {
  const [ruta, setRuta] = useState(rutaActual);
  const [sinGuardar, avisar] = useState(false);
  const [guardar]=useState(abrirGuardado);
  const [origen]=useState(()=>recuperarSesion(leerProgreso()));
  const [estado,setEstado]=useState(origen.estado);
  const [copia,mostrarCopia]=useState(origen.copia);
  const [pendiente,pendienteSesion]=useState(!!origen.copia);
  const antiguas=React.useRef(origen.claves);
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
    const fallo=guardar(estado);
    avisar(fallo);
    if(!fallo&&!pendiente&&antiguas.current.length){
      try{limpiarSesion(window.sessionStorage,antiguas.current);antiguas.current=[];}catch{}
    }
  }, [estado,pendiente,guardar]);

  /* Barra inclinada para buscar desde cualquier sitio, salvo si se está
     escribiendo en un campo. */
  useEffect(() => {
    const onTecla = (e) => {
      if (document.querySelector("dialog[open]") || e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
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
  const editarProyecto=useCallback((id,b)=>{
    const ms=Date.now();
    setEstado(prev=>actualizarProyecto(prev,id,b,ms));
  },[]);
  const redactar=useCallback((id,texto)=>{
    const ms=Date.now();
    setEstado(prev=>conFecha(editarBorrador(prev,id,texto),grupoBorrador(id),ms));
  },[]);

  const guardarRecorrido=useCallback((id,r)=>{
    const ms=Date.now();
    setEstado(prev=>conFecha({...prev,recorridos:{...prev.recorridos,[id]:r}},"recorridos/"+id,ms));
  },[]);
  const guardarTFG=useCallback((id,trabajo)=>{
    const ms=Date.now();
    setEstado(prev=>conFecha(guardarTrabajo(prev,id,trabajo),"tfg/"+id,ms));
  },[]);
  const guardarIntegrador=useCallback((id,registro)=>{
    const ms=Date.now();
    setEstado(prev=>conFecha(actualizarIntegrador(prev,id,registro),"integradores/"+id,ms));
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

  const importar=useCallback(async archivo=>{
    const r=await leerArchivoProgreso(archivo);
    if(!r.ok)window.alert("No se ha podido importar el progreso. "+r.error);
    else mostrarCopia(r);
  },[]);
  const rutaPersonal=porItinerario[estado.perfil?.activo];
  const datosRuta={
    perfil:estado.perfil, estudiados:estado.estudiados, historial:estado.practicas||{},
  };
  const irAFicha = (codigo) => { window.location.hash = `#/ficha/${codigo}`; };
  const irABloque = (id) => { window.location.hash = `#/bloque/${id}`; };
  const [escucha,escuchar]=useState(null);
  useEffect(()=>{if(ruta.episodio||ruta.clase)escuchar(null);},[ruta.episodio,ruta.clase]);
  const iniciarCola=(codigo,pistas,nombre)=>escuchar({codigo,pistas,nombre});
  const configurarPodcast=useCallback(cambios=>setEstado(prev=>({...prev,podcast:{listas:[],velocidad:1,...prev.podcast,...cambios}})),[]);
  const actualizarMedios=useCallback((codigo,cambios)=>setEstado(prev=>({
    ...prev,medios:{...prev.medios,[codigo]:{...prev.medios?.[codigo],...(cambios.pos!==undefined?{ultima:Date.now()}:{}),...cambios}}
  })),[]);
  const guardarAula=useCallback(cambios=>setEstado(prev=>({...prev,aula:{...prev.aula,...cambios}})),[]);
  const campus=estado.campus||baseCampus;
  const cambiarCampus=cambios=>setEstado(prev=>({...prev,campus:{...baseCampus,...prev.campus,...cambios}}));
  const biblioteca={campus,cambiar:cambiarCampus};
  const recurso=window.location.hash.replace(/^(#\/proyectos\/pib)\/\d{4}T\d$/,"$1").replace(/^(#\/estudios\/(nike|pge))\/\d+$/,"$1");
  const volver = () => { window.location.hash = "#/plan"; };

  const siguiente = ficha
    ? TEMAS[TEMAS.findIndex((t) => t.codigo === ficha.codigo) + 1] || null
    : null;

  const vencidas = contarVencidas(estado.repaso, hoyISO());

  return (
    <>
      <Navegacion guardar={ruta.vista!=="ficha"&&catalogo.has(recurso)&&<Guardar key={recurso} url={recurso} {...biblioteca} compacto/>} ruta={ruta} estudiados={estado.estudiados} vencidas={vencidas}/>
      {escucha&&!ruta.episodio&&!ruta.clase&&<React.Suspense fallback={null}><Cola {...escucha} seleccionar={codigo=>escuchar(codigo?{...escucha,codigo}:null)} medios={estado.medios||{}} velocidad={estado.podcast?.velocidad||1} configurar={configurarPodcast} actualizar={actualizarMedios}/></React.Suspense>}
      <div data-escucha={!!escucha} id="contenido" tabIndex={-1} className="contenidoCampus" data-grande={!!estado.aula?.grande}>
      {sinGuardar && <div role="alert" className="envoltorio avisoLocal">
        {sinGuardar==="otra"?"El progreso ha cambiado en otra pestaña. Descarga esta versión, recarga la página y usa Preferencias para combinar los trabajos.":"No se pudo guardar en este navegador. Descarga el progreso antes de cerrar."}
        <button className="botonMini" onClick={()=>exportarProgreso(estado)}>Exportar ahora ↓</button>
      </div>}

      {copia&&<RevisarCopia local={estado} copia={copia} cancelar={()=>mostrarCopia(null)}
        exportar={()=>exportarProgreso(estado)} aplicar={nuevo=>{
          setEstado(nuevo);
          if(copia.sesion)pendienteSesion(false);
          mostrarCopia(null);
        }}/>}
      {pendiente&&!copia&&<div role="status" className="envoltorio avisoLocal">
        Quedan borradores de esta pestaña por comparar antes de cerrarla.
        <button className="botonMini" onClick={()=>mostrarCopia(origen.copia)}>Revisar ahora</button>
      </div>}
      {ruta.vista==="especializaciones"&&<React.Suspense fallback={<p role="status">Abriendo especializaciones…</p>}>
        <Especializaciones key={ruta.id||"lista"} id={ruta.id} registros={estado.especializaciones} guardar={v=>{
          const ms=Date.now();
          setEstado(prev=>conFecha({...prev,especializaciones:{...prev.especializaciones,[ruta.id]:v}},"especializaciones/"+ruta.id,ms));
        }}/>
      </React.Suspense>}
      {ruta.vista==="recorridos"&&<React.Suspense fallback={<p role="status">Abriendo recorrido…</p>}>
        <Recorridos id={ruta.id} registros={estado.recorridos} guardar={guardarRecorrido}/>
      </React.Suspense>}
      {ruta.vista==="evidencias"&&<React.Suspense fallback={<p role="status">Abriendo la carpeta…</p>}>
        <Evidencias estado={estado} guardar={carpeta=>{
          const ms=Date.now();
          setEstado(prev=>conFecha({...prev,carpeta},"carpeta",ms));
        }}/>
      </React.Suspense>}
      {ruta.vista==="trabajos"&&<Trabajos estado={estado} exportar={()=>exportarProgreso(estado)}/>}
      {enCurso&&ruta.vista!=="examen"&&<div className="recordatorioEx"><a href={verIntento(enCurso)}>Continuar examen en curso →</a>{enCurso.limite>0&&" · El reloj sigue en marcha"}</div>}

      {ruta.vista==="estudios"&&<React.Suspense fallback={<p role="status">Abriendo el caso…</p>}>
        <Estudios idCaso={ruta.idCaso} cap={ruta.capitulo} notas={estado.borradores||{}} guardar={redactar}/>
      </React.Suspense>}
      {ruta.vista==="multimedia"&&<React.Suspense fallback={<p role="status">Abriendo el aula multimedia…</p>}>
        <Multimedia serie={ruta.serie} otros={ruta.otros} empresa={ruta.empresa} clase={ruta.clase} borradores={estado.borradores} redactar={redactar} escuchar={iniciarCola} podcast={estado.podcast} configurar={configurarPodcast} listas={ruta.listas} causa={ruta.causa} episodio={ruta.episodio} medios={estado.medios} actualizar={actualizarMedios}/>
      </React.Suspense>}
      {ruta.vista==="colecciones"&&<Estanteria {...biblioteca}/>}
      {ruta.vista==="mapa"&&<MapaTemas estado={estado} codigo={ruta.codigo} {...biblioteca}/>}
      {ruta.vista==="competencias"&&<Competencias key={ruta.grupo||"mapa"} grupo={ruta.grupo} estado={estado}/>}
      {(ruta.vista==="progreso"||ruta.vista==="examen")&&(!preguntas?
        <div className="envoltorio"><p role="status">Cargando banco de preguntas…</p></div>:
        ruta.vista==="progreso"?<Progreso banco={preguntas} estado={estado}/>:
        <Examen key={ruta.intento||ruta.bloque||0} banco={preguntas} lista={estado.examenes} accion={accionExamen} bloque={ruta.bloque} intento={ruta.intento}/>)}

      {ruta.vista === "itinerario" && (
        <Itinerarios key={ruta.id} id={ruta.id} {...datosRuta} banco={preguntas}
          guardar={perfil=>setEstado(prev=>({...prev,perfil}))}/>
      )}

      {ruta.vista==="proyectos" && <React.Suspense fallback={<p role="status">Cargando proyectos…</p>}><Proyectos id={ruta.id} periodo={ruta.periodo} proyectos={estado.proyectos} editar={editarProyecto} sinGuardar={sinGuardar}/></React.Suspense>}

      {ruta.vista === "laboratorio" && (
        <Laboratorio trabajos={estado.tfg} guardarTFG={guardarTFG} integradores={estado.integradores} guardarIntegrador={guardarIntegrador} borradores={estado.borradores} redactar={redactar} key={ruta.id || "lista"} id={ruta.id} historial={estado.practicas || {}} anotar={anotar}
          talleres={estado.talleres} anotarTaller={anotarTaller} avanzados={estado.avanzados} anotarAvanzado={anotarAvanzado}
          empresa={estado.empresa} guardarEmpresa={empresa=>{const ms=Date.now();setEstado(prev=>conFecha({...prev,empresa},"arlanza",ms));}} rutaPersonal={rutaPersonal}/>
      )}

      {ruta.vista==="tutor"&&<React.Suspense fallback={<p role="status">Preparando el plan…</p>}>
        <Tutor estado={estado} registrar={dato=>setEstado(prev=>({...prev,tutor:[...(prev.tutor||[]),dato].slice(-120)}))}/>
      </React.Suspense>}
      {ruta.vista==="refuerzo"&&(indice?
        <Refuerzo key={ruta.tema||(ruta.sesion?"sesion":"lista")} ruta={ruta} indice={indice}
          recorridos={estado.recorridos} refuerzo={estado.refuerzo} estudiados={estado.estudiados} actuar={accionRonda}/>:
        <p role="status" className="envoltorio">Cargando el cuaderno…</p>)}
      {ruta.vista==="plan"&&<Inicio estado={estado} banco={preguntas} cambiar={cambiarCampus}/>}
      {ruta.vista==="temario"&&<Plan estudiados={estado.estudiados} perfil={estado.perfil} area={ruta.area}/>}
      {ruta.vista==="ajustes"&&<Copias estado={estado} guardar={guardarAula} importar={importar}
        exportar={()=>exportarProgreso(estado)} reiniciar={()=>{
          if(window.confirm("¿Borrar todo tu progreso, exámenes y borradores de este navegador?")){pendienteSesion(false);setEstado({estudiados:{},notas:{},repaso:{}});}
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
          <Ruta {...datosRuta} curso={estado.curso} guardarCurso={curso=>setEstado(prev=>({...prev,curso}))} irAFicha={irAFicha} alternar={alternar} />
        </main>
      )}

      {ruta.vista === "buscar" && (
        <main className="envoltorio contenido">
          <Buscador key={ruta.q||""} estado={estado} indiceBusqueda={indiceBusqueda} inicial={ruta.q || ""} />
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
          <Ficha guardarEnBiblioteca={<Guardar url={"#/ficha/"+ficha.codigo} {...biblioteca}/>} casosGuardados={estado.casos} anotarCaso={anotarCaso} practicar={ruta.practicar} registrarTest={registrarTest} refuerzo={estado.refuerzo} estudiados={estado.estudiados} key={ficha.codigo} rutaPersonal={rutaPersonal}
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
