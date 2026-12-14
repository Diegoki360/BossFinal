import { NextResponse } from "next/server"

type Favorito = {
    name: string
}

const almacen = globalThis as typeof globalThis & {
    favoritos?: Favorito[]
}

const favoritos = almacen.favoritos ??= []

export function GET() {
    return NextResponse.json(favoritos)
}

export async function POST(request: Request) {

    const datos = await request.json().catch(() => null)

    if (!datos || typeof datos.name !== "string" || !datos.name.trim()) {
        return NextResponse.json(
            { error: "Nombre incorrecto" },
            { status: 400 }
        )
    }

    if (favoritos.some(p => p.name === datos.name)) {
        return NextResponse.json(
            { error: "Ya está en favoritos" },
            { status: 409 }
        )
    }

    const nuevo = {
        name: datos.name
    }

    favoritos.push(nuevo)

    return NextResponse.json(nuevo, { status: 201 })
}