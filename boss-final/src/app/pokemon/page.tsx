import Link from "next/link"
import BotonFavorito from "@/components/BotonFavorito"

type Pokemon = {
    name: string
    url: string
}

export default async function PokemonPage() {

    const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20"
    )

    if (!response.ok) {
        throw new Error("Error al obtener los Pokémon")
    }

    const data = await response.json()
    const pokemon: Pokemon[] = data.results

    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold mb-6">
                Catálogo Pokémon
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
                {pokemon.map(p => (
                    <div
                        key={p.name}
                        className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-md hover:shadow-lg"
                    >
                        <Link href={`/pokemon/${p.name}`}>

                            <img
                                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.url.split("/")[6]}.png`}
                                alt={p.name}
                                className="w-32 h-32 mx-auto"
                            />

                            <h2 className="capitalize text-xl font-bold mb-4">
                                {p.name}
                            </h2>

                        </Link>

                        <BotonFavorito name={p.name} />
                    </div>
                ))}
            </div>
        </main>
    )
}