"use client";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  ShemaInputsClients,
  typeInputsClients,
} from "../validations/appointmentsForm";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function FormAppointment() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(ShemaInputsClients),
    defaultValues: {
      gender: "" as "female" | "male" | "other",
    },
  });

  const onSubmit: SubmitHandler<typeInputsClients> = async (data) => {
    const res = await fetch("/api/appointment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    console.log(res);
    if (res.ok) {
      toast.success("Creato correctamente");
      reset();
      router.refresh();
    } else {
      toast.error("Error al ingresar registro");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-3xl mx-auto bg-neutral-200 p-8 rounded"
    >
      <fieldset>
        <legend className="text-3xl font-bold m-2">Informacion de cita</legend>
        <div className="flex flex-col gap-3">
          <label htmlFor="name">Nombre</label>
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
          <input
            className="p-2 rounded-sm bg-white"
            type="text"
            {...register("name")}
            placeholder="Ex: Luis"
            id="name"
          />
          <label htmlFor="direction">Direccion</label>
          {errors.direction && (
            <p className="text-red-500">{errors.direction?.message}</p>
          )}
          <input
            className="p-2 rounded-sm bg-white"
            type="text"
            {...register("direction")}
            placeholder="Ex: Luis"
            id="direction"
          />
          <label htmlFor="cita">Fecha</label>
          {errors.cita && (
            <p className="text-red-500">{errors.cita?.message}</p>
          )}
          <input
            className="p-2 rounded-sm bg-white"
            type="datetime-local"
            {...register("cita")}
            id="cita"
          />
          <label htmlFor="description">Descripción</label>
          <textarea
            className="p-2 rounded-sm bg-white"
            {...register("description")}
            placeholder="Describe los síntomas..."
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
          <label htmlFor="cita">Genero</label>
          <select {...register("gender")} className="p-2 bg-white">
            <option value="" disabled>
              -- Selecciona una opción --
            </option>
            <option value="female">Mujer</option>
            <option value="male">Hombre</option>
            <option value="other">Otro</option>
          </select>
        </div>
      </fieldset>
      <button
          disabled={isSubmitting}
        className="w-full mt-5 cursor-pointer bg-green-600 p-2 text-white font-bold uppercase hover:opacity-90 transition-colors rounded disabled:opacity-50 disabled:cursor-not-allowed"
        type="submit"
      >
        Enviar
      </button>
    </form>
  );
}
