import { Server } from '@hocuspocus/server'
import { Persistence } from './persistence'

const port = parseInt(process.env.PORT || '4002', 10)

const server = Server.configure({
  port,
  extensions: [new Persistence()],
  async onConnect({ documentName }) {
    console.log(`Client connected to: ${documentName}`)
  },
  async onDisconnect({ documentName }) {
    console.log(`Client disconnected from: ${documentName}`)
  },
})

server.listen()

process.on('SIGTERM', () => server.destroy())
process.on('SIGINT', () => server.destroy())
