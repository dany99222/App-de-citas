import FormLogin from "@/src/components/login/FormLogin";
import { LockClosedIcon } from "@heroicons/react/16/solid";

import Link from "next/link";

export default function Login() {
  return (
    <div className="p-8 mx-2 rounded-lg bg-neutral-100 w-full max-w-md shadow hover:shadow-2xl transition-colors flex flex-col gap-2 ">
      <LockClosedIcon className="w-10 text-center flex mx-auto text-slate-900" />
      <h2 className="text-3xl text-center font-bold text-slate-800">
        login
      </h2>
      <p className="text-gray-600">Ingresa los datos Correspondientes</p>
      <FormLogin />
      <div className="mx-auto my-5">
        <p className=" text-cyan-950">
          Aun no tienes cuenta?{" "}
          <Link href={"/register"} className="hover:underline font-bold">
            Registrarse
          </Link>{" "}
        </p>
      </div>
    </div>
  );
}
