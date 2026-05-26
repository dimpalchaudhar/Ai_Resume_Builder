import aiRoutes from './routes/aiRoutes.js';

import cors from 'cors'
import express from 'express'
import authRoutes from './routes/auth.js'
import resumeRoutes from './routes/resumeRoutes.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

const app = express()

app.use(cors())
app.use(express.json({ limit: '2mb' }))

app.use('/api/auth', authRoutes)
app.use('/api/resume', resumeRoutes)
app.use('/api/ai', aiRoutes)
app.use(notFound)
app.use(errorHandler)

export default app
