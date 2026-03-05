import prisma from "@/lib/prisma";
import { ShemaInputsClients } from "@/src/validations/appointmentsForm";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const id = +(await params).id;
    await prisma.appointment.delete({ where: { id } });
    return NextResponse.json({ message: "Cita eliminada" }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Error al eliminar" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const id = +(await params).id;
    const body = await req.json();

    const parsed = ShemaInputsClients.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { errors: parsed.error.issues },
        { status: 400 },
      );
    }

    const { name, direction, cita, gender, description } = parsed.data;

    const appointment = await prisma.appointment.update({
      where: { id },
      data: {
        name,
        direction,
        cita: new Date(cita),
        gender,
        description,
      },
    });

return NextResponse.json({ appointment, message: "Cita actualizada correctamente" }, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: "Error al actualizar" },
      { status: 500 },
    );
  }
}
