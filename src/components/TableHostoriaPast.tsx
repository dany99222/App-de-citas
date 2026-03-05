import Link from "next/link";
import { Appointment } from "../generated/prisma/client";
import { DateShort } from "../utils/fecha";
import { statusMap } from "../utils/utils/maps";

type TableCitasProps = {
  usuarios: Appointment[];
};

//record para decirle a typpe escript la llave y el valor seran strings
const statusColor: Record<string, string> = {
  pending:
    "bg-yellow-100 text-yellow-700 border border-yellow-300 rounded-full px-3 py-1 text-xs font-semibold",
  finished:
    "bg-green-100  text-green-700  border border-green-300  rounded-full px-3 py-1 text-xs font-semibold",
  canceled:
    "bg-red-100    text-red-700    border border-red-300    rounded-full px-3 py-1 text-xs font-semibold",
};

export default function TablaCitas({ usuarios }: TableCitasProps) {
  return (
    <div className="w-full overflow-x-auto p-6">
      <table className="min-w-175 bg-white border border-gray-200 rounded-lg">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Nombre
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Fecha</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Direccion
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Descripcion
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Genero
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Status
            </th>
             <th className="px-6 py-3 text-left text-sm font-semibold">
              Status
            </th>
          </tr>

        </thead>

        <tbody className="text-gray-700">
          {usuarios.map((usuario) => (
            <tr key={usuario.id} className="border-b hover:bg-gray-100">
              <td className="px-6 py-4">{usuario.name}</td>
              <td className="px-6 py-4">{DateShort(usuario.cita)}</td>
              <td className="px-6 py-4">{usuario.direction}</td>
              <td className="px-6 py-4">{usuario.description}</td>
              <td className="px-6 py-4">{usuario.gender}</td>
              <td className="px-6 py-4">
                <span
                  className={
                    statusColor[usuario.status] ??
                    "bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs font-semibold"
                  }
                >
                  {statusMap[usuario.status]}
                </span>
              </td>
              <td className="px-6 py-4">
                {usuario.status === "pending" ? (
                  <Link
                    href={`/appointment/${usuario.id}/ver`}
                    className="bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold px-5 py-2 rounded-full"
                  >
                    Ver
                  </Link>
                ) : (
                  <span className="text-gray-300 text-xs">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
