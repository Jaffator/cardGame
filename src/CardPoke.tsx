import { Card, CardContent, CardFooter } from "./components/ui/card";

export type Pokemon = {
  name: string;
  image: string;
};

type PokemonCardProp = {
  pokemon: Pokemon;
  dataOnChange: (name: string) => void;
};

export default function CardPoke({ pokemon, dataOnChange }: PokemonCardProp) {
  function capitFirstLetter(str: string) {
    const letter = str[0].toUpperCase();
    return letter + str.slice(1);
  }
  return (
    <>
      <Card
        className="bg-blue-950 border-0 w-64 h-64 m-5 transition-all duration-300 ease-out shadow-md hover:shadow-2xl hover:shadow-emerald-500/50 cursor-pointer"
        onClick={() => dataOnChange(pokemon.name)}
      >
        <CardContent className="flex justify-center">
          <img src={pokemon.image} className="w-40"></img>
        </CardContent>
        <CardFooter className="text-sm font-medium flex justify-center">{capitFirstLetter(pokemon.name)}</CardFooter>
      </Card>
    </>
  );
}
