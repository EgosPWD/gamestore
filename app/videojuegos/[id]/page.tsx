import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'
import DeleteButton from '@/components/videojuegos/DeleteButton'
import { parseSafeIntId } from '@/lib/utils'

interface Props {
  params: Promise<{ id: string }>
}

export default async function VideojuegoDetallePage({ params }: Props) {
  const { id } = await params
  const videojuegoId = parseSafeIntId(id)

  if (videojuegoId === null) {
    notFound()
  }

  const videojuego = await prisma.videojuego.findUnique({
    where: { id: videojuegoId },
  })

  if (!videojuego) {
    notFound()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-100">{videojuego.titulo}</h1>
        <Link
          href="/videojuegos"
          className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
        >
          Volver
        </Link>
      </div>

      <Card>
        <div className="flex flex-col gap-3">
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">ID:</span> {videojuego.id}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Título:</span> {videojuego.titulo}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Género:</span> {videojuego.genero}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Plataforma:</span> {videojuego.plataforma}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Año:</span> {videojuego.anio}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Precio:</span> ${videojuego.precio.toFixed(2)}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Stock:</span> {videojuego.stock}
          </p>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            href={`/videojuegos/${videojuego.id}/editar`}
            className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors"
          >
            Editar
          </Link>
          <DeleteButton id={videojuego.id} />
        </div>
      </Card>
    </div>
  )
}
