"use client"

export default function ErrorPage() {
    return (
        <main className="p-8 text-center">
            <h1 className="text-4xl font-bold text-red-600">
                Ha ocurrido un error
            </h1>

            <p className="my-4">
                No se han podido cargar los Pokémon.
            </p>

            <button
                onClick={() => window.location.reload()}
                className="bg-red-600 text-white p-3 rounded-lg"
            >
                Reintentar
            </button>
        </main>
    )
}