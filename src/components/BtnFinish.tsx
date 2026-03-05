"use client";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function BtnFinalizar({ id }: { id: number }) {
  const router = useRouter();

  const handleFinish = async () => {
    await fetch(`/api/appointment/${id}/finish`, { method: "PATCH" });
    router.refresh();
    toast.success("Finalizado Correctamente")
  };

  return (
    <button
      onClick={handleFinish}
      className="bg-red-600 hover:bg-red-500 transition-colors rounded-sm text-white py-2 px-4 cursor-pointer"
    >
      Finalizar
    </button>
  );
}