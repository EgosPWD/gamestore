import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import VideojuegoForm from '@/components/videojuegos/VideojuegoForm'
import { updateVideojuego } from '@/lib/actions/videojuegos'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditarVideojuegoPage({ params }: Props) {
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
        <h1 className="text-2xl font-bold">Editar Videojuego</h1>
        <Link href={`/videojuegos/${videojuego.id}`}>
          <Button variant="secondary" type="button">
            Volver
          </Button>
        </Link>
      </div>

      <Card>
        <VideojuegoForm initialData={videojuego} action={updateVideojuego} />
      </Card>
    </div>
  )
}
