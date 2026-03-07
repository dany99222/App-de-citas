import prisma from "@/lib/prisma";
import { DateRes } from "../utils/fecha";
import Link from "next/link";
import BtnEliminarCita from "./BtnEliminarCita";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function TablaCilients() {
   // 1. Obtener sesión
  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (!session) return null

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const appointments = await prisma.appointment.findMany({
    where: {
      userId: session.user.id, 
      cita: { gte: today, lt: tomorrow },
      status: "pending",
    },
    orderBy: { cita: "asc" },
  });

  if (appointments.length === 0)
    return (
      <p className="text-center text-white text-4xl">
        No hay Citas Hoy
      </p>
    );

  return (
    <section className="mt-5 mx-auto">
      <h2 className="text-3xl text-white font-bold text-center">
        Citas Hoy
      </h2>
      <div className="w-full gap-2 justify-center items-center my-5 max-h-96 overflow-y-auto relative">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="w-full flex flex-col lg:flex-row justify-between items-center bg-slate-300 hover:bg-slate-200 transition-colors font-bold text-slate-800 gap-2 p-5"
          >
            <h3 className="text-lg">{appointment.name}</h3>
            <p className="text-sm text-slate-600">{DateRes(appointment.cita)}</p>
            <div className="flex flex-row items-center gap-1 lg:gap-2 border border-slate-200 p-2">
              <Link
                className="bg-sky-800 rounded hover:bg-sky-600 transition-colors text-white py-2 px-5"
                href={`/appointment/${appointment.id}/ver`}
              >
                Ver
              </Link>
              {/* Boton para el modal  */}
              <BtnEliminarCita id={appointment.id} />
              <Link
                className="rounded bg-amber-600 hover:bg-amber-500 text-white py-2 px-3"
                href={`/appointment/${appointment.id}/edit`}
              >
                Editar
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
