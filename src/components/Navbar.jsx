/*
Descripción:
Barra de navegación principal.

Responsabilidad:
- Mostrar el logo.
- Mostrar enlaces de navegación.
- Mostrar la barra de búsqueda.
- Permitir desplazarse a las secciones de personajes y titanes.

Está fija en la parte superior.
*/

import logo from "../assets/aot-logo.png";
import Filters from "./Filters";

function Navbar() {

  const scrollToSection = (id) => {

    const section =
      document.getElementById(id);

    section?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (

    <nav className="navbar">

      <div className="nav-left">

        <div className="nav-logo">

          <img
            src={logo}
            alt="Attack on Titan"
          />

        </div>

        <ul className="nav-links">

          <li
            onClick={() =>
              scrollToSection("characters")
            }
          >
            Personajes
          </li>

          <li
            onClick={() =>
              scrollToSection("titans")
            }
          >
            Titanes
          </li>

        </ul>

      </div>

      <div className="nav-search">

        <Filters />

      </div>

    </nav>
  );
}

export default Navbar;