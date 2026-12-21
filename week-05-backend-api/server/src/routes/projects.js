import { Router } from 'express'
import { Project } from '../db.js'
import { HttpError, parseId, validate } from '../middleware.js'
import { createProjectSchema, updateProjectSchema } from '../schemas.js'

const router = Router()
router.param('id', parseId)

/** Someone else's project is also "not found", so its existence is not revealed. */
export async function findOwnProject(id, user) {
  const project = await Project.findOne({ where: { id, userId: user.id } })
  if (!project) throw new HttpError(404, 'Project not found.')
  return project
}

router.get('/', async (req, res) => {
  res.json(await Project.findAll({ where: { userId: req.user.id }, order: ['id'] }))
})

router.post('/', validate(createProjectSchema), async (req, res) => {
  res.status(201).json(await Project.create({ ...req.body, userId: req.user.id }))
})

router.get('/:id', async (req, res) => {
  res.json(await findOwnProject(req.id, req.user))
})

router.patch('/:id', validate(updateProjectSchema), async (req, res) => {
  const project = await findOwnProject(req.id, req.user)
  res.json(await project.update(req.body))
})

router.delete('/:id', async (req, res) => {
  const project = await findOwnProject(req.id, req.user)
  await project.destroy() // the database deletes its tasks too
  res.status(204).end()
})

export default router
