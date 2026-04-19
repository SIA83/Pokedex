# 🧭 Pokedex CLI

A command-line Pokedex built with TypeScript and Node.js using the PokeAPI.

## 🚀 Features

* Interactive REPL interface
* Explore Pokémon locations
* Catch Pokémon with probability mechanics
* Inspect caught Pokémon
* Persistent in-memory Pokedex
* API response caching for performance

## 🛠️ Tech Stack

* TypeScript
* Node.js
* PokeAPI
* Vitest (for testing)

## 🎮 Commands

```bash
map                      # List locations
explore <area>           # Show Pokémon in area
catch <pokemon>          # Try to catch Pokémon
inspect <pokemon>        # Show details (if caught)
pokedex                  # List caught Pokémon
exit                     # Exit the app
```

## ⚡ Example

```bash
Pokedex > catch pikachu
Throwing a Pokeball at pikachu...
pikachu was caught!

Pokedex > inspect pikachu
Name: pikachu
Height: 4
Weight: 60
...
```

## 🧠 Future Improvements

* Save/load Pokedex to disk
* Pokémon battles
* Evolution system
* Different Pokeballs
* Random encounters

## 📚 API

https://pokeapi.co/
