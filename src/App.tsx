import { useEffect, useState } from "react";
import { getPokemons } from "./api/pokemonApi";
import "./App.css";
import List from "./components/List";
import type { Item as PokemonItem, ListProps } from "./components/List";

function App() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pokemonList, setPokemonList] = useState<ListProps["items"]>([]);

  const handleOnItemClick = (item: PokemonItem) => {
    if (typeof item.value === "string") {
      // Placeholder
      window.open(item.value);
    }
  };

  const fetchPokemons = async () => {
    setIsLoading(true);
    const response = await getPokemons({ limit: "10" });
    if (!response.ok) {
      setErrorMessage(
        "Couldn't fetch Pokémons. Something went wrong with the API"
      );
      setIsLoading(false);
      return;
    }
    if (response.data?.results) {
      const listItems: ListProps["items"] = response.data.results.map(
        (itm) => ({
          name: itm.name,
          value: itm.url,
        })
      );
      setPokemonList(listItems);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchPokemons();
  }, []);

  return (
    <>
      {errorMessage && (
        <div aria-live="assertive">{errorMessage}</div>
      )}
      {isLoading && <p>Loading Pokémons</p>}
      <List items={pokemonList} onItemClick={handleOnItemClick} />
    </>
  );
}

export default App;
