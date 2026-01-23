import { useEffect, useState } from "react";

export default function PokemonList() {
  const [pokemon, setPokemon] = useState([]);
  const [page, setPage] = useState(0);

  function handleNextPage(){
    setPage(page + 1);
  }

  function handlePreviousPage(){
    if (page === 0){
      return
    }

    setPage(page - 1);
  }

  useEffect(() => {
    async function loadPokemon() {
      try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon?offset=${page + 20}`,
        );

        const data = await response.json();
        setPokemon(data.results);
      } catch (error) {
        console.log(error);
      }
    }
    loadPokemon();
  }, [page]);

  return (
      <main>
        <button
            type="button"
            disabled={page === 0}
            onClick={() => handlePreviousPage()}
        >
          Previous Page
        </button>
        <button
            type="button"
            onClick={() => handleNextPage()}
        >
          Next Page
        </button>
        <ul>
          {pokemon.map(({ name }) => (
              <li key={name}>{name}</li>
          ))}
        </ul>
      </main>
  );
}
