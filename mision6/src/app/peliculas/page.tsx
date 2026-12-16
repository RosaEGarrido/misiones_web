import Link from "next/link";
import { peliculas } from "@/data/peliculas";

export default function PeliculasPage() {
  return (
    <ul>
      {peliculas.map((p) => (
        <li key={p.id}>
          <Link href={`/peliculas/${p.id}`}>
            {p.titulo} ({p.anio})
          </Link>
        </li>
      ))}
    </ul>
  );
}