import { z } from 'zod'
import { PRIORITIES, STATUSES } from './db.js'

// The rules for every request body. openapi.js builds the API docs from the same rules.

const required = (label, max) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} can be at most ${max} characters.`)

const description = z
  .string('Description must be text.')
  .trim()
  .max(2000, 'Description can be at most 2000 characters.')

const email = z
  .string({ error: 'Email is required.' })
  .trim()
  .toLowerCase()
  .pipe(z.email('Enter a valid email address.'))

export const registerSchema = z.object({
  name: required('Name', 100),
  email,
  password: z
    .string({ error: 'Password is required.' })
    .min(8, 'Password must be at least 8 characters.')
    // bcrypt ignores everything after byte 72.
    .refine((value) => Buffer.byteLength(value) <= 72, 'Password is too long.'),
})

export const loginSchema = z.object({
  email,
  password: z.string({ error: 'Password is required.' }).min(1, 'Password is required.'),
})

export const createProjectSchema = z.object({
  name: required('Project name', 100),
  description: description.optional(),
})

export const updateProjectSchema = createProjectSchema.partial()

export const createTaskSchema = z.object({
  projectId: z.int('Project is required.').positive('Project is required.'),
  title: required('Task title', 200),
  description: description.optional(),
  status: z.enum(STATUSES, `Status must be one of: ${STATUSES.join(', ')}.`).optional(),
  priority: z.enum(PRIORITIES, `Priority must be one of: ${PRIORITIES.join(', ')}.`).optional(),
  dueDate: z.iso.date('Due date must be a real date, as YYYY-MM-DD.').nullable().optional(),
})

// A task stays in its project, so projectId cannot be changed.
export const updateTaskSchema = createTaskSchema.omit({ projectId: true }).partial()
