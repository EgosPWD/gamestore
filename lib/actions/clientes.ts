'use server'

import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

type ActionState = {
  errors?: Record<string, string>
  error?: string
}

function validateCliente(formData: FormData) {
  const nombre = (formData.get('nombre') as string | null)?.trim() ?? ''
  const apellido = (formData.get('apellido') as string | null)?.trim() ?? ''
  const email = (formData.get('email') as string | null)?.trim() ?? ''
  const telefonoRaw = formData.get('telefono') as string | null
  const telefono = telefonoRaw?.trim() ?? ''

  const errors: Record<string, string> = {}

  if (!nombre) errors.nombre = 'El nombre es obligatorio.'
  if (!apellido) errors.apellido = 'El apellido es obligatorio.'
  if (!email) {
    errors.email = 'El email es obligatorio.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'El email no tiene un formato válido.'
  }

  if (Object.keys(errors).length > 0) {
    return { data: null, errors }
  }

  return {
    data: {
      nombre,
      apellido,
      email,
      telefono: telefono === '' ? null : telefono,
    },
    errors: null,
  }
}

export async function createCliente(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const { data, errors } = validateCliente(formData)
  if (errors) return { errors }

  try {
    await prisma.cliente.create({
      data: {
        nombre: data!.nombre,
        apellido: data!.apellido,
        email: data!.email,
        telefono: data!.telefono || null,
      },
    })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return { errors: { email: 'Ya existe un cliente con ese email.' } }
    }
    return { error: 'Ocurrió un error inesperado al crear el cliente.' }
  }

  revalidatePath('/clientes')
  redirect('/clientes')
}

export async function updateCliente(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const idRaw = formData.get('id') as string | null
  if (!idRaw || !/^\d+$/.test(idRaw)) return { error: 'ID no válido.' }

  const id = Number(idRaw)

  const { data, errors } = validateCliente(formData)
  if (errors) return { errors }

  try {
    await prisma.cliente.update({
      where: { id },
      data: {
        nombre: data!.nombre,
        apellido: data!.apellido,
        email: data!.email,
        telefono: data!.telefono || null,
      },
    })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return { errors: { email: 'Ya existe un cliente con ese email.' } }
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return { error: 'Cliente no encontrado.' }
    }
    return { error: 'Ocurrió un error inesperado al actualizar el cliente.' }
  }

  revalidatePath('/clientes')
  revalidatePath(`/clientes/${id}`)
  redirect('/clientes')
}

export async function deleteCliente(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const idRaw = formData.get('id') as string | null
  if (!idRaw || !/^\d+$/.test(idRaw)) return { error: 'ID no válido.' }

  const id = Number(idRaw)

  try {
    const count = await prisma.alquiler.count({ where: { clienteId: id } })
    if (count > 0) {
      return { error: 'No se puede eliminar el cliente porque tiene alquileres asociados.' }
    }

    await prisma.cliente.delete({ where: { id } })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2003') {
        return { error: 'No se puede eliminar el cliente porque tiene alquileres asociados.' }
      }
      if (error.code === 'P2025') {
        return { error: 'Cliente no encontrado.' }
      }
    }
    return { error: 'Ocurrió un error inesperado al eliminar el cliente.' }
  }

  revalidatePath('/clientes')
  redirect('/clientes')
}
