import { tryFetchData, type ResponseModel } from "../../services/apiFetcher";
import type { PokemonListResponse } from "./types.generated";

type GetPokemonsSearchParams = {
  limit: string;
  offset?: string;
};

const baseUrl = "https://pokeapi.co/api/v2/pokemon";

const getPokemons = async ({
  limit,
  offset,
}: GetPokemonsSearchParams): Promise<ResponseModel<PokemonListResponse>> => {
  const url = new URL(baseUrl);
  if (limit) url.searchParams.append("limit", limit);
  if (offset) url.searchParams.append("offset", offset);

  const response = await tryFetchData<PokemonListResponse>({
    url: url.toString(),
  });
  return response;
};

export { getPokemons };
