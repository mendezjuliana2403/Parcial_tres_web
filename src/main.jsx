/*
Descripción:
Punto de entrada de React.

Responsabilidad:
- Renderizar App.jsx.
- Conectar React con el DOM.
- Iniciar la aplicación.
*/

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/app.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);