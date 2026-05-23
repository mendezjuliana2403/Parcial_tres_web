/*
Descripción:
Lista de personajes.

Responsabilidad:
- Mostrar los personajes obtenidos desde la API.
- Aplicar filtros de búsqueda.
- Mostrar las tarjetas de personajes.
- Abrir el modal de información.

Representa el catálogo de personajes.
*/

import {useContext, useState} from "react";
import {CharacterContext} from "../context/CharacterContext";
import CharacterModal from "./CharacterModal";

function CharacterList() {

  const {
    currentCharacters
  } = useContext(CharacterContext);

  const [selectedCharacter,
    setSelectedCharacter] =
    useState(null);

  if (!currentCharacters.length) {

    return (
      <h2>
        Cargando personajes...
      </h2>
    );
  }

  return (

    <div
      className="card-container"
      id="characters"
    >

      {currentCharacters.map(
        (character) => (

        <div
          className="card"
          key={character.id}

          onClick={() =>
            setSelectedCharacter(character)
          }
        >

          <img
            src={
              character.img ||
              "https://picsum.photos/400/500"
            }

            alt={character.name}

            referrerPolicy="no-referrer"
            onError={(e) => {
              e.target.src =
                "https://picsum.photos/400/500";
            }}
          />

          <h2>
            {character.name}
          </h2>

        </div>
      ))}
      
      <CharacterModal

        character={selectedCharacter}
        closeModal={() =>
          setSelectedCharacter(null)
        }
      />
    </div>
  );
}

export default CharacterList;