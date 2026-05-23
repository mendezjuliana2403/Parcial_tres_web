/*
Descripción:
Lista de titanes.

Responsabilidad:
- Obtener titanes desde la API.
- Mostrar tarjetas de titanes.
- Aplicar filtros de búsqueda.
- Abrir el modal de detalles.

Representa el catálogo de titanes.
*/

import {useEffect, useState, useContext} from "react";
import api from "../services/api";
import TitanModal from "./TitanModal";
import { CharacterContext } from "../context/CharacterContext";

function TitanList() {

  const [titans, setTitans] = useState([]);

  const [selectedTitan, setSelectedTitan] =
    useState(null);

  //BUSCARDOR GLOBAL

  const { search } =
    useContext(CharacterContext);

  useEffect(() => {
    fetchTitans();
  }, []);

  const fetchTitans = async () => {

    try {

      const response =
        await api.get("/titans");

      console.log(response.data);

      const data =
        response.data.results ||
        response.data ||
        [];

      setTitans(data);

    } catch (error) {
      console.error(error);
    }
  };

  //FILTRO
  const filteredTitans = titans.filter(
    (titan) => {

      const titanName =
        titan.name?.toLowerCase() || "";

    const abilities = Array.isArray(titan.abilities)

        ? titan.abilities.join(" ").toLowerCase()

        : (titan.abilities || "").toLowerCase();

      return (
        titanName.includes(
          search.toLowerCase()
        ) ||

        abilities.includes(
          search.toLowerCase()
        )
      );
    }
  );

  return (

    <div className="titans-section" id="titans">

      

      <div className="titan-container">

        {filteredTitans.map((titan) => (

          <div
            className="titan-card"
            key={titan.id}
            onClick={() =>
              setSelectedTitan(titan)
            }
          >

            <img
              src={
                titan.img ||
                "https://picsum.photos/400/500"
              }

              alt={titan.name}

              referrerPolicy="no-referrer"

              loading="lazy"

              onError={(e) => {

                e.target.src =
                  "https://picsum.photos/400/500";
              }}
            />

            <div className="titan-info">

              <h2>{titan.name}</h2>

            </div>

          </div>
        ))}

      </div>

      <TitanModal
        titan={selectedTitan}
        closeModal={() =>
          setSelectedTitan(null)
        }
      />

    </div>
  );
}

export default TitanList;
