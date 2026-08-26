import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'
import DeleteButton from '@/components/clientes/DeleteButton'

interface Props {
  params: Promise<{ id: string }>
}

export default async function ClienteDetallePage({ params }: Props) {
  const { id } = await params

  if (!/^\d+$/.test(id)) {
    notFound()
  }

  const clienteId = Number(id)

  const cliente = await prisma.cliente.findUnique({
    where: { id: clienteId },
  })

  if (!cliente) {
    notFound()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          {cliente.nombre} {cliente.apellido}
        </h1>
        <Link
          href="/clientes"
          className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors"
        >
          Volver
        </Link>
      </div>

      <Card>
        <div className="flex flex-col gap-3">
          <p>
            <span className="font-semibold">ID:</span> {cliente.id}
          </p>
          <p>
            <span className="font-semibold">Nombre:</span> {cliente.nombre}
          </p>
          <p>
            <span className="font-semibold">Apellido:</span> {cliente.apellido}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {cliente.email}
          </p>
          <p>
            <span className="font-semibold">Teléfono:</span> {cliente.telefono ?? '-'}
          </p>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            href={`/clientes/${cliente.id}/editar`}
            className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            Editar
          </Link>
          <DeleteButton id={cliente.id} />
        </div>
      </Card>
    </div>
  )
}
