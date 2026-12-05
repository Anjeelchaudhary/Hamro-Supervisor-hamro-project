import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import mongoose from 'mongoose'
import { getConfig } from './config/env.js'
import { createRouter } from './routes/index.js'
import { errorHandler, notFoundHandler } from './utils/errors.js'

export function createApp({ config = getConfig(), mailer = null } = {}) {
  const app = express()
  app.disable('x-powered-by')
  app.use(helmet())
  app.use(cors({
    origin(origin, callback) {
      if (!origin || config.frontendOrigins.includes(origin)) return callback(null, true)
      return callback(new Error('Origin is not allowed by CORS'))
    },
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600,
  }))
  app.use(express.json({ limit: '16kb' }))

  app.get('/health', (_req, res) => {
    const databaseReady = mongoose.connection.readyState === 1
    res.status(databaseReady ? 200 : 503).json({
      status: databaseReady ? 'ok' : 'unavailable',
      database: databaseReady ? 'connected' : 'disconnected',
    })
  })
  app.use(createRouter({ config, mailer }))
  app.use(notFoundHandler)
  app.use(errorHandler)
  return app
}
