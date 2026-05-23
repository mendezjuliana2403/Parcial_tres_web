/*
Descripción:
Configuración de Axios.

Responsabilidad:
- Definir la URL base de la API.
- Centralizar las peticiones HTTP.
- Evitar repetir URLs en el proyecto.

Todas las consultas a la API pasan por este archivo.
*/

import axios from "axios";

const api = axios.create({
  baseURL: "https://api.attackontitanapi.com"
});

export default api;