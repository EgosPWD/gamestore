import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import DeleteButton from '@/components/clientes/DeleteButton'
import { parseSafeIntId } from '@/lib/utils'

interface Props {
  params: Promise<{ id: string }>
}

export default async function ClienteDetallePage({ params }: Props) {
  const { id } = await params
  const clienteId = parseSafeIntId(id)

  if (clienteId === null) {
    notFound()
  }

  const cliente = await prisma.cliente.findUnique({
    where: { id: clienteId },
    include: {
      alquileres: {
        include: { videojuego: true },
        orderBy: { fechaAlquiler: 'desc' },
      },
    },
  })

  if (!cliente) {
    notFound()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-100">
          {cliente.nombre} {cliente.apellido}
        </h1>
        <Link
          href="/clientes"
          className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
        >
          Volver
        </Link>
      </div>

      <Card>
        <div className="flex flex-col gap-3">
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">ID:</span> {cliente.id}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Nombre:</span> {cliente.nombre}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Apellido:</span> {cliente.apellido}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Email:</span> {cliente.email}
          </p>
          <p className="text-slate-100">
            <span className="font-semibold text-slate-400">Teléfono:</span> {cliente.telefono ?? '-'}
          </p>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            href={`/clientes/${cliente.id}/editar`}
            className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors"
          >
            Editar
          </Link>
          <DeleteButton id={cliente.id} />
        </div>
      </Card>

      {/* Historial de alquileres */}
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-bold text-slate-100">Historial de Alquileres</h2>

        {cliente.alquileres.length === 0 ? (
          <Card>
            <p className="text-slate-400">Este cliente no tiene alquileres registrados.</p>
          </Card>
        ) : (
          <Card className="p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-900/50 border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Videojuego</th>
                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Fecha Alquiler</th>
                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Fecha Devolución</th>
                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {cliente.alquileres.map((alquiler) => (
                    <tr key={alquiler.id} className="hover:bg-slate-800/50">
                      <td className="px-4 py-3 text-slate-100 font-medium">
                        <Link
                          href={`/videojuegos/${alquiler.videojuegoId}`}
                          className="text-blue-400 hover:text-blue-300"
                        >
                          {alquiler.videojuego.titulo}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {new Date(alquiler.fechaAlquiler).toLocaleDateString('es-AR')}
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {alquiler.fechaDevolucion
                          ? new Date(alquiler.fechaDevolucion).toLocaleDateString('es-AR')
                          : '-'}
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          text={alquiler.estado}
                          variant={alquiler.estado === 'ACTIVO' ? 'success' : 'neutral'}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
