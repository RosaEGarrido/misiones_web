import { NextResponse } from "next/server";
import { peliculas } from "@/data/peliculas";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const pelicula = peliculas.find((p) => p.id === id);

  if (!pelicula) {
    return NextResponse.json(
      { error: "Película no encontrada" },
      { status: 404 }
    );
  }

  return NextResponse.json(pelicula);
}