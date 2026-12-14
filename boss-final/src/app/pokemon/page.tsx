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

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {pokemon.map(p => (
                    <div
                        key={p.name}
                        className="border rounded-lg p-4"
                    >
                        <Link
                            href={`/pokemon/${p.name}`}
                            className="capitalize font-bold hover:text-red-600"
                        >
                            {p.name}
                        </Link>

                        <BotonFavorito name={p.name} />
                    </div>
                ))}
            </div>
        </main>
    )
}