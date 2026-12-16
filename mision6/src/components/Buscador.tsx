"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { Pelicula } from "@/data/peliculas";

export default function Buscador() {
  const [peliculas, setPeliculas] = useState<Pelicula[]>([]);
  const [texto, setTexto] = useState("");

  useEffect(() => {
    fetch("/api/peliculas")
      .then((res) => res.json())
      .then((data) => setPeliculas(data));
  }, []);

  const filtradas = peliculas.filter((p) =>
    p.titulo.toLowerCase().includes(texto.toLowerCase())
  );

  return (
    <div className="mt-4">
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Buscar película..."
        className="w-full rounded border px-2 py-1"
      />
      <ul className="mt-4 space-y-2">
        {filtradas.map((p) => (
          <li key={p.id}>
            <Link href={`/peliculas/${p.id}`} className="hover:underline">
              {p.titulo} ({p.anio})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}