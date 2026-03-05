

// components/FormNota.tsx
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { notaSchema, NotaForm } from "@/src/validations/noteOfApointment";
import { toast } from "react-toastify";

type Props = {
  appointmentId: number;
  onSuccess: () => void;
};

export default function FormNota({ appointmentId, onSuccess }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NotaForm>({
    resolver: zodResolver(notaSchema),
    defaultValues: {
      appointmentId, //  ya viene del padre, el usuario no lo ve
    },
  });

  const onSubmit = async (data: NotaForm) => {
    const res = await fetch("/api/note", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const json = await res.json();

    if (res.ok) {
      toast.success(json.message ?? "Nota agregada");
      reset();
      onSuccess(); //  cierra el modal
    } else {
      toast.error(json.errors?.[0]?.message ?? "Error al agregar nota");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <textarea
        {...register("contenido")}
        placeholder="Escribe la nota..."
        className="w-full p-3 border border-gray-300 rounded-md resize-none h-32"
      />
      {errors.contenido && (
        <p className="text-red-500 text-sm">{errors.contenido.message}</p>
      )}

      <button
        type="submit"
        className="bg-green-600 cursor-pointer hover:bg-green-500 text-white py-2 px-4 rounded"
      >
        Agregar Nota
      </button>
    </form>
  );
}