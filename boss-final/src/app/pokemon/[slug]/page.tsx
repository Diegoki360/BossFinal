import { notFound } from "next/navigation"

type Props = {
    params: Promise<{ slug: string }>
}

export default async function PokemonDetail(props: Props) {

    const datos = await props.params
    const slug = datos.slug

    const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${slug}`
    )

    if (response.status === 404) {
        notFound()
    }

    if (!response.ok) {
        throw new Error("Error al obtener el Pokémon")
    }

    const pokemon = await response.json()

    return (
        <main className="p-8">

            <div className="bg-white rounded-xl shadow-md p-8 max-w-lg mx-auto text-center">

                <h1 className="text-4xl font-bold capitalize text-primary">
                    {pokemon.name}
                </h1>

                <img
                    src={pokemon.sprites.front_default}
                    alt={pokemon.name}
                    className="w-56 h-56 mx-auto"
                />

                <div className="bg-gray-100 rounded-lg p-4 space-y-3">
                    <p>Altura: {pokemon.height / 10} m</p>
                    <p>Peso: {pokemon.weight / 10} kg</p>
                    <p>Experiencia: {pokemon.base_experience}</p>
                </div>

            </div>

        </main>
    )
}