import prisma from "@/lib/prisma";
import { EyeIcon, PencilIcon, TrashIcon } from "@heroicons/react/16/solid";
import { DateRes } from "../utils/fecha";
import Heading from "./Heading";
import { CheckBadgeIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

export default async function TablaCilients() {
const today = new Date();
today.setHours(0, 0, 0, 0);

const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
//citas de hoy
 const appointments = await prisma.appointment.findMany({
  where: {
    cita: {
      gte: today,
      lt: tomorrow,
    },
    status: "pending" 
  },
});
if(appointments.length === 0) return <p className="text-center text-white text-4xl">No hay Citas Hoy </p>
  return (
    <section className="mt-5 mx-auto">
      <Heading>Citas Hoy</Heading>
      <div className="block w-full  gap-2 justify-center items-center my-5 ">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="w-full flex flex-row justify-between items-center bg-slate-300 font-bold text-slate-800 gap-2 p-5"
          >
            <h3 className="text-lg">{appointment.name}</h3>
            <p className="text-sm text-slate-600">{DateRes(appointment.cita)}</p>
            <p className="text-sm text-slate-600 bg-amber-300 p-2 rounded-2xl">{appointment.gender}</p>
            <div className="flex flex-row gap-1 lg:gap-2">
              <Link className="inline" href={`/appointment/${appointment.id}/ver`}>
                {" "}
                <PencilIcon className="w-6 text-blue-500" />{" "}
              </Link>
              <button>
                {" "}
                <TrashIcon className="w-6 text-red-500" />{" "}
              </button>
              <button>
                {" "}
                <EyeIcon className="w-6 text-amber-600" />{" "}
              </button>
              <button>
                {" "}
                <CheckBadgeIcon className="w-6 text-cyan-700" />{" "}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
