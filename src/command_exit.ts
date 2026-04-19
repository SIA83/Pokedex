import type {State} from "./state.js";

export function commandExit(state: State): Promise<void> {
  console.log("Closing the Pokedex... Goodbye!");
  state.rl.close();
  return process.exit(0);
}