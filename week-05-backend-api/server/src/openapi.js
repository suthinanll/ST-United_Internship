import { z } from 'zod'
import { PORT } from './config.js'
import { PRIORITIES, STATUSES } from './db.js'
import * as schemas from './schemas.js'

// The API description shown at /api-docs. Postman can import it from /openapi.json.

const json = (schema) => ({ content: { 'application/json': { schema } } })
const ref = (name) => ({ $ref: `#/components/schemas/${name}` })
const listOf = (name) => ({ type: 'array', items: ref(name) })

/** Reuses the validation rules from schemas.js, so the docs always match the API. */
function body(schema, example) {
  const { $schema, ...rules } = z.toJSONSchema(schema, { io: 'input' })
  return { required: true, ...json({ ...rules, example }) }
}

const ERRORS = {
  400: 'A value is missing or not valid',
  401: 'Not signed in, or the token has expired',
  404: 'Not found, or it belongs to another user',
  409: 'This email already has an account',
}

const ok = (status, description, schema) => ({
  [status]: { description, ...(schema && json(schema)) },
})
const errors = (...codes) =>
  Object.fromEntries(
    codes.map((code) => [code, { description: ERRORS[code], ...json(ref('Error')) }]),
  )

const idParam = { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
const signedOut = { security: [] }

const id = { type: 'integer', example: 1 }
const text = (example) => ({ type: 'string', example })
const timestamps = {
  createdAt: { type: 'string', format: 'date-time' },
  updatedAt: { type: 'string', format: 'date-time' },
}

const projectExample = { name: 'Internship Portfolio', description: 'My internship work.' }
const taskExample = {
  title: 'Design the home page',
  description: 'Desktop and mobile.',
  status: 'To Do',
  priority: 'High',
  dueDate: '2026-12-28',
}

export const openapi = {
  openapi: '3.1.0',
  info: {
    title: 'TaskFlow API',
    version: '1.0.0',
    description:
      'Projects and tasks for TaskFlow. Sign in with POST /auth/login, copy the token, press **Authorize** and paste it. Every user sees only their own data.',
  },
  servers: [{ url: `http://localhost:${PORT}/api` }],
  security: [{ bearerAuth: [] }],
  tags: [{ name: 'Auth' }, { name: 'Projects' }, { name: 'Tasks' }],
  paths: {
    '/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Create an account',
        ...signedOut,
        requestBody: body(schemas.registerSchema, {
          name: 'Alex',
          email: 'alex@example.com',
          password: 'choose-a-password',
        }),
        responses: { ...ok(201, 'Account created and signed in', ref('Session')), ...errors(400, 409) },
      },
    },
    '/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Sign in and get a token (valid for 1 day)',
        ...signedOut,
        requestBody: body(schemas.loginSchema, {
          email: 'alex@example.com',
          password: 'choose-a-password',
        }),
        responses: {
          ...ok(200, 'Signed in', ref('Session')),
          ...errors(400),
          401: { description: 'Email or password is incorrect', ...json(ref('Error')) },
        },
      },
    },
    '/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Get the signed-in user',
        responses: { ...ok(200, 'The user', ref('User')), ...errors(401) },
      },
    },
    '/projects': {
      get: {
        tags: ['Projects'],
        summary: 'List your projects',
        responses: { ...ok(200, 'Your projects', listOf('Project')), ...errors(401) },
      },
      post: {
        tags: ['Projects'],
        summary: 'Create a project',
        requestBody: body(schemas.createProjectSchema, projectExample),
        responses: { ...ok(201, 'Created', ref('Project')), ...errors(400, 401) },
      },
    },
    '/projects/{id}': {
      parameters: [idParam],
      get: {
        tags: ['Projects'],
        summary: 'Get one project',
        responses: { ...ok(200, 'The project', ref('Project')), ...errors(401, 404) },
      },
      patch: {
        tags: ['Projects'],
        summary: 'Change a project (send only what changes)',
        requestBody: body(schemas.updateProjectSchema, projectExample),
        responses: { ...ok(200, 'Updated', ref('Project')), ...errors(400, 401, 404) },
      },
      delete: {
        tags: ['Projects'],
        summary: 'Delete a project and all of its tasks',
        responses: { ...ok(204, 'Deleted'), ...errors(401, 404) },
      },
    },
    '/tasks': {
      get: {
        tags: ['Tasks'],
        summary: 'List your tasks',
        parameters: [
          {
            name: 'projectId',
            in: 'query',
            description: 'Only tasks in this project',
            schema: { type: 'integer' },
          },
        ],
        responses: { ...ok(200, 'Your tasks', listOf('Task')), ...errors(400, 401) },
      },
      post: {
        tags: ['Tasks'],
        summary: 'Create a task',
        requestBody: body(schemas.createTaskSchema, { projectId: 1, ...taskExample }),
        responses: { ...ok(201, 'Created', ref('Task')), ...errors(400, 401, 404) },
      },
    },
    '/tasks/{id}': {
      parameters: [idParam],
      get: {
        tags: ['Tasks'],
        summary: 'Get one task',
        responses: { ...ok(200, 'The task', ref('Task')), ...errors(401, 404) },
      },
      patch: {
        tags: ['Tasks'],
        summary: 'Change a task (send only what changes)',
        requestBody: body(schemas.updateTaskSchema, { status: 'Done' }),
        responses: { ...ok(200, 'Updated', ref('Task')), ...errors(400, 401, 404) },
      },
      delete: {
        tags: ['Tasks'],
        summary: 'Delete a task',
        responses: { ...ok(204, 'Deleted'), ...errors(401, 404) },
      },
    },
  },
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
    schemas: {
      User: {
        type: 'object',
        properties: { id, name: text('Alex'), email: text('alex@example.com') },
      },
      Session: { type: 'object', properties: { token: text('eyJhbGciOi...'), user: ref('User') } },
      Project: {
        type: 'object',
        properties: {
          id,
          name: text(projectExample.name),
          description: text(projectExample.description),
          userId: id,
          ...timestamps,
        },
      },
      Task: {
        type: 'object',
        properties: {
          id,
          title: text(taskExample.title),
          description: text(taskExample.description),
          status: { type: 'string', enum: STATUSES },
          priority: { type: 'string', enum: PRIORITIES },
          dueDate: { type: ['string', 'null'], format: 'date', example: taskExample.dueDate },
          projectId: id,
          ...timestamps,
        },
      },
      Error: {
        type: 'object',
        properties: {
          message: text('Task title is required.'),
          errors: {
            type: 'object',
            description: 'One message per field, when a field is not valid',
            additionalProperties: { type: 'string' },
            example: { title: 'Task title is required.' },
          },
        },
        required: ['message'],
      },
    },
  },
}
