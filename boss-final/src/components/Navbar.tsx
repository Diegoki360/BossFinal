import Link from "next/link"

export default function Navbar() {
    return (
        <nav className="bg-red-600 text-white p-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold">
                Pokédex
            </Link>

            <div className="flex gap-6">
                <Link href="/">Inicio</Link>
                <Link href="/pokemon">Pokémon</Link>
                <Link href="/favorites">Favoritos</Link>
            </div>
        </nav>
    )
}