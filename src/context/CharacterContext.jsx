/*
Descripción:
Contexto global de la aplicación.

Responsabilidad:
- Obtener personajes desde la API.
- Guardar personajes en memoria.
- Gestionar búsqueda.
- Gestionar filtros.
- Gestionar paginación.

Permite compartir información entre todos los componentes sin pasar props.
*/

import { createContext, useEffect, useState } from 'react'
import api from '../services/api'

export const CharacterContext = createContext()


export const CharacterProvider = ({ children }) => {

  const [characters, setCharacters] = useState([])
  const [filteredCharacters, setFilteredCharacters] = useState([])

  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('az')

  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 8

  useEffect(() => {
    fetchCharacters()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [characters, search, sort])

  const fetchCharacters = async () => {

    const query = `
      query {

        Page(page: 1, perPage: 30) {

          characters(
            search: "Attack on Titan"
          ) {

            id
            name {
              full
            }

            image {
              large
            }

            favourites
            description
            gender
            age
          }
        }
      }
    `

    try {

      const response = await api.post(
        '',
        { query }
      )

      const cleanCharacters =
        response.data.data.Page.characters.map(
          character => ({

            id: character.id,

            name:
              character.name.full,

            image:
              character.image.large,

            favorites:
              character.favourites,

            description:
              character.description,

            gender:
              character.gender,

            age:
              character.age

          })
        )

      setCharacters(cleanCharacters)
      setFilteredCharacters(cleanCharacters)
      setLoading(false)

    } catch (error) {

      console.error(error)
    }
  }

  const applyFilters = () => {

    let updated = [...characters]

    if (search) {

      updated = updated.filter(character =>
        character.name
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    }

    if (sort === 'az') {

      updated.sort((a, b) =>
        a.name.localeCompare(b.name)
      )
    }

    if (sort === 'favorites') {

      updated.sort((a, b) =>
        b.favorites - a.favorites
      )
    }

    setFilteredCharacters(updated)
  }

  const totalPages = Math.ceil(
    filteredCharacters.length / itemsPerPage
  )

  const startIndex =
    (currentPage - 1) * itemsPerPage

  const paginatedCharacters =
    filteredCharacters.slice(
      startIndex,
      startIndex + itemsPerPage
    )

  return (

    <CharacterContext.Provider
      value={{
        paginatedCharacters,
        loading,
        search,
        setSearch,
        sort,
        setSort,
        currentPage,
        setCurrentPage,
        totalPages
      }}
    >

      {children}

    </CharacterContext.Provider>
  )
}