import prisma from "@/lib/prisma";
import { ShemaInputsClients } from "@/src/validations/appointmentsForm";
import { NextRequest, NextResponse } from "next/server";

import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export async function POST(req: NextRequest) {
  // 1. Obtener sesión
  const session = await auth.api.getSession({
    headers: await headers()
  })

  // 2. Verificar que hay sesión
  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const body = await req.json()
  const parsed = ShemaInputsClients.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ errors: parsed.error.issues }, { status: 400 })
  }

  const appointment = await prisma.appointment.create({
    data: {
      ...parsed.data,
      cita: new Date(parsed.data.cita),
      userId: session.user.id, // ← agregar userId
    },
  })

  return NextResponse.json({ appointment }, { status: 201 })
}