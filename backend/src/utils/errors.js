export class AppError extends Error {
  constructor(status, message, code) {
    super(message)
    this.status = status
    this.code = code
  }
}

export function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next)
}

export function errorHandler(error, req, res, _next) {
  if (res.headersSent) return
  let status = error.status || 500
  let message = status === 500 ? 'An unexpected server error occurred' : error.message
  if (error.message === 'Origin is not allowed by CORS') {
    status = 403
    message = 'Origin is not allowed'
  } else if (
    error.name === 'MongooseServerSelectionError' ||
    error.name === 'MongoNetworkError' ||
    error.name === 'MongoNetworkTimeoutError' ||
    /buffering timed out/i.test(error.message || '')
  ) {
    status = 503
    message = 'Database service is unavailable'
  } else if (error.name === 'ValidationError' || error.name === 'CastError') {
    status = 400
    message = 'Invalid request data'
  } else if (error.code === 11000) {
    status = 409
    message = 'An account with this email already exists'
  } else if (error.type === 'entity.too.large') {
    status = 413
    message = 'Request body is too large'
  } else if (status === 503 && error.message) {
    message = error.message
  }
  if (status >= 500) console.error('Request failed', { path: req.path, error })
  res.status(status).json({ message, ...(error.code && typeof error.code === 'string' ? { code: error.code } : {}) })
}

export function notFoundHandler(_req, res) {
  res.status(404).json({ message: 'Route not found' })
}
