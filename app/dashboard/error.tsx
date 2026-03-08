"use client" // ← obligatorio en error.tsx

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div className="p-5 max-w-6xl mx-auto flex flex-col items-center justify-center gap-4 min-h-96">
      <div className="bg-neutral-800 rounded-lg p-8 flex flex-col items-center gap-4 text-center">
        <p className="text-5xl">⚠️</p>
        <h2 className="text-white font-bold text-2xl">Algo salió mal</h2>
        <p className="text-neutral-400 text-sm">{error.message}</p>
        <button
          onClick={reset}
          className="bg-blue-600 hover:bg-blue-500 transition-colors text-white font-bold py-2 px-6 rounded-lg"
        >
          Reintentar
        </button>
      </div>
    </div>
  )
}