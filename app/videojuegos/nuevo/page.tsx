import Link from 'next/link'
import VideojuegoForm from '@/components/videojuegos/VideojuegoForm'
import { createVideojuego } from '@/lib/actions/videojuegos'
import Card from '@/components/ui/Card'

export default function NuevoVideojuegoPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Nuevo Videojuego</h1>
        <Link
          href="/videojuegos"
          className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors"
        >
          Volver
        </Link>
      </div>

      <Card>
        <VideojuegoForm action={createVideojuego} />
      </Card>
    </div>
  )
}
