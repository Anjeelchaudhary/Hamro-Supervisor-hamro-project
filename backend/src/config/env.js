import 'dotenv/config'

const required = ['MONGODB_URI', 'JWT_SECRET', 'FRONTEND_ORIGINS']

export function getConfig(env = process.env) {
  const missing = required.filter((key) => !env[key]?.trim())
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
  }
  if (env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters long')
  }

  const smtp = {
    host: env.SMTP_HOST,
    port: Number(env.SMTP_PORT || 587),
    secure: env.SMTP_SECURE === 'true',
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
    from: env.SMTP_FROM,
  }
  const smtpConfigured = Boolean(smtp.host && smtp.user && smtp.pass && smtp.from)
  const frontendOrigins = env.FRONTEND_ORIGINS.split(',').map((origin) => origin.trim()).filter(Boolean)
  const port = Number(env.PORT || 4000)
  const invitationTtlHours = Number(env.INVITATION_TTL_HOURS || 72)
  if (!frontendOrigins.length) throw new Error('FRONTEND_ORIGINS must contain at least one origin')
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be a valid TCP port')
  if (!Number.isFinite(invitationTtlHours) || invitationTtlHours <= 0) {
    throw new Error('INVITATION_TTL_HOURS must be a positive number')
  }

  return {
    nodeEnv: env.NODE_ENV || 'development',
    port,
    mongoUri: env.MONGODB_URI,
    jwtSecret: env.JWT_SECRET,
    jwtExpiresIn: env.JWT_EXPIRES_IN || '7d',
    frontendOrigins,
    smtp,
    smtpConfigured,
    invitationTtlHours,
  }
}
