import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./estilos.css";
import "./laboratorio.css";
import "./actualidad.css";
import "./evaluacion.css";
import "./avanzado.css";
import "./campus.css";
import "./refuerzo.css";
import "./competencias.css";
import "./multimedia.css";
import "./tribunal.css";
import "./trabajos.css";
import "./miCampus.css";

createRoot(document.getElementById("raiz")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
