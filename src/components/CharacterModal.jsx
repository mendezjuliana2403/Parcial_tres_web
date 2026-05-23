/*
Descripción:
Ventana emergente de personajes.

Responsabilidad:
- Mostrar información detallada de un personaje.
- Mostrar imagen.
- Mostrar datos importantes.
- Permitir cerrar la ventana.

Se abre al hacer clic sobre una tarjeta.
*/

function CharacterModal({ character, closeModal }) {

  if (!character) return null;

  return (

    <div className="modal-overlay">

      <div className="modal-content">

        <button
          className="close-btn"
          onClick={closeModal}
        >
          ✖
        </button>

        <div className="modal-layout">

          <div className="modal-image">

            <img
              src={
                character.img ||
                "https://picsum.photos/500/700"
              }

              alt={character.name}

              referrerPolicy="no-referrer"

              onError={(e) => {

                e.target.src =
                  "https://picsum.photos/500/700";
              }}
            />

          </div>

          <div className="modal-info">

            <h1>
              {character.name}
            </h1>

            <p>
              <strong>Genero:</strong>
              {" "}
              {character.gender ||
                "Desconocido"}
            </p>

            <p>
              <strong>Edad:</strong>
              {" "}
              {character.age ||
                "Desconocida"}
            </p>

            <p>
              <strong>Estado:</strong>
              {" "}
              {character.status ||
                "Desconocido"}
            </p>

            <p>
              <strong>Ocupación:</strong>
              {" "}
              {character.occupation ||
                "Desconocida"}
            </p>

            <p>
              <strong>Afiliación:</strong>
              {" "}
              {character.affiliation ||
                "Desconocida"}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CharacterModal;