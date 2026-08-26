'use client'

import { useActionState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

type ClienteInitialData = {
  id?: number
  nombre: string
  apellido: string
  email: string
  telefono: string | null
}

type ActionState = {
  errors?: Record<string, string>
  error?: string
}

interface ClienteFormProps {
  initialData?: ClienteInitialData
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>
}

export default function ClienteForm({ initialData, action }: ClienteFormProps) {
  const [state, formAction, isPending] = useActionState(action, {} as ActionState)

  const errors = state?.errors ?? {}

  return (
    <form action={formAction} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
      {initialData?.id !== undefined && (
        <input type="hidden" name="id" value={initialData.id} />
      )}

      <Input
        name="nombre"
        label="Nombre"
        required
        defaultValue={initialData?.nombre ?? ''}
        error={errors.nombre}
        placeholder="Ej: Juan"
      />

      <Input
        name="apellido"
        label="Apellido"
        required
        defaultValue={initialData?.apellido ?? ''}
        error={errors.apellido}
        placeholder="Ej: Pérez"
      />

      <Input
        name="email"
        label="Email"
        type="email"
        required
        defaultValue={initialData?.email ?? ''}
        error={errors.email}
        placeholder="Ej: juan.perez@example.com"
      />

      <Input
        name="telefono"
        label="Teléfono"
        defaultValue={initialData?.telefono ?? ''}
        error={errors.telefono}
        placeholder="Ej: 555-1234"
      />

      {(errors._form || state?.error) && (
        <div className="col-span-1 sm:col-span-2 flex flex-col gap-2">
          {errors._form && <p className="text-sm text-red-400">{errors._form}</p>}
          {state?.error && <p className="text-sm text-red-400">{state.error}</p>}
        </div>
      )}

      <div className="col-span-1 sm:col-span-2">
        <Button type="submit" variant="primary" disabled={isPending}>
          {isPending ? 'Guardando...' : initialData ? 'Actualizar' : 'Crear'}
        </Button>
      </div>
    </form>
  )
}
