// app/api/nota/route.ts
import prisma from "@/lib/prisma";
import { notaSchema } from "@/src/validations/noteOfApointment";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const result = notaSchema.safeParse(body);

  if (!result.success) {
  return NextResponse.json(
    { errors: result.error.issues },
    { status: 400 }
  );
}

  const nota = await prisma.nota.create({
    data: {
      contenido: result.data.contenido,
      appointmentId: result.data.appointmentId,
    },
  });

  return NextResponse.json({ message: "Nota agregada", nota }, { status: 201 });
}