import jwt from 'jsonwebtoken'
import { AppError } from '../utils/errors.js'

export function createAuthMiddleware(jwtSecret) {
  return function authenticate(req, _res, next) {
    const header = req.get('authorization')
    if (!header?.startsWith('Bearer ')) return next(new AppError(401, 'Authentication required'))
    try {
      const payload = jwt.verify(header.slice(7), jwtSecret)
      if (typeof payload.sub !== 'string') throw new Error('Invalid token subject')
      req.auth = { userId: payload.sub }
      next()
    } catch {
      next(new AppError(401, 'Invalid or expired authentication token'))
    }
  }
}
