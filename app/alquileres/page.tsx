import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import DevolverButton from '@/components/alquileres/DevolverButton'

export default async function AlquileresPage() {
  const alquileres = await prisma.alquiler.findMany({
    orderBy: { fechaAlquiler: 'desc' },
    include: { cliente: true, videojuego: true },
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Alquileres</h1>
        <Link
          href="/alquileres/nuevo"
          className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          Nuevo Alquiler
        </Link>
      </div>

      {alquileres.length === 0 ? (
        <Card>
          <p className="text-gray-600">No hay alquileres registrados.</p>
        </Card>
      ) : (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-700">ID</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Cliente</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Videojuego</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Fecha Alquiler</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Fecha Devolución</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Estado</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {alquileres.map((alquiler) => (
                  <tr key={alquiler.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-4 py-3">{alquiler.id}</td>
                    <td className="px-4 py-3">
                      {alquiler.cliente.nombre} {alquiler.cliente.apellido}
                    </td>
                    <td className="px-4 py-3">{alquiler.videojuego.titulo}</td>
                    <td className="px-4 py-3">
                      {new Date(alquiler.fechaAlquiler).toLocaleDateString('es-AR')}
                    </td>
                    <td className="px-4 py-3">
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
                    <td className="px-4 py-3">
                      <div className="flex gap-2 items-center">
                        <Link
                          href={`/alquileres/${alquiler.id}`}
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Ver
                        </Link>
                        {alquiler.estado === 'ACTIVO' && <DevolverButton id={alquiler.id} />}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}
