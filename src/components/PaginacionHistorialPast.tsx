// components/Paginacion.tsx
import Link from "next/link";

type Props = {
  page: number;
  totalPages: number;
};

export default function Paginacion({ page, totalPages }: Props) {
  return (
    <div className="flex items-center gap-4 justify-center p-4">

      {/* Botón anterior */}
      {page > 1 ? (
        <Link href={`?page=${page - 1}`} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
          ← Anterior
        </Link>
      ) : (
        <span className="px-4 py-2 text-gray-400 cursor-not-allowed">← Anterior</span>
      )}

      {/* Info */}
      <span className="text-sm text-gray-600">
        Página {page} de {totalPages}
      </span>

      {/* Botón siguiente */}
      {page < totalPages ? (
        <Link href={`?page=${page + 1}`} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
          Siguiente →
        </Link>
      ) : (
        <span className="px-4 py-2 text-gray-400 cursor-not-allowed">Siguiente →</span>
      )}

    </div>
  );
}
