export interface ContactRequest {
  identityDocument: string
  firstName: string
  lastName: string
  phone: string
  city: string
  email: string
  address: string
  services: string[]
  comment: string
  consent: true
}

export type ValidationResult = { ok: true; value: ContactRequest } | { ok: false; errors: string[] }

export function validateContactRequest(input: unknown): ValidationResult {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { ok: false, errors: ['Solicitud inválida'] }
  const record = input as Record<string, unknown>
  const required = ['identityDocument', 'firstName', 'lastName', 'phone', 'city', 'email', 'address', 'comment'] as const
  const errors = required.filter(key => typeof record[key] !== 'string' || !(record[key] as string).trim() || (record[key] as string).length > 2000).map(key => `${key} es obligatorio`)
  if (typeof record['email'] !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record['email'])) errors.push('Email inválido')
  if (!Array.isArray(record['services']) || !record['services'].every(item => typeof item === 'string' && item.length <= 100)) errors.push('Servicios inválidos')
  if (record['consent'] !== true) errors.push('Consentimiento obligatorio')
  if (errors.length) return { ok: false, errors }
  return { ok: true, value: record as unknown as ContactRequest }
}
