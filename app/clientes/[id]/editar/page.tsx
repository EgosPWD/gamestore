import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import ClienteForm from '@/components/clientes/ClienteForm'
import { updateCliente } from '@/lib/actions/clientes'
import Card from '@/components/ui/Card'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditarClientePage({ params }: Props) {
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
        <h1 className="text-2xl font-bold">Editar Cliente</h1>
        <Link
          href={`/clientes/${cliente.id}`}
          className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors"
        >
          Volver
        </Link>
      </div>

      <Card>
        <ClienteForm initialData={cliente} action={updateCliente} />
      </Card>
    </div>
  )
}
