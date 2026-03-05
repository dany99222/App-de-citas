"use client";
import { useRouter } from "next/navigation";

export default function BtnEliminar({ id }: { id: number }) {
  const router = useRouter();

  const handleDelete = async () => {
    await fetch(`/api/appointment/${id}`, { method: "DELETE" });
    router.refresh();
  };

  return (
    <button
      onClick={handleDelete}
      className="bg-red-600 hover:bg-red-500 transition-colors cursor-pointer rounded-sm text-white py-2 px-4"
    >
      Eliminar
    </button>
  );
}