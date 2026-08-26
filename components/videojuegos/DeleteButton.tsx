'use client'

import { useActionState } from 'react'
import Button from '@/components/ui/Button'
import { deleteVideojuego } from '@/lib/actions/videojuegos'

type ActionState = {
  errors?: Record<string, string>
  error?: string
}

interface DeleteButtonProps {
  id: number
}

export default function DeleteButton({ id }: DeleteButtonProps) {
  const [state, formAction, isPending] = useActionState(deleteVideojuego, {} as ActionState)

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (!window.confirm('¿Estás seguro de que deseas eliminar este videojuego?')) {
          e.preventDefault()
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <Button variant="danger" type="submit" disabled={isPending}>
        {isPending ? 'Eliminando...' : 'Eliminar'}
      </Button>
      {state?.error && <p className="text-sm text-red-400 mt-1">{state.error}</p>}
    </form>
  )
}
