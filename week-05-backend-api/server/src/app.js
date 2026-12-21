import cors from 'cors'
import express from 'express'
import swaggerUi from 'swagger-ui-express'
import { CLIENT_ORIGIN } from './config.js'
import { handleError, notFound, requireAuth } from './middleware.js'
import { openapi } from './openapi.js'
import authRoutes from './routes/auth.js'
import projectRoutes from './routes/projects.js'
import taskRoutes from './routes/tasks.js'

export const app = express()

app.disable('x-powered-by')
app.use(cors({ origin: CLIENT_ORIGIN }))
app.use(express.json())

app.get('/openapi.json', (req, res) => res.json(openapi))
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi))

app.use('/api/auth', authRoutes)
app.use('/api/projects', requireAuth, projectRoutes)
app.use('/api/tasks', requireAuth, taskRoutes)

app.use(notFound)
app.use(handleError)
