import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import Card from '@/components/ui/Card'

export default async function DashboardPage() {
  const [
    totalVideojuegos,
    totalClientes,
    alquileresActivos,
    videojuegosSinStock,
  ] = await Promise.all([
    prisma.videojuego.count(),
    prisma.cliente.count(),
    prisma.alquiler.count({ where: { estado: 'ACTIVO' } }),
    prisma.videojuego.count({ where: { stock: 0 } }),
  ])

  const metricas = [
    { label: 'Total Videojuegos', value: totalVideojuegos, href: '/videojuegos' },
    { label: 'Total Clientes', value: totalClientes, href: '/clientes' },
    { label: 'Alquileres Activos', value: alquileresActivos, href: '/alquileres' },
    { label: 'Sin Stock', value: videojuegosSinStock, href: '/videojuegos' },
  ]

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-100">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricas.map((metrica) => (
          <Link key={metrica.label} href={metrica.href}>
            <Card className="hover:border-slate-700 hover:shadow-md transition-shadow cursor-pointer">
              <p className="text-sm text-slate-400">{metrica.label}</p>
              <p className="text-3xl font-bold mt-2 text-slate-100">{metrica.value}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
