import Heading from "@/src/components/Heading";
import { MapPinIcon} from "@heroicons/react/16/solid";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center gap-5">
      
      <Heading>Agenda tu cita ahora</Heading>
      <Image
        width={350}
        height={350}
        src={"/logo.png"}
        alt="Logo"
        className="rounded shadow-lg"
      />
      <p className="flex flex-row items-center  text-slate-300 text-2xl font-bold">
        Bakersfield CA
        <MapPinIcon className="w-8 text-sky-200" />{" "}
      </p>

     

      <Link
        className="px-5 py-3 bg-sky-800 hover:bg-sky-700 transition-colors text-white rounded text-2xl"
        href={"/appointment"}
      >
        Agendar Cita
      </Link>
    </div>
  );
}
