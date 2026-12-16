import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { peliculas } from "@/data/peliculas";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const pelicula = peliculas.find((p) => p.id === id);
  return { title: pelicula ? pelicula.titulo : "No encontrada" };
}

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
    <article className="mt-4 rounded-lg border p-6 shadow-sm">
      <h2 className="text-xl font-semibold">{pelicula.titulo}</h2>
      <p className="mt-2">Año: {pelicula.anio}</p>
      <p>Director: {pelicula.director}</p>
      <Link href="/peliculas" className="mt-4 inline-block underline">
        Volver
      </Link>
    </article>
  );
}