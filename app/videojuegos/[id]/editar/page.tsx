import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import VideojuegoForm from '@/components/videojuegos/VideojuegoForm'
import { updateVideojuego } from '@/lib/actions/videojuegos'
import Card from '@/components/ui/Card'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditarVideojuegoPage({ params }: Props) {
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
        <h1 className="text-2xl font-bold">Editar Videojuego</h1>
        <Link
          href={`/videojuegos/${videojuego.id}`}
          className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors"
        >
          Volver
        </Link>
      </div>

      <Card>
        <VideojuegoForm initialData={videojuego} action={updateVideojuego} />
      </Card>
    </div>
  )
}
