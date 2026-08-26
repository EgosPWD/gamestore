import Link from 'next/link'
import ClienteForm from '@/components/clientes/ClienteForm'
import { createCliente } from '@/lib/actions/clientes'
import Card from '@/components/ui/Card'

export default function NuevoClientePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Nuevo Cliente</h1>
        <Link
          href="/clientes"
          className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors"
        >
          Volver
        </Link>
      </div>

      <Card>
        <ClienteForm action={createCliente} />
      </Card>
    </div>
  )
}
