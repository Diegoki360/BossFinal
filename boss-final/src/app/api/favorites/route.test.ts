import { describe, it, expect, beforeEach } from "vitest"
import { GET, POST } from "./route"

const almacen = globalThis as typeof globalThis & {
    favoritos?: { name: string }[]
}

function crearPeticion(name: unknown) {
    return new Request("http://localhost/api/favoritos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
    })
}

describe("API de favoritos", () => {

    beforeEach(() => {
        almacen.favoritos?.splice(0)
    })

    it("devuelve una lista inicialmente vacía", async () => {
        const response = GET()

        expect(response.status).toBe(200)
        expect(await response.json()).toEqual([])
    })

    it("añade correctamente un Pokémon", async () => {
        const response = await POST(crearPeticion("pikachu"))

        expect(response.status).toBe(201)
        expect(await GET().json()).toEqual([
            { name: "pikachu" }
        ])
    })

    it("rechaza Pokémon duplicados", async () => {
        await POST(crearPeticion("pikachu"))

        const response = await POST(crearPeticion("pikachu"))

        expect(response.status).toBe(409)
        expect(await GET().json()).toHaveLength(1)
    })

    it("rechaza nombres vacíos", async () => {
        const response = await POST(crearPeticion(""))

        expect(response.status).toBe(400)
        expect(await GET().json()).toEqual([])
    })

    it("rechaza nombres que no sean strings", async () => {
        const response = await POST(crearPeticion(123))

        expect(response.status).toBe(400)
        expect(await GET().json()).toEqual([])
    })

})