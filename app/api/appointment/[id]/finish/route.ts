import prisma from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { NextRequest, NextResponse } from "next/server"
import { headers } from "next/headers"

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({
    headers: await headers()
  })
  if (!session) return NextResponse.json({ message: "No autorizado" }, { status: 401 })

  const id = +(await params).id

  const appointment = await prisma.appointment.update({
    where: {
      id,
      userId: session.user.id // ← solo puede finalizar sus propias citas
    },
    data: { status: "finished" },
  })

  return NextResponse.json({ appointment }, { status: 200 })
}