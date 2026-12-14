export default function PokemonLayout({
    children
}: {
    children: React.ReactNode
}) {
    return (
        <section>
            <header className="bg-red-100 p-4 text-red-800">
                Enciclopedia Pokémon
            </header>

            {children}
        </section>
    )
}