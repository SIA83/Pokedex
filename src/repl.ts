import type { State } from "./state.js";

function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

export function startREPL(state: State) {
  const rl = state.rl;

  rl.prompt();

  rl.on("line", async (line: string) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = words[0]!;
    const args = words.slice(1);

    const command = state.commands[commandName];

    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (err) {
      console.log("Error executing command:", err);
    }

    rl.prompt();
  });
}

export { cleanInput };