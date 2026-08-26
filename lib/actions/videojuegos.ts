'use server'

import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { parseSafeIntId } from '@/lib/utils'

type ActionState = {
  errors?: Record<string, string>
  error?: string
}

/**
 * Extrae un valor de FormData garantizando que es string.
 * Retorna null si el valor no es string (ej: File de multipart).
 */
function getStringField(formData: FormData, name: string): string | null {
  const value = formData.get(name)
  return typeof value === 'string' ? value : null
}

function validateVideojuego(formData: FormData) {
  const titulo = getStringField(formData, 'titulo')?.trim() ?? ''
  const genero = getStringField(formData, 'genero')?.trim() ?? ''
  const plataforma = getStringField(formData, 'plataforma')?.trim() ?? ''
  const anioRaw = getStringField(formData, 'anio')
  const precioRaw = getStringField(formData, 'precio')
  const stockRaw = getStringField(formData, 'stock')

  const errors: Record<string, string> = {}

  if (!titulo) errors.titulo = 'El título es obligatorio.'
  if (!genero) errors.genero = 'El género es obligatorio.'
  if (!plataforma) errors.plataforma = 'La plataforma es obligatoria.'

  const anio = anioRaw !== null && anioRaw !== '' ? Number(anioRaw) : NaN
  if (anioRaw === null || anioRaw === '' || isNaN(anio) || !Number.isInteger(anio)) {
    errors.anio = 'El año debe ser un número entero.'
  } else if (anio < 1970 || anio > 2030) {
    errors.anio = 'El año debe estar entre 1970 y 2030.'
  }

  const precio = precioRaw !== null && precioRaw !== '' ? Number(precioRaw) : NaN
  if (precioRaw === null || precioRaw === '' || isNaN(precio) || !Number.isFinite(precio)) {
    errors.precio = 'El precio debe ser un número válido.'
  } else if (precio < 0) {
    errors.precio = 'El precio debe ser mayor o igual a 0.'
  }

  const stock = stockRaw !== null && stockRaw !== '' ? Number(stockRaw) : NaN
  if (stockRaw === null || stockRaw === '' || isNaN(stock)) {
    errors.stock = 'El stock debe ser un número.'
  } else if (!Number.isInteger(stock)) {
    errors.stock = 'El stock debe ser un número entero.'
  } else if (stock < 0) {
    errors.stock = 'El stock debe ser mayor o igual a 0.'
  }

  if (Object.keys(errors).length > 0) {
    return { data: null, errors }
  }

  return {
    data: {
      titulo,
      genero,
      plataforma,
      anio: Number(anio),
      precio: Number(precio),
      stock: Number(stock),
    },
    errors: null,
  }
}

export async function createVideojuego(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const { data, errors } = validateVideojuego(formData)
  if (errors) return { errors }

  try {
    await prisma.videojuego.create({ data: data! })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return { error: `Error de base de datos: ${error.message}` }
    }
    return { error: 'Ocurrió un error inesperado al crear el videojuego.' }
  }

  revalidatePath('/videojuegos')
  revalidatePath('/')
  redirect('/videojuegos')
}

export async function updateVideojuego(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const idRaw = getStringField(formData, 'id')
  const id = parseSafeIntId(idRaw)

  if (id === null) return { error: 'ID no válido.' }

  const { data, errors } = validateVideojuego(formData)
  if (errors) return { errors }

  try {
    await prisma.videojuego.update({ where: { id }, data: data! })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return { error: 'Videojuego no encontrado.' }
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return { error: `Error de base de datos: ${error.message}` }
    }
    return { error: 'Ocurrió un error inesperado al actualizar el videojuego.' }
  }

  revalidatePath('/videojuegos')
  revalidatePath(`/videojuegos/${id}`)
  revalidatePath('/')
  redirect('/videojuegos')
}

export async function deleteVideojuego(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const idRaw = getStringField(formData, 'id')
  const id = parseSafeIntId(idRaw)

  if (id === null) return { error: 'ID no válido.' }

  try {
    const count = await prisma.alquiler.count({ where: { videojuegoId: id } })
    if (count > 0) {
      return { error: 'No se puede eliminar el videojuego porque tiene alquileres asociados.' }
    }

    await prisma.videojuego.delete({ where: { id } })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2003') {
        return { error: 'No se puede eliminar el videojuego porque tiene alquileres asociados.' }
      }
      if (error.code === 'P2025') {
        return { error: 'Videojuego no encontrado.' }
      }
    }
    return { error: 'Ocurrió un error inesperado al eliminar el videojuego.' }
  }

  revalidatePath('/videojuegos')
  revalidatePath('/')
  redirect('/videojuegos')
}
