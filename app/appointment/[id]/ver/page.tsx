import prisma from "@/lib/prisma";

import TarjetaVer from "@/src/components/TarjetaVer";


export default async function page({ params }: { params: Promise<{ id: string }> }) {
      const id = +(await params).id
    const usuario = await prisma.appointment.findUnique({ where: { id } });

    if (!usuario) return <div>Cita no encontrada</div>;

  return (
    <div className="max-w-4xl mx-auto bg-neutral-500">
        <h2 className="text-slate-300 text-center font-bold text-4xl py-5">Informacion de cita</h2>
        <TarjetaVer usuario={usuario} />
        
    </div>
  )
}
