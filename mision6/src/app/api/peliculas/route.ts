import { NextResponse } from "next/server";
import { peliculas } from "@/data/peliculas";

export async function GET() {
  return NextResponse.json(peliculas);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.titulo) {
    return NextResponse.json(
      { error: "El título es obligatorio" },
      { status: 400 }
    );
  }

  const nueva = {
    id: String(peliculas.length + 1),
    titulo: body.titulo,
    anio: Number(body.anio) || 0,
    director: body.director ?? "Desconocido",
  };
  peliculas.push(nueva);

  return NextResponse.json(nueva, { status: 201 });
}