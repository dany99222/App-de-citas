import { BookOpenIcon } from "@heroicons/react/16/solid";
import { QuestionMarkCircleIcon } from "@heroicons/react/20/solid";
import Link from "next/link";


export default function NavBarClient() {
  return (
    <nav className="bg-neutral-800  border border-white text-xl flex flex-row justify-center gap-5 p-5">
        <Link className="flex justify-center items-center text-gray-400 hover:text-green-400" href={'/appointment'} ><BookOpenIcon className="w-10" /> Appointemnt</Link>
        <Link className="flex justify-center items-center text-gray-400 hover:text-green-400" href={'/appointment/questions'} ><QuestionMarkCircleIcon className="w-10" /> Questions</Link>
    </nav>
  )
}
