import fastify from 'fastify'
import { env } from './env'

const app = fastify({
  logger: true,
})

app
  .listen({
    host: '0.0.0.0',
    port: env.PORT,
  })
  .then(() => {
    console.log(`HTTP Server Running on http://localhost:${env.PORT}`)
  })
