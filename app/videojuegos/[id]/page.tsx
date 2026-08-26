import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import DeleteButton from '@/components/videojuegos/DeleteButton'

interface Props {
  params: Promise<{ id: string }>
}

export default async function VideojuegoDetallePage({ params }: Props) {
  const { id } = await params
  const videojuegoId = parseInt(id, 10)

  if (isNaN(videojuegoId)) {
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
        <h1 className="text-2xl font-bold">{videojuego.titulo}</h1>
        <Link href="/videojuegos">
          <Button variant="secondary" type="button">
            Volver
          </Button>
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
          <Link href={`/videojuegos/${videojuego.id}/editar`}>
            <Button variant="primary" type="button">
              Editar
            </Button>
          </Link>
          <DeleteButton id={videojuego.id} />
        </div>
      </Card>
    </div>
  )
}
