"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

type Favorito = {
    name: string
}

export default function FavoritosPage() {

    const [favoritos, setFavoritos] = useState<Favorito[]>([])
    const [mensaje, setMensaje] = useState("Cargando...")

    useEffect(() => {

        async function cargarFavoritos() {
            try {
                const response = await fetch("/api/favorites")

                if (!response.ok) {
                    throw new Error("Error al cargar favoritos")
                }

                const datos = await response.json()

                setFavoritos(datos)
                setMensaje("")
            } catch {
                setMensaje("Error al cargar favoritos")
            }
        }

        cargarFavoritos()

    }, [])

    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold mb-6">
                Mis favoritos
            </h1>

            <p>{mensaje}</p>

            {favoritos.length === 0 && mensaje === "" && (
                <p>Todavía no tienes favoritos.</p>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {favoritos.map(p => (
                    <Link
                        key={p.name}
                        href={`/pokemon/${p.name}`}
                        className="border rounded-lg p-4 capitalize hover:bg-red-100"
                    >
                        {p.name}
                    </Link>
                ))}
            </div>
        </main>
    )
}