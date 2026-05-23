import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function CharacterDetail() {
  const { id } = useParams();

  const [character, setCharacter] = useState(null);

  useEffect(() => {
    fetchCharacter();
  }, []);

  const fetchCharacter = async () => {
    try {
      const response = await api.get(`/characters/${id}`);
      setCharacter(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!character) return <h2>Cargando...</h2>;

  return (
    <div className="detail">
      <img
  src={character.img}
  alt={character.name}
  referrerPolicy="no-referrer"
  onError={(e) => {
    e.target.src =
      "https://via.placeholder.com/400x500?text=No+Image";
  }}
/>

      <div>
        <h1>{character.name}</h1>
        <p><strong>Genero:</strong> {character.gender}</p>
        <p><strong>Edad:</strong> {character.age}</p>
        <p><strong>Estado:</strong> {character.status}</p>
        <p><strong>Ocupación:</strong> {character.occupation}</p>
      </div>
    </div>
  );
}

export default CharacterDetail;