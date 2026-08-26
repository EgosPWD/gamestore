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
        <h1 className="text-2xl font-bold">Clientes</h1>
        <Link
          href="/clientes/nuevo"
          className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          Nuevo Cliente
        </Link>
      </div>

      {clientes.length === 0 ? (
        <Card>
          <p className="text-gray-600">No hay clientes registrados.</p>
        </Card>
      ) : (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-700">ID</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Nombre</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Apellido</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Email</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Teléfono</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((cliente) => (
                  <tr key={cliente.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-4 py-3">{cliente.id}</td>
                    <td className="px-4 py-3 font-medium">{cliente.nombre}</td>
                    <td className="px-4 py-3">{cliente.apellido}</td>
                    <td className="px-4 py-3">{cliente.email}</td>
                    <td className="px-4 py-3">{cliente.telefono ?? '-'}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 items-center">
                        <Link
                          href={`/clientes/${cliente.id}`}
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Ver
                        </Link>
                        <Link
                          href={`/clientes/${cliente.id}/editar`}
                          className="text-gray-600 hover:underline text-sm"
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
