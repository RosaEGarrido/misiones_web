export default function peliculasLayout({
    children,
    }: {
        children: React.ReactNode;
    }) {
        return(
            <section className="p-8">
                <h1 className="text-2xl font-bold">Películas</h1>
                {children}
            </section>
        );
    }