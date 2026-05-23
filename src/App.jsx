/*
Descripción:
Es el componente principal de la aplicación.
Aquí se envuelve toda la aplicación con
CharacterProvider para que todos los
componentes puedan acceder al contexto global.

Responsabilidad:
- Inicializar el Context API.
- Cargar la página principal (Home).
*/

import Home from "./pages/Home";
import {CharacterProvider} from "./context/CharacterContext";

function App() {

  return (

    <CharacterProvider>

      <Home />

    </CharacterProvider>
  );
}

export default App;