import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const id = +(await params).id;

  const appointment = await prisma.appointment.update({
    where: { id },
    data: { status: "finished" },
  });

  return NextResponse.json({ appointment }, { status: 200 });
}