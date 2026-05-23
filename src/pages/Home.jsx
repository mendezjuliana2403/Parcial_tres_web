/*
Descripción:
Es la página principal de la aplicación.

Responsabilidad:
- Mostrar el Hero.
- Mostrar la lista de personajes.
- Mostrar la lista de titanes.
- Organizar la estructura general de la página.
*/

import {useContext, useEffect} from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CharacterList from "../components/CharacterList";
import Pagination from "../components/Pagination";
import TitanList from "../components/TitanList";
import {CharacterContext} from "../context/CharacterContext";


function Home() {

  const {
    search,
    currentCharacters
  } = useContext(CharacterContext);

  //detectar resultados
  useEffect(() => {

    if (!search.trim()) return;

    //buscar personajes
    const hasCharacters =
      currentCharacters.some(
        (character) =>
          character.name
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    if (hasCharacters) {

      document
        .getElementById("characters")
        ?.scrollIntoView({
          behavior: "smooth"
        });

      return;
    }

    //buscar titanes
    document
      .getElementById("titans")
      ?.scrollIntoView({
        behavior: "smooth"
      });

  }, [search, currentCharacters]);

  return (
    <>

      <Navbar />

      <Hero />

      <section id="characters">

        <CharacterList />

        <Pagination />

      </section>

      <section id="titans">

        <TitanList />

      </section>

    </>
  );
}

export default Home;