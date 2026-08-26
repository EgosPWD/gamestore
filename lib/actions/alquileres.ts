'use server'

import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

type ActionState = {
  errors?: Record<string, string>
  error?: string
}

const INT4_MAX = 2147483647

function validateId(idRaw: string | null): number | null {
  if (!idRaw || !/^\d+$/.test(idRaw)) return null
  const id = Number(idRaw)
  if (!Number.isSafeInteger(id) || id <= 0 || id > INT4_MAX) return null
  return id
}

export async function createAlquiler(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const clienteIdRaw = formData.get('clienteId') as string | null
  const videojuegoIdRaw = formData.get('videojuegoId') as string | null

  const clienteId = validateId(clienteIdRaw)
  const videojuegoId = validateId(videojuegoIdRaw)

  if (clienteId === null || videojuegoId === null) {
    return { error: 'IDs no válidos.' }
  }

  try {
    await prisma.$transaction(async (tx) => {
      const result = await tx.videojuego.updateMany({
        where: { id: videojuegoId, stock: { gt: 0 } },
        data: { stock: { decrement: 1 } },
      })

      if (result.count === 0) {
        throw new Error('NO_STOCK')
      }

      await tx.alquiler.create({
        data: {
          clienteId,
          videojuegoId,
          estado: 'ACTIVO',
          fechaDevolucion: null,
        },
      })
    })
  } catch (error) {
    if (error instanceof Error && error.message === 'NO_STOCK') {
      return { error: 'No hay stock disponible para este videojuego.' }
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2003') {
        return { error: 'El cliente o videojuego no existe.' }
      }
      if (error.code === 'P2025') {
        return { error: 'El videojuego no fue encontrado.' }
      }
    }
    return { error: 'Ocurrió un error inesperado al crear el alquiler.' }
  }

  revalidatePath('/alquileres')
  revalidatePath('/videojuegos')
  revalidatePath('/')
  redirect('/alquileres')
}

export async function devolverAlquiler(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const idRaw = formData.get('id') as string | null
  const id = validateId(idRaw)

  if (id === null) {
    return { error: 'ID no válido.' }
  }

  try {
    let videojuegoId: number | null = null

    await prisma.$transaction(async (tx) => {
      const result = await tx.alquiler.updateMany({
        where: { id, estado: 'ACTIVO' },
        data: {
          estado: 'DEVUELTO',
          fechaDevolucion: new Date(),
        },
      })

      if (result.count === 0) {
        throw new Error('ALQUILER_NO_ACTIVO')
      }

      const alquiler = await tx.alquiler.findUnique({
        where: { id },
        select: { videojuegoId: true },
      })

      if (!alquiler) {
        throw new Error('ALQUILER_NO_ENCONTRADO')
      }

      videojuegoId = alquiler.videojuegoId

      await tx.videojuego.update({
        where: { id: videojuegoId },
        data: { stock: { increment: 1 } },
      })
    })
  } catch (error) {
    if (error instanceof Error && error.message === 'ALQUILER_NO_ACTIVO') {
      return { error: 'Este alquiler ya fue devuelto o no existe.' }
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return { error: 'Alquiler no encontrado.' }
    }
    return { error: 'Ocurrió un error inesperado al devolver el alquiler.' }
  }

  revalidatePath('/alquileres')
  revalidatePath('/videojuegos')
  revalidatePath('/')
  redirect('/alquileres')
}
