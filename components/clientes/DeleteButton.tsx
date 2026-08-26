'use client'

import { useActionState } from 'react'
import Button from '@/components/ui/Button'
import { deleteCliente } from '@/lib/actions/clientes'

type ActionState = {
  errors?: Record<string, string>
  error?: string
}

interface DeleteButtonProps {
  id: number
}

export default function DeleteButton({ id }: DeleteButtonProps) {
  const [state, formAction, isPending] = useActionState(deleteCliente, {} as ActionState)

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (!window.confirm('¿Estás seguro de que deseas eliminar este cliente?')) {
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
