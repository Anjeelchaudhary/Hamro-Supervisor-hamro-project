import nodemailer from 'nodemailer'
import mongoose from 'mongoose'
import { createApp } from './app.js'
import { connectDatabase } from './config/database.js'
import { getConfig } from './config/env.js'

async function start() {
  const config = getConfig()
  await connectDatabase(config.mongoUri)
  const mailer = config.smtpConfigured
    ? nodemailer.createTransport({
        host: config.smtp.host,
        port: config.smtp.port,
        secure: config.smtp.secure,
        auth: { user: config.smtp.user, pass: config.smtp.pass },
        connectionTimeout: 5000,
        greetingTimeout: 5000,
        socketTimeout: 10000,
      })
    : null
  const app = createApp({ config, mailer })
  const server = app.listen(config.port, () => {
    console.log(`Hamro Supervisor API listening on port ${config.port}`)
  })

  const shutdown = () => {
    server.close(async () => {
      await mongoose.disconnect()
      process.exit(0)
    })
  }
  process.once('SIGINT', shutdown)
  process.once('SIGTERM', shutdown)
}

start().catch((error) => {
  console.error('Unable to start backend:', error.message)
  process.exitCode = 1
})
