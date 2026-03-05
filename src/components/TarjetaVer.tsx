
import { Appointment } from "../generated/prisma/client";
import { DateRes } from "../utils/fecha";
import { genderMap, statusMap } from "../utils/utils/maps";

import BtnFinish from "./BtnFinish";
import BtnRegresar from "./BtnRegresar";
import ButtonNota from "./ButtonNota";
import ListadoNotas from "./ListadoNotas";

type UsuarioProps = {
  usuario: Appointment;
};

export default function TarjetaVer({ usuario }: UsuarioProps) {

 

  return (
    <div className="p-5 text-xl text-white flex flex-col gap-5">
      {usuario.status === "finished" && <p className="text-center text-gray-800">Cita finalizada</p>}
      
      <p>
        {" "}
        <span className="text-gray-700 text-2xl font-semibold">
          Nombre:{" "}
        </span>{" "}
        {usuario.name}
      </p>
      <p>
        {" "}
        <span className="text-gray-700 text-2xl font-semibold">
          Direccion:{" "}
        </span>{" "}
        {usuario.direction}
      </p>

      <div className=" flex gap-2">
        <span className="p-3 bg-slate-800 rounded">
          {genderMap[usuario.gender]}
        </span>

        <span
          className={`${
            usuario.status === "finished"
              ? "p-3 bg-sky-800 rounded line-through opacity-70"
              : "p-3 bg-sky-800 rounded"
          }`}
        >
          {statusMap[usuario.status]}
        </span>
      </div>
      <ButtonNota status={usuario.status} id={usuario.id}/>

      <p className="text-center text-neutral-300">{DateRes(usuario.cita)}</p>
      <p className="text-center ">{usuario.description}</p>

      <ListadoNotas id={usuario.id} />

      <div className="flex justify-around items-center my-5">
        <BtnRegresar />
        {usuario.status === "pending" && <BtnFinish id={usuario.id} />}
      </div>

    </div>
  );
}
