export default function Loading() {
  return (
    <div className="p-5 max-w-6xl mx-auto flex flex-col gap-8 animate-pulse">
      {/* Título */}
      <div className="h-9 w-48 bg-neutral-700 rounded-lg" />

      {/* Tarjetas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-neutral-800 rounded-lg p-5 flex flex-col gap-2">
            <div className="w-10 h-10 rounded-full bg-neutral-700" />
            <div className="h-4 w-24 bg-neutral-700 rounded" />
            <div className="h-9 w-16 bg-neutral-700 rounded" />
          </div>
        ))}
      </div>

      {/* Gráfica */}
      <div className="bg-neutral-800 rounded-lg p-5 flex flex-col gap-4">
        <div className="h-6 w-48 bg-neutral-700 rounded" />
        <div className="h-72 bg-neutral-700 rounded" />
      </div>
    </div>
  )
}