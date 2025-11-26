import CardPoke from "./CardPoke";
import { useEffect, useState } from "react";
import type { Pokemon } from "./CardPoke";

type PokeApi = {
  url: string;
};

function App() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [shufflePokemon, setShufflePokemon] = useState<Pokemon[]>([]);
  const [selectPokemon, setSelectPokemon] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [bestScore, setbestScore] = useState(0);

  function randomPickImages(numberOfCards: number, selectPoke: Pokemon[]) {
    const rndPokemon: Pokemon[] = [];
    for (let i = 0; i < numberOfCards; i++) {
      const rndIndex = Math.floor(Math.random() * selectPoke.length);
      rndPokemon.push(selectPoke[rndIndex]);
    }
    setShufflePokemon(rndPokemon);
  }

  function handleClick(name: string) {
    if (selectPokemon.includes(name)) {
      if (bestScore < score) setbestScore(score);
      setScore(0);
      setSelectPokemon([]);
    } else {
      setScore(score + 1);
      setSelectPokemon([...selectPokemon, name]);
    }
    randomPickImages(8, pokemon);
  }

  // Načti pokémony jednou při startu
  useEffect(() => {
    async function getPokemon() {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
      const data = await response.json();

      const list = await Promise.all(
        data.results.map(async (pokemon: PokeApi) => {
          const response = await fetch(pokemon.url);
          const detail = await response.json();
          return {
            name: detail.name,
            image: detail.sprites.front_default,
          };
        })
      );
      setPokemon(list);
      randomPickImages(8, list);
    }
    getPokemon();
  }, []);

  return (
    <>
      <div className="min-h-screen flex gap-2 flex-col justify-center items-center">
        <div className="max-w-[1200px] w-full flex flex-col gap-2">
          <div className="self-end mr-7 font-light text-md">Score: {score}</div>
          <div className="self-end mr-7 font-light text-md">Best: {bestScore}</div>
          <div className="flex flex-wrap justify-center">
            {shufflePokemon.map((pokemon, index) => (
              <CardPoke key={index} pokemon={pokemon} dataOnChange={handleClick} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
