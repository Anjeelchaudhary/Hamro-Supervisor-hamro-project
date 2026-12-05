import { AppError } from './errors.js'

export const ROLES = ['Admin', 'Supervisor', 'Student']

export function requireString(value, field, { max = 200, min = 1 } = {}) {
  if (typeof value !== 'string') throw new AppError(400, `${field} is required`)
  const normalized = value.trim()
  if (normalized.length < min || normalized.length > max) {
    throw new AppError(400, `${field} must be between ${min} and ${max} characters`)
  }
  return normalized
}

export function normalizeEmail(value) {
  const email = requireString(value, 'Email', { max: 254 }).toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new AppError(400, 'Enter a valid email address')
  return email
}

export function requireObjectId(value, field) {
  if (typeof value !== 'string' || !/^[a-f\d]{24}$/i.test(value)) {
    throw new AppError(400, `${field} must be a valid ID`)
  }
  return value
}
