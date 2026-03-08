"use client";
import { BookOpenIcon, ClockIcon, WindowIcon } from "@heroicons/react/16/solid";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BtnCerrar from "./BtnCerrar";
import NameUser from "./NameUser";

export default function NavBarClient() {
  const pathName = usePathname();
  const historial = pathName.startsWith(`/appointment/historial`);
  const historialDashboard = pathName.startsWith(`/dashboard`);

  return (
    <nav className="bg-neutral-800 flex-col items-center  border border-white text-xl flex sm:flex-row justify-between gap-5 p-5">
      <div className="flex flex-row gap-5">
        <Link
          className={`${pathName === "/appointment" ? "text-green-600" : "text-gray-400"} flex justify-center items-center  hover:text-green-400`}
          href={"/appointment"}
        >
          <BookOpenIcon className="w-10" />{" "}
          <span className="hidden md:block">Appointemnt</span>{" "}
        </Link>
        <Link
          className={`${historial ? "text-green-600" : "text-gray-400"} flex justify-center items-center  hover:text-green-400`}
          href={"/appointment/historial"}
        >
          <ClockIcon className="w-10" />{" "}
          <span className="hidden md:block">Historial</span>{" "}
        </Link>
        <Link
          className={`${historialDashboard ? "text-green-600" : "text-gray-400"} flex justify-center items-center  hover:text-green-400`}
          href={"/dashboard"}
        >
          <WindowIcon className="w-10" />{" "}
          <span className="hidden md:block">Dashboard</span>{" "}
        </Link>
      </div>

      <div className="flex flex-row justify-center items-center gap-5">
        <NameUser />
       
          <BtnCerrar />
       
      </div>
    </nav>
  );
}
