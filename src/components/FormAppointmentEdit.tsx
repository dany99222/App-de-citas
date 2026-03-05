"use client";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  ShemaInputsClients,
  typeInputsClients,
} from "../validations/appointmentsForm";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { Appointment } from "../generated/prisma/client";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/16/solid";

type FormAppointmentEditProps = {
  usuario: Appointment;
};
type ResponseAPI = {
  message?: string;
  appointment?: Appointment;
  errors?: unknown;
};

export default function FormAppointment({ usuario }: FormAppointmentEditProps) {
  const formatDateForInput = (date: Date) => {
    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 16);
  };

  const initialValues: typeInputsClients = {
    name: usuario.name,
    direction: usuario.direction,
    cita: formatDateForInput(usuario.cita), // ✅ respeta la zona horaria
    gender: usuario.gender as "female" | "male" | "other",
    description: usuario.description ?? "",
  };
  const router = useRouter();
  const {
    register,
    handleSubmit,

    formState: { errors, isSubmitting },
  } = useForm<typeInputsClients>({
    resolver: zodResolver(ShemaInputsClients),
    defaultValues: initialValues,
  });

  const onSubmit: SubmitHandler<typeInputsClients> = async (data) => {
    const res = await fetch(`/api/appointment/${usuario.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      const data: ResponseAPI = await res.json();
      toast.success(data.message ?? "Actualizado correctamente");
      router.push('/appointment');
    } else {
      toast.error("Error al ingresar registro");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-3xl mx-auto bg-neutral-200 p-8 rounded"
    >
      <Link
        href="/appointment"
        className="inline-flex items-center justify-center px-4 py-1 bg-sky-700 rounded-lg hover:bg-sky-800 transition"
      >
        <ArrowLeftIcon className="w-8 h-8 text-white" />
      </Link>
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
        {isSubmitting ? "Guardando..." : "Editar"}
      </button>
    </form>
  );
}
