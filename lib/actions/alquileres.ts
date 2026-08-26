'use server'

import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

type ActionState = {
  errors?: Record<string, string>
  error?: string
}

export async function createAlquiler(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const clienteIdRaw = formData.get('clienteId') as string | null
  const videojuegoIdRaw = formData.get('videojuegoId') as string | null

  if (
    !clienteIdRaw ||
    !videojuegoIdRaw ||
    !/^\d+$/.test(clienteIdRaw) ||
    !/^\d+$/.test(videojuegoIdRaw)
  ) {
    return { error: 'IDs no válidos.' }
  }

  const clienteId = Number(clienteIdRaw)
  const videojuegoId = Number(videojuegoIdRaw)

  const videojuego = await prisma.videojuego.findUnique({
    where: { id: videojuegoId },
  })

  if (!videojuego) {
    return { error: 'Videojuego no encontrado.' }
  }

  if (videojuego.stock <= 0) {
    return { error: 'No hay stock disponible para este videojuego.' }
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.alquiler.create({
        data: {
          clienteId,
          videojuegoId,
          estado: 'ACTIVO',
          fechaDevolucion: null,
        },
      })
      await tx.videojuego.update({
        where: { id: videojuegoId },
        data: { stock: { decrement: 1 } },
      })
    })
  } catch (error) {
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

  if (!idRaw || !/^\d+$/.test(idRaw)) {
    return { error: 'ID no válido.' }
  }

  const id = Number(idRaw)

  try {
    const alquiler = await prisma.alquiler.findUnique({ where: { id } })

    if (!alquiler) {
      return { error: 'Alquiler no encontrado.' }
    }

    if (alquiler.estado === 'DEVUELTO') {
      return { error: 'Este alquiler ya fue devuelto.' }
    }

    await prisma.$transaction(async (tx) => {
      await tx.alquiler.update({
        where: { id },
        data: {
          estado: 'DEVUELTO',
          fechaDevolucion: new Date(),
        },
      })
      await tx.videojuego.update({
        where: { id: alquiler.videojuegoId },
        data: { stock: { increment: 1 } },
      })
    })
  } catch (error) {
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
