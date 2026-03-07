import prisma from "@/lib/prisma"
import Paginacion from "@/src/components/PaginacionHistorialPast"
import TableHostorialPast from "@/src/components/TableHostoriaPast"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import z from "zod"

// validamos que el params sea un numero
const searchParamsSchema = z.object({
  page: z.coerce.number().min(1).default(1),
})

const LIMIT = 4

export default async function HistorialPasado({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (!session) redirect("/login")

  const params = searchParamsSchema.safeParse(await searchParams) //Extraemos el nombre del param y el valor => {page: 1}
  const page = params.success ? params.data.page : 1 //Extraemos el valor unicamente

  // Hacemos dos consultas cada una se almacena en usuarios y total respectivamente
  // usuarios => Nos trae las citas,
  const [usuarios, total] = await Promise.all([
    prisma.appointment.findMany({
      where: { userId: session.user.id }, // ← solo las citas del usuario
      skip: (page - 1) * LIMIT, //Salto de elementos
      take: LIMIT, //Limite de registros por consulta
      orderBy: { cita: "desc" }, //Forma de ordenarlos
    }),
    prisma.appointment.count({
      where: { userId: session.user.id }, // ← total solo del usuario
    }),
  ])

  // total de registros / Limite y se redondea para arriba ex: 34/3 = 12pag
  const totalPages = Math.ceil(total / LIMIT)

  return (
    <div className="h-screen max-w-6xl mx-auto p-5">
      <h2 className="text-3xl text-white font-bold text-center">
        Historial de citas
      </h2>
      {usuarios.length > 0 ? (
        <>
          <TableHostorialPast usuarios={usuarios} />
          <Paginacion page={page} totalPages={totalPages} />
        </>
      ) : (
        <p className="text-center p-5 text-gray-400">No hay informacion aun</p>
      )}
    </div>
  )
}