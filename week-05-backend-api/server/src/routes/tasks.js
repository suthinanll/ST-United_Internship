import { Router } from 'express'
import { Project, Task } from '../db.js'
import { HttpError, parseId, validate } from '../middleware.js'
import { createTaskSchema, updateTaskSchema } from '../schemas.js'
import { findOwnProject } from './projects.js'

const router = Router()
router.param('id', parseId)

/** SQL JOIN that keeps only tasks in the user's own projects. */
const ownedBy = (user) => ({ model: Project, attributes: [], where: { userId: user.id } })

async function findOwnTask(id, user) {
  const task = await Task.findOne({ where: { id }, include: ownedBy(user) })
  if (!task) throw new HttpError(404, 'Task not found.')
  return task
}

router.get('/', async (req, res) => {
  const { projectId } = req.query
  if (projectId !== undefined && !/^\d+$/.test(projectId)) {
    throw new HttpError(400, 'projectId must be a number.')
  }
  const where = projectId === undefined ? {} : { projectId: Number(projectId) }
  res.json(await Task.findAll({ where, include: ownedBy(req.user), order: ['id'] }))
})

router.post('/', validate(createTaskSchema), async (req, res) => {
  await findOwnProject(req.body.projectId, req.user)
  const task = await Task.create(req.body)
  res.status(201).json(task)
})

router.get('/:id', async (req, res) => {
  res.json(await findOwnTask(req.id, req.user))
})

router.patch('/:id', validate(updateTaskSchema), async (req, res) => {
  const task = await findOwnTask(req.id, req.user)
  res.json(await task.update(req.body))
})

router.delete('/:id', async (req, res) => {
  const task = await findOwnTask(req.id, req.user)
  await task.destroy()
  res.status(204).end()
})

export default router
