import { Appointment } from "../generated/prisma/client";
import {  DateShort } from "../utils/fecha";
import { statusMap } from "../utils/utils/maps";

type TableCitasProps = {
  usuarios: Appointment[];
};

export default function TablaCitas({ usuarios }: TableCitasProps) {
  return (
    <div className="w-full overflow-x-auto p-6">
      <table className="min-w-175 bg-white border border-gray-200 rounded-lg">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold">Nombre</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Fecha</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Direccion</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Descripcion</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Genero</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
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
              <td className="px-6 py-4 text-green-600 font-semibold">
                {statusMap[usuario.status]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
