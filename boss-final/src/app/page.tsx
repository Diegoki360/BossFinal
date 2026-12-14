import Link from "next/link"

export default function Home() {
    return (
        <main className="flex flex-col items-center text-center p-16 gap-6">

            <h1 className="text-6xl font-bold text-primary">
                Pokédex
            </h1>

            <p className="text-xl">
                Descubre Pokémon y guarda tus favoritos.
            </p>

            <Link
                href="/pokemon"
                className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-red-700"
            >
                Explorar Pokémon
            </Link>

        </main>
    )
}