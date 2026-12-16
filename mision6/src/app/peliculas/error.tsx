"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold text-red-600">Algo ha fallado</h2>
      <button onClick={reset} className="mt-2 underline">
        Reintentar
      </button>
    </div>
  );
}