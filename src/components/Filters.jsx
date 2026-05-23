/*
Descripción:
Componente de búsqueda.

Responsabilidad:
- Capturar el texto ingresado por el usuario.
- Actualizar el estado global de búsqueda.
- Filtrar personajes y titanes.

Permite realizar búsquedas dinámicas.
*/

import { useContext } from "react";
import { CharacterContext } from "../context/CharacterContext";

function Filters() {

  const {search, setSearch} = useContext(CharacterContext);

  return (

    <div className="filters">

      <input
        type="text"
        placeholder="
        Buscar personajes, titanes o habilidades..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

    </div>
  );
}

export default Filters;