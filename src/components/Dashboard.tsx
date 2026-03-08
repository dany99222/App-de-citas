import { getDashboardData } from "@/src/actions/dashboard"
import { CalendarIcon, CheckCircleIcon, ClockIcon, ListBulletIcon } from "@heroicons/react/16/solid"
import GraficaCitas from "./GraficaCitas"

export default async function Dashboard() {
  const data = await getDashboardData()

  if (!data) return null

  const tarjetas = [
    { titulo: "Total de citas", valor: data.total, icon: ListBulletIcon, color: "bg-blue-500" },
    { titulo: "Citas hoy", valor: data.hoy, icon: CalendarIcon, color: "bg-amber-500" },
    { titulo: "Citas esta semana", valor: data.semana, icon: ClockIcon, color: "bg-purple-500" },
    { titulo: "Finalizadas", valor: data.finalizadas, icon: CheckCircleIcon, color: "bg-green-500" },
  ]

  return (
    <div className="p-5 max-w-6xl mx-auto flex flex-col gap-8">
      <h1 className="text-3xl font-bold text-white">Dashboard</h1>

      {/* Tarjetas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {tarjetas.map((tarjeta) => (
          <div key={tarjeta.titulo} className="bg-neutral-800 rounded-lg p-5 flex flex-col gap-2">
            <div className={`${tarjeta.color} w-10 h-10 rounded-full flex items-center justify-center`}>
              <tarjeta.icon className="w-5 text-white" />
            </div>
            <p className="text-neutral-400 text-sm">{tarjeta.titulo}</p>
            <p className="text-white text-3xl font-bold">{tarjeta.valor}</p>
          </div>
        ))}
      </div>

      {/* Gráfica */}
      <div className="bg-neutral-800 rounded-lg p-5">
        <h2 className="text-white font-bold text-xl mb-4">Citas por día esta semana</h2>
        <GraficaCitas data={data.citasPorDia} />
      </div>
    </div>
  )
}