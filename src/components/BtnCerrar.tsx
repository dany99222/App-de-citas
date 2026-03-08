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
import { signOut } from "@/lib/auth-client";
import { XMarkIcon } from "@heroicons/react/16/solid";


export default function BtnEliminar() {
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);

const handleDelete = async () => {
  await signOut({
    fetchOptions: {
      onSuccess: () => {
        toast.success("Sesión cerrada")
        router.push("/login")
      },
      onError: () => {
        toast.error("Error al cerrar sesión")
      }
    }
  })
  setAbierto(false)
}
  return (
    <>
      {/* Botón que abre el modal */}
      <button
        onClick={() => setAbierto(true)}
        className="bg-red-400 hover:bg-red-300 transition-colors cursor-pointer rounded-sm text-white py-2 px-4 lg:flex lg:flex-row"
      >
        <XMarkIcon className="w-6" />
        <span className="lg:block hidden">Cerrar Sesion</span>
        
      </button>

      {/* Modal de confirmación */}
      <Dialog open={abierto} onOpenChange={setAbierto}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Cerar Sesion?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button variant="outline" onClick={() => setAbierto(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Sí, cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
