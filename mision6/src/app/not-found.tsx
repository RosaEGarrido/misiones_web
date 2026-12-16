import Link from "next/link";

export default function NotFound(){
    return(
        <main className="p-8">
      <h2 className="text-xl font-bold">Página no encontrada</h2>
      <p className="mt-2">La película que buscas no existe.</p>
      <Link href="/" className="mt-4 inline-block underline">
        Volver al inicio
      </Link>
    </main>
    );
}