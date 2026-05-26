import 'dotenv/config'
import dns from 'node:dns'
import mongoose from 'mongoose'
import app from './app.js'
import { setUseFallbackStorage } from './config/storageMode.js'

const PORT = Number(process.env.PORT) || 5000
const MONGO_URI = process.env.MONGO_URI
const MONGO_DNS_SERVERS = process.env.MONGO_DNS_SERVERS || '1.1.1.1,8.8.8.8'

function configureMongoDns() {
  if (!MONGO_URI?.startsWith('mongodb+srv://')) {
    return
  }

  const servers = MONGO_DNS_SERVERS.split(',').map((server) => server.trim()).filter(Boolean)

  if (!servers.length) {
    return
  }

  try {
    dns.setServers(servers)
    console.log(`Using custom DNS servers for MongoDB SRV lookups: ${servers.join(', ')}`)
  } catch (error) {
    console.warn('Unable to apply custom DNS servers for MongoDB SRV lookups:', error.message)
  }
}

async function startServer() {
  if (!MONGO_URI) {
    console.warn('MONGO_URI is not defined. Starting in local fallback mode.')
    setUseFallbackStorage(true)
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
      console.log('Local fallback storage is active.')
    })
    return
  }

  try {
    configureMongoDns()
    await mongoose.connect(MONGO_URI)
    setUseFallbackStorage(false)
    console.log('Connected to MongoDB Atlas')

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.warn('MongoDB Atlas connection failed, using local fallback storage instead.')
    console.warn(error)
    setUseFallbackStorage(true)

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
      console.log('Local fallback storage is active.')
    })
  }
}

startServer()
