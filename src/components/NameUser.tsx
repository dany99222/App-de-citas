"use client"
import { useSession } from "@/lib/auth-client"
import { HandRaisedIcon } from "@heroicons/react/16/solid"


export default function UserName() {
  const { data: session } = useSession()
  
  if (!session) return null
  
  return <span className="text-white flex font-bold items-center text-2xl gap-3">Hola!! <HandRaisedIcon className="w-8 text-amber-500" /> <span className="text-sm"> {session.user.name} </span></span>
}