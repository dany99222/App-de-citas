"use client";
import { ArrowLeftIcon } from "@heroicons/react/16/solid";
import { useRouter } from "next/navigation";


export default function BtnRegresar() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="bg-blue-600 hover:bg-blue-500 transition-colors rounded-sm text-white py-2 px-4 cursor-pointer "
    >
      <ArrowLeftIcon className="w-10" />
    </button>
  );
}
