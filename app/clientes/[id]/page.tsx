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
    </div>
  )
}
