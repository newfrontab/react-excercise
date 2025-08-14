/**
 * README:
 * This is a manual data stump,
 * Usual case is to generate types based on API schema. Either by something like Codegen or Zod.
 **/

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
}
