import prisma from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { notaSchema } from "@/src/validations/noteOfApointment"
import { NextResponse } from "next/server"
import { headers } from "next/headers"

export async function POST(req: Request) {
  const session = await auth.api.getSession({
    headers: await headers()
  })
  if (!session) return NextResponse.json({ message: "No autorizado" }, { status: 401 })

  const body = await req.json()
  const result = notaSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json({ errors: result.error.issues }, { status: 400 })
  }

  // verificar que la cita pertenece al usuario
  const appointment = await prisma.appointment.findUnique({
    where: {
      id: result.data.appointmentId,
      userId: session.user.id // ← no puede agregar notas a citas ajenas
    }
  })

  if (!appointment) return NextResponse.json({ message: "No autorizado" }, { status: 401 })

  const nota = await prisma.nota.create({
    data: {
      contenido: result.data.contenido,
      appointmentId: result.data.appointmentId,
    },
  })

  return NextResponse.json({ message: "Nota agregada", nota }, { status: 201 })
}