import FormRegister from "@/src/components/login/FormRegister";
import { UserIcon } from "@heroicons/react/16/solid";
import Link from "next/link";

export default function Register() {
  return (
    <>
      <div className="p-8 mx-2 rounded-lg bg-neutral-100 w-full max-w-md shadow hover:shadow-2xl transition-colors flex flex-col gap-2 ">
        <UserIcon className="w-20 text-center flex mx-auto text-slate-900" />
        <h2 className="text-3xl text-center font-bold text-slate-800">
          Formulario de registro
        </h2>
        <p className="text-gray-600">Ingresa los datos Correspondientes</p>
        <FormRegister />
        <div className="mx-auto my-5">
             <p className=" text-cyan-950">Ya tienes tu cuenta? <Link href={'/login'} className="hover:underline font-bold">Iniciar sesion</Link> </p>
        </div>
      </div>
     
    </>
  );
}
