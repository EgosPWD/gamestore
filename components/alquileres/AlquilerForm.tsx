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
    'rounded-md border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-gray-300'

  return (
    <form action={formAction} className="flex flex-col gap-4 max-w-lg">
      <div className="flex flex-col gap-1">
        <label htmlFor="clienteId" className="text-sm font-medium text-gray-700">
          Cliente<span className="text-red-500 ml-1">*</span>
        </label>
        <select
          id="clienteId"
          name="clienteId"
          required
          className={selectClassName}
          defaultValue=""
        >
          <option value="" disabled>
            Seleccionar cliente
          </option>
          {clientes.map((cliente) => (
            <option key={cliente.id} value={cliente.id}>
              {cliente.nombre} {cliente.apellido}
            </option>
          ))}
        </select>
        {errors.clienteId && <p className="text-sm text-red-600">{errors.clienteId}</p>}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="videojuegoId" className="text-sm font-medium text-gray-700">
          Videojuego<span className="text-red-500 ml-1">*</span>
        </label>
        <select
          id="videojuegoId"
          name="videojuegoId"
          required
          className={selectClassName}
          defaultValue=""
        >
          <option value="" disabled>
            Seleccionar videojuego
          </option>
          {videojuegos.map((vj) => (
            <option key={vj.id} value={vj.id}>
              {vj.titulo} (stock: {vj.stock})
            </option>
          ))}
        </select>
        {errors.videojuegoId && <p className="text-sm text-red-600">{errors.videojuegoId}</p>}
      </div>

      {errors._form && <p className="text-sm text-red-600">{errors._form}</p>}
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <Button type="submit" variant="primary" disabled={isPending}>
        {isPending ? 'Guardando...' : 'Crear'}
      </Button>
    </form>
  )
}
