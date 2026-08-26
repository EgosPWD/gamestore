import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'
import DeleteButton from '@/components/videojuegos/DeleteButton'

export default async function VideojuegosPage() {
  const videojuegos = await prisma.videojuego.findMany({
    orderBy: { titulo: 'asc' },
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Videojuegos</h1>
        <Link
          href="/videojuegos/nuevo"
          className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          Nuevo Videojuego
        </Link>
      </div>

      {videojuegos.length === 0 ? (
        <Card>
          <p className="text-gray-600">No hay videojuegos registrados.</p>
        </Card>
      ) : (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-700">ID</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Título</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Género</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Plataforma</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Año</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Precio</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Stock</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {videojuegos.map((vj) => (
                  <tr key={vj.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-4 py-3">{vj.id}</td>
                    <td className="px-4 py-3 font-medium">{vj.titulo}</td>
                    <td className="px-4 py-3">{vj.genero}</td>
                    <td className="px-4 py-3">{vj.plataforma}</td>
                    <td className="px-4 py-3">{vj.anio}</td>
                    <td className="px-4 py-3">${vj.precio.toFixed(2)}</td>
                    <td className="px-4 py-3">{vj.stock}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 items-center">
                        <Link
                          href={`/videojuegos/${vj.id}`}
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Ver
                        </Link>
                        <Link
                          href={`/videojuegos/${vj.id}/editar`}
                          className="text-gray-600 hover:underline text-sm"
                        >
                          Editar
                        </Link>
                        <DeleteButton id={vj.id} />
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
