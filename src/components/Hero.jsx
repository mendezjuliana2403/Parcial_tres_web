/*
Descripción:
Sección principal de presentación.

Responsabilidad:
- Mostrar el logo de Attack on Titan.
- Mostrar título principal.
- Mostrar mensaje de bienvenida.

Es la primera sección que ve el usuario.
*/

import logo from "../assets/aot-logo.png";

function Hero() {

  return (

    <section className="hero">

      <div className="hero-overlay">

        <div className="hero-content">

          <img
            className="hero-logo"
            src={logo}
            alt="Attack on Titan Logo"
          />

          <h1>
            Humanity in chains
          </h1>

          <p>
            Descubre personajes, titanes y el mundo de Attack on Titan.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Hero;