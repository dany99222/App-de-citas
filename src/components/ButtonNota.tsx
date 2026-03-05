"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/src/components/ui/dialog";
import FormNota from "./FormNota";

type Props = {
  id: number;
  status: string;
};

export default function BtnAgregarNota({ id, status }: Props) {
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <button
        onClick={() => setAbierto(true)}
        disabled={status === "finished"}
        className="bg-green-600 w-56 hover:bg-green-500 transition-colors cursor-pointer rounded-sm text-white py-2 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Agregar Nota
      </button>

      <Dialog open={abierto} onOpenChange={setAbierto}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ingrese la nota</DialogTitle>
            <DialogDescription>
              La nota quedará guardada con la fecha de hoy.
            </DialogDescription>
          </DialogHeader>

          {/* 👇 le pasa el id y la función para cerrar */}
          <FormNota
            appointmentId={id}
            onSuccess={() => {
              setAbierto(false);
              router.refresh(); //  refresca para ver la nota nueva
            }}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
