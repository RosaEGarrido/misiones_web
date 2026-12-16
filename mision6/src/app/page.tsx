import Link from "next/link";

export default function Home() {
  return(
    <main className="p-8">
      <h1 className="text-2x1 font-bold">CineApp</h1>
      <p className="mt-2">Catálogo de películas</p>
      <Link href="/peliculas" className="mt-4 inline-block underline">
        Ver películas
      </Link>
    </main>
  );
}

