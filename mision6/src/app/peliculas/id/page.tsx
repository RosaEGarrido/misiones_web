import Link from "next/link";
import { notFound } from "next/navigation";
import { peliculas } from "@/data/peliculas";

export default async function PeliculaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pelicula = peliculas.find((p) => p.id === id);

  if (!pelicula) {
    notFound();
  }

  return (
    <article>
      <h2>{pelicula.titulo}</h2>
      <p>...año...</p>
      <p>...director...</p>
      <Link href="/peliculas">Volver</Link>
    </article>
  );
}