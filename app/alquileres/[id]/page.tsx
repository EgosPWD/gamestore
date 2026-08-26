import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import DevolverButton from '@/components/alquileres/DevolverButton'

const INT4_MAX = 2147483647

function validateId(idRaw: string): number | null {
  if (!/^\d+$/.test(idRaw)) return null
  const id = Number(idRaw)
  if (!Number.isSafeInteger(id) || id <= 0 || id > INT4_MAX) return null
  return id
}

interface Props {
  params: Promise<{ id: string }>
}

export default async function AlquilerDetallePage({ params }: Props) {
  const { id } = await params

  const alquilerId = validateId(id)

  if (alquilerId === null) {
    notFound()
  }

  const alquiler = await prisma.alquiler.findUnique({
    where: { id: alquilerId },
    include: { cliente: true, videojuego: true },
  })

  if (!alquiler) {
    notFound()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-100">Alquiler #{alquiler.id}</h1>
        <Link
          href="/alquileres"
          className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
        >
          Volver
        </Link>
      </div>

      <Card>
        <div className="flex flex-col gap-3">
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">ID:</span> {alquiler.id}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Cliente:</span>{' '}
            <Link
              href={`/clientes/${alquiler.clienteId}`}
              className="text-blue-400 hover:text-blue-300"
            >
              {alquiler.cliente.nombre} {alquiler.cliente.apellido}
            </Link>
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Videojuego:</span>{' '}
            <Link
              href={`/videojuegos/${alquiler.videojuegoId}`}
              className="text-blue-400 hover:text-blue-300"
            >
              {alquiler.videojuego.titulo}
            </Link>
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Fecha Alquiler:</span>{' '}
            {new Date(alquiler.fechaAlquiler).toLocaleDateString('es-AR')}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Fecha Devolución:</span>{' '}
            {alquiler.fechaDevolucion
              ? new Date(alquiler.fechaDevolucion).toLocaleDateString('es-AR')
              : 'Pendiente'}
          </p>
          <p className="flex items-center gap-2 text-slate-100">
            <span className="font-semibold text-slate-400">Estado:</span>{' '}
            <Badge
              text={alquiler.estado}
              variant={alquiler.estado === 'ACTIVO' ? 'success' : 'neutral'}
            />
          </p>
        </div>

        {alquiler.estado === 'ACTIVO' && (
          <div className="mt-6">
            <DevolverButton id={alquiler.id} />
          </div>
        )}
      </Card>
    </div>
  )
}
