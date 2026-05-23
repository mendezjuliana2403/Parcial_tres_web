/*
Descripción:
Componente de paginación.

Responsabilidad:
- Cambiar entre páginas.
- Mostrar botones de navegación.
- Actualizar los personajes visibles.

Permite dividir grandes cantidades de información en varias páginas.
*/

import { useContext } from "react";
import { CharacterContext } from "../context/CharacterContext";

function Pagination() {
  const {
    filteredCharacters,
    currentPage,
    setCurrentPage,
    charactersPerPage
  } = useContext(CharacterContext);

  const totalPages = Math.ceil(
    filteredCharacters.length / charactersPerPage
  );

  return (
    <div className="pagination">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        ⬅
      </button>

      <span>
        Página {currentPage} de {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        ➡
      </button>
    </div>
  );
}

export default Pagination;