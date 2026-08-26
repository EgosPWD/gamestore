import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'
import AlquilerForm from '@/components/alquileres/AlquilerForm'
import { createAlquiler } from '@/lib/actions/alquileres'

export default async function NuevoAlquilerPage() {
  const clientes = await prisma.cliente.findMany({
    orderBy: { apellido: 'asc' },
  })

  const videojuegos = await prisma.videojuego.findMany({
    where: { stock: { gt: 0 } },
    orderBy: { titulo: 'asc' },
  })

  if (videojuegos.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-100">Nuevo Alquiler</h1>
          <Link
            href="/alquileres"
            className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
          >
            Volver
          </Link>
        </div>
        <Card>
          <p className="text-slate-400">No hay videojuegos disponibles para alquilar.</p>
          <Link
            href="/alquileres"
            className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors mt-4"
          >
            Volver a Alquileres
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-100">Nuevo Alquiler</h1>
        <Link
          href="/alquileres"
          className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
        >
          Volver
        </Link>
      </div>

      <Card>
        <AlquilerForm action={createAlquiler} clientes={clientes} videojuegos={videojuegos} />
      </Card>
    </div>
  )
}
