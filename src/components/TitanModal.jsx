/*
Descripción:
Ventana emergente de titanes.

Responsabilidad:
- Mostrar información detallada del titán seleccionado.
- Mostrar habilidades.
- Mostrar altura.
- Mostrar portador actual.
- Mostrar historia del titán.

Se abre al hacer clic sobre una tarjeta.
*/

import { useContext } from "react";
import {CharacterContext} from "../context/CharacterContext";

function TitanModal({
  titan,
  closeModal
}) {

  if (!titan) return null;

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
                titan.img ||
                "https://picsum.photos/500/700"
              }

              alt={titan.name}

              referrerPolicy="no-referrer"

              onError={(e) => {

                e.target.src =
                  "https://picsum.photos/500/700";
              }}
            />

          </div>

          <div className="modal-info">

            <h1>
              {titan.name}
            </h1>

            <p>
              <strong>Altura:</strong>
              {" "}
              {titan.height ||
                "Desconocida"}
            </p>

            <p>
              <strong>Lealtad:</strong>
              {" "}
              {titan.allegiance ||
                "Desconocida"}
            </p>

            <p>
              <strong>Portador actual:</strong>
              {" "}
              {
                titan.inheritor?.name ||

                titan.current_inheritor?.name ||

                "Desconocido"
              }
            </p>

            <p>

              <strong>Poderes:</strong>

              {

                Array.isArray(
                  titan.abilities
                )

                  ? titan.abilities.join(", ")

                  : titan.abilities ||
                    "Desconocidos"
              }

            </p>

            <p>
              <strong>Historia:</strong>
              {" "}
              {titan.history ||
                "No disponible"}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default TitanModal;