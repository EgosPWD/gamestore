import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'
import DeleteButton from '@/components/videojuegos/DeleteButton'

interface Props {
  params: Promise<{ id: string }>
}

export default async function VideojuegoDetallePage({ params }: Props) {
  const { id } = await params

  if (!/^\d+$/.test(id)) {
    notFound()
  }

  const videojuegoId = Number(id)

  const videojuego = await prisma.videojuego.findUnique({
    where: { id: videojuegoId },
  })

  if (!videojuego) {
    notFound()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{videojuego.titulo}</h1>
        <Link
          href="/videojuegos"
          className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors"
        >
          Volver
        </Link>
      </div>

      <Card>
        <div className="flex flex-col gap-3">
          <p>
            <span className="font-semibold">ID:</span> {videojuego.id}
          </p>
          <p>
            <span className="font-semibold">Título:</span> {videojuego.titulo}
          </p>
          <p>
            <span className="font-semibold">Género:</span> {videojuego.genero}
          </p>
          <p>
            <span className="font-semibold">Plataforma:</span> {videojuego.plataforma}
          </p>
          <p>
            <span className="font-semibold">Año:</span> {videojuego.anio}
          </p>
          <p>
            <span className="font-semibold">Precio:</span> ${videojuego.precio.toFixed(2)}
          </p>
          <p>
            <span className="font-semibold">Stock:</span> {videojuego.stock}
          </p>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            href={`/videojuegos/${videojuego.id}/editar`}
            className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            Editar
          </Link>
          <DeleteButton id={videojuego.id} />
        </div>
      </Card>
    </div>
  )
}
