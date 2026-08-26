import Link from 'next/link'
import VideojuegoForm from '@/components/videojuegos/VideojuegoForm'
import { createVideojuego } from '@/lib/actions/videojuegos'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

export default function NuevoVideojuegoPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Nuevo Videojuego</h1>
        <Link href="/videojuegos">
          <Button variant="secondary" type="button">
            Volver
          </Button>
        </Link>
      </div>

      <Card>
        <VideojuegoForm action={createVideojuego} />
      </Card>
    </div>
  )
}
