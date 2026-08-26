const INT4_MAX = 2147483647

/**
 * Valida y convierte un valor a un ID entero seguro de 32 bits.
 *
 * Verificaciones:
 * - Debe ser string o number
 * - Si es string, debe cumplir /^\d+$/ (solo dígitos)
 * - Debe ser un entero seguro de JavaScript (Number.isSafeInteger)
 * - Debe estar en el rango 1 <= id <= 2147483647 (Int4)
 *
 * @param raw - Valor a validar (puede ser string, number, null, undefined, etc.)
 * @returns El ID como número si es válido, o null si es inválido
 */
export function parseSafeIntId(raw: unknown): number | null {
  if (raw === null || raw === undefined) return null

  let id: number

  if (typeof raw === 'string') {
    if (!/^\d+$/.test(raw)) return null
    id = Number(raw)
  } else if (typeof raw === 'number') {
    id = raw
  } else {
    return null
  }

  if (!Number.isSafeInteger(id) || id < 1 || id > INT4_MAX) return null

  return id
}
