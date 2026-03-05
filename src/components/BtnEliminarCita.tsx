"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { toast } from "react-toastify";

export default function BtnEliminar({ id }: { id: number }) {
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);

 const handleDelete = async () => {
  const res = await fetch(`/api/appointment/${id}`, { method: "DELETE" });
  const data = await res.json();

  if (res.ok) {
    toast.success(data.message ?? "Cita eliminada");
  } else {
    toast.error(data.message ?? "Error al eliminar");
  }

  setAbierto(false);
  router.refresh();
};
  return (
    <>
      {/* Botón que abre el modal */}
      <button
        onClick={() => setAbierto(true)}
        className="bg-red-600 hover:bg-red-500 transition-colors cursor-pointer rounded-sm text-white py-2 px-4"
      >
        Eliminar
      </button>

      {/* Modal de confirmación */}
      <Dialog open={abierto} onOpenChange={setAbierto}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Eliminar cita?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button variant="outline" onClick={() => setAbierto(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Sí, eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
