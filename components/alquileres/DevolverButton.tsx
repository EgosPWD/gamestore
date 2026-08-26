'use client'

import { useActionState } from 'react'
import Button from '@/components/ui/Button'
import { devolverAlquiler } from '@/lib/actions/alquileres'

type ActionState = {
  errors?: Record<string, string>
  error?: string
}

interface DevolverButtonProps {
  id: number
}

export default function DevolverButton({ id }: DevolverButtonProps) {
  const [state, formAction, isPending] = useActionState(devolverAlquiler, {} as ActionState)

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (!window.confirm('¿Confirmar devolución de este alquiler?')) {
          e.preventDefault()
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <Button variant="primary" type="submit" disabled={isPending}>
        {isPending ? 'Devolviendo...' : 'Devolver'}
      </Button>
      {state?.error && <p className="text-sm text-red-400 mt-1">{state.error}</p>}
    </form>
  )
}
