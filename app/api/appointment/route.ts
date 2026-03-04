import prisma from "@/lib/prisma";
import { ShemaInputsClients } from "@/src/validations/appointmentsForm";
import { NextRequest, NextResponse } from "next/server";

// Crear Cita 
export async function POST(req: NextRequest) {
  const body = await req.json();

  const parsed = ShemaInputsClients.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ errors: parsed.error.issues }, { status: 400 });
  }

  const appointment = await prisma.appointment.create({
    data: {
      ...parsed.data,
      cita: new Date(parsed.data.cita),
    },
  });

  return NextResponse.json({ appointment }, { status: 201 });
}

