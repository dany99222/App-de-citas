import prisma from "@/lib/prisma"
import FormAppointmentEdit from "@/src/components/FormAppointmentEdit"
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
      userId: session.user.id // ← solo puede editar sus propias citas
    }
  })

  if (!usuario) return <p>Cita no encontrada</p>

  return (
    <div>
      <FormAppointmentEdit usuario={usuario} />
    </div>
  )
}