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
            <h1 className="text-4xl font-bold capitalize">
                {pokemon.name}
            </h1>

            <img
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
                className="w-48"
            />

            <p>Altura: {pokemon.height / 10} m</p>
            <p>Peso: {pokemon.weight / 10} kg</p>
            <p>Experiencia: {pokemon.base_experience}</p>
        </main>
    )
}