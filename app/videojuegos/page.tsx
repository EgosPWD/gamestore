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
        <h1 className="text-2xl font-bold text-slate-100">Videojuegos</h1>
        <Link
          href="/videojuegos/nuevo"
          className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors"
        >
          Nuevo Videojuego
        </Link>
      </div>

      {videojuegos.length === 0 ? (
        <Card>
          <p className="text-slate-400">No hay videojuegos registrados.</p>
        </Card>
      ) : (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900/50 border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">ID</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Título</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Género</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Plataforma</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Año</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Precio</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Stock</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-400">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {videojuegos.map((vj) => (
                  <tr key={vj.id} className="hover:bg-slate-800/50">
                    <td className="px-4 py-3 text-slate-300">{vj.id}</td>
                    <td className="px-4 py-3 font-medium text-slate-100">{vj.titulo}</td>
                    <td className="px-4 py-3 text-slate-300">{vj.genero}</td>
                    <td className="px-4 py-3 text-slate-300">{vj.plataforma}</td>
                    <td className="px-4 py-3 text-slate-300">{vj.anio}</td>
                    <td className="px-4 py-3 text-slate-300">${vj.precio.toFixed(2)}</td>
                    <td className="px-4 py-3 text-slate-300">{vj.stock}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 items-center">
                        <Link
                          href={`/videojuegos/${vj.id}`}
                          className="text-blue-400 hover:text-blue-300 text-sm"
                        >
                          Ver
                        </Link>
                        <Link
                          href={`/videojuegos/${vj.id}/editar`}
                          className="text-slate-400 hover:text-slate-300 text-sm"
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
