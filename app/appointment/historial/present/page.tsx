import prisma from "@/lib/prisma";
import Paginacion from "@/src/components/PaginacionHistorialPast";
import TableHostorialPast from "@/src/components/TableHostoriaPast";
import z from "zod";

const searchParamsSchema = z.object({
  page: z.coerce.number().min(1).default(1),
});

const LIMIT = 4;

export default async function HistorialPresente({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = searchParamsSchema.safeParse(await searchParams);
  const page = params.success ? params.data.page : 1;

  const [usuarios, total] = await Promise.all([
    prisma.appointment.findMany({
      skip: (page - 1) * LIMIT,
      take: LIMIT,
      orderBy: { cita: "desc" },
      where: {
        status: "pending",
      },
    }),
    prisma.appointment.count({ where: { status: "pending" } }),
  ]);

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="h-screen max-w-6xl mx-auto p-5">
      <h2 className="text-3xl text-white font-bold text-center">
        Proximas Citas
      </h2>
      {!usuarios ? (
        <>
          <TableHostorialPast usuarios={usuarios} />
          <Paginacion page={page} totalPages={totalPages} />
        </>
      ) : (
        <p className="text-center p-5 text-gray-400">No hay informacion aun</p>
      )}
    </div>
  );
}
