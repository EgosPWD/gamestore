'use client'

import { useActionState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

type VideojuegoInitialData = {
  id?: number
  titulo: string
  genero: string
  plataforma: string
  anio: number
  precio: number
  stock: number
}

type ActionState = {
  errors?: Record<string, string>
  error?: string
}

interface VideojuegoFormProps {
  initialData?: VideojuegoInitialData
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>
}

export default function VideojuegoForm({ initialData, action }: VideojuegoFormProps) {
  const [state, formAction, isPending] = useActionState(action, {} as ActionState)

  const errors = state?.errors ?? {}

  return (
    <form action={formAction} className="flex flex-col gap-4 max-w-lg">
      {initialData?.id !== undefined && (
        <input type="hidden" name="id" value={initialData.id} />
      )}

      <Input
        name="titulo"
        label="Título"
        required
        defaultValue={initialData?.titulo ?? ''}
        error={errors.titulo}
        placeholder="Ej: The Legend of Zelda"
      />

      <Input
        name="genero"
        label="Género"
        required
        defaultValue={initialData?.genero ?? ''}
        error={errors.genero}
        placeholder="Ej: Aventura"
      />

      <Input
        name="plataforma"
        label="Plataforma"
        required
        defaultValue={initialData?.plataforma ?? ''}
        error={errors.plataforma}
        placeholder="Ej: Nintendo Switch"
      />

      <Input
        name="anio"
        label="Año"
        type="number"
        required
        defaultValue={initialData?.anio ?? ''}
        error={errors.anio}
        min={1970}
        max={2030}
        placeholder="Ej: 2023"
      />

      <Input
        name="precio"
        label="Precio"
        type="number"
        required
        defaultValue={initialData?.precio ?? ''}
        error={errors.precio}
        min={0}
        step={0.01}
        placeholder="Ej: 59.99"
      />

      <Input
        name="stock"
        label="Stock"
        type="number"
        required
        defaultValue={initialData?.stock ?? ''}
        error={errors.stock}
        min={0}
        placeholder="Ej: 10"
      />

      {errors._form && <p className="text-sm text-red-600">{errors._form}</p>}
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <Button type="submit" variant="primary" disabled={isPending}>
        {isPending ? 'Guardando...' : initialData ? 'Actualizar' : 'Crear'}
      </Button>
    </form>
  )
}
