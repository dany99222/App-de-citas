import { auth } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { headers } from "next/headers"

export async function getDashboardData() {
  
  const session = await auth.api.getSession({
    headers: await headers()
  })

//   Si no hay usuario  null 
  if (!session) return null

//   Nos traemos a los usuarios 
  const userId = session.user.id

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)

  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - today.getDay())

  const endOfWeek = new Date(startOfWeek)
  endOfWeek.setDate(startOfWeek.getDate() + 7)

  const [total, hoy, semana, finalizadas, porDia] = await Promise.all([
    // Total de citas
    prisma.appointment.count({
      where: { userId }
    }),
    // Citas hoy
    prisma.appointment.count({
      where: { userId, cita: { gte: today, lt: tomorrow } }
    }),
    // Citas esta semana
    prisma.appointment.count({
      where: { userId, cita: { gte: startOfWeek, lt: endOfWeek } }
    }),
    // Citas finalizadas
    prisma.appointment.count({
      where: { userId, status: "finished" }
    }),
    // Citas por día de la semana
    prisma.appointment.findMany({
      where: { userId, cita: { gte: startOfWeek, lt: endOfWeek } },
      select: { cita: true }
    })
  ])

  // Agrupar por día de la semana
  const dias = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
  const citasPorDia = dias.map((dia, index) => ({
    dia,
    citas: porDia.filter(a => new Date(a.cita).getDay() === index).length
  }))

  return { total, hoy, semana, finalizadas, citasPorDia }
}