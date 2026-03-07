import prisma from "@/lib/prisma"
import TarjetaVer from "@/src/components/TarjetaVer"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export default async function page({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (!session) redirect("/login")

  const id = +(await params).id
  const usuario = await prisma.appointment.findUnique({
    where: {
      id,
      userId: session.user.id // ← solo puede ver sus propias citas
    }
  })

  if (!usuario) return <div>Cita no encontrada</div>

  return (
    <div className="max-w-4xl mx-auto bg-neutral-500">
      <h2 className="text-slate-300 text-center font-bold text-4xl py-5">Informacion de cita</h2>
      <TarjetaVer usuario={usuario} />
    </div>
  )
}