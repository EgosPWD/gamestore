'use client'

import { useActionState } from 'react'
import Button from '@/components/ui/Button'

type ActionState = {
  errors?: Record<string, string>
  error?: string
}

interface AlquilerFormProps {
  clientes: { id: number; nombre: string; apellido: string }[]
  videojuegos: { id: number; titulo: string; stock: number }[]
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>
}

export default function AlquilerForm({ clientes, videojuegos, action }: AlquilerFormProps) {
  const [state, formAction, isPending] = useActionState(action, {} as ActionState)

  const errors = state?.errors ?? {}

  const selectClassName =
    'rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-800/80 border-slate-700 text-slate-100'

  return (
    <form action={formAction} className="flex flex-col gap-4 max-w-2xl">
      <div className="flex flex-col gap-1">
        <label htmlFor="clienteId" className="text-sm font-medium text-slate-300">
          Cliente<span className="text-red-400 ml-1">*</span>
        </label>
        <select
          id="clienteId"
          name="clienteId"
          required
          className={selectClassName}
          defaultValue=""
        >
          <option value="" disabled className="bg-slate-800 text-slate-500">
            Seleccionar cliente
          </option>
          {clientes.map((cliente) => (
            <option key={cliente.id} value={cliente.id} className="bg-slate-800 text-slate-100">
              {cliente.nombre} {cliente.apellido}
            </option>
          ))}
        </select>
        {errors.clienteId && <p className="text-sm text-red-400">{errors.clienteId}</p>}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="videojuegoId" className="text-sm font-medium text-slate-300">
          Videojuego<span className="text-red-400 ml-1">*</span>
        </label>
        <select
          id="videojuegoId"
          name="videojuegoId"
          required
          className={selectClassName}
          defaultValue=""
        >
          <option value="" disabled className="bg-slate-800 text-slate-500">
            Seleccionar videojuego
          </option>
          {videojuegos.map((vj) => (
            <option key={vj.id} value={vj.id} className="bg-slate-800 text-slate-100">
              {vj.titulo} (stock: {vj.stock})
            </option>
          ))}
        </select>
        {errors.videojuegoId && <p className="text-sm text-red-400">{errors.videojuegoId}</p>}
      </div>

      {errors._form && <p className="text-sm text-red-400">{errors._form}</p>}
      {state?.error && <p className="text-sm text-red-400">{state.error}</p>}

      <Button type="submit" variant="primary" disabled={isPending}>
        {isPending ? 'Guardando...' : 'Crear'}
      </Button>
    </form>
  )
}
