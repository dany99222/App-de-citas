"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavHistorial() {
  const pathName = usePathname();
const active = "bg-green-700 text-white cursor-not-allowed border-b-2 border-green-400";
const inactive = "bg-transparent hover:bg-green-900 text-green-400 hover:text-white";

return (
  <div className="flex flex-row justify-around mt-10 text-white">
    <Link
      href="/appointment/historial/past"
      className={`px-3 py-2 rounded font-bold transition-colors ${
        pathName === "/appointment/historial/past" ? active : inactive
      }`}
    >
      Citas pasadas
    </Link>

    <Link
      href="/appointment/historial/present"
      className={`px-3 py-2 rounded font-bold transition-colors ${
        pathName === "/appointment/historial/present" ? active : inactive
      }`}
    >
      Citas actuales
    </Link>
  </div>
);
}
