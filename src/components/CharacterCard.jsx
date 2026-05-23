import { Link } from "react-router-dom";

function CharacterCard({ character }) {

  const imageUrl =
    character.img ||
    "https://via.placeholder.com/300x400?text=No+Image";

  return (
    <div className="card">

      <img
        src={imageUrl}
        alt={character.name}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/300x400?text=Image+Error";
        }}
      />

      <h2>{character.name}</h2>

      <Link to={`/character/${character.id}`}>
        <button>Ver Detalles</button>
      </Link>
    </div>
  );
}

export default CharacterCard;