import type { State } from "./state.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a pokemon name");
    return;
  }

  const name = args[0]!;

  console.log(`Throwing a Pokeball at ${name}...`);

  try {
    const pokemon = await state.pokeapi.fetchPokemon(name);

    const chance = Math.random() * pokemon.base_experience;

    if (chance < 50) {
      console.log(`${name} was caught!`);

      state.pokedex[name] = pokemon;
    } else {
      console.log(`${name} escaped!`);
    }
  } catch (err) {
    console.log("Error:", err);
  }
}