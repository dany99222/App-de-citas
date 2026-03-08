"use client"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function GraficaCitas({ data }: { data: { dia: string, citas: number }[] }) {
  console.log(data)
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
        <XAxis dataKey="dia" stroke="#9ca3af" />
        <YAxis stroke="#9ca3af" allowDecimals={false} />
        <Tooltip
          contentStyle={{ backgroundColor: "#262626", border: "none", borderRadius: "8px" }}
          labelStyle={{ color: "#fff" }}
        />
        <Bar dataKey="citas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}