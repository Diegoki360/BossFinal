import Link from "next/link"

export default function NotFound() {
    return (
        <main className="p-8 text-center">
            <h1 className="text-4xl font-bold">
                Pokémon no encontrado
            </h1>

            <p className="my-4">
                Este Pokémon no existe.
            </p>

            <Link href="/pokemon" className="text-red-600 underline">
                Volver al catálogo
            </Link>
        </main>
    )
}