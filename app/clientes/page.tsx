import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'
import DeleteButton from '@/components/clientes/DeleteButton'

export default async function ClientesPage() {
  const clientes = await prisma.cliente.findMany({
    orderBy: { apellido: 'asc' },
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-100">Clientes</h1>
        <Link
          href="/clientes/nuevo"
          className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors"
        >
          Nuevo Cliente
        </Link>
      </div>

      {clientes.length === 0 ? (
        <Card>
          <p className="text-slate-400">No hay clientes registrados.</p>
        </Card>
      ) : (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900/50 border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-500">ID</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-500">Nombre</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-500">Apellido</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-500">Email</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-500">Teléfono</th>
                  <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-slate-500">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {clientes.map((cliente) => (
                  <tr key={cliente.id} className="hover:bg-slate-800/50">
                    <td className="px-4 py-3 text-slate-300">{cliente.id}</td>
                    <td className="px-4 py-3 font-medium text-slate-100">{cliente.nombre}</td>
                    <td className="px-4 py-3 text-slate-300">{cliente.apellido}</td>
                    <td className="px-4 py-3 text-slate-300">{cliente.email}</td>
                    <td className="px-4 py-3 text-slate-300">{cliente.telefono ?? '-'}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 items-center">
                        <Link
                          href={`/clientes/${cliente.id}`}
                          className="text-blue-400 hover:text-blue-300 text-sm"
                        >
                          Ver
                        </Link>
                        <Link
                          href={`/clientes/${cliente.id}/editar`}
                          className="text-slate-400 hover:text-slate-300 text-sm"
                        >
                          Editar
                        </Link>
                        <DeleteButton id={cliente.id} />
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
