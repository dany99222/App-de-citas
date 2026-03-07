import prisma from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { DateRes } from "../utils/fecha"

export default async function ListadoNotas({ id }: { id: number }) {
  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (!session) return null

  const notas = await prisma.nota.findMany({
    where: {
      appointmentId: id,
      appointment: {
        userId: session.user.id // ← solo notas de citas del usuario
      }
    },
    orderBy: { createdAt: "desc" },
  })

  if (notas.length === 0) return <p className="text-neutral-400 text-center">Sin notas</p>

  return (
    <div className="flex flex-col gap-2 mt-4">
      {notas.map((nota) => (
        <div key={nota.id} className="bg-neutral-800 p-3 rounded-md">
          <p className="text-white text-sm">{nota.contenido}</p>
          <p className="text-neutral-400 text-xs mt-1">{DateRes(nota.createdAt)}</p>
        </div>
      ))}
    </div>
  )
}