"use client";
import { BookOpenIcon } from "@heroicons/react/16/solid";
import { QuestionMarkCircleIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBarClient() {
  const pathName = usePathname();

  console.log(pathName === "/appointment");
  return (
    <nav className="bg-neutral-800  border border-white text-xl flex flex-row justify-center gap-5 p-5">
      <Link
        className={`${pathName === "/appointment" ? "text-green-600" : "text-gray-400"} flex justify-center items-center  hover:text-green-400`}
        href={"/appointment"}
      >
        <BookOpenIcon className="w-10" />{" "}
        <span className="hidden md:block">Appointemnt</span>{" "}
      </Link>
      <Link
        className={`${pathName === "/appointment/questions" ? "text-green-600" : "text-gray-400"} flex justify-center items-center  hover:text-green-400`}
        href={"/appointment/questions"}
      >
        <QuestionMarkCircleIcon className="w-10" />{" "}
        <span className="hidden md:block">Questions</span>{" "}
      </Link>
    </nav>
  );
}
