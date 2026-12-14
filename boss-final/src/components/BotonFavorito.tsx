"use client"

import { useState } from "react"

type Props = {
    name: string
}

export default function BotonFavorito(props: Props) {

    const [mensaje, setMensaje] = useState("")

    async function añadirFavorito() {

        try {
            const response = await fetch("/api/favorites", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: props.name
                })
            })

            if (response.ok) {
                setMensaje("¡Añadido!")
            } else {
                const datos = await response.json()
                setMensaje(datos.error)
            }
        } catch {
            setMensaje("Error de conexión")
        }
    }

    return (
        <div>
            <button
                onClick={añadirFavorito}
                className="bg-red-600 text-white p-2 rounded-lg cursor-pointer"
            >
                Añadir a favoritos
            </button>

            <p className="text-sm">{mensaje}</p>
        </div>
    )
}